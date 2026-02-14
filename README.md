# TheGrapevine.com (Legal Streaming Clone)

This is a legal streaming-style starter built with Next.js.

## Features right now

- Public homepage/catalog
- Search + genre filter
- Show detail pages with episode list + player
- Neon purple/pink/black theme
- Supabase-backed catalog (falls back to local sample data if env vars are missing)
- Admin page with magic-link login + create show/episode forms (`/admin`)

## 1) Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## 2) Connect Supabase

1. Create a Supabase project
2. In Supabase SQL Editor, run `supabase/schema.sql`
3. Then run `supabase/admin_lock.sql` (locks admin writes to donoso420@icloud.com)
4. Copy `.env.example` to `.env.local`
5. Fill values:

```env
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
```

6. Restart dev server (`npm run dev`)

If env vars are missing, app automatically uses local sample data.

## 3) Deploy

- Push this folder to GitHub
- Import repo into Vercel
- Add the same env vars in Vercel project settings
- Deploy

## Notes

- Only upload/use videos you own or are licensed to stream.
- Current schema enables public read. Add strict write policies before building admin CRUD.
