import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useC, useCollection } from "../context/SiteContext.jsx";
import { Icon } from "./icons.jsx";
import { embedUrl, facebookEmbed, formatDate, img, youtubeThumb } from "./util.jsx";

export const thumbOf = (v) => (v.thumbnail ? img(v.thumbnail) : youtubeThumb(v.url)) || "/images/watch.jpg";

/** A video from YouTube/Vimeo (embedded) or an uploaded/direct file (<video>). */
export function VideoPlayer({ url, poster, autoPlay = false }) {
  const embed = embedUrl(url);
  if (embed) {
    return (
      <div className="rvideo">
        <iframe src={embed + (autoPlay ? (embed.includes("?") ? "&autoplay=1" : "?autoplay=1") : "")} title="Video" allow="accelerometer; autoplay; clipboard-write; encrypted-media; picture-in-picture" allowFullScreen />
      </div>
    );
  }
  return <video className="rvideo rvideo--file" src={img(url)} poster={img(poster)} controls autoPlay={autoPlay} playsInline preload="metadata" />;
}

export function VideoModal({ video, onClose }) {
  useEffect(() => {
    if (!video) return;
    document.body.classList.add("no-scroll");
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.classList.remove("no-scroll");
      window.removeEventListener("keydown", onKey);
    };
  }, [video, onClose]);
  if (!video) return null;
  return (
    <div className="vmodal" role="dialog" aria-modal="true" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="vmodal__box">
        <button type="button" className="vmodal__close" onClick={onClose} aria-label="Close video">×</button>
        <VideoPlayer url={video.url} poster={video.thumbnail} autoPlay />
        <h3>{video.title}</h3>
        {video.description && <p>{video.description}</p>}
        {/^https?:/.test(video.url || "") && (
          <p><a href={video.url} target="_blank" rel="noopener noreferrer" style={{ textDecoration: "underline" }}>Open on {/facebook|fb\./.test(video.url) ? "Facebook" : /youtu/.test(video.url) ? "YouTube" : "the original site"} ↗</a></p>
        )}
      </div>
    </div>
  );
}

/* ----------------------------------------- two rows, then "view all" */
function useColumns(ref) {
  const [cols, setCols] = useState(1);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const read = () => setCols(Math.max(1, getComputedStyle(el).gridTemplateColumns.split(" ").filter(Boolean).length));
    read();
    const ro = new ResizeObserver(read);
    ro.observe(el);
    return () => ro.disconnect();
  }, [ref]);
  return cols;
}

function CollapsibleGrid({ items, className, render, moreLabel, lessLabel, rows = 2 }) {
  const ref = useRef(null);
  const cols = useColumns(ref);
  const [open, setOpen] = useState(false);
  const limit = cols * rows;
  const shown = open ? items : items.slice(0, limit);
  return (
    <>
      <div className={className} ref={ref}>
        {shown.map(render)}
      </div>
      {items.length > limit && (
        <div className="more">
          <button type="button" className="btn btn--outline" onClick={() => setOpen((v) => !v)} aria-expanded={open}>
            {open ? lessLabel : `${moreLabel} (${items.length})`}
          </button>
        </div>
      )}
    </>
  );
}

function Empty({ show }) {
  const c = useC();
  return show ? <p className="wempty">{c("w.empty")}</p> : null;
}

/* ---------------------------------------------------------------- Videos */
export function VideosSection({ tone }) {
  const { items, loading } = useCollection("videos");
  const c = useC();
  const [active, setActive] = useState(null);
  const [cat, setCat] = useState("all");
  const isLive = (v) => v.category === "livestream";
  const hasLive = items.some(isLive);
  const list = cat === "all" ? items : items.filter((v) => (cat === "livestream" ? isLive(v) : !isLive(v)));
  return (
    <section className={"wsec" + (tone ? " wsec--" + tone : "")} id="videos">
      <div className="wsec__inner">
        <h2 className="wsec__heading">{c("ls.past")}</h2>
        {hasLive && (
          <div className="vchips">
            {[["all", c("ls.catAll")], ["sermon", c("ls.catSermon")], ["livestream", c("ls.catLive")]].map(([k, l]) => (
              <button key={k} type="button" className={cat === k ? "is-active" : ""} onClick={() => setCat(k)}>{l}</button>
            ))}
          </div>
        )}
        <Empty show={!loading && !list.length} />
        <CollapsibleGrid
          className="vgrid"
          items={list}
          moreLabel={c("w.moreVideos")}
          lessLabel={c("w.less")}
          render={(v) => (
            <button type="button" className="vcard" key={v.id} onClick={() => v.url && setActive(v)}>
              <span className="vcard__media">
                <img src={thumbOf(v)} alt="" loading="lazy" />
                <span className="vcard__play" aria-hidden="true">▶</span>
                {isLive(v) && <span className="vcard__tag">Livestream</span>}
              </span>
              <span className="vcard__title">{v.title}</span>
              {v.date && <small>{formatDate(v.date)}</small>}
            </button>
          )}
        />
      </div>
      <VideoModal video={active} onClose={() => setActive(null)} />
    </section>
  );
}

