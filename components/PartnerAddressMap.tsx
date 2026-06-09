"use client";

import { type PointerEvent, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { ExternalLink, MapPin, Navigation } from "lucide-react";
import type { PartnerProfile } from "@/lib/partners";
import { normalizeHttpUrl } from "@/lib/security";
import type { SiteSettingsView } from "@/lib/site-settings";
import { Locale } from "@/lib/types";

const copy: Record<Locale, { eyebrow: string; title: string; body: string; coordinates: string; homepage: string; zoomIn: string; zoomOut: string }> = {
  tr: {
    eyebrow: "Partner adresleri",
    title: "Proje ortaklarının bölgesel konumları",
    body: "Harita, partner kurumların açık adreslerini gerçek harita üzerinde gösterir.",
    coordinates: "Koordinat",
    homepage: "Web sitesi",
    zoomIn: "Haritayı büyüt",
    zoomOut: "Haritayı küçült"
  },
  en: {
    eyebrow: "Partner addresses",
    title: "Regional locations of project partners",
    body: "The map shows partner addresses on a real map view.",
    coordinates: "Coordinate",
    homepage: "Homepage",
    zoomIn: "Zoom in",
    zoomOut: "Zoom out"
  },
  ro: {
    eyebrow: "Adresele partenerilor",
    title: "Localizarea regională a partenerilor",
    body: "Harta arată adresele partenerilor pe o hartă reală.",
    coordinates: "Coordonate",
    homepage: "Pagină web",
    zoomIn: "Mărește harta",
    zoomOut: "Micșorează harta"
  }
};

function mapHref(address: string) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
}

function homepageLinks(homepage?: string) {
  return String(homepage || "")
    .split(/\r?\n|;|,/)
    .map((item) => item.trim())
    .filter(Boolean);
}

const mapWidth = 920;
const mapHeight = 560;
const tileSize = 256;
const minZoom = 4;
const maxZoom = 8;
const defaultZoom = 5;

function lngLatToPixel(lat: number, lng: number, zoom: number) {
  const scale = tileSize * 2 ** zoom;
  const sinLat = Math.sin((lat * Math.PI) / 180);
  const x = ((lng + 180) / 360) * scale;
  const y = (0.5 - Math.log((1 + sinLat) / (1 - sinLat)) / (4 * Math.PI)) * scale;
  return { x, y };
}

function pixelToLngLat(x: number, y: number, zoom: number) {
  const scale = tileSize * 2 ** zoom;
  const clampedY = Math.min(scale - 1, Math.max(1, y));
  const lng = (x / scale) * 360 - 180;
  const n = Math.PI - (2 * Math.PI * clampedY) / scale;
  const lat = (180 / Math.PI) * Math.atan(0.5 * (Math.exp(n) - Math.exp(-n)));
  return { lat, lng };
}

function getInitialCenter(points: Array<{ lat: number; lng: number }>) {
  const projected = points.map((point) => lngLatToPixel(point.lat, point.lng, defaultZoom));
  const minX = Math.min(...projected.map((point) => point.x));
  const maxX = Math.max(...projected.map((point) => point.x));
  const minY = Math.min(...projected.map((point) => point.y));
  const maxY = Math.max(...projected.map((point) => point.y));
  return pixelToLngLat((minX + maxX) / 2, (minY + maxY) / 2, defaultZoom);
}

function getMapGeometry(center: { lat: number; lng: number }, zoom: number) {
  const centerPoint = lngLatToPixel(center.lat, center.lng, zoom);
  const centerX = centerPoint.x;
  const centerY = centerPoint.y;
  const startTileX = Math.floor((centerX - mapWidth / 2) / tileSize);
  const endTileX = Math.floor((centerX + mapWidth / 2) / tileSize);
  const startTileY = Math.floor((centerY - mapHeight / 2) / tileSize);
  const endTileY = Math.floor((centerY + mapHeight / 2) / tileSize);
  const tiles: Array<{ x: number; y: number; left: number; top: number; url: string }> = [];
  const worldTileCount = 2 ** zoom;

  for (let x = startTileX; x <= endTileX; x += 1) {
    for (let y = startTileY; y <= endTileY; y += 1) {
      if (y < 0 || y >= worldTileCount) continue;
      const wrappedX = ((x % worldTileCount) + worldTileCount) % worldTileCount;
      tiles.push({
        x,
        y,
        left: x * tileSize - centerX + mapWidth / 2,
        top: y * tileSize - centerY + mapHeight / 2,
        url: `https://tile.openstreetmap.org/${zoom}/${wrappedX}/${y}.png`
      });
    }
  }

  return {
    centerX,
    centerY,
    tiles,
    markerFor(lat: number, lng: number) {
      const projectedPoint = lngLatToPixel(lat, lng, zoom);
      return {
        x: projectedPoint.x - centerX + mapWidth / 2,
        y: projectedPoint.y - centerY + mapHeight / 2
      };
    }
  };
}

