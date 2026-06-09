export type HomeGalleryFrame = {
  url: string;
  key?: string;
  pos?: string;
};

export const defaultHomeGalleryFrames: HomeGalleryFrame[] = [
  { url: "/assets/gallery/DSC09507.JPG", key: "opening", pos: "50% 40%" },
  { url: "/assets/gallery/DSC09577.JPG", key: "dialogue", pos: "50% 42%" },
  { url: "/assets/gallery/DSC09581.JPG", key: "youth", pos: "48% 40%" },
  { url: "/assets/gallery/DSC09539.JPG", key: "roundtable", pos: "52% 42%" },
  { url: "/assets/gallery/DSC09967.JPG", key: "field", pos: "50% 35%" },
  { url: "/assets/gallery/DSC00005.JPG", key: "capture", pos: "52% 45%" },
  { url: "/assets/gallery/DSC00004.JPG" },
  { url: "/assets/gallery/DSC00012.JPG" },
  { url: "/assets/gallery/DSC09511.JPG" },
  { url: "/assets/gallery/DSC09513.JPG" },
  { url: "/assets/gallery/DSC09519.JPG" },
  { url: "/assets/gallery/DSC09522.JPG" },
  { url: "/assets/gallery/DSC09523.JPG" },
  { url: "/assets/gallery/DSC09531.JPG" },
  { url: "/assets/gallery/DSC09549.JPG" },
  { url: "/assets/gallery/DSC09554.JPG" },
  { url: "/assets/gallery/DSC09555.JPG" },
  { url: "/assets/gallery/DSC09573.JPG" },
  { url: "/assets/gallery/DSC09576.JPG" },
  { url: "/assets/gallery/DSC09578.JPG" },
  { url: "/assets/gallery/DSC09583.JPG" },
  { url: "/assets/gallery/DSC09585.JPG" }
];

export const defaultHomeGalleryImages = defaultHomeGalleryFrames.map((frame) => frame.url);

export function getHomeGalleryFrames(images: string[] = []): HomeGalleryFrame[] {
  const defaultFrameByUrl = new Map(defaultHomeGalleryFrames.map((frame) => [frame.url, frame]));
  const customFrames = images
    .map((url) => url.trim())
    .filter(Boolean)
    .map((url) => defaultFrameByUrl.get(url) || { url });

  return customFrames.length ? customFrames : defaultHomeGalleryFrames;
}
