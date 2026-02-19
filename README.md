# Safe Buy Pakistan - Full-Stack IMEI Checker

Production-ready starter for an **IMEI checker + stolen phone reporting** platform.

## Tech Stack
- **Frontend:** React + Vite (mobile-first, bilingual Urdu/English UI)
- **Backend:** Node.js + Express API
- **Database:** MongoDB (reported stolen IMEIs)
- **Captcha:** Google reCAPTCHA v3 verification on backend
- **Deployment:** Netlify (frontend) + Render (backend)

---

## Folder Structure

```bash
safe-buy/
├── frontend/
│   ├── public/
│   │   └── favicon.svg
│   ├── src/
│   │   ├── components/
│   │   │   ├── Footer.jsx
│   │   │   ├── Loader.jsx
│   │   │   └── Navbar.jsx
│   │   ├── pages/
│   │   │   ├── HomePage.jsx
│   │   │   ├── ReportStolenPage.jsx
│   │   │   └── StaticPage.jsx
│   │   ├── services/api.js
│   │   ├── styles/global.css
│   │   ├── App.jsx
│   │   ├── i18n.js
│   │   ├── main.jsx
│   │   └── utils.js
│   ├── .env.example
│   ├── index.html
│   ├── netlify.toml
│   ├── package.json
│   └── vite.config.js
├── backend/
│   ├── src/
│   │   ├── config/{db.js,env.js}
│   │   ├── controllers/imeiController.js
│   │   ├── middleware/errorHandler.js
│   │   ├── models/StolenReport.js
│   │   ├── routes/imeiRoutes.js
│   │   ├── utils/{recaptcha.js,validators.js}
│   │   ├── app.js
│   │   └── server.js
│   ├── .env.example
│   ├── package.json
│   └── render.yaml
└── README.md
```

---

## Core Features Implemented

- Home page IMEI check flow with loader and result states: **Safe / Stolen**.
- Report Stolen page with required fields and server-side persistence.
- Additional pages: About, How It Works, Terms, Privacy, Disclaimer.
- Common UI: Navbar, Footer, language switch (Urdu/English), favicon.
- Input validation on frontend and backend.
- API error handling and user-facing error messages.
- Express rate limiting and centralized error middleware.
- SEO basics via metadata in `index.html`.

---

## API Endpoints

### `POST /check-imei`
Request:
```json
{
  "imei": "123456789012345",
  "recaptchaToken": "token_from_client"
}
```
Response:
- `200`: `{ "status": "STOLEN", "message": "Warning: this IMEI is reported stolen." }`
- `200`: `{ "status": "SAFE", "message": "This IMEI appears safe to buy." }`
- `400/401`: validation or reCAPTCHA issue

### `POST /report-imei`
Request:
```json
{
  "imei": "123456789012345",
  "phoneModel": "Samsung Galaxy S23",
  "ownerName": "Ali Khan",
  "contactNumber": "+92-300-1234567",
  "description": "Lost near Liberty Market",
  "recaptchaToken": "token_from_client"
}
```
Response:
- `201`: report saved
- `409`: already reported

---

## Environment Variables Setup

### Frontend (`frontend/.env`)
Copy `frontend/.env.example`:

```bash
VITE_API_BASE_URL=https://your-render-service.onrender.com
VITE_RECAPTCHA_SITE_KEY=your_google_recaptcha_v3_site_key
```

### Backend (`backend/.env`)
Copy `backend/.env.example`:

```bash
PORT=5000
NODE_ENV=production
MONGODB_URI=mongodb+srv://<user>:<pass>@cluster.mongodb.net/safebuy
RECAPTCHA_SECRET_KEY=your_google_recaptcha_v3_secret_key
RECAPTCHA_EXPECTED_HOST=your-netlify-site.netlify.app
RECAPTCHA_MIN_SCORE=0.5
FRONTEND_ORIGIN=https://your-netlify-site.netlify.app
```

---

## reCAPTCHA v3 (Fixing 401 Errors Properly)

1. In Google reCAPTCHA admin, create **v3 keys** (not v2).
2. Add exact frontend domains:
   - `your-site.netlify.app`
   - custom domain if used.
3. Frontend uses site key with:
   - `https://www.google.com/recaptcha/api.js?render=SITE_KEY`
   - `grecaptcha.execute(siteKey, { action })`
4. Backend verifies token against `siteverify` endpoint using secret key.
5. Ensure `RECAPTCHA_EXPECTED_HOST` matches your deployed frontend host.

If any of these mismatch, Google may reject validation, producing 401 from your API.

---

## Local Development

```bash
# backend
cd backend
npm install
npm run dev

# frontend (new terminal)
cd frontend
npm install
npm run dev
```

---

## Deployment Steps

### Deploy Backend on Render
1. Push repo to GitHub.
2. Create a new **Web Service** in Render.
3. Set root directory to `backend`.
4. Build command: `npm install`
5. Start command: `npm start`
6. Add backend environment variables from `.env.example`.
7. Deploy and copy public URL.

### Deploy Frontend on Netlify
1. Create a new Netlify site from this repo.
2. Base directory: `frontend`
3. Build command: `npm run build`
4. Publish directory: `frontend/dist` (or `dist` if base dir is already frontend)
5. Add `VITE_API_BASE_URL` and `VITE_RECAPTCHA_SITE_KEY` variables.
6. Deploy.

---

## Production Hardening Checklist

- [ ] Add request logging (e.g., pino/morgan).
- [ ] Add automated tests (API + UI).
- [ ] Add moderation/admin review workflow for false reports.
- [ ] Add abuse prevention (IP + device fingerprint heuristics).
- [ ] Add monitoring and alerts (Render logs + uptime checks).

