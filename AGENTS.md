# SG4Y Climate / Nişantaşı

İhtiyaca göre yalnız `docs/agent/PROJECT_MAP.md`, `TASK_INDEX.md`, `VALIDATION.md` veya `DATA_FLOW.md` dosyasını aç; aramalarda proje `.rgignore` kurallarına uy.

Next.js App Router + TypeScript + MongoDB/Mongoose. Route'lar `app/`, UI `components`, mantık `lib`, modeller `models`, yönetim scriptleri `scripts`.

- Çok dilli sayfalar `app/[locale]` altında. Önce ilgili bileşen ve `lib/project-settings.ts` importlarını izle.
- Fotoğraf, logo, banner, Office belgesi, `.tools` ve logları topluca tarama.
- Doğrulama: `npx tsc --noEmit`, gerekirse `npm run build`. `next lint` scripti sürümde çalışmayabilir.
- Seed scriptini açık istek olmadan çalıştırma.
