# Student Hisab

A responsive, installable PWA starter for student income, expense and savings tracking. The current release includes local IndexedDB persistence, offline transaction entry/edit/delete, dashboard calculations, savings goals, CSV export, JSON backup/restore, Bangla/English/Banglish preference, and Supabase schema scaffolding.

## Requirements
- Node.js 20.9+
- npm
- Optional: Supabase project for cloud services

## Run locally
```bash
npm install
cp .env.example .env.local
npm run dev
```
Open http://localhost:3000.

The app works locally without Supabase. Leave the Supabase variables empty until you configure a project.

## Production build
```bash
npm run build
npm start
```
Deploy to a Next.js-compatible host such as Vercel. Add the environment variables in the hosting dashboard.

## Supabase setup
1. Create a Supabase project.
2. Open SQL Editor and run `supabase/schema.sql`.
3. Copy the Project URL and anon/public key into `.env.local`.
4. Configure authentication providers and redirect URLs in Supabase Auth.
5. Keep Row Level Security enabled.

**Important:** Supabase tables and client initialization are included as scaffolding, but automatic multi-device synchronization, authentication screens, password recovery, scheduled backups, and conflict resolution are not yet implemented. Do not treat this starter as a production cloud-sync release until those flows and security policies have been implemented and tested. Never expose the Supabase service-role key in the browser.

## Offline and data safety
- Transactions and savings goals are stored in IndexedDB on the current browser/device.
- The PWA service worker caches the app shell; browser support and first-load behavior vary.
- Local-only data may be lost if browser storage is cleared, the browser profile is removed, or the device is reset.
- Download a JSON backup regularly. Data on another device is not automatically available until a secure cloud sync feature is completed.
- Backup restore merges records by ID; review imported data before relying on it.

## Install
- Android: open the deployed HTTPS site in Chrome → browser menu → Install app / Add to Home screen.
- iPhone/iPad: open the deployed HTTPS site in Safari → Share → Add to Home Screen.
- Desktop: use the install icon in a supported browser address bar.

## Included modules
- `app/page.tsx`: dashboard and main screens
- `lib/db.ts`: IndexedDB schema
- `lib/i18n.ts`: language dictionaries
- `lib/export.ts`: backup and CSV utilities
- `supabase/schema.sql`: initial RLS-protected database schema

## Known limitations in this starter
- No real account registration/login UI yet.
- Cloud sync is intentionally not active; the button explains the required setup.
- PDF and Excel export, category budgets, wallet transfers, scheduled backups, push notifications, and native app store packages remain future work.
- Test on target Android, iOS and desktop browsers before production deployment.

## Creator
Created & Developed By: Mazharul Islam  
© 2026 Mazharul Islam. All Rights Reserved.
