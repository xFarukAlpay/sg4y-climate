import mongoose, { Schema } from "mongoose";

const ContactMessageSchema = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, default: "" },
    institution: { type: String, default: "" },
    message: { type: String, required: true },
    locale: { type: String, enum: ["tr", "en", "ro"], default: "tr" },
    isRead: { type: Boolean, default: false }
  },
  { timestamps: true }
);

export const ContactMessage = mongoose.models.ContactMessage || mongoose.model("ContactMessage", ContactMessageSchema);
