import fs from "fs";
import path from "path";
import crypto from "crypto";
import { fileURLToPath } from "url";
import { defaultSettings, defaultContent } from "../shared/seed.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const DATA_DIR = process.env.DATA_DIR || path.join(__dirname, "data");
const DB_FILE = path.join(DATA_DIR, "db.json");

fs.mkdirSync(DATA_DIR, { recursive: true });

export const COLLECTIONS = ["articles", "podcasts", "videos", "audio", "events", "ministries"];

const newId = () => crypto.randomBytes(6).toString("hex");

function seed() {
  const db = {
    settings: structuredClone(defaultSettings),
    subscribers: [],
    messages: [],
  };
  for (const name of COLLECTIONS) {
    db[name] = (defaultContent[name] || []).map((item) => ({
      id: newId(),
      createdAt: new Date().toISOString(),
      ...item,
    }));
  }
  return db;
}

let db;
if (fs.existsSync(DB_FILE)) {
  db = JSON.parse(fs.readFileSync(DB_FILE, "utf8"));
  // make sure newly added collections exist after an upgrade
  for (const name of [...COLLECTIONS, "subscribers", "messages"]) db[name] ||= [];
  // fill in settings added in newer versions (theme, content …) without touching saved values
  db.settings = deepMerge(structuredClone(defaultSettings), db.settings || {});
} else {
  db = seed();
  fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2));
}

// every article needs a unique slug (used in its web address)
{
  const used = new Set();
  let changed = false;
  for (const a of db.articles) {
    if (!a.slug) {
      let slug = slugify(a.title);
      const base = slug;
      let n = 2;
      while (used.has(slug)) slug = `${base}-${n++}`;
      a.slug = slug;
      changed = true;
    }
    used.add(a.slug);
  }
  if (changed) fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2));
}

// Writes are queued so two requests can never corrupt the file.
let queue = Promise.resolve();
export function save() {
  queue = queue.then(
    () =>
      new Promise((resolve) => {
        const tmp = DB_FILE + ".tmp";
        fs.writeFile(tmp, JSON.stringify(db, null, 2), (err) => {
          if (err) console.error("Could not save database:", err);
          else fs.renameSync(tmp, DB_FILE);
          resolve();
        });
      })
  );
  return queue;
}

export const getDb = () => db;
export { newId };

export function slugify(text = "") {
  return (
    String(text)
      .toLowerCase()
      .normalize("NFKD")
      .replace(/[^\w\s-]/g, "")
      .trim()
      .replace(/[\s_-]+/g, "-")
      .replace(/^-+|-+$/g, "") || "item"
  );
}

// deep merge for settings (objects merge, arrays and primitives replace)
export function deepMerge(target, source) {
  if (Array.isArray(source) || typeof source !== "object" || source === null) return source;
  const out = { ...(target && typeof target === "object" ? target : {}) };
  for (const key of Object.keys(source)) {
    out[key] =
      source[key] && typeof source[key] === "object" && !Array.isArray(source[key])
        ? deepMerge(out[key], source[key])
        : source[key];
  }
  return out;
}