type DragState = {
  pointerId: number;
  startX: number;
  startY: number;
  centerX: number;
  centerY: number;
  moved: boolean;
};

function markerLabel(partnerName: string, markerX: number, markerY: number, align: "left" | "right") {
  const width = Math.min(230, partnerName.length * 7 + 24);
  const x = align === "left" ? markerX - width - 14 : markerX + 14;
  const textX = align === "left" ? x + 12 : markerX + 26;

  return {
    rectX: Math.max(8, x),
    textX: Math.max(20, textX),
    y: markerY - 30,
    width
  };
}

export function PartnerAddressMap({ locale, partners, site }: { locale: Locale; partners: PartnerProfile[]; site?: SiteSettingsView }) {
  const labels = {
    ...copy[locale],
    eyebrow: site?.partnerAddressesEyebrow[locale] || copy[locale].eyebrow,
    title: site?.partnerAddressesTitle[locale] || copy[locale].title,
    body: site?.partnerAddressesBody[locale] || copy[locale].body,
    coordinates: site?.partnerCoordinatesLabel[locale] || copy[locale].coordinates,
    homepage: site?.partnerHomepageLabel[locale] || copy[locale].homepage,
    zoomIn: site?.mapZoomInLabel[locale] || copy[locale].zoomIn,
    zoomOut: site?.mapZoomOutLabel[locale] || copy[locale].zoomOut
  };
  const locatedPartners = useMemo(() => partners.filter((partner) => partner.coordinates && partner.address), [partners]);
  const partnerCoordinates = useMemo(() => locatedPartners.map((partner) => partner.coordinates!), [locatedPartners]);
  const [zoom, setZoom] = useState(defaultZoom);
  const [center, setCenter] = useState(() => (partnerCoordinates.length ? getInitialCenter(partnerCoordinates) : { lat: 42, lng: 30 }));
  const [selectedSlug, setSelectedSlug] = useState(() => locatedPartners[0]?.slug || "");
  const dragState = useRef<DragState | null>(null);
  const suppressClick = useRef(false);
  const map = useMemo(() => getMapGeometry(center, zoom), [center, zoom]);

  if (!locatedPartners.length) return null;

  const selectedPartner = locatedPartners.find((partner) => partner.slug === selectedSlug) || locatedPartners[0]!;
  const selectedHomepageLinks = homepageLinks(selectedPartner.homepage);

  const updateZoom = (nextZoom: number) => setZoom(Math.min(maxZoom, Math.max(minZoom, nextZoom)));

  const handlePointerDown = (event: PointerEvent<SVGSVGElement>) => {
    suppressClick.current = false;
    const centerPoint = lngLatToPixel(center.lat, center.lng, zoom);
    dragState.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      centerX: centerPoint.x,
      centerY: centerPoint.y,
      moved: false
    };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event: PointerEvent<SVGSVGElement>) => {
    const drag = dragState.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    const deltaX = event.clientX - drag.startX;
    const deltaY = event.clientY - drag.startY;
    if (Math.abs(deltaX) + Math.abs(deltaY) > 3) drag.moved = true;
    setCenter(pixelToLngLat(drag.centerX - deltaX, drag.centerY - deltaY, zoom));
  };

  const handlePointerUp = (event: PointerEvent<SVGSVGElement>) => {
    const drag = dragState.current;
    if (drag?.pointerId === event.pointerId) {
      suppressClick.current = drag.moved;
      dragState.current = null;
    }
  };

  const focusPartner = (partner: PartnerProfile) => {
    if (suppressClick.current) {
      suppressClick.current = false;
      return;
    }
    if (!partner.coordinates) return;
    setSelectedSlug(partner.slug);
    setCenter(partner.coordinates);
    setZoom((current) => Math.max(7, current));
  };

  return (
    <section id="partner-addresses" className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-8">
        <div className="grid gap-5 lg:grid-cols-[0.72fr_1.28fr] lg:items-end">
          <div>
            <p className="text-xs font-extrabold uppercase text-sky">{labels.eyebrow}</p>
            <h2 className="mt-4 text-balance text-3xl font-extrabold leading-tight text-ink sm:text-5xl">{labels.title}</h2>
          </div>
          <p className="max-w-3xl text-sm leading-7 text-ink/65 sm:text-base lg:justify-self-end">{labels.body}</p>
        </div>

        <div className="grid overflow-hidden bg-white shadow-[0_22px_90px_rgba(37,61,143,0.1)] ring-1 ring-ink/10 lg:grid-cols-[minmax(0,1fr)_360px]">
          <div className="relative min-h-[360px] bg-[#d7e5ea]">
            <div className="absolute left-3 top-3 z-10 grid overflow-hidden bg-white shadow-lg ring-1 ring-ink/10">
              <button
                type="button"
                onClick={() => updateZoom(zoom + 1)}
                className="grid h-10 w-10 place-items-center border-b border-ink/10 text-xl font-extrabold text-basin transition hover:bg-sky/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky"
                aria-label={labels.zoomIn}
              >
                +
              </button>
              <button
                type="button"
                onClick={() => updateZoom(zoom - 1)}
                className="grid h-10 w-10 place-items-center text-2xl font-extrabold text-basin transition hover:bg-sky/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky"
                aria-label={labels.zoomOut}
              >
                -
              </button>
            </div>

            <svg
              viewBox={`0 0 ${mapWidth} ${mapHeight}`}
              className="h-full min-h-[360px] w-full cursor-grab touch-none active:cursor-grabbing"
              role="group"
              aria-label={labels.title}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
            >
              <rect width={mapWidth} height={mapHeight} fill="#d7e5ea" />
              {map.tiles.map((tile) => (
                <image
                  key={`${tile.x}-${tile.y}`}
                  href={tile.url}
                  x={tile.left}
                  y={tile.top}
                  width={tileSize}
                  height={tileSize}
                  preserveAspectRatio="none"
                />
              ))}
              <rect width={mapWidth} height={mapHeight} fill="#10233a" opacity="0.08" />
              {locatedPartners.map((partner, index) => {
                const point = map.markerFor(partner.coordinates!.lat, partner.coordinates!.lng);
                const align = partner.slug === "tekirdag-metropolitan-municipality" ? "left" : "right";
                const label = markerLabel(partner.name, point.x, point.y, align);
                const isSelected = partner.slug === selectedPartner.slug;
                return (
                  <g
                    key={partner.slug}
                    className="cursor-pointer outline-none"
                    role="button"
                    tabIndex={0}
                    aria-label={partner.name}
                    onClick={() => focusPartner(partner)}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        focusPartner(partner);
                      }
                    }}
                  >
                    <circle cx={point.x} cy={point.y} r={isSelected ? 24 : 16} fill={isSelected ? "#8fc24a" : "#253d8f"} opacity={isSelected ? "0.22" : "0.14"} />
                    {isSelected ? <circle cx={point.x} cy={point.y} r={14} fill="none" stroke="#fff" strokeWidth="3" opacity="0.95" /> : null}
                    <g transform={`translate(${point.x} ${point.y}) scale(${isSelected ? 0.72 : 0.58})`}>
                      <path
                        d="M 0 21 C -17 -2, -11 -24, 0 -24 C 11 -24, 17 -2, 0 21 Z"
                        fill={isSelected || index === 0 ? "#8fc24a" : "#253d8f"}
                        stroke="#fff"
                        strokeWidth="4"
                      />
                      <circle cx="0" cy="-8" r="5" fill="#fff" />
                    </g>
                    <rect x={label.rectX} y={label.y} width={label.width} height="28" rx="0" fill={isSelected ? "#10233a" : "#fff"} opacity={isSelected ? "0.96" : "0.94"} />
                    <text x={label.textX} y={point.y - 11} fill={isSelected ? "#fff" : "#2c3e50"} fontSize="11" fontWeight="800">
                      {partner.name}
                    </text>
                  </g>
                );
              })}
            </svg>

            <a
              href="https://www.openstreetmap.org/copyright"
              target="_blank"
              rel="noreferrer"
              className="absolute bottom-2 right-2 bg-white/90 px-2 py-1 text-[10px] font-bold text-ink/70 transition hover:text-basin"
            >
              © OpenStreetMap contributors
            </a>
          </div>

          <aside className="grid content-between gap-6 bg-[#10233a] p-5 text-white sm:p-6">
            <div>
              <div className="flex items-center gap-4">
                <span className="grid h-20 w-20 shrink-0 place-items-center bg-white p-3 ring-1 ring-white/20">
                  <Image
                    src={selectedPartner.src}
                    alt={selectedPartner.name}
                    width={selectedPartner.width}
                    height={selectedPartner.height}
                    className="max-h-14 w-auto object-contain"
                  />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-extrabold uppercase text-sky">{selectedPartner.role[locale]} / {selectedPartner.country[locale]}</p>
                  <h3 className="mt-2 text-xl font-extrabold leading-tight">{selectedPartner.name}</h3>
                </div>
              </div>

              {selectedPartner.address?.[locale] ? (
                <a
                  href={mapHref(selectedPartner.address[locale])}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 flex items-start gap-3 border-t border-white/15 pt-5 text-sm font-bold leading-6 text-white/82 transition hover:text-white"
                >
                  <Navigation size={18} className="mt-1 shrink-0 text-sky" />
                  <span>{selectedPartner.address[locale]}</span>
                </a>
              ) : null}

              {selectedHomepageLinks.length ? (
                <div className="mt-4 grid gap-2">
                  <p className="text-[11px] font-extrabold uppercase text-white/50">{labels.homepage}</p>
                  {selectedHomepageLinks.map((homepage) => {
                    const href = normalizeHttpUrl(homepage);
                    if (!href) return null;

                    return (
                      <a
                        key={homepage}
                        href={href}
                        target="_blank"
                        rel="noreferrer"
                        className="flex min-w-0 items-center gap-2 text-sm font-extrabold leading-6 text-[#b9e882] transition hover:text-white"
                      >
                        <ExternalLink size={16} className="shrink-0" />
                        <span className="break-all">{href.replace(/^https?:\/\//, "")}</span>
                      </a>
                    );
                  })}
                </div>
              ) : null}
            </div>

            <p className="border-t border-white/15 pt-5 text-[11px] font-extrabold uppercase text-white/60">
              {labels.coordinates}: {selectedPartner.coordinates?.lat.toFixed(5)}, {selectedPartner.coordinates?.lng.toFixed(5)}
            </p>
          </aside>
        </div>

        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
          {locatedPartners.map((partner) => {
            const isSelected = partner.slug === selectedPartner.slug;
            return (
              <button
                key={partner.slug}
                type="button"
                onClick={() => focusPartner(partner)}
                aria-pressed={isSelected}
                className={[
                  "group grid min-h-28 grid-cols-[64px_1fr] items-center gap-4 bg-white p-4 text-left shadow-sm ring-1 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-sky",
                  isSelected ? "ring-basin shadow-[0_14px_45px_rgba(37,61,143,0.14)]" : "ring-ink/10 hover:-translate-y-0.5 hover:ring-basin/35"
                ].join(" ")}
              >
                <span className="grid h-16 w-16 place-items-center bg-white p-2 ring-1 ring-ink/10">
                  <Image src={partner.src} alt={partner.name} width={partner.width} height={partner.height} className="max-h-11 w-auto object-contain" />
                </span>
                <span className="min-w-0">
                  <span className="flex items-center gap-2 text-[11px] font-extrabold uppercase text-sky">
                    <MapPin size={14} className="shrink-0" />
                    <span className="truncate">{partner.country[locale]}</span>
                  </span>
                  <span className="mt-2 block text-base font-extrabold leading-tight text-ink">{partner.name}</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
