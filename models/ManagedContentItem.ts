import mongoose, { Schema } from "mongoose";
import { managedContentTypes } from "@/lib/managed-content";

const localized = {
  tr: { type: String, default: "" },
  en: { type: String, default: "" },
  ro: { type: String, default: "" }
};

const ManagedContentItemSchema = new Schema(
  {
    type: { type: String, enum: [...managedContentTypes], required: true, index: true },
    title: localized,
    slug: localized,
    excerpt: localized,
    content: localized,
    url: { type: String, default: "" },
    fileUrl: { type: String, default: "" },
    image: { type: String, default: "" },
    galleryImages: [{ type: String }],
    isPublished: { type: Boolean, default: false },
    publishedAt: { type: Date, default: Date.now }
  },
  { timestamps: true }
);

ManagedContentItemSchema.index({ type: 1, publishedAt: -1 });
ManagedContentItemSchema.index({ "slug.tr": 1 });
ManagedContentItemSchema.index({ "slug.en": 1 });
ManagedContentItemSchema.index({ "slug.ro": 1 });

export const ManagedContentItem =
  mongoose.models.ManagedContentItem || mongoose.model("ManagedContentItem", ManagedContentItemSchema);
