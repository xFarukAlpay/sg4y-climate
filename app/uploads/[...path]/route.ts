import { readFile, stat } from "fs/promises";
import { basename, resolve, sep } from "path";
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const uploadRoot = resolve(process.cwd(), "public", "uploads");
const contentTypes: Record<string, string> = {
  avif: "image/avif",
  gif: "image/gif",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  png: "image/png",
  webp: "image/webp"
};

function safeUploadPath(segments: string[]) {
  if (!segments.length || segments.some((segment) => !segment || segment === "." || segment === ".." || /[\\/\0]/.test(segment))) {
    return null;
  }

  const filePath = resolve(uploadRoot, ...segments);
  if (filePath !== uploadRoot && filePath.startsWith(`${uploadRoot}${sep}`)) return filePath;
  return null;
}

function contentTypeFor(filePath: string) {
  const extension = filePath.split(".").pop()?.toLowerCase() || "";
  return contentTypes[extension] || "";
}

async function uploadResponse(segments: string[], includeBody: boolean) {
  const filePath = safeUploadPath(segments);
  if (!filePath) return new NextResponse("Not found", { status: 404 });

  try {
    const fileStat = await stat(filePath);
    if (!fileStat.isFile()) return new NextResponse("Not found", { status: 404 });
    const contentType = contentTypeFor(filePath);
    if (!contentType) return new NextResponse("Not found", { status: 404 });

    const headers = {
      "Cache-Control": "public, max-age=31536000, immutable",
      "Content-Disposition": `inline; filename="${basename(filePath).replace(/"/g, "")}"`,
      "Content-Length": String(fileStat.size),
      "Content-Type": contentType,
      "X-Content-Type-Options": "nosniff"
    };

    if (!includeBody) return new NextResponse(null, { headers });
    return new NextResponse(await readFile(filePath), { headers });
  } catch {
    return new NextResponse("Not found", { status: 404 });
  }
}

export async function GET(_: Request, { params }: { params: Promise<{ path: string[] }> }) {
  const { path } = await params;
  return uploadResponse(path, true);
}

export async function HEAD(_: Request, { params }: { params: Promise<{ path: string[] }> }) {
  const { path } = await params;
  return uploadResponse(path, false);
}
