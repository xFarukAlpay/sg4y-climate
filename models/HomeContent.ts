import mongoose, { Schema } from "mongoose";

const localized = {
  tr: { type: String, default: "" },
  en: { type: String, default: "" },
  ro: { type: String, default: "" }
};

const HomeContentSchema = new Schema(
  {
    key: { type: String, default: "main", unique: true },
    heroEyebrow: localized,
    heroTitle: localized,
    heroSubtitle: localized,
    projectIntroTitle: localized,
    projectIntroBody: localized,
    impactTitle: localized,
    galleryImages: [{ type: String }],
    contactCtaTitle: localized,
    contactCtaBody: localized
  },
  { timestamps: true }
);

export const HomeContentModel = mongoose.models.HomeContent || mongoose.model("HomeContent", HomeContentSchema);
