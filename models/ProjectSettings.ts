import mongoose, { Schema } from "mongoose";

const localized = {
  tr: { type: String, default: "" },
  en: { type: String, default: "" },
  ro: { type: String, default: "" }
};

const ProjectSettingsSchema = new Schema(
  {
    key: { type: String, default: "main", unique: true },
    overviewTitle: localized,
    overviewBody: localized,
    objectivesTitle: localized,
    objectivesText: localized,
    timelineTitle: localized,
    timelineText: localized,
    programmeTitle: localized,
    programmeBody: localized,
    fundingText: localized,
    metricsText: localized,
    timelineSignalsText: localized,
    audienceText: localized,
    climateCurrentsText: localized,
    climateSignalEyebrow: localized,
    climateSignalBody: localized,
    climateSignalTagsText: localized,
    climateSignalSummary: localized,
    climateSignalCycleText: localized,
    manifesto: localized,
    manifestoLead: localized,
    manifestoBody: localized,
    manifestoPointsText: localized,
    processTitle: localized,
    processText: localized,
    partnersBody: localized,
    galleryTitle: localized,
    galleryBody: localized,
    blogTitle: localized
  },
  { timestamps: true }
);

export const ProjectSettings =
  mongoose.models.ProjectSettings || mongoose.model("ProjectSettings", ProjectSettingsSchema);
