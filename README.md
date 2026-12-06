# Lords of Jawai

## Project structure

- `frontend/` — React and Vite website, static assets, and Vercel configuration.
- `backend/` — Express API, database models, admin tools, and backend configuration.

## Local development

Run the API in one terminal:

```sh
cd backend
npm install
# Copy .env.example to .env and fill in the backend secrets.
npm run dev
```

Run the website in another terminal:

```sh
cd frontend
npm install
# Copy .env.example to .env and set VITE_API_URL if needed.
npm run dev
```

The frontend uses `http://localhost:5000` for the API by default.

## Deployment

### Vercel frontend

- Set the Vercel project's **Root Directory** to `frontend`.
- Use the Vite framework preset, build command `npm run build`, and output directory `dist`.
- Set `VITE_API_URL` to the public HTTPS origin of the deployed backend.
- Set `VITE_SITE_URL` if the production website uses a custom domain; otherwise it defaults to `https://lordsofjawai.vercel.app`.

### Backend service

- Set the service's **Root Directory** to `backend`, install with `npm install`, and start with `npm start`.
- Configure `MONGO_URI`, a `JWT_SECRET` of at least 32 characters, and the other required values listed in `backend/.env.example`.
- Set `FRONTEND_URL=https://lordsofjawai.vercel.app` (or the custom website origin) so the API accepts website requests.
- To send an SMS when an admin confirms a booking, set `TWILIO_ACCOUNT_SID`, `TWILIO_AUTH_TOKEN`, and either `TWILIO_FROM_NUMBER` or `TWILIO_MESSAGING_SERVICE_SID` in the backend host's environment settings.
- To add the initial safari packages to the connected database, run `npm run seed:safaris` from `backend/`.
