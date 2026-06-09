import mongoose, { Schema } from "mongoose";

const localized = {
  tr: { type: String, default: "" },
  en: { type: String, default: "" },
  ro: { type: String, default: "" }
};

const PostSchema = new Schema(
  {
    title: localized,
    slug: localized,
    excerpt: localized,
    content: localized,
    seoTitle: localized,
    seoDescription: localized,
    image: { type: String, default: "/assets/hero-banner.png" },
    category: { type: String, default: "News" },
    tags: [{ type: String }],
    isPublished: { type: Boolean, default: false },
    publishedAt: { type: Date, default: Date.now }
  },
  { timestamps: true }
);

PostSchema.index({ "slug.tr": 1 });
PostSchema.index({ "slug.en": 1 });
PostSchema.index({ "slug.ro": 1 });

export const Post = mongoose.models.Post || mongoose.model("Post", PostSchema);
