"use server";

import bcrypt from "bcryptjs";
import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { z } from "zod";
import { clearSession, createSession, requireAdmin } from "@/lib/auth";
import { areaForType, isManagedContentType, PageContentKey } from "@/lib/managed-content";
import { connectMongo } from "@/lib/mongodb";
import { sendContactMail, sendNewsletterMail } from "@/lib/mail";
import { checkRateLimit } from "@/lib/rate-limit";
import {
  appendQueryToLocalPath,
  cleanSingleLine,
  safeLocale,
  sanitizeEmail,
  sanitizeEmailList,
  sanitizeFilename,
  sanitizeLinkUrl,
  sanitizeLocalRedirectPath,
  sanitizeLocalAssetPath,
  sanitizeMediaSource,
  sanitizePhone
} from "@/lib/security";
import { ContactMessage } from "@/models/ContactMessage";
import { ContactSettingsModel } from "@/models/ContactSettings";
import { HomeContentModel } from "@/models/HomeContent";
import { saveImageUpload, saveImageUploads } from "@/lib/uploads";
import { ManagedContentItem } from "@/models/ManagedContentItem";
import { NewsletterSubscription } from "@/models/NewsletterSubscription";
import { PageContent } from "@/models/PageContent";
import { PartnerProfileModel } from "@/models/PartnerProfile";
import { Post } from "@/models/Post";
import { ProjectSettings } from "@/models/ProjectSettings";
import { SiteSettings } from "@/models/SiteSettings";
import { User } from "@/models/User";

const locales = ["tr", "en", "ro"] as const;
const dummyPasswordHash = "$2a$12$9x4vtR782ily4Fj0LoWVM.99VIyGm/TRkfcvpdPCcyD.gfr0ti4Fi";
const maxNewsletterAttachmentSize = 10 * 1024 * 1024;

function localizedFromForm(formData: FormData, key: string, maxLength = 20000) {
  return Object.fromEntries(locales.map((locale) => [locale, String(formData.get(`${key}.${locale}`) || "").trim().slice(0, maxLength)]));
}

function listFromTextarea(value: FormDataEntryValue | null, sanitizer: (item: string) => string = (item) => cleanSingleLine(item, 2048)) {
  return String(value || "")
    .split(/\r?\n|,/)
    .slice(0, 100)
    .map((item) => sanitizer(item.trim()))
    .filter(Boolean);
}

async function requestFingerprint() {
  const headerList = await headers();
  const forwardedFor = headerList.get("x-forwarded-for")?.split(",")[0]?.trim();
  return forwardedFor || headerList.get("x-real-ip") || "unknown";
}

function appendNewsletterStatus(returnTo: string, status: "sent" | "error", fallback = "/tr") {
  return appendQueryToLocalPath(returnTo, "newsletter", status, fallback);
}

export async function loginAction(_: { error: string }, formData: FormData) {
  const email = sanitizeEmail(formData.get("email"));
  const password = String(formData.get("password") || "").slice(0, 1024);
  const fingerprint = await requestFingerprint();
  if (!checkRateLimit(`login:${fingerprint}:${email || "unknown"}`, 8, 15 * 60 * 1000)) {
    return { error: "Çok fazla giriş denemesi yapıldı. Lütfen daha sonra tekrar deneyin." };
  }
  if (!email || !password) return { error: "E-posta veya şifre hatalı." };

  let user;
  try {
    await connectMongo();
    user = await User.findOne({ email });
  } catch {
    return { error: "Veritabanına bağlanılamadı. MongoDB bağlantısını kontrol edin." };
  }

  if (!user) {
    await bcrypt.compare(password, dummyPasswordHash);
    return { error: "E-posta veya şifre hatalı." };
  }

  const valid = await bcrypt.compare(password, user.passwordHash);
  if (!valid) return { error: "E-posta veya şifre hatalı." };

  await createSession(String(user._id), user.email);
  redirect("/admin");
}

export async function logoutAction() {
  await clearSession();
  redirect("/admin/login");
}