/* ------------------------------------------------------------ Livestream */
export function Livestream() {
  const c = useC();
  if (c("ls.show") === "off") return null;
  const status = c("ls.status");
  const source = c("ls.embed");
  const yt = c("ls.yt");
  const ch = String(c("ls.ytChannel") || "").trim();
  const fb = c("ls.fb");

  let src = null;
  if (source === "youtube") {
    const e = embedUrl(yt);
    src = e && !e.includes("facebook") ? `${e}?rel=0` : ch ? `https://www.youtube.com/embed/live_stream?channel=${encodeURIComponent(ch)}&rel=0` : null;
  } else if (source === "facebook" && fb) {
    src = facebookEmbed(fb);
  }

  const real = (u) => (u && u !== "#" ? u : "");
  const ytLink = real(c("ls.ytPage")) || real(yt) || (ch ? `https://www.youtube.com/channel/${ch}/live` : "") || real(c("social.youtube"));
  const fbLink = real(c("ls.fbPage")) || real(fb) || real(c("social.facebook"));
  const badge = { live: c("ls.badgeLive"), soon: c("ls.badgeSoon"), offline: c("ls.badgeOff") }[status] || c("ls.badgeOff");

  return (
    <section className="sec sec--ink ls" id="live">
      <div className="wrap ls__grid">
        <div className="ls__player">
          {src ? (
            <div className="rvideo">
              <iframe src={src} title="Livestream" allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
            </div>
          ) : (
            <div className="ls__poster">
              <Icon name="screen" size={64} stroke={1} />
              <p>{c("ls.offText")}</p>
            </div>
          )}
        </div>
        <div className="ls__info">
          <span className={`ls__badge ls__badge--${status}`}>{badge}</span>
          <h2>{c("ls.title")}</h2>
          <p>{c("ls.text")}</p>
          {c("ls.schedule") && (
            <p className="ls__when">
              <Icon name="clock" size={18} /> {c("ls.schedule")}
            </p>
          )}
          <div className="ls__btns">
            {ytLink && (
              <a className="btn btn--light" href={ytLink} target="_blank" rel="noopener noreferrer">
                {c("ls.btnYt")}
              </a>
            )}
            {fbLink && (
              <a className="btn btn--outline-light" href={fbLink} target="_blank" rel="noopener noreferrer">
                {c("ls.btnFb")}
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------- Audio */
export function AudioSection({ tone }) {
  const { items, loading } = useCollection("audio");
  const c = useC();
  return (
    <section className={"wsec" + (tone ? " wsec--" + tone : "")} id="audio">
      <div className="wsec__inner">
        <h2 className="wsec__heading">{c("w.audio")}</h2>
        <Empty show={!loading && !items.length} />
        <CollapsibleGrid
          className="audlist"
          items={items}
          moreLabel={c("w.moreAudio")}
          lessLabel={c("w.less")}
          render={(a) => (
            <div className="aud" key={a.id}>
              <div className="aud__cover">{a.cover ? <img src={img(a.cover)} alt="" loading="lazy" /> : <Icon name="music" size={30} />}</div>
              <div className="aud__body">
                <h3>{a.title}</h3>
                {a.date && <small>{formatDate(a.date)}</small>}
                {a.description && <p>{a.description}</p>}
                {a.audioUrl && <audio src={img(a.audioUrl)} controls preload="none" />}
              </div>
            </div>
          )}
        />
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- Podcast */
function PodcastTile({ p, i }) {
  const [playing, setPlaying] = useState(false);
  const links = (p.links || []).filter((l) => l.label);
  return (
    <div className="pod">
      <div className={"pod__tile pod__tile--" + (i % 4)}>
        {p.cover ? <img src={img(p.cover)} alt="" loading="lazy" /> : <strong>{p.title}</strong>}
        {p.audioUrl && (
          <button type="button" className="pod__play" onClick={() => setPlaying((v) => !v)} aria-label={playing ? "Hide player" : "Play episode"}>
            {playing ? "×" : "▶"}
          </button>
        )}
      </div>
      {playing && p.audioUrl && <audio className="pod__audio" src={img(p.audioUrl)} controls autoPlay />}
      <div className="pod__links">
        {links.map((l) => (
          <a key={l.label + l.url} href={l.url} target={l.url.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">{l.label}</a>
        ))}
        {!links.length && <span>{p.title}</span>}
      </div>
    </div>
  );
}

export function PodcastSection({ tone }) {
  const { items, loading } = useCollection("podcasts");
  const c = useC();
  return (
    <section className={"wsec" + (tone ? " wsec--" + tone : "")} id="podcast">
      <div className="wsec__inner">
        <h2 className="wsec__heading">{c("w.podcast")}</h2>
        <Empty show={!loading && !items.length} />
        <CollapsibleGrid className="pgrid" items={items} moreLabel={c("w.morePodcast")} lessLabel={c("w.less")} render={(p, i) => <PodcastTile p={p} i={i} key={p.id} />} />
      </div>
    </section>
  );
}

/* -------------------------------------------------------------- Articles */
export function ArticleCard({ a }) {
  return (
    <article className="acard">
      <Link to={`/articles/${a.slug || a.id}`} className="acard__media" tabIndex={-1} aria-hidden="true">
        {a.cover ? <img src={img(a.cover)} alt="" loading="lazy" /> : <span className="acard__blank">{a.title}</span>}
        {a.videoUrl && <span className="acard__badge">▶ Video</span>}
      </Link>
      <div className="acard__body">
        {a.date && <small>{formatDate(a.date)}</small>}
        <Link to={`/articles/${a.slug || a.id}`} className="acard__title">{a.title}</Link>
        {a.excerpt && <p>{a.excerpt}</p>}
      </div>
    </article>
  );
}

export function ArticlesSection({ tone }) {
  const { items, loading } = useCollection("articles");
  const c = useC();
  return (
    <section className={"wsec" + (tone ? " wsec--" + tone : "")} id="articles">
      <div className="wsec__inner">
        <h2 className="wsec__heading">{c("w.articles")}</h2>
        <Empty show={!loading && !items.length} />
        <CollapsibleGrid className="agrid" items={items} moreLabel={c("w.moreArticles")} lessLabel={c("w.less")} render={(a) => <ArticleCard a={a} key={a.id} />} />
      </div>
    </section>
  );
}
