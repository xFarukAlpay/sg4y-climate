import { isLocale } from "@/lib/i18n";
import type { Locale } from "@/lib/types";

const controlCharacters = /[\u0000-\u001f\u007f]/;
const maxUrlLength = 2048;
const localOrigin = "https://sg4y.local";

export function cleanSingleLine(value: unknown, maxLength = 500) {
  return String(value || "")
    .replace(/[\r\n\t]+/g, " ")
    .trim()
    .slice(0, maxLength);
}

export function safeLocale(value: unknown, fallback: Locale = "tr"): Locale {
  const candidate = String(value || "").trim();
  return isLocale(candidate) ? candidate : fallback;
}

export function sanitizeEmail(value: unknown) {
  const email = cleanSingleLine(value, 254).toLowerCase();
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? email : "";
}

export function sanitizeEmailList(value: unknown) {
  return Array.from(
    new Set(
      String(value || "")
        .split(/[,\s;]+/)
        .map((item) => sanitizeEmail(item))
        .filter(Boolean)
    )
  ).join(", ");
}

export function sanitizePhone(value: unknown) {
  return cleanSingleLine(value, 60).replace(/[^\d\s+().-]/g, "");
}

export function sanitizeFilename(value: unknown, fallback = "attachment") {
  const filename = cleanSingleLine(value, 120).replace(/[^\w .-]+/g, "_");
  return filename.replace(/^\.+/, "").trim() || fallback;
}

export function sanitizeLocalRedirectPath(value: unknown, fallback = "/tr") {
  const fallbackPath = fallback.startsWith("/") && !fallback.startsWith("//") ? fallback : "/tr";
  const raw = String(value || "").trim();

  if (
    !raw ||
    raw.length > maxUrlLength ||
    controlCharacters.test(raw) ||
    raw.includes("\\") ||
    !raw.startsWith("/") ||
    raw.startsWith("//")
  ) {
    return fallbackPath;
  }

  try {
    const url = new URL(raw, localOrigin);
    if (url.origin !== localOrigin) return fallbackPath;

    const segment = url.pathname.split("/").filter(Boolean)[0];
    if (!isLocale(segment)) return fallbackPath;

    return `${url.pathname}${url.search}${url.hash}`;
  } catch {
    return fallbackPath;
  }
}

export function appendQueryToLocalPath(path: unknown, key: string, value: string, fallback = "/tr") {
  const safePath = sanitizeLocalRedirectPath(path, fallback);
  const url = new URL(safePath, localOrigin);
  url.searchParams.set(key, value);
  return `${url.pathname}${url.search}${url.hash}`;
}

export function sanitizeHttpUrl(value: unknown, { allowRelative = true } = {}) {
  const raw = cleanSingleLine(value, maxUrlLength);
  if (!raw || controlCharacters.test(raw)) return "";

  if (allowRelative && raw.startsWith("/") && !raw.startsWith("//") && !raw.includes("\\")) {
    return raw;
  }

  try {
    const url = new URL(raw);
    return url.protocol === "http:" || url.protocol === "https:" ? url.toString() : "";
  } catch {
    return "";
  }
}

export function normalizeHttpUrl(value: unknown) {
  const raw = cleanSingleLine(value, maxUrlLength);
  if (!raw || raw.startsWith("/") || controlCharacters.test(raw)) return "";

  const candidate = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
  return sanitizeHttpUrl(candidate, { allowRelative: false });
}

export function sanitizeLinkUrl(value: unknown) {
  const raw = cleanSingleLine(value, maxUrlLength);
  if (!raw) return "";
  if (raw.startsWith("/") || /^https?:\/\//i.test(raw)) return sanitizeHttpUrl(raw);
  return normalizeHttpUrl(raw);
}

export function sanitizeLocalAssetPath(value: unknown, fallback = "") {
  const safe = sanitizeHttpUrl(value);
  if (!safe || !safe.startsWith("/")) return fallback;
  return safe.startsWith("/assets/") || safe.startsWith("/uploads/") ? safe : fallback;
}

export function sanitizeMediaSource(value: unknown, fallback = "") {
  const safe = sanitizeLinkUrl(value);
  if (!safe) return fallback;
  if (safe.startsWith("/")) return sanitizeLocalAssetPath(safe, fallback);
  return safe;
}