export async function saveHomeAction(formData: FormData) {
  await requireAdmin();
  await connectMongo();
  const galleryImages = [
    ...listFromTextarea(formData.get("galleryImages"), (item) => sanitizeLocalAssetPath(item)),
    ...(await saveImageUploads(formData.getAll("galleryImageUploads")))
  ];
  await HomeContentModel.findOneAndUpdate(
    { key: "main" },
    {
      key: "main",
      heroEyebrow: localizedFromForm(formData, "heroEyebrow"),
      heroTitle: localizedFromForm(formData, "heroTitle"),
      heroSubtitle: localizedFromForm(formData, "heroSubtitle"),
      projectIntroTitle: localizedFromForm(formData, "projectIntroTitle"),
      projectIntroBody: localizedFromForm(formData, "projectIntroBody"),
      impactTitle: localizedFromForm(formData, "impactTitle"),
      galleryImages,
      contactCtaTitle: localizedFromForm(formData, "contactCtaTitle"),
      contactCtaBody: localizedFromForm(formData, "contactCtaBody")
    },
    { upsert: true }
  );
  revalidatePath("/", "layout");
  redirect("/admin?updated=home");
}

export async function saveContactSettingsAction(formData: FormData) {
  await requireAdmin();
  await connectMongo();
  const existing = await ContactSettingsModel.findOne({ key: "main" }).lean<{ mailPass?: string }>();
  const submittedMailPass = String(formData.get("mailPass") || "").replace(/\s+/g, "");
  const email = sanitizeEmail(formData.get("email"));

  await ContactSettingsModel.findOneAndUpdate(
    { key: "main" },
    {
      key: "main",
      address: localizedFromForm(formData, "address"),
      email,
      phone: sanitizePhone(formData.get("phone")),
      facebook: sanitizeLinkUrl(formData.get("facebook")),
      instagram: sanitizeLinkUrl(formData.get("instagram")),
      linkedin: sanitizeLinkUrl(formData.get("linkedin")),
      youtube: sanitizeLinkUrl(formData.get("youtube")),
      x: sanitizeLinkUrl(formData.get("x")),
      mailTo: sanitizeEmailList(formData.get("mailTo")),
      mailHost: cleanSingleLine(formData.get("mailHost"), 255),
      mailPort: cleanSingleLine(formData.get("mailPort"), 5),
      mailUser: sanitizeEmail(formData.get("mailUser")) || cleanSingleLine(formData.get("mailUser"), 255),
      mailPass: submittedMailPass || existing?.mailPass || "",
      mailFrom: cleanSingleLine(formData.get("mailFrom"), 255)
    },
    { upsert: true }
  );
  revalidatePath("/", "layout");
  redirect("/admin/contact?updated=contact");
}

export async function saveProjectSettingsAction(formData: FormData) {
  await requireAdmin();
  await connectMongo();
  await ProjectSettings.findOneAndUpdate(
    { key: "main" },
    {
      key: "main",
      overviewTitle: localizedFromForm(formData, "overviewTitle"),
      overviewBody: localizedFromForm(formData, "overviewBody"),
      objectivesTitle: localizedFromForm(formData, "objectivesTitle"),
      objectivesText: localizedFromForm(formData, "objectivesText"),
      timelineTitle: localizedFromForm(formData, "timelineTitle"),
      timelineText: localizedFromForm(formData, "timelineText"),
      programmeTitle: localizedFromForm(formData, "programmeTitle"),
      programmeBody: localizedFromForm(formData, "programmeBody"),
      fundingText: localizedFromForm(formData, "fundingText"),
      metricsText: localizedFromForm(formData, "metricsText"),
      timelineSignalsText: localizedFromForm(formData, "timelineSignalsText"),
      audienceText: localizedFromForm(formData, "audienceText"),
      climateCurrentsText: localizedFromForm(formData, "climateCurrentsText"),
      climateSignalEyebrow: localizedFromForm(formData, "climateSignalEyebrow"),
      climateSignalBody: localizedFromForm(formData, "climateSignalBody"),
      climateSignalTagsText: localizedFromForm(formData, "climateSignalTagsText"),
      climateSignalSummary: localizedFromForm(formData, "climateSignalSummary"),
      climateSignalCycleText: localizedFromForm(formData, "climateSignalCycleText"),
      manifesto: localizedFromForm(formData, "manifesto"),
      manifestoLead: localizedFromForm(formData, "manifestoLead"),
      manifestoBody: localizedFromForm(formData, "manifestoBody"),
      manifestoPointsText: localizedFromForm(formData, "manifestoPointsText"),
      processTitle: localizedFromForm(formData, "processTitle"),
      processText: localizedFromForm(formData, "processText"),
      partnersBody: localizedFromForm(formData, "partnersBody"),
      galleryTitle: localizedFromForm(formData, "galleryTitle"),
      galleryBody: localizedFromForm(formData, "galleryBody"),
      blogTitle: localizedFromForm(formData, "blogTitle")
    },
    { upsert: true }
  );
  revalidatePath("/", "layout");
  redirect("/admin/project?updated=project");
}

