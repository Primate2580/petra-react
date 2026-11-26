import express from "express";
import multer from "multer";
import crypto from "crypto";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { COLLECTIONS, DATA_DIR, deepMerge, getDb, newId, save, slugify } from "./db.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = process.env.PORT || 5000;
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "admin123";
const SECRET =
  process.env.ADMIN_SECRET ||
  crypto.createHash("sha256").update("petra-ministries:" + ADMIN_PASSWORD).digest("hex");
const UPLOAD_DIR = process.env.UPLOAD_DIR || path.join(DATA_DIR, "uploads");
fs.mkdirSync(UPLOAD_DIR, { recursive: true });

if (!process.env.ADMIN_PASSWORD) {
  console.warn(
    "\n  ⚠  ADMIN_PASSWORD is not set. Using the default password 'admin123'.\n" +
      "     Create a .env file or set the variable before going live.\n"
  );
}

const app = express();
app.use(express.json({ limit: "2mb" }));
app.use(
  "/uploads",
  express.static(UPLOAD_DIR, { maxAge: "30d", setHeaders: (res) => res.set("X-Content-Type-Options", "nosniff") })
);

/* ------------------------------------------------------------------ auth */
const sign = (payload) => crypto.createHmac("sha256", SECRET).update(payload).digest("hex");
const makeToken = () => {
  const exp = Date.now() + 1000 * 60 * 60 * 24 * 7; // 7 days
  return `${exp}.${sign(String(exp))}`;
};
function validToken(token = "") {
  const [exp, sig] = token.split(".");
  if (!exp || !sig || Number(exp) < Date.now()) return false;
  const good = sign(exp);
  return sig.length === good.length && crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(good));
}
const getToken = (req) => (req.headers.authorization || "").replace(/^Bearer\s+/i, "");
const isAdmin = (req) => validToken(getToken(req));
const requireAdmin = (req, res, next) =>
  isAdmin(req) ? next() : res.status(401).json({ error: "Please sign in again." });

const attempts = new Map(); // ip -> {count, first}
app.post("/api/auth/login", (req, res) => {
  const ip = req.ip;
  const rec = attempts.get(ip) || { count: 0, first: Date.now() };
  if (Date.now() - rec.first > 10 * 60 * 1000) Object.assign(rec, { count: 0, first: Date.now() });
  if (rec.count >= 8) return res.status(429).json({ error: "Too many attempts. Try again in 10 minutes." });
  const given = Buffer.from(String(req.body?.password || ""));
  const real = Buffer.from(ADMIN_PASSWORD);
  const ok = given.length === real.length && crypto.timingSafeEqual(given, real);
  if (!ok) {
    rec.count++;
    attempts.set(ip, rec);
    return res.status(401).json({ error: "Wrong password." });
  }
  attempts.delete(ip);
  res.json({ token: makeToken() });
});
app.get("/api/auth/check", requireAdmin, (_req, res) => res.json({ ok: true }));

/* -------------------------------------------------------------- settings */
app.get("/api/settings", (_req, res) => res.json(getDb().settings));
app.put("/api/settings", requireAdmin, async (req, res) => {
  const db = getDb();
  db.settings = deepMerge(db.settings, req.body || {});
  await save();
  res.json(db.settings);
});

// content and theme are replaced as a whole so "reset to default" really removes a value
app.put("/api/settings/:section(content|theme)", requireAdmin, async (req, res) => {
  const db = getDb();
  const body = req.body && typeof req.body === "object" && !Array.isArray(req.body) ? req.body : {};
  db.settings[req.params.section] = body;
  await save();
  res.json(db.settings[req.params.section]);
});

/* ---------------------------------------------------------------- upload */
const ALLOWED = [
  /^image\/(jpeg|png|webp|gif|avif)$/,
  /^video\/(mp4|webm|quicktime|ogg)$/,
  /^audio\/(mpeg|mp3|mp4|x-m4a|m4a|aac|wav|x-wav|ogg|webm)$/,
];
const upload = multer({
  storage: multer.diskStorage({
    destination: UPLOAD_DIR,
    filename: (_req, file, cb) => {
      const ext = path.extname(file.originalname).toLowerCase().replace(/[^.\w]/g, "");
      const base = slugify(path.basename(file.originalname, path.extname(file.originalname))).slice(0, 40);
      cb(null, `${Date.now()}-${crypto.randomBytes(3).toString("hex")}-${base}${ext}`);
    },
  }),
  limits: { fileSize: 500 * 1024 * 1024 },
  fileFilter: (_req, file, cb) =>
    ALLOWED.some((re) => re.test(file.mimetype))
      ? cb(null, true)
      : cb(new Error("That file type is not allowed. Use an image, video or audio file.")),
});
app.post("/api/upload", requireAdmin, (req, res) => {
  upload.single("file")(req, res, (err) => {
    if (err) return res.status(400).json({ error: err.message });
    if (!req.file) return res.status(400).json({ error: "No file received." });
    res.json({
      url: `/uploads/${req.file.filename}`,
      name: req.file.originalname,
      type: req.file.mimetype.split("/")[0],
      size: req.file.size,
    });
  });
});

