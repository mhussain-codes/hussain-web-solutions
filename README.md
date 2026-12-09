# Hussain Web Solutions — Portfolio & Engineering Platform

Modern, high-performance portfolio for **M. Hussain** (Web Developer, Shopify & WordPress Developer, AI AI Automation Developer).

## 🚀 Built With
- **Framework:** React 19 + Vite 8
- **Styling:** Tailwind CSS + Custom Cosmic Design System
- **Icons:** Lucide React
- **Routing:** React Router 7 (Single Page Application with SPA Rewrites)
- **Deployment:** Vercel & Netlify ready (`vercel.json` and `netlify.toml` included)
- **Control Panel:** Hidden, authenticated `/admin` portal with live local sync

## 📦 Scripts
- `npm run dev` — Start Vite development server
- `npm run build` — Build production bundle to `dist/`
- `npm run lint` — Fast linting via Oxlint
- `npm run preview` — Locally preview production build

## 🌐 Deployment on Vercel
1. Import repository into Vercel.
2. Framework Preset: **Vite** (auto-detected).
3. Root Directory: `./` (or `hussain-web-solutions` if parent directory is imported).
4. Build Command: `npm run build`
5. Output Directory: `dist`
6. Click **Deploy**.


## Portfolio assistant environment

Set `GEMINI_API_KEY` in the Vercel and Netlify project environment variables. Never commit API keys or admin passwords to this repository. If a key was previously committed, rotate it in Google AI Studio and update the hosting environment.


## Meeting booking

Public booking page: `/book-meeting` (alias `/booking`). Requests post to `/api/book-meeting`. Without extra credentials, the API sends the request to `hussainxwebsolutions@gmail.com` through the existing FormSubmit route and returns Google Calendar, Outlook, ICS, WhatsApp and email fallback links.

Optional Vercel environment variables: `BOOKING_NOTIFICATION_EMAIL`, `RESEND_API_KEY`, `BOOKING_FROM_EMAIL`, `GOOGLE_CALENDAR_ID`, `GOOGLE_CALENDAR_ACCESS_TOKEN` or `GOOGLE_CLIENT_ID` + `GOOGLE_CLIENT_SECRET` + `GOOGLE_REFRESH_TOKEN`, `BOOKING_CREATE_GOOGLE_MEET=true`, `GEMINI_API_KEY`, and `BOOKING_DRY_RUN=true` for testing only.
