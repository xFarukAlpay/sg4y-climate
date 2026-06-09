import { unstable_noStore as noStore } from "next/cache";
import { connectMongo } from "@/lib/mongodb";
import { defaultContactSettings, defaultHomeContent, defaultManagedContent, defaultPageContent, defaultPosts } from "@/lib/default-content";
import { ContentArea, contentAreaConfig, ManagedContentType, PageContentKey } from "@/lib/managed-content";
import { defaultPartnerProfiles, PartnerProfile } from "@/lib/partners";
import { defaultProjectSettings, ProjectSettingsView } from "@/lib/project-settings";
import { sanitizeEmail, sanitizeEmailList, sanitizeLinkUrl, sanitizeLocalAssetPath, sanitizeMediaSource, sanitizePhone } from "@/lib/security";
import { defaultSiteSettings, SiteSettingsView } from "@/lib/site-settings";
import { ContactSettings, HomeContent, Locale, ManagedContentItemView, PageContentView, PostView } from "@/lib/types";
import { hasLocaleSpecificContent, hasLocalizedValue } from "@/lib/i18n";
import { ContactSettingsModel } from "@/models/ContactSettings";
import { HomeContentModel } from "@/models/HomeContent";
import { ManagedContentItem } from "@/models/ManagedContentItem";
import { PageContent } from "@/models/PageContent";
import { PartnerProfileModel } from "@/models/PartnerProfile";
import { Post } from "@/models/Post";
import { ProjectSettings } from "@/models/ProjectSettings";
import { SiteSettings } from "@/models/SiteSettings";

function plain<T>(doc: T): T {
  return JSON.parse(JSON.stringify(doc));
}

function asView<T>(doc: unknown): T {
  return plain(doc) as T;
}

const locales: Locale[] = ["tr", "en", "ro"];
const fallbackImage = "/assets/gallery/DSC09507.JPG";
const fallbackLogo = "/assets/partners/00-interreg-next.png";

function sanitizeImageList(values: string[] | undefined) {
  return (values || []).map((value) => sanitizeLocalAssetPath(value)).filter(Boolean);
}

function safeHomeContent(home: HomeContent): HomeContent {
  return {
    ...home,
    galleryImages: sanitizeImageList(home.galleryImages)
  };
}

function safeContactSettings(contact: ContactSettings): ContactSettings {
  return {
    ...contact,
    email: sanitizeEmail(contact.email),
    phone: sanitizePhone(contact.phone),
    facebook: sanitizeLinkUrl(contact.facebook),
    instagram: sanitizeLinkUrl(contact.instagram),
    linkedin: sanitizeLinkUrl(contact.linkedin),
    youtube: sanitizeLinkUrl(contact.youtube),
    x: sanitizeLinkUrl(contact.x),
    mailTo: sanitizeEmailList(contact.mailTo),
    mailHost: String(contact.mailHost || "").trim().slice(0, 255),
    mailPort: String(contact.mailPort || "").trim().slice(0, 5),
    mailUser: String(contact.mailUser || "").trim().slice(0, 255),
    mailFrom: String(contact.mailFrom || "").replace(/[\r\n\t]+/g, " ").trim().slice(0, 255)
  };
}

function safeSiteSettings(site: SiteSettingsView): SiteSettingsView {
  return {
    ...site,
    heroVideo: sanitizeMediaSource(site.heroVideo, defaultSiteSettings.heroVideo),
    heroPoster: sanitizeLocalAssetPath(site.heroPoster, defaultSiteSettings.heroPoster),
    headerLogo: sanitizeLocalAssetPath(site.headerLogo, defaultSiteSettings.headerLogo)
  };
}

function safePartnerProfile(partner: PartnerProfile): PartnerProfile {
  return {
    ...partner,
    src: sanitizeLocalAssetPath(partner.src, fallbackLogo),
    homepage: String(partner.homepage || "")
      .split(/\r?\n|;|,/)
      .map((url) => sanitizeLinkUrl(url))
      .filter(Boolean)
      .join("\n")
  };
}

function safePost(post: PostView): PostView {
  return {
    ...post,
    image: sanitizeLocalAssetPath(post.image, fallbackImage)
  };
}

