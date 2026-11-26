import { useEffect, useState } from "react";
import { api } from "../api.js";
import { Emphasis, Lines, formatDate, img } from "../components/util.jsx";
import { useSettings } from "../context/SiteContext.jsx";
import { Field, GalleryField, MediaField, SelectField, TextArea, TextField, Toggle } from "./fields.jsx";

function useSettingsForm(pick) {
  const { settings, setSettings } = useSettings();
  const [draft, setDraft] = useState(() => structuredClone(pick(settings)));
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState(null);

  const flash = (message, type = "ok") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3500);
  };

  const save = async (payload) => {
    setSaving(true);
    try {
      const saved = await api.saveSettings(payload);
      setSettings((s) => ({ ...s, ...saved }));
      flash("Saved — the website is updated.");
    } catch (e) {
      flash(e.message, "error");
    } finally {
      setSaving(false);
    }
  };
  return { settings, draft, setDraft, save, saving, toast };
}

/* ---------------------------------------------------------------- pop-up */
export function PopupEditor() {
  const { draft, setDraft, save, saving, toast } = useSettingsForm((s) => s.popup);
  const { settings } = useSettings();
  const set = (k) => (v) => setDraft((d) => ({ ...d, [k]: v }));

  return (
    <div className="page">
      <div className="page__head">
        <div>
          <h1>Pop-up</h1>
          <p>The pop-up shown on every page of the website.</p>
        </div>
      </div>
      {toast && <div className={"toast toast--" + toast.type}>{toast.message}</div>}

      <div className="split">
        <form
          className="card editor"
          onSubmit={(e) => {
            e.preventDefault();
            save({ popup: { ...draft, delay: Number(draft.delay) || 0 } });
          }}
        >
          <div className="editor__grid">
            <Toggle label="Show the pop-up" checked={draft.enabled} onChange={set("enabled")} />
            <SelectField
              label="How often"
              value={draft.frequency}
              onChange={set("frequency")}
              options={[
                ["everyPage", "On every page the visitor opens"],
                ["session", "Once per visit (until they close the browser)"],
              ]}
            />
            <MediaField label="Image" kind="image" value={draft.image} onChange={set("image")} hint="Square works best (about 800×800). If empty, an orange text poster is shown." />
            <TextField label="Title" value={draft.title} onChange={set("title")} wide hint="Put *stars* around words you want in italics, e.g. You are *welcome* at Petra." />
            <TextArea label="Small text" rows={2} value={draft.subtitle} onChange={set("subtitle")} />
            <TextField label="Button text" value={draft.buttonText} onChange={set("buttonText")} hint="Leave empty to hide the button." />
            <TextField label="Button link" value={draft.buttonLink} onChange={set("buttonLink")} hint="/platforms or a full https:// link." />
            <TextField label="Delay (milliseconds)" type="number" value={draft.delay} onChange={set("delay")} hint="800 = just under a second after the page loads." />
          </div>
          <div className="editor__actions">
            <button className="btn btn--primary" disabled={saving}>
              {saving ? "Saving…" : "Save pop-up"}
            </button>
          </div>
        </form>

        <div className="card preview">
          <h2>Preview</h2>
          <div className="preview__stage">
            <div className="popup__panel" style={{ animation: "none", maxWidth: 640 }}>
              <span className="popup__close" style={{ pointerEvents: "none" }}>
                ×
              </span>
              <div className="popup__media">
                {draft.image ? (
                  <img src={img(draft.image)} alt="" />
                ) : (
                  <div className="popup__poster">
                    <span>{settings.siteName}</span>
                    <strong>{(draft.title || "").replace(/\*/g, "")}</strong>
                  </div>
                )}
              </div>
              <div className="popup__body">
                <h2 className="popup__title">
                  <Emphasis text={draft.title} />
                </h2>
                {draft.subtitle && <p className="popup__sub">{draft.subtitle}</p>}
                {draft.buttonText && <span className="popup__btn">{draft.buttonText}</span>}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ site */
export function SiteEditor() {
  const { draft, setDraft, save, saving, toast } = useSettingsForm((s) => ({
    siteName: s.siteName,
    logoUrl: s.logoUrl,
    images: s.images,
  }));
  const setTop = (k) => (v) => setDraft((d) => ({ ...d, [k]: v }));
  const setImg = (k) => (v) => setDraft((d) => ({ ...d, images: { ...d.images, [k]: v } }));

  return (
    <div className="page">
      <div className="page__head">
        <div>
          <h1>Logo &amp; site name</h1>
          <p>Hero photos, page texts and buttons are edited in Developer → Page content.</p>
        </div>
        <button className="btn btn--primary" disabled={saving} onClick={() => save(draft)}>
          {saving ? "Saving…" : "Save all changes"}
        </button>
      </div>
      {toast && <div className={"toast toast--" + toast.type}>{toast.message}</div>}
      <div className="card editor">
        <h2>General</h2>
        <div className="editor__grid">
          <TextField label="Site name" value={draft.siteName} onChange={setTop("siteName")} hint="Used in the browser tab and in search results." />
          <MediaField label="Logo image (optional)" kind="image" value={draft.logoUrl} onChange={setTop("logoUrl")} hint="Replaces the “Petra” word in the header. Use a white logo on a transparent background (PNG)." />
        </div>
      </div>
      <div className="card editor">
        <h2>Photo gallery (optional)</h2>
        <div className="editor__grid">
          <GalleryField label="Gallery" value={draft.images.gallery} onChange={setImg("gallery")} hint="Reserved for photo strips you may add later." />
        </div>
      </div>
    </div>
  );
}

/* ----------------------------------------------------------------- inbox */
export function Inbox() {
  const [data, setData] = useState({ subscribers: [], messages: [] });
  const [error, setError] = useState("");
  const load = () => api.inbox().then(setData).catch((e) => setError(e.message));
  useEffect(() => {
    load();
  }, []);

  const del = async (kind, id) => {
    if (!window.confirm("Delete this entry?")) return;
    await api.removeInbox(kind, id);
    load();
  };

  const exportCsv = () => {
    const rows = [["First name", "Email", "Date"], ...data.subscribers.map((s) => [s.firstName, s.email, s.createdAt])];
    const csv = rows.map((r) => r.map((c) => `"${String(c ?? "").replace(/"/g, '""')}"`).join(",")).join("\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    a.download = "subscribers.csv";
    a.click();
  };

  return (
    <div className="page">
      <div className="page__head">
        <div>
          <h1>Subscribers &amp; messages</h1>
          <p>Everything visitors send through the website.</p>
        </div>
        <button className="btn" onClick={exportCsv} disabled={!data.subscribers.length}>
          Export subscribers (CSV)
        </button>
      </div>
      {error && <div className="toast toast--error">{error}</div>}

      <div className="card list">
        <h2 className="list__title">Messages ({data.messages.length})</h2>
        {!data.messages.length && <p className="list__empty">No messages yet.</p>}
        {data.messages.map((m) => (
          <div className="msg" key={m.id}>
            <div>
              <strong>{m.name}</strong> · <a href={`mailto:${m.email}`}>{m.email}</a> <small>{formatDate(m.createdAt)}</small>
              <p>{m.message}</p>
            </div>
            <button className="btn btn--small btn--danger" onClick={() => del("messages", m.id)}>
              Delete
            </button>
          </div>
        ))}
      </div>

      <div className="card list">
        <h2 className="list__title">Newsletter subscribers ({data.subscribers.length})</h2>
        {!data.subscribers.length && <p className="list__empty">No subscribers yet.</p>}
        {data.subscribers.map((s) => (
          <div className="list__row" key={s.id}>
            <div className="list__main">
              <strong>{s.firstName || "—"}</strong>
              <small>
                {s.email} · {formatDate(s.createdAt)}
              </small>
            </div>
            <button className="btn btn--small btn--danger" onClick={() => del("subscribers", s.id)}>
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
