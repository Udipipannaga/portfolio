
# Portfolio Creation

This is a code bundle for Portfolio Creation. The original project is available at https://www.figma.com/design/w5jolBrJsnKQ7Tcuqn6EaI/Portfolio-Creation.

## Frontend Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the Vite dev server:
   ```bash
   npm run dev
   ```

## Backend Setup (contact form emailer)

1. Install backend dependencies:
   ```bash
   cd server
   npm install
   ```
2. Copy `server/env.example` to `.env` (in the `server` folder) and fill in your email SMTP credentials.
   ```bash
   cp env.example .env
   ```
   PowerShell:
   ```powershell
   Copy-Item env.example .env
   ```
3. Start the backend in development mode:
   ```bash
   npm run dev
   ```

You can also start the backend directly from the repository root:
```bash
npm run server
```

### Environment Variables

`server/env.example` documents all available options. The key settings are:

- `CLIENT_ORIGIN` – URL of the frontend (defaults to `http://localhost:5173`).
- `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` – Full SMTP configuration (TLS/SSL optional via `SMTP_SECURE`).
- _OR_ `EMAIL_SERVICE`, `EMAIL_USER`, `EMAIL_PASS` – Nodemailer service shortcut (e.g. Gmail).
- `EMAIL_FROM` – Address that appears in the “From” field.
- `EMAIL_TO` – Destination email. Defaults to the SMTP/Email user when omitted.

### Frontend → Backend Connection

If the backend runs on a different origin, set the frontend environment variable in `.env` (or `.env.local`):
```
VITE_API_BASE_URL=http://localhost:5000
```

When deployed together, you can omit `VITE_API_BASE_URL` and the frontend will use a relative request to `/api/contact`.

## Running in Production

1. Build the frontend:
   ```bash
   npm run build
   ```
2. Deploy the build output in `dist/` and ensure the backend server is deployed with the correct SMTP configuration so that contact form submissions reach your email inbox.
  