function safeManagedContentItem(item: ManagedContentItemView): ManagedContentItemView {
  return {
    ...item,
    url: sanitizeLinkUrl(item.url),
    fileUrl: sanitizeLinkUrl(item.fileUrl),
    image: sanitizeLocalAssetPath(item.image),
    galleryImages: sanitizeImageList(item.galleryImages)
  };
}

function safePageContent(page: PageContentView): PageContentView {
  return {
    ...page,
    image: sanitizeLocalAssetPath(page.image)
  };
}

function isLocalizedRecord(value: unknown): value is Partial<Record<Locale, string>> {
  return Boolean(value && typeof value === "object" && locales.some((locale) => locale in (value as Record<string, unknown>)));
}

function looksLikeLegacyEnglish(value: string) {
  const text = value.toLowerCase();
  return [
    "the sg4y-climate project is implemented",
    "the project is implemented by a transnational",
    "subscribe to receive updates",
    "stay updated with the latest",
    "write to us",
    "this page will remain",
    "policy recommendations",
    "good practices",
    "pilot actions",
    "increased youth participation",
    "smart governance for youth in climate action",
    "istanbul nisantasi university (inu) is a dynamic",
    "european association for local democracy",
    "galati municipality (gm)",
    "tekirdag metropolitan municipality (tmm)"
  ].some((marker) => text.includes(marker));
}

function mergeWithLocalizedDefaults<T extends Record<string, unknown>>(defaults: T, view: Partial<T>): T {
  const merged = { ...defaults, ...view } as T;

  for (const key of Object.keys(defaults) as Array<keyof T>) {
    if (isLocalizedRecord(defaults[key])) {
      const defaultText = defaults[key] as Partial<Record<Locale, string>>;
      const viewText = (view[key] as Partial<Record<Locale, string>> | undefined) || {};
      const mergedText = {} as Partial<Record<Locale, string>>;

      for (const locale of locales) {
        const saved = String(viewText[locale] || "").trim();
        const savedEnglish = String(viewText.en || "").trim();
        const defaultValue = String(defaultText[locale] || "").trim();
        const defaultEnglish = String(defaultText.en || "").trim();
        const looksLikeCopiedEnglish =
          locale !== "en" &&
          defaultValue &&
          defaultValue !== defaultEnglish &&
          saved &&
          (saved === savedEnglish || saved === defaultEnglish || looksLikeLegacyEnglish(saved));

        mergedText[locale] = looksLikeCopiedEnglish ? defaultValue : saved || defaultValue;
      }

      merged[key] = mergedText as T[keyof T];
    }
  }

  return merged;
}

function managedContentHasLocale(item: ManagedContentItemView, locale: Locale) {
  return hasLocaleSpecificContent([item.title, item.excerpt, item.content], locale);
}

function postHasLocale(post: PostView, locale: Locale) {
  return hasLocalizedValue(post.slug, locale) && hasLocaleSpecificContent([post.title, post.excerpt, post.content], locale);
}

async function ensureDefaultPosts() {
  if (!defaultPosts.length) return;

  await Post.bulkWrite(
    defaultPosts.map((post) => ({
      updateOne: {
        filter: {
          $or: locales.map((locale) => ({ [`slug.${locale}`]: post.slug[locale] }))
        },
        update: {
          $setOnInsert: {
            ...post,
            publishedAt: new Date()
          }
        },
        upsert: true
      }
    })),
    { ordered: false }
  );
}

async function ensureDefaultManagedContent(area?: ContentArea) {
  const items = defaultManagedContent.filter((item) => {
    return !area || contentAreaConfig[area].types.includes(item.type as ManagedContentType);
  });

  if (!items.length) return;

  await ManagedContentItem.bulkWrite(
    items.map((item) => ({
      updateOne: {
        filter: {
          $or: locales.map((locale) => ({ [`slug.${locale}`]: item.slug[locale] }))
        },
        update: {
          $setOnInsert: {
            ...item,
            publishedAt: new Date()
          }
        },
        upsert: true
      }
    })),
    { ordered: false }
  );
}

