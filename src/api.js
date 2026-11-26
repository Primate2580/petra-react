const BASE = (import.meta.env.VITE_API_URL || "").replace(/\/$/, "");
const TOKEN_KEY = "petra_admin_token";

export const getToken = () => {
  try { return localStorage.getItem(TOKEN_KEY) || ""; } catch { return ""; }
};
export const setToken = (t) => {
  try { t ? localStorage.setItem(TOKEN_KEY, t) : localStorage.removeItem(TOKEN_KEY); } catch { /* ignore */ }
};

/** Turns "/uploads/x.jpg" into a full URL when the API lives on another domain. */
export const assetUrl = (u) => (u && u.startsWith("/uploads") ? BASE + u : u || "");

async function request(path, { method = "GET", body, auth = false } = {}) {
  const headers = {};
  if (body !== undefined) headers["Content-Type"] = "application/json";
  if (auth || getToken()) headers.Authorization = `Bearer ${getToken()}`;
  let res;
  try {
    res = await fetch(`${BASE}/api${path}`, {
      method,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new Error("Cannot reach the server. Is the API running?");
  }
  const data = await res.json().catch(() => ({}));
  if (res.status === 401 && auth) window.dispatchEvent(new Event("petra-unauthorized"));
  if (!res.ok) {
    const err = new Error(data.error || `Request failed (${res.status})`);
    err.status = res.status;
    throw err;
  }
  return data;
}

export const api = {
  login: (password) => request("/auth/login", { method: "POST", body: { password } }),
  check: () => request("/auth/check", { auth: true }),
  settings: () => request("/settings"),
  replaceSetting: (section, value) => request(`/settings/${section}`, { method: "PUT", body: value, auth: true }),
  saveSettings: (s) => request("/settings", { method: "PUT", body: s, auth: true }),
  list: (c, all = false) => request(`/${c}${all ? "?all=1" : ""}`),
  get: (c, key) => request(`/${c}/${key}`),
  create: (c, item) => request(`/${c}`, { method: "POST", body: item, auth: true }),
  update: (c, id, item) => request(`/${c}/${id}`, { method: "PUT", body: item, auth: true }),
  remove: (c, id) => request(`/${c}/${id}`, { method: "DELETE", auth: true }),
  subscribe: (firstName, email) => request("/subscribe", { method: "POST", body: { firstName, email } }),
  contact: (data) => request("/contact", { method: "POST", body: data }),
  media: () => request("/media", { auth: true }),
  removeMedia: (name) => request(`/media/${encodeURIComponent(name)}`, { method: "DELETE", auth: true }),
  inbox: () => request("/admin/inbox", { auth: true }),
  removeInbox: (kind, id) => request(`/admin/${kind}/${id}`, { method: "DELETE", auth: true }),

  /** Upload a file with progress. Resolves to { url, name, type, size }. */
  upload(file, onProgress) {
    return new Promise((resolve, reject) => {
      const xhr = new XMLHttpRequest();
      xhr.open("POST", `${BASE}/api/upload`);
      xhr.setRequestHeader("Authorization", `Bearer ${getToken()}`);
      xhr.upload.onprogress = (e) => e.lengthComputable && onProgress?.(Math.round((e.loaded / e.total) * 100));
      xhr.onload = () => {
        let data = {};
        try { data = JSON.parse(xhr.responseText); } catch { /* ignore */ }
        xhr.status >= 200 && xhr.status < 300 ? resolve(data) : reject(new Error(data.error || "Upload failed."));
      };
      xhr.onerror = () => reject(new Error("Upload failed. Is the API running?"));
      const form = new FormData();
      form.append("file", file);
      xhr.send(form);
    });
  },
};
