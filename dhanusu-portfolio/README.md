# Dhanusu E – React Portfolio

This repository contains the standalone React frontend, built with Vite. Contact form submissions go to the configured Formspree endpoint; if the request fails, the visitor's email app opens as a fallback.

## Run locally

```powershell
cd .\frontend
npm install
npm run dev
```

Open the local URL shown in the terminal.

## Production

Run `npm run build` from `frontend/` and deploy the generated `frontend/dist/` folder to a static host such as Vercel or Netlify.
