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

## Meeting booking

Public booking page: `/book-meeting` (alias `/booking`). Requests post to `/api/book-meeting`.

Without extra credentials, the API sends the meeting request to `hussainxwebsolutions@gmail.com` through the existing FormSubmit route and returns Google Calendar, Outlook, ICS, WhatsApp and email fallback links. The visitor sees a request-sent state; Hussain confirms the final meeting link.

Optional Vercel environment variables for full automation:

- `BOOKING_NOTIFICATION_EMAIL` - owner notification email.
- `RESEND_API_KEY` and `BOOKING_FROM_EMAIL` - send owner and visitor emails with an ICS attachment through Resend.
- `GOOGLE_CALENDAR_ID` plus either `GOOGLE_CALENDAR_ACCESS_TOKEN` or `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` and `GOOGLE_REFRESH_TOKEN` - create a Google Calendar event and invite the visitor.
- `BOOKING_CREATE_GOOGLE_MEET=true` - also request a Google Meet link when Calendar creation is configured.
- `GEMINI_API_KEY` - chatbot API key. Never commit API keys to the repository.
- `BOOKING_DRY_RUN=true` - local or preview testing only; validates and returns links without sending email or creating calendar events.
