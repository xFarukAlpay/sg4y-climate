import mongoose, { Schema } from "mongoose";

const NewsletterSubscriptionSchema = new Schema(
  {
    email: { type: String, required: true, lowercase: true, trim: true },
    name: { type: String, default: "" },
    locale: { type: String, enum: ["tr", "en", "ro"], default: "tr" }
  },
  { timestamps: true }
);

NewsletterSubscriptionSchema.index({ email: 1 }, { unique: true });

export const NewsletterSubscription =
  mongoose.models.NewsletterSubscription || mongoose.model("NewsletterSubscription", NewsletterSubscriptionSchema);
