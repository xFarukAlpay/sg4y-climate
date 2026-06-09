import { randomUUID } from "crypto";
import { mkdir, writeFile } from "fs/promises";
import { join } from "path";

const uploadRoot = join(process.cwd(), "public", "uploads");
const maxImageSize = 10 * 1024 * 1024;

function isUploadedFile(value: FormDataEntryValue | null): value is File {
  return typeof File !== "undefined" && value instanceof File && value.size > 0;
}

function detectedImage(buffer: Buffer) {
  if (buffer.length >= 3 && buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) {
    return { extension: ".jpg", type: "image/jpeg" };
  }

  if (buffer.length >= 8 && buffer.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) {
    return { extension: ".png", type: "image/png" };
  }

  if (buffer.length >= 6 && (buffer.subarray(0, 6).toString("ascii") === "GIF87a" || buffer.subarray(0, 6).toString("ascii") === "GIF89a")) {
    return { extension: ".gif", type: "image/gif" };
  }

  if (buffer.length >= 12 && buffer.subarray(0, 4).toString("ascii") === "RIFF" && buffer.subarray(8, 12).toString("ascii") === "WEBP") {
    return { extension: ".webp", type: "image/webp" };
  }

  if (buffer.length >= 12 && buffer.subarray(4, 8).toString("ascii") === "ftyp") {
    const brand = buffer.subarray(8, 12).toString("ascii");
    if (brand === "avif" || brand === "avis") return { extension: ".avif", type: "image/avif" };
  }

  return null;
}

export async function saveImageUpload(value: FormDataEntryValue | null) {
  if (!isUploadedFile(value)) return "";
  if (value.size > maxImageSize) throw new Error("Görsel boyutu en fazla 10 MB olabilir.");

  const buffer = Buffer.from(await value.arrayBuffer());
  const image = detectedImage(buffer);
  if (!image) throw new Error("Yalnızca doğrulanmış JPG, PNG, WebP, GIF veya AVIF görsel yüklenebilir.");

  const month = new Date().toISOString().slice(0, 7);
  const uploadDir = join(uploadRoot, month);
  await mkdir(uploadDir, { recursive: true });

  const fileName = `${randomUUID()}${image.extension}`;
  const filePath = join(uploadDir, fileName);
  await writeFile(filePath, buffer);

  return `/uploads/${month}/${fileName}`;
}

export async function saveImageUploads(values: FormDataEntryValue[]) {
  const paths: string[] = [];
  for (const value of values) {
    const path = await saveImageUpload(value);
    if (path) paths.push(path);
  }
  return paths;
}