export async function getHomeContent() {
  noStore();
  try {
    await connectMongo();
    const doc = await HomeContentModel.findOne({ key: "main" }).lean();
    return safeHomeContent(doc ? mergeWithLocalizedDefaults(defaultHomeContent, asView<Partial<HomeContent>>(doc)) : defaultHomeContent);
  } catch {
    return safeHomeContent(defaultHomeContent);
  }
}

export async function getContactSettings(): Promise<ContactSettings> {
  noStore();
  try {
    await connectMongo();
    const doc = await ContactSettingsModel.findOne({ key: "main" }).lean();
    if (!doc) return safeContactSettings(defaultContactSettings);

    const view = asView<Partial<ContactSettings>>(doc);
    return safeContactSettings({
      ...defaultContactSettings,
      ...view,
      address: {
        ...defaultContactSettings.address,
        ...(view.address || {})
      }
    });
  } catch {
    return safeContactSettings(defaultContactSettings);
  }
}

export async function getProjectSettings(): Promise<ProjectSettingsView> {
  noStore();
  try {
    await connectMongo();
    const doc = await ProjectSettings.findOne({ key: "main" }).lean();
    return doc ? mergeWithLocalizedDefaults(defaultProjectSettings, asView<Partial<ProjectSettingsView>>(doc)) : defaultProjectSettings;
  } catch {
    return defaultProjectSettings;
  }
}

export async function getSiteSettings(): Promise<SiteSettingsView> {
  noStore();
  try {
    await connectMongo();
    const doc = await SiteSettings.findOne({ key: "main" }).lean();
    return safeSiteSettings(doc ? mergeWithLocalizedDefaults(defaultSiteSettings, asView<Partial<SiteSettingsView>>(doc)) : defaultSiteSettings);
  } catch {
    return safeSiteSettings(defaultSiteSettings);
  }
}

export async function ensureDefaultPartners() {
  await PartnerProfileModel.bulkWrite(
    defaultPartnerProfiles.map((partner, index) => ({
      updateOne: {
        filter: { slug: partner.slug },
        update: {
          $setOnInsert: {
            ...partner,
            order: index
          }
        },
        upsert: true
      }
    })),
    { ordered: false }
  );
}

export async function getPartnerProfiles(seed = false): Promise<PartnerProfile[]> {
  noStore();
  try {
    await connectMongo();
    if (seed) await ensureDefaultPartners();
    const docs = await PartnerProfileModel.find().sort({ order: 1, createdAt: 1 }).lean();
    if (!docs.length) return defaultPartnerProfiles.map(safePartnerProfile);
    const defaultsBySlug = new Map(defaultPartnerProfiles.map((partner) => [partner.slug, partner]));
    return asView<PartnerProfile[]>(docs).map((partner) => {
      const defaults = defaultsBySlug.get(partner.slug);
      if (!defaults) return safePartnerProfile(partner);

      const merged = mergeWithLocalizedDefaults(
        defaults as unknown as Record<string, unknown>,
        partner as unknown as Partial<Record<string, unknown>>
      ) as unknown as PartnerProfile;

      if (!merged.homepage && defaults.homepage) merged.homepage = defaults.homepage;
      if (merged.slug === "alda-moldova" && merged.homepage === "https://www.aldaintranet.org") {
        merged.homepage = defaults.homepage;
      }

      return safePartnerProfile(merged);
    });
  } catch {
    return defaultPartnerProfiles.map(safePartnerProfile);
  }
}

export async function getPublishedPosts(limit?: number, locale?: Locale): Promise<PostView[]> {
  noStore();
  try {
    await connectMongo();
    const query = Post.find({ isPublished: true }).sort({ publishedAt: -1 }).lean();
    const docs = limit && !locale ? await query.limit(limit) : await query;
    const posts = (docs.length ? asView<PostView[]>(docs) : defaultPosts).map(safePost);
    const visiblePosts = locale ? posts.filter((post) => postHasLocale(post, locale)) : posts;
    return limit && locale ? visiblePosts.slice(0, limit) : visiblePosts;
  } catch {
    const visiblePosts = (locale ? defaultPosts.filter((post) => postHasLocale(post, locale)) : defaultPosts).map(safePost);
    return limit ? visiblePosts.slice(0, limit) : visiblePosts;
  }
}

