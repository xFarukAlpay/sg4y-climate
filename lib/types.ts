export type Locale = "tr" | "en" | "ro";

export type LocalizedText = Record<Locale, string>;

export type LocalizedPostFields = {
  title: LocalizedText;
  slug: LocalizedText;
  excerpt: LocalizedText;
  content: LocalizedText;
  seoTitle: LocalizedText;
  seoDescription: LocalizedText;
};

export type HomeContent = {
  heroEyebrow: LocalizedText;
  heroTitle: LocalizedText;
  heroSubtitle: LocalizedText;
  projectIntroTitle: LocalizedText;
  projectIntroBody: LocalizedText;
  impactTitle: LocalizedText;
  galleryImages: string[];
  contactCtaTitle: LocalizedText;
  contactCtaBody: LocalizedText;
};

export type ContactSettings = {
  address: LocalizedText;
  email: string;
  phone: string;
  facebook?: string;
  instagram?: string;
  linkedin?: string;
  youtube?: string;
  x?: string;
  mailTo?: string;
  mailHost?: string;
  mailPort?: string;
  mailUser?: string;
  mailPass?: string;
  mailFrom?: string;
};

export type ManagedContentItemView = {
  _id?: string;
  type: string;
  title: LocalizedText;
  slug: LocalizedText;
  excerpt: LocalizedText;
  content: LocalizedText;
  url?: string;
  fileUrl?: string;
  image?: string;
  galleryImages: string[];
  isPublished: boolean;
  publishedAt?: string | Date;
  createdAt?: string | Date;
};

export type PageContentView = {
  _id?: string;
  key: "campaign" | "policy-results";
  title: LocalizedText;
  slug: LocalizedText;
  excerpt: LocalizedText;
  content: LocalizedText;
  image?: string;
  isPublished: boolean;
  updatedAt?: string | Date;
};

export type NewsletterSubscriptionView = {
  _id?: string;
  email: string;
  name?: string;
  locale: Locale;
  createdAt?: string | Date;
};

export type PostView = LocalizedPostFields & {
  _id?: string;
  image: string;
  category: string;
  tags: string[];
  isPublished: boolean;
  publishedAt?: string | Date;
  createdAt?: string | Date;
};

export type ContactMessageView = {
  _id: string;
  name: string;
  email: string;
  phone?: string;
  institution?: string;
  message: string;
  locale: Locale;
  isRead: boolean;
  createdAt: string | Date;
};