/* ---------------------------------------------------------- media library */
const kindOf = (f) => (/\.(jpe?g|png|webp|gif|avif)$/i.test(f) ? "image" : /\.(mp4|webm|mov|ogv)$/i.test(f) ? "video" : /\.(mp3|m4a|aac|wav|ogg|weba)$/i.test(f) ? "audio" : "other");
app.get("/api/media", requireAdmin, (_req, res) => {
  const files = fs
    .readdirSync(UPLOAD_DIR)
    .filter((f) => !f.startsWith("."))
    .map((f) => {
      const st = fs.statSync(path.join(UPLOAD_DIR, f));
      return { name: f, url: `/uploads/${f}`, type: kindOf(f), size: st.size, date: st.mtime.toISOString() };
    })
    .filter((f) => f.type !== "other")
    .sort((a, b) => b.date.localeCompare(a.date));
  res.json(files);
});
app.delete("/api/media/:name", requireAdmin, (req, res) => {
  const name = path.basename(req.params.name);
  const full = path.join(UPLOAD_DIR, name);
  if (!fs.existsSync(full)) return res.status(404).json({ error: "File not found." });
  fs.unlinkSync(full);
  res.json({ ok: true });
});

/* ------------------------------------------------- subscribe and contact */
const emailOk = (e) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e || "");
app.post("/api/subscribe", async (req, res) => {
  const { firstName = "", email = "" } = req.body || {};
  if (!emailOk(email)) return res.status(400).json({ error: "Please enter a valid email address." });
  const db = getDb();
  if (!db.subscribers.some((s) => s.email.toLowerCase() === email.toLowerCase())) {
    db.subscribers.unshift({
      id: newId(),
      firstName: String(firstName).slice(0, 80),
      email: String(email).slice(0, 200),
      createdAt: new Date().toISOString(),
    });
    await save();
  }
  res.json({ ok: true });
});
app.post("/api/contact", async (req, res) => {
  const { name = "", email = "", message = "" } = req.body || {};
  if (!name.trim() || !emailOk(email) || !message.trim())
    return res.status(400).json({ error: "Please fill in your name, a valid email and a message." });
  getDb().messages.unshift({
    id: newId(),
    name: name.slice(0, 120),
    email: email.slice(0, 200),
    message: message.slice(0, 5000),
    createdAt: new Date().toISOString(),
  });
  await save();
  res.json({ ok: true });
});

/* ----------------------------------------------------- admin-only inbox */
app.get("/api/admin/inbox", requireAdmin, (_req, res) => {
  const { subscribers, messages } = getDb();
  res.json({ subscribers, messages });
});
app.delete("/api/admin/:kind(subscribers|messages)/:id", requireAdmin, async (req, res) => {
  const db = getDb();
  db[req.params.kind] = db[req.params.kind].filter((x) => x.id !== req.params.id);
  await save();
  res.json({ ok: true });
});

/* ----------------------------------------------------------- collections */
const byDateDesc = (a, b) => String(b.date || b.createdAt).localeCompare(String(a.date || a.createdAt));
const byDateAsc = (a, b) => String(a.date || "9999").localeCompare(String(b.date || "9999"));

const byOrder = (a, b) => (Number(a.order) || 999) - (Number(b.order) || 999) || String(a.createdAt).localeCompare(String(b.createdAt));

function sortFor(name) {
  if (name === "ministries") return byOrder;
  return name === "events" ? byDateAsc : byDateDesc;
}

function clean(name, body, existing) {
  const item = { ...(existing || {}), ...body };
  delete item.id;
  delete item.createdAt;
  item.status = item.status === "draft" ? "draft" : "published";
  if (name === "articles") {
    const db = getDb();
    let slug = slugify(item.slug || item.title);
    const taken = (s) => db.articles.some((a) => a.slug === s && a.id !== existing?.id);
    let n = 2;
    const base = slug;
    while (taken(slug)) slug = `${base}-${n++}`;
    item.slug = slug;
  }
  return item;
}

const checkCollection = (req, res, next) =>
  COLLECTIONS.includes(req.params.collection) ? next() : res.status(404).json({ error: "Not found" });

app.get("/api/:collection", checkCollection, (req, res) => {
  const all = req.query.all && isAdmin(req);
  const list = getDb()[req.params.collection].filter((x) => all || x.status !== "draft");
  res.json([...list].sort(sortFor(req.params.collection)));
});

app.get("/api/:collection/:key", checkCollection, (req, res) => {
  const { collection, key } = req.params;
  const item = getDb()[collection].find((x) => x.id === key || x.slug === key);
  if (!item || (item.status === "draft" && !isAdmin(req))) return res.status(404).json({ error: "Not found" });
  res.json(item);
});

app.post("/api/:collection", requireAdmin, checkCollection, async (req, res) => {
  const { collection } = req.params;
  if (!String(req.body?.title || "").trim()) return res.status(400).json({ error: "A title is required." });
  const item = { id: newId(), createdAt: new Date().toISOString(), ...clean(collection, req.body) };
  getDb()[collection].unshift(item);
  await save();
  res.status(201).json(item);
});

app.put("/api/:collection/:id", requireAdmin, checkCollection, async (req, res) => {
  const { collection, id } = req.params;
  const list = getDb()[collection];
  const idx = list.findIndex((x) => x.id === id);
  if (idx < 0) return res.status(404).json({ error: "Not found" });
  if (!String(req.body?.title ?? list[idx].title).trim())
    return res.status(400).json({ error: "A title is required." });
  list[idx] = { ...list[idx], ...clean(collection, req.body, list[idx]), id, updatedAt: new Date().toISOString() };
  await save();
  res.json(list[idx]);
});

app.delete("/api/:collection/:id", requireAdmin, checkCollection, async (req, res) => {
  const db = getDb();
  db[req.params.collection] = db[req.params.collection].filter((x) => x.id !== req.params.id);
  await save();
  res.json({ ok: true });
});

/* ------------------------------------------- production: serve the site */
const DIST = path.join(__dirname, "..", "dist");
if (fs.existsSync(DIST)) {
  app.use(express.static(DIST));
  app.get(/^\/(?!api|uploads).*/, (_req, res) => res.sendFile(path.join(DIST, "index.html")));
}

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ error: "Something went wrong on the server." });
});

app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`));