export async function getAllPosts() {
  noStore();
  await connectMongo();
  await ensureDefaultPosts();
  return asView<PostView[]>(await Post.find().sort({ createdAt: -1 }).lean()).map(safePost);
}

export async function getPostBySlug(locale: Locale, slug: string): Promise<PostView | null> {
  noStore();
  try {
    await connectMongo();
    const doc = await Post.findOne({ [`slug.${locale}`]: slug, isPublished: true }).lean();
    const fallback = defaultPosts.find((item) => item.slug[locale] === slug);
    const post = doc ? safePost(asView<PostView>(doc)) : fallback ? safePost(fallback) : null;
    return post && postHasLocale(post, locale) ? post : null;
  } catch {
    const post = defaultPosts.find((item) => item.slug[locale] === slug);
    const safe = post ? safePost(post) : null;
    return safe && postHasLocale(safe, locale) ? safe : null;
  }
}

export async function getManagedContent(area?: ContentArea, onlyPublished = false, locale?: Locale): Promise<ManagedContentItemView[]> {
  noStore();
  const defaultItems = defaultManagedContent.filter((item) => {
    const inArea = !area || contentAreaConfig[area].types.includes(item.type as ManagedContentType);
    const visibleInLocale = !locale || managedContentHasLocale(item, locale);
    return inArea && visibleInLocale && (!onlyPublished || item.isPublished);
  });
  try {
    await connectMongo();
    if (!onlyPublished) await ensureDefaultManagedContent(area);
    const filter: Record<string, unknown> = {};
    if (area) filter.type = { $in: contentAreaConfig[area].types };
    if (onlyPublished) filter.isPublished = true;
    const docs = asView<ManagedContentItemView[]>(
      await ManagedContentItem.find(filter).sort({ publishedAt: -1, createdAt: -1 }).lean()
    );
    const visibleDocs = (locale ? docs.filter((item) => managedContentHasLocale(item, locale)) : docs).map(safeManagedContentItem);
    const docSlugs = new Set(visibleDocs.flatMap((item) => locales.map((locale) => item.slug?.[locale]).filter(Boolean)));
    const missingDefaults = defaultItems.filter((item) => !locales.some((locale) => docSlugs.has(item.slug[locale])));
    return [...visibleDocs, ...missingDefaults.map(safeManagedContentItem)];
  } catch {
    return defaultItems.map(safeManagedContentItem);
  }
}

export async function getManagedContentItem(id: string): Promise<ManagedContentItemView | null> {
  noStore();
  await connectMongo();
  const doc = await ManagedContentItem.findById(id).lean();
  return doc ? safeManagedContentItem(asView<ManagedContentItemView>(doc)) : null;
}

export async function getManagedContentBySlug(locale: Locale, slug: string): Promise<ManagedContentItemView | null> {
  noStore();
  const fallback = defaultManagedContent.find((item) => item.slug[locale] === slug);

  try {
    await connectMongo();
    const doc = await ManagedContentItem.findOne({ [`slug.${locale}`]: slug, isPublished: true }).lean();
    const item = doc ? safeManagedContentItem(asView<ManagedContentItemView>(doc)) : fallback ? safeManagedContentItem(fallback) : null;
    return item && managedContentHasLocale(item, locale) ? item : null;
  } catch {
    const item = fallback ? safeManagedContentItem(fallback) : null;
    return item && managedContentHasLocale(item, locale) ? item : null;
  }
}

export async function getPageContent(key: PageContentKey): Promise<PageContentView | null> {
  noStore();
  try {
    await connectMongo();
    const doc = await PageContent.findOne({ key }).lean();
    const page = doc && defaultPageContent[key]
      ? mergeWithLocalizedDefaults(defaultPageContent[key], asView<Partial<PageContentView>>(doc))
      : defaultPageContent[key] || null;
    return page ? safePageContent(page) : null;
  } catch {
    return defaultPageContent[key] ? safePageContent(defaultPageContent[key]) : null;
  }
}
