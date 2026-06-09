import mongoose, { Schema } from "mongoose";

const localized = {
  tr: { type: String, default: "" },
  en: { type: String, default: "" },
  ro: { type: String, default: "" }
};

const SiteSettingsSchema = new Schema(
  {
    key: { type: String, default: "main", unique: true },
    resourcesTitle: localized,
    resourcesBody: localized,
    resourcesEmpty: localized,
    mediaTitle: localized,
    mediaBody: localized,
    mediaEmpty: localized,
    mediaGalleryOpenLabel: localized,
    mediaPhotosLabel: localized,
    mediaVideosLabel: localized,
    partnershipTitle: localized,
    partnershipBody: localized,
    partnershipPartnersTitle: localized,
    partnershipTeamTitle: localized,
    partnershipTeamBody: localized,
    projectTeamText: localized,
    partnershipProgrammeTitle: localized,
    newsletterEyebrow: localized,
    newsletterTitle: localized,
    newsletterBody: localized,
    newsletterSent: localized,
    newsletterError: localized,
    partnerAddressesEyebrow: localized,
    partnerAddressesTitle: localized,
    partnerAddressesBody: localized,
    partnerCoordinatesLabel: localized,
    partnerHomepageLabel: localized,
    mapZoomInLabel: localized,
    mapZoomOutLabel: localized,
    blogEyebrow: localized,
    blogTitle: localized,
    blogBody: localized,
    blogFeatured: localized,
    blogIndex: localized,
    blogFiltersText: localized,
    contactEyebrow: localized,
    contactSent: localized,
    contactError: localized,
    contactResponse: localized,
    contactStepsText: localized,
    footerProjectTitle: localized,
    footerMenuTitle: localized,
    footerCopyright: localized,
    heroVideo: { type: String, default: "/assets/video/iklim.mp4" },
    heroPoster: { type: String, default: "/assets/gallery/DSC09507.JPG" },
    headerLogo: { type: String, default: "/assets/partners/00-interreg-next.png" }
  },
  { timestamps: true }
);

export const SiteSettings =
  mongoose.models.SiteSettings || mongoose.model("SiteSettings", SiteSettingsSchema);
