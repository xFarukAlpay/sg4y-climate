# SG4Y-CLIMATE

Next.js + Tailwind web site for **Smart Governance for Youth Involvement in Climate Action**.

## Run

1. Install Node.js 20+.
2. Copy `.env.example` to `.env.local` and fill MongoDB, JWT and mail settings.
3. Install and run:

```bash
npm install
npm run seed
npm run dev
```

The public site opens at `/tr`, `/en`, and `/ro`. Admin is at `/admin`.

## Admin Bootstrap Alternative

If you cannot run the seed script, start the app and call:

```bash
curl -X POST http://localhost:3000/api/admin/bootstrap -H "x-setup-token: <ADMIN_SETUP_TOKEN>"
```

The endpoint creates the first admin from `ADMIN_EMAIL` and `ADMIN_PASSWORD` only when no user exists.
