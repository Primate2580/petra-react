import { useCallback, useEffect, useRef, useState } from "react";
import { api } from "../api.js";
import { img } from "../components/util.jsx";

const TYPES = [
  ["all", "Everything"],
  ["image", "Images"],
  ["video", "Videos"],
  ["audio", "Audio"],
];
const prettyName = (n) => n.replace(/^\d+-[0-9a-f]{6}-/, "");
const prettySize = (b) => (b > 1048576 ? (b / 1048576).toFixed(1) + " MB" : Math.max(1, Math.round(b / 1024)) + " KB");
const absolute = (u) => (u.startsWith("http") ? u : window.location.origin + u);

function useMedia() {
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const load = useCallback(async () => {
    try {
      setFiles(await api.media());
      setError("");
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, []);
  useEffect(() => {
    load();
  }, [load]);
  return { files, loading, error, load };
}

/** Upload several files, one after the other, with a progress text. */
function useUploader(onDone) {
  const [status, setStatus] = useState("");
  const [err, setErr] = useState("");
  const run = async (list) => {
    const arr = Array.from(list || []);
    setErr("");
    for (let i = 0; i < arr.length; i++) {
      try {
        setStatus(`Uploading ${i + 1} of ${arr.length}: ${arr[i].name} (0%)`);
        await api.upload(arr[i], (p) => setStatus(`Uploading ${i + 1} of ${arr.length}: ${arr[i].name} (${p}%)`));
      } catch (e) {
        setErr(`${arr[i].name}: ${e.message}`);
      }
    }
    setStatus("");
    onDone?.();
  };
  return { status, err, run };
}

function Thumb({ f }) {
  if (f.type === "image") return <img src={img(f.url)} alt="" loading="lazy" />;
  if (f.type === "video") return <video src={img(f.url) + "#t=0.5"} preload="metadata" muted />;
  return <div className="mlib__audio">♪</div>;
}

export default function MediaPage() {
  const { files, loading, error, load } = useMedia();
  const [type, setType] = useState("all");
  const [q, setQ] = useState("");
  const [copied, setCopied] = useState("");
  const input = useRef(null);
  const up = useUploader(load);

  const shown = files.filter((f) => (type === "all" || f.type === type) && prettyName(f.name).toLowerCase().includes(q.toLowerCase()));

  const copy = async (f) => {
    try {
      await navigator.clipboard.writeText(absolute(f.url));
      setCopied(f.name);
      setTimeout(() => setCopied(""), 1800);
    } catch {
      window.prompt("Copy this link:", absolute(f.url));
    }
  };
  const remove = async (f) => {
    if (!window.confirm(`Delete “${prettyName(f.name)}”? Pages that use it will show a broken image.`)) return;
    await api.removeMedia(f.name);
    load();
  };

  return (
    <div className="page">
      <div className="page__head">
        <div>
          <h1>Media library</h1>
          <p>Upload images, videos and audio once, keep them here, and pick them from any “Library” button in the admin.</p>
        </div>
        <button className="btn btn--primary" onClick={() => input.current?.click()} disabled={!!up.status}>
          + Upload files
        </button>
        <input ref={input} type="file" multiple hidden accept="image/*,video/*,audio/*" onChange={(e) => { up.run(e.target.files); e.target.value = ""; }} />
      </div>

      {up.status && <div className="toast toast--ok">{up.status}</div>}
      {up.err && <div className="toast toast--error">{up.err}</div>}
      {error && <div className="toast toast--error">{error}</div>}

      <div className="card mlib__bar">
        <div className="mlib__tabs">
          {TYPES.map(([k, l]) => (
            <button key={k} className={type === k ? "is-active" : ""} onClick={() => setType(k)}>
              {l}
            </button>
          ))}
        </div>
        <input className="ai" placeholder="Search by file name…" value={q} onChange={(e) => setQ(e.target.value)} />
      </div>

      <div className="mlib__grid">
        {loading && <p className="list__empty">Loading…</p>}
        {!loading && !shown.length && <p className="list__empty">No files yet. Click “Upload files” to add some.</p>}
        {shown.map((f) => (
          <div className="mlib__item" key={f.name}>
            <div className="mlib__thumb">
              <Thumb f={f} />
              <span className="mlib__badge">{f.type}</span>
            </div>
            <strong title={prettyName(f.name)}>{prettyName(f.name)}</strong>
            <small>{prettySize(f.size)} · {new Date(f.date).toLocaleDateString()}</small>
            <div className="mlib__actions">
              <button className="btn btn--small" onClick={() => copy(f)}>{copied === f.name ? "Copied ✓" : "Copy link"}</button>
              <a className="btn btn--small btn--ghost" href={img(f.url)} target="_blank" rel="noreferrer">Open</a>
              <button className="btn btn--small btn--danger" onClick={() => remove(f)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Pop-up used by every “Library” button: click a file to use it. */
export function MediaPicker({ kind = "image", onPick, onClose }) {
  const { files, loading, error, load } = useMedia();
  const input = useRef(null);
  const up = useUploader(load);
  const shown = files.filter((f) => f.type === kind);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="mpick" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="mpick__box">
        <div className="mpick__head">
          <h3>Choose from your library</h3>
          <div>
            <button type="button" className="btn btn--small" onClick={() => input.current?.click()} disabled={!!up.status}>
              Upload new
            </button>
            <button type="button" className="btn btn--small btn--ghost" onClick={onClose}>Close</button>
          </div>
          <input ref={input} type="file" multiple hidden accept={kind + "/*"} onChange={(e) => { up.run(e.target.files); e.target.value = ""; }} />
        </div>
        {up.status && <p className="af__hint">{up.status}</p>}
        {(error || up.err) && <p className="af__error">{error || up.err}</p>}
        <div className="mlib__grid mlib__grid--pick">
          {loading && <p className="list__empty">Loading…</p>}
          {!loading && !shown.length && <p className="list__empty">No {kind} files yet — click “Upload new”.</p>}
          {shown.map((f) => (
            <button type="button" className="mlib__item mlib__item--pick" key={f.name} onClick={() => onPick(f.url)}>
              <div className="mlib__thumb"><Thumb f={f} /></div>
              <strong>{prettyName(f.name)}</strong>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