export async function saveSiteSettingsAction(formData: FormData) {
  await requireAdmin();
  await connectMongo();
  const uploadedLogo = await saveImageUpload(formData.get("headerLogoUpload"));
  const uploadedPoster = await saveImageUpload(formData.get("heroPosterUpload"));
  await SiteSettings.findOneAndUpdate(
    { key: "main" },
    {
      key: "main",
      resourcesTitle: localizedFromForm(formData, "resourcesTitle"),
      resourcesBody: localizedFromForm(formData, "resourcesBody"),
      resourcesEmpty: localizedFromForm(formData, "resourcesEmpty"),
      mediaTitle: localizedFromForm(formData, "mediaTitle"),
      mediaBody: localizedFromForm(formData, "mediaBody"),
      mediaEmpty: localizedFromForm(formData, "mediaEmpty"),
      mediaGalleryOpenLabel: localizedFromForm(formData, "mediaGalleryOpenLabel"),
      mediaPhotosLabel: localizedFromForm(formData, "mediaPhotosLabel"),
      mediaVideosLabel: localizedFromForm(formData, "mediaVideosLabel"),
      partnershipTitle: localizedFromForm(formData, "partnershipTitle"),
      partnershipBody: localizedFromForm(formData, "partnershipBody"),
      partnershipPartnersTitle: localizedFromForm(formData, "partnershipPartnersTitle"),
      partnershipTeamTitle: localizedFromForm(formData, "partnershipTeamTitle"),
      partnershipTeamBody: localizedFromForm(formData, "partnershipTeamBody"),
      projectTeamText: localizedFromForm(formData, "projectTeamText"),
      partnershipProgrammeTitle: localizedFromForm(formData, "partnershipProgrammeTitle"),
      newsletterEyebrow: localizedFromForm(formData, "newsletterEyebrow"),
      newsletterTitle: localizedFromForm(formData, "newsletterTitle"),
      newsletterBody: localizedFromForm(formData, "newsletterBody"),
      newsletterSent: localizedFromForm(formData, "newsletterSent"),
      newsletterError: localizedFromForm(formData, "newsletterError"),
      partnerAddressesEyebrow: localizedFromForm(formData, "partnerAddressesEyebrow"),
      partnerAddressesTitle: localizedFromForm(formData, "partnerAddressesTitle"),
      partnerAddressesBody: localizedFromForm(formData, "partnerAddressesBody"),
      partnerCoordinatesLabel: localizedFromForm(formData, "partnerCoordinatesLabel"),
      partnerHomepageLabel: localizedFromForm(formData, "partnerHomepageLabel"),
      mapZoomInLabel: localizedFromForm(formData, "mapZoomInLabel"),
      mapZoomOutLabel: localizedFromForm(formData, "mapZoomOutLabel"),
      blogEyebrow: localizedFromForm(formData, "blogEyebrow"),
      blogTitle: localizedFromForm(formData, "blogTitle"),
      blogBody: localizedFromForm(formData, "blogBody"),
      blogFeatured: localizedFromForm(formData, "blogFeatured"),
      blogIndex: localizedFromForm(formData, "blogIndex"),
      blogFiltersText: localizedFromForm(formData, "blogFiltersText"),
      contactEyebrow: localizedFromForm(formData, "contactEyebrow"),
      contactSent: localizedFromForm(formData, "contactSent"),
      contactError: localizedFromForm(formData, "contactError"),
      contactResponse: localizedFromForm(formData, "contactResponse"),
      contactStepsText: localizedFromForm(formData, "contactStepsText"),
      footerProjectTitle: localizedFromForm(formData, "footerProjectTitle"),
      footerMenuTitle: localizedFromForm(formData, "footerMenuTitle"),
      footerCopyright: localizedFromForm(formData, "footerCopyright"),
      heroVideo: sanitizeMediaSource(formData.get("heroVideo"), "/assets/video/iklim.mp4"),
      heroPoster: uploadedPoster || sanitizeLocalAssetPath(formData.get("heroPoster"), "/assets/gallery/DSC09507.JPG"),
      headerLogo: uploadedLogo || sanitizeLocalAssetPath(formData.get("headerLogo"), "/assets/partners/00-interreg-next.png")
    },
    { upsert: true }
  );
  revalidatePath("/", "layout");
  redirect("/admin/site?updated=site");
}

