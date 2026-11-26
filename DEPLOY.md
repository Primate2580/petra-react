# Deploying petramin.org on GoDaddy

This site is one Node.js (Express) app that serves the pages, the API, the admin and uploaded files,
so it needs **Node.js hosting**, not plain "website builder" or static hosting.

## Option A — GoDaddy Node.js Hosting (zip upload)
1. In your GoDaddy account open Web Hosting → Node.js Hosting → *Start / Create app*.
2. Upload this project as a **.zip without `node_modules`** (the zip you received already excludes it and includes the built `dist` folder).
3. If asked: build command `npm run build`, start command `npm start`, Node 22.
4. Add environment variables in the app's settings:
   - `ADMIN_PASSWORD` = a long password of your own (required — otherwise the default `admin123` is used)
   - `ADMIN_SECRET`  = any long random text
   - `DATA_DIR` = a folder that survives redeploys (see "Keeping your data" below)
5. Preview it first (free preview), then publish.
6. App settings → **Domain** → connect petramin.org. GoDaddy turns on SSL (https) for you.

## Option B — cPanel hosting ("Setup Node.js App")
1. Build locally: `npm install && npm run build`.
2. Upload everything except `node_modules` into a folder, e.g. `/home/USER/petra`.
3. cPanel → *Setup Node.js App* → Create application: Node 22, mode Production, application root `petra`,
   application URL `petramin.org`, startup file `server/index.js`.
4. Add the environment variables above, click *Run NPM Install*, then *Restart*.

## Option C — your own server (VPS)
`npm install && npm run build && npm start` behind nginx, kept alive with pm2.

## Keeping your data (important)
Everything you add in the admin (texts, events, ministries, messages) is saved in `db.json`, and every upload in `uploads/`,
both inside `DATA_DIR` (default `server/data`). If your host replaces the project folder on each deploy,
point `DATA_DIR` to a folder outside it. Also download a copy of the `data` folder now and then as a backup.
