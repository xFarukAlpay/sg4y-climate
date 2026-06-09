import mongoose, { Schema } from "mongoose";

const localized = {
  tr: { type: String, default: "" },
  en: { type: String, default: "" },
  ro: { type: String, default: "" }
};

const PartnerProfileSchema = new Schema(
  {
    slug: { type: String, required: true, unique: true, index: true },
    name: { type: String, default: "" },
    role: localized,
    country: localized,
    description: localized,
    src: { type: String, default: "" },
    width: { type: Number, default: 180 },
    height: { type: Number, default: 90 },
    isProgramme: { type: Boolean, default: false },
    address: localized,
    homepage: { type: String, default: "" },
    coordinates: {
      lat: { type: Number, default: undefined },
      lng: { type: Number, default: undefined }
    },
    order: { type: Number, default: 0 }
  },
  { timestamps: true }
);

export const PartnerProfileModel =
  mongoose.models.PartnerProfile || mongoose.model("PartnerProfile", PartnerProfileSchema);
