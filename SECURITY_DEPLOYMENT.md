# Security deployment notes

## Secrets and environment

- Keep real credentials in ignored `.env` files or the hosting provider's secret manager. Never put backend secrets in `VITE_*` variables; Vite embeds those values in public frontend assets.
- Use `backend/.env.example` as a key list only. Give the application a dedicated MongoDB database user and a random `JWT_SECRET` with at least 32 characters.
- Keep Twilio account credentials and the sender configuration in the backend host's secret manager. Never expose them in frontend `VITE_*` variables.
- If the API is behind one trusted reverse proxy, set `TRUST_PROXY=true`; otherwise leave it false. Set `FRONTEND_URL` to the exact frontend origin. Multiple allowed origins can be comma-separated.
- The Vercel project's **Root Directory** must be `frontend`. Set `VITE_API_URL` to the separately deployed backend's public HTTPS origin in Vercel, and set the backend's `FRONTEND_URL` to `https://lordsofjawai.vercel.app`. `VITE_SITE_URL` defaults to the public Vercel site URL; override it if you attach a custom domain. Preview deployments are marked `noindex` and excluded from the sitemap.
- In Vercel, enable **Automatically expose System Environment Variables** so the build can detect its production or preview URL.
- In production, use HTTPS for the frontend, API, MongoDB connection, and Cloudinary delivery.

## MongoDB

- In MongoDB Atlas, restrict the project IP access list to the backend host's outbound IPs. Avoid `0.0.0.0/0` for production.
- Use a database user limited to `readWrite` on the application database, not an Atlas project owner or cluster administrator.
- Keep the MongoDB connection string on the backend only. Enable database backups and use TLS-enabled Atlas connection strings.

## Admin and API

- Admin passwords should be unique and at least 12 characters. Login is rate-limited; admin APIs require a signed, expiring JWT and verify the current admin record and role in MongoDB.
- The browser keeps the admin JWT in `sessionStorage` for the current tab session. It is not a persistent `localStorage` token, but page JavaScript can still read it, so keep third-party scripts limited and review the frontend CSP before enforcing it.
- API rate limits currently use the built-in in-memory store. If the backend runs across multiple instances, use a shared rate-limit store so all instances enforce the same limits.
- Rotating `JWT_SECRET` invalidates existing admin sessions, so admins must sign in again.
- CORS only controls browser access; it is not authentication. Keep all admin authorization checks on the backend.
- `frontend/vercel.json` adds HSTS, `X-Content-Type-Options`, frame restrictions, and a report-only Content Security Policy for the frontend. Review CSP violation messages in browser developer tools after deployment before changing it to an enforcing policy. Helmet protects API responses; it does not configure headers on the separately hosted frontend.

## Cloudinary

- Keep `CLOUDINARY_API_SECRET` on the backend only. Uploads are authenticated server-side, restricted to JPG/WebP, limited to 2 MB, signature-checked from the file bytes, and rate-limited.
- Rotate Cloudinary keys if they are exposed. Restrict API keys and account access in the Cloudinary console.
