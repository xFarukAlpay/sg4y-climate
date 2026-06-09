import mongoose, { Schema } from "mongoose";

const localized = {
  tr: { type: String, default: "" },
  en: { type: String, default: "" },
  ro: { type: String, default: "" }
};

const ContactSettingsSchema = new Schema(
  {
    key: { type: String, default: "main", unique: true },
    address: localized,
    email: { type: String, default: "" },
    phone: { type: String, default: "" },
    facebook: { type: String, default: "" },
    instagram: { type: String, default: "" },
    linkedin: { type: String, default: "" },
    youtube: { type: String, default: "" },
    x: { type: String, default: "" },
    mailTo: { type: String, default: "" },
    mailHost: { type: String, default: "" },
    mailPort: { type: String, default: "" },
    mailUser: { type: String, default: "" },
    mailPass: { type: String, default: "" },
    mailFrom: { type: String, default: "" }
  },
  { timestamps: true }
);

export const ContactSettingsModel =
  mongoose.models.ContactSettings || mongoose.model("ContactSettings", ContactSettingsSchema);