export async function savePartnersAction(formData: FormData) {
  await requireAdmin();
  await connectMongo();

  const normalized = [];
  const partnerCount = Number(formData.get("partnerCount") || 0);
  for (let index = 0; index < partnerCount; index += 1) {
    if (formData.get(`partner.${index}.delete`) === "on") continue;

    const slug = cleanSingleLine(formData.get(`partner.${index}.slug`), 120).toLowerCase().replace(/[^a-z0-9-]+/g, "-").replace(/^-+|-+$/g, "");
    const name = cleanSingleLine(formData.get(`partner.${index}.name`), 180);
    const uploadedLogo = await saveImageUpload(formData.get(`partner.${index}.logoUpload`));
    const latText = String(formData.get(`partner.${index}.lat`) || "").trim();
    const lngText = String(formData.get(`partner.${index}.lng`) || "").trim();
    const coordinates = latText && lngText ? { lat: Number(latText), lng: Number(lngText) } : undefined;

    const item = {
      slug,
      name,
      role: localizedFromForm(formData, `partner.${index}.role`),
      country: localizedFromForm(formData, `partner.${index}.country`),
      description: localizedFromForm(formData, `partner.${index}.description`),
      src: uploadedLogo || sanitizeLocalAssetPath(formData.get(`partner.${index}.src`)),
      width: Number(formData.get(`partner.${index}.width`) || 180),
      height: Number(formData.get(`partner.${index}.height`) || 90),
      isProgramme: formData.get(`partner.${index}.isProgramme`) === "on",
      address: localizedFromForm(formData, `partner.${index}.address`),
      homepage: listFromTextarea(formData.get(`partner.${index}.homepage`), (item) => sanitizeLinkUrl(item)).join("\n"),
      coordinates: coordinates && Number.isFinite(coordinates.lat) && Number.isFinite(coordinates.lng) ? coordinates : undefined,
      order: Number(formData.get(`partner.${index}.order`) || index)
    };
    if (item.slug && item.name) normalized.push(item);
  }

  await PartnerProfileModel.deleteMany({});
  if (normalized.length) await PartnerProfileModel.insertMany(normalized);
  revalidatePath("/", "layout");
  redirect("/admin/partners?updated=partners");
}

