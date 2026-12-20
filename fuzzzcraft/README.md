# FuzzzCraft
Next.js 14 + Prisma + SQLite (switchable to PostgreSQL) + optional Cloudinary.

## Run locally
1. Install Node.js 20+ from https://nodejs.org
2. `npm install`
3. `npm run setup`   (creates the database and adds 10 sample products)
4. `npm run dev`
5. Open http://localhost:3000  — admin: http://localhost:3000/admin/login

Admin login is set in `.env` (ADMIN_EMAIL / ADMIN_PASSWORD). Change them, and AUTH_SECRET, before going live.

## Production
- PostgreSQL: in `prisma/schema.prisma` set `provider = "postgresql"`, put your Postgres URL in DATABASE_URL, run `npx prisma db push`.
- Images: set CLOUDINARY_URL (cloudinary://KEY:SECRET@CLOUD_NAME). Without it, uploads go to `public/uploads` (local dev only).
- Set NEXT_PUBLIC_WHATSAPP_NUMBER (country code + number, no +).
