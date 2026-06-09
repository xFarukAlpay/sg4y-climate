import mongoose, { Schema } from "mongoose";

const localized = {
  tr: { type: String, default: "" },
  en: { type: String, default: "" },
  ro: { type: String, default: "" }
};

const PageContentSchema = new Schema(
  {
    key: { type: String, enum: ["campaign", "policy-results"], required: true, unique: true },
    title: localized,
    slug: localized,
    excerpt: localized,
    content: localized,
    image: { type: String, default: "" },
    isPublished: { type: Boolean, default: false }
  },
  { timestamps: true }
);

export const PageContent = mongoose.models.PageContent || mongoose.model("PageContent", PageContentSchema);