export async function savePostAction(formData: FormData) {
  await requireAdmin();
  await connectMongo();
  const id = String(formData.get("id") || "");
  const uploadedImage = await saveImageUpload(formData.get("imageUpload"));
  const payload = {
    title: localizedFromForm(formData, "title"),
    slug: localizedFromForm(formData, "slug"),
    excerpt: localizedFromForm(formData, "excerpt"),
    content: localizedFromForm(formData, "content"),
    seoTitle: localizedFromForm(formData, "seoTitle"),
    seoDescription: localizedFromForm(formData, "seoDescription"),
    image: uploadedImage || sanitizeLocalAssetPath(formData.get("image"), "/assets/gallery/DSC09507.JPG"),
    category: cleanSingleLine(formData.get("category") || "News", 80),
    tags: String(formData.get("tags") || "")
      .split(",")
      .slice(0, 20)
      .map((tag) => cleanSingleLine(tag, 40))
      .filter(Boolean),
    isPublished: formData.get("isPublished") === "on",
    publishedAt: formData.get("publishedAt") ? new Date(String(formData.get("publishedAt"))) : new Date()
  };

  if (id) {
    await Post.findByIdAndUpdate(id, payload);
  } else {
    await Post.create(payload);
  }
  revalidatePath("/", "layout");
  redirect("/admin/blog?updated=post");
}

export async function deletePostAction(formData: FormData) {
  await requireAdmin();
  await connectMongo();
  await Post.findByIdAndDelete(String(formData.get("id") || ""));
  revalidatePath("/", "layout");
  redirect("/admin/blog?deleted=post");
}

export async function saveManagedContentAction(formData: FormData) {
  await requireAdmin();
  await connectMongo();
  const id = String(formData.get("id") || "");
  const type = String(formData.get("type") || "");
  if (!isManagedContentType(type)) redirect("/admin?error=content-type");
  const area = areaForType(type);
  const uploadedImage = await saveImageUpload(formData.get("imageUpload"));
  const galleryImages = [
    ...listFromTextarea(formData.get("galleryImages"), (item) => sanitizeLocalAssetPath(item)),
    ...(await saveImageUploads(formData.getAll("galleryImageUploads")))
  ];
  const payload = {
    type,
    title: localizedFromForm(formData, "title"),
    slug: localizedFromForm(formData, "slug"),
    excerpt: localizedFromForm(formData, "excerpt"),
    content: localizedFromForm(formData, "content"),
    url: sanitizeLinkUrl(formData.get("url")),
    fileUrl: sanitizeLinkUrl(formData.get("fileUrl")),
    image: uploadedImage || sanitizeLocalAssetPath(formData.get("image")),
    galleryImages,
    isPublished: formData.get("isPublished") === "on",
    publishedAt: formData.get("publishedAt") ? new Date(String(formData.get("publishedAt"))) : new Date()
  };

  if (id) {
    await ManagedContentItem.findByIdAndUpdate(id, payload);
  } else {
    await ManagedContentItem.create(payload);
  }
  revalidatePath("/", "layout");
  redirect(`/admin/${area}?updated=content`);
}

export async function deleteManagedContentAction(formData: FormData) {
  await requireAdmin();
  await connectMongo();
  const type = String(formData.get("type") || "");
  const area = isManagedContentType(type) ? areaForType(type) : "resources";
  await ManagedContentItem.findByIdAndDelete(String(formData.get("id") || ""));
  revalidatePath("/", "layout");
  redirect(`/admin/${area}?deleted=content`);
}

export async function savePageContentAction(formData: FormData) {
  await requireAdmin();
  await connectMongo();
  const key = String(formData.get("key") || "") as PageContentKey;
  if (key !== "campaign" && key !== "policy-results") redirect("/admin?error=page-key");
  const uploadedImage = await saveImageUpload(formData.get("imageUpload"));
  await PageContent.findOneAndUpdate(
    { key },
    {
      key,
      title: localizedFromForm(formData, "title"),
      slug: localizedFromForm(formData, "slug"),
      excerpt: localizedFromForm(formData, "excerpt"),
      content: localizedFromForm(formData, "content"),
      image: uploadedImage || sanitizeLocalAssetPath(formData.get("image")),
      isPublished: formData.get("isPublished") === "on"
    },
    { upsert: true }
  );
  revalidatePath("/", "layout");
  redirect(`/admin/pages/${key}?updated=page`);
}

export async function subscribeNewsletterAction(formData: FormData) {
  const locale = safeLocale(formData.get("locale"));
  const fallback = `/${locale}`;
  const returnTo = sanitizeLocalRedirectPath(formData.get("returnTo"), fallback);
  const fingerprint = await requestFingerprint();
  if (!checkRateLimit(`newsletter:${fingerprint}`, 10, 10 * 60 * 1000)) {
    redirect(appendNewsletterStatus(returnTo, "error", fallback));
  }

  const schema = z.object({
    email: z.string().email().max(254),
    name: z.string().max(120),
    locale: z.enum(locales)
  });

  const parsed = schema.safeParse({
    email: sanitizeEmail(formData.get("email")),
    name: cleanSingleLine(formData.get("name"), 120),
    locale
  });

  if (!parsed.success) redirect(appendNewsletterStatus(returnTo, "error", fallback));

  await connectMongo();
  await NewsletterSubscription.findOneAndUpdate(
    { email: parsed.data.email },
    {
      email: parsed.data.email,
      name: parsed.data.name || "",
      locale: parsed.data.locale
    },
    { upsert: true }
  );
  redirect(appendNewsletterStatus(returnTo, "sent", fallback));
}

export async function sendNewsletterAdminAction(formData: FormData) {
  await requireAdmin();
  await connectMongo();

  const subject = cleanSingleLine(formData.get("subject"), 180);
  const message = String(formData.get("message") || "").trim().slice(0, 20000);
  const mode = String(formData.get("recipientMode") || "selected");
  if (!subject || !message) redirect("/admin/newsletter?error=content");

  const selectedEmails = formData
    .getAll("recipients")
    .map((value) => sanitizeEmail(value))
    .filter(Boolean);
  const subscriptions = await NewsletterSubscription.find().sort({ createdAt: -1 }).lean();
  const recipients = mode === "all" ? subscriptions.map((subscription) => sanitizeEmail(subscription.email)).filter(Boolean) : selectedEmails;
  if (!recipients.length) redirect("/admin/newsletter?error=recipients");

  const file = formData.get("attachment");
  const hasAttachment = typeof File !== "undefined" && file instanceof File && file.size > 0;
  if (hasAttachment && file.size > maxNewsletterAttachmentSize) redirect("/admin/newsletter?error=attachment");
  const attachment = hasAttachment
    ? {
        filename: sanitizeFilename(file.name, "dokuman"),
        content: Buffer.from(await file.arrayBuffer()),
        contentType: cleanSingleLine(file.type, 100) || undefined
      }
    : undefined;

  const result = await sendNewsletterMail({ recipients, subject, message, attachment });
  if (result.skipped) redirect("/admin/newsletter?error=smtp");
  redirect(`/admin/newsletter?sent=${result.sent}`);
}

export async function submitContactAction(formData: FormData) {
  const locale = safeLocale(formData.get("locale"));
  const fingerprint = await requestFingerprint();
  if (!checkRateLimit(`contact:${fingerprint}`, 5, 10 * 60 * 1000)) redirect(`/${locale}/iletisim?error=1`);

  const schema = z.object({
    name: z.string().min(2).max(120),
    email: z.string().email().max(254),
    phone: z.string().max(60),
    institution: z.string().max(160),
    message: z.string().min(10).max(5000),
    locale: z.enum(locales)
  });

  const parsed = schema.safeParse({
    name: cleanSingleLine(formData.get("name"), 120),
    email: sanitizeEmail(formData.get("email")),
    phone: sanitizePhone(formData.get("phone")),
    institution: cleanSingleLine(formData.get("institution"), 160),
    message: String(formData.get("message") || "").trim().slice(0, 5000),
    locale
  });

  if (!parsed.success) redirect(`/${locale}/iletisim?error=1`);

  await connectMongo();
  await ContactMessage.create(parsed.data);
  await sendContactMail(parsed.data);
  redirect(`/${parsed.data.locale}/iletisim?sent=1`);
}
