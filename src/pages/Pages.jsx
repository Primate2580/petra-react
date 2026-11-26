import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Hero from "../components/Hero.jsx";
import { Believe, Leadership, MissionVision, NameSection, Pastors, SideIndex, Standard, Story, VisitPanel } from "../components/AboutSections.jsx";
import { Excited, Experience, FamilyTiles, Involved, LatestMessage, RockFeature, ValuesCarousel, Welcome } from "../components/Sections.jsx";
import { ArticlesSection, AudioSection, Livestream, PodcastSection, VideoModal, VideoPlayer, VideosSection, thumbOf } from "../components/Watch.jsx";
import { Arrow, Chevron, Icon, Squiggle } from "../components/icons.jsx";
import { Rich, SmartLink, formatDate, img } from "../components/util.jsx";
import { api } from "../api.js";
import { defaultContent } from "../../shared/seed.js";
import { useC, useCollection, useSettings } from "../context/SiteContext.jsx";

const useTitle = (t) =>
  useEffect(() => {
    document.title = t;
  }, [t]);

/* ------------------------------------------------------------------ Home */
export function Home() {
  const { settings } = useSettings();
  useTitle(`${settings.siteName} — Built on the Rock`);
  return (
    <>
      <Hero p="home" />
      <Welcome />
      <Experience />
      <RockFeature />
      <ValuesCarousel />
      <FamilyTiles />
      <LatestMessage />
      <Excited />
      <Involved />
    </>
  );
}

/* ----------------------------------------------------------------- About */
export function About() {
  const { settings } = useSettings();
  useTitle(`About Us — ${settings.siteName}`);
  return (
    <>
      <Hero p="about" />
      <div className="about">
        <div className="about__main">
          <Story />
          <NameSection />
          <MissionVision />
          <Believe />
          <Leadership />
          <Pastors />
          <Standard />
          <VisitPanel />
        </div>
        <SideIndex />
      </div>
    </>
  );
}

/* ------------------------------------------------------------- Ministries */
const GROUPS = [
  ["word", "book", "navy"],
  ["reach", "globe", "teal"],
  ["worship", "music", "orange"],
  ["families", "users", "green"],
  ["serve", "shield", "gold"],
];

export function Ministries() {
  const { settings } = useSettings();
  const c = useC();
  const { items, loading } = useCollection("ministries");
  useTitle(`Ministries — ${settings.siteName}`);
  return (
    <>
      <Hero p="ministries" />
      <section className="sec sec--white mintro" id="directory">
        <div className="wrap">
          <Squiggle />
          <p className="eyebrow">{c("min.label")}</p>
          <h2 className="display">
            <Rich text={c("min.heading")} />
          </h2>
          <p className="lead">{c("min.text")}</p>
          <nav className="chips" aria-label="Ministry groups">
            {GROUPS.map(([g]) => (
              <a key={g} href={`#${g}`} onClick={(e) => { e.preventDefault(); document.getElementById(g)?.scrollIntoView({ behavior: "smooth" }); }}>
                {c(`min.g.${g}`)}
              </a>
            ))}
          </nav>
        </div>
      </section>

      {GROUPS.map(([g, icon, tone]) => {
        const list = items.filter((m) => m.group === g);
        if (!list.length && !loading) return null;
        return (
          <section className={`sec mgroup mgroup--${tone}`} id={g} key={g}>
            <div className="wrap">
              <header className="mgroup__head">
                <Icon name={icon} size={44} stroke={1.2} />
                <h2>{c(`min.g.${g}`)}</h2>
                <span>{list.length}</span>
              </header>
              <div className="mgrid">
                {list.map((m) => (
                  <article className={"mcard" + (m.image ? " has-img" : "")} key={m.id}>
                    {m.image && <img src={img(m.image)} alt="" loading="lazy" />}
                    <Icon name={m.icon} size={190} stroke={0.7} className="mcard__ghost" />
                    <div className="mcard__body">
                      <Icon name={m.icon} size={26} stroke={1.5} />
                      <h3>{m.title}</h3>
                      <p>{m.description}</p>
                      <SmartLink to={c("min.morel")} className="tlink tlink--sm">
                        {c("min.more")} <Chevron />
                      </SmartLink>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        );
      })}

      <section className="sec sec--white">
        <div className="wrap">
          <div className="vpanel">
            <Icon name="serve" size={40} stroke={1.3} />
            <h2>{c("mcta.heading")}</h2>
            <p>{c("mcta.text")}</p>
            <SmartLink to={c("mcta.btnl")} className="btn btn--light">
              {c("mcta.btn")} <Arrow />
            </SmartLink>
          </div>
        </div>
      </section>
    </>
  );
}

/* ---------------------------------------------------------------- Events */
function EventCard({ e, i }) {
  const c = useC();
  const d = e.date ? new Date(e.date + "T12:00:00") : null;
  const valid = d && !isNaN(d);
  return (
    <article className={"evt" + (i % 2 ? " evt--flip" : "")}>
      <div className="evt__media">
        {e.image ? <img src={img(e.image)} alt="" loading="lazy" /> : <div className="evt__blank"><Icon name="calendar" size={80} stroke={0.8} /></div>}
        {valid && (
          <span className="evt__date">
            <b>{d.getDate()}</b>
            {d.toLocaleDateString("en-US", { month: "short" })}
          </span>
        )}
      </div>
      <div className="evt__body">
        <p className="eyebrow">{valid ? formatDate(e.date) : e.when || c("evp.soon")}</p>
        <h3 style={{ whiteSpace: "pre-line" }}>{e.title}</h3>
        {e.place && (
          <p className="evt__place">
            <Icon name="pin" size={16} /> {e.place}
          </p>
        )}
        {e.description && <p>{e.description}</p>}
        {e.link && (
          <SmartLink to={e.link} className="btn btn--outline">
            {c("evp.btn")} <Arrow />
          </SmartLink>
        )}
      </div>
    </article>
  );
}

export function Events() {
  const { settings } = useSettings();
  const c = useC();
  const { items, loading } = useCollection("events");
  useTitle(`Events — ${settings.siteName}`);
  const today = new Date().toISOString().slice(0, 10);
  const upcoming = items.filter((e) => !e.date || e.date >= today);
  return (
    <>
      <Hero p="events" />
      <section className="sec sec--soft" id="weekly">
        <div className="wrap">
          <Squiggle />
          <p className="eyebrow">{c("wk.label")}</p>
          <h2 className="display">
            <Rich text={c("wk.heading")} />
          </h2>
          <p className="lead">{c("wk.intro")}</p>
          <div className="cols3">
            {[1, 2, 3].map((n) => (
              <article className="wk" key={n}>
                <Icon name={["home", "book", "users"][n - 1]} size={28} stroke={1.4} />
                <span className="wk__when">{c(`wk.${n}.w`)}</span>
                <h3>{c(`wk.${n}.t`)}</h3>
                <p>{c(`wk.${n}.d`)}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="sec sec--white" id="upcoming">
        <div className="wrap">
          <Squiggle />
          <p className="eyebrow">{c("evp.label")}</p>
          <h2 className="display">
            <Rich text={c("evp.heading")} />
          </h2>
          {!loading && !upcoming.length && <p className="lead">{c("evp.empty")}</p>}
          <div className="evts">
            {upcoming.map((e, i) => (
              <EventCard e={e} i={i} key={e.id} />
            ))}
          </div>
        </div>
      </section>

      <section className="sec sec--white" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <VisitPanel p="evv" />
        </div>
      </section>
    </>
  );
}

/* ----------------------------------------------------------------- Watch */
export function Watch() {
  const { settings } = useSettings();
  const c = useC();
  const { items: videos } = useCollection("videos");
  const [tab, setTab] = useState("all");
  const [open, setOpen] = useState(null);
  useTitle(`Watch — ${settings.siteName}`);

  useEffect(() => {
    const h = window.location.hash.slice(1);
    if (["live", "videos", "audio", "podcast", "articles"].includes(h)) setTab(h);
  }, []);

  const tabs = [
    ["all", c("w.tabAll")],
    ...(c("ls.show") === "off" ? [] : [["live", c("w.tabLive")]]),
    ["videos", c("w.tabVideos")],
    ["audio", c("w.tabAudio")],
    ["podcast", c("w.tabPodcast")],
    ["articles", c("w.tabArticles")],
  ];
  const show = (k) => tab === "all" || tab === k;
  const v = videos[0];
  return (
    <>
      <Hero p="watch" />
      {show("live") && <Livestream />}
      {tab === "all" && (
      <section className="sec sec--ink latest latest--page" id="latest">
        <div className="wrap">
          <h2 className="display display--sm" style={{ color: "#fff", marginBottom: 28 }}>{c("w.latest")}</h2>
          {v ? (
            <div className="latest__big">
              <div className="latest__player">
                {open ? <VideoPlayer url={v.url} poster={v.thumbnail} autoPlay /> : (
                  <button type="button" className="latest__thumb latest__thumb--big" onClick={() => setOpen(true)} aria-label={`Play ${v.title}`}>
                    <img src={thumbOf(v)} alt="" />
                    <span className="vcard__play" aria-hidden="true">▶</span>
                  </button>
                )}
              </div>
              <div>
                <h3>{v.title}</h3>
                {v.date && <small>{formatDate(v.date)}</small>}
                {v.description && <p>{v.description}</p>}
              </div>
            </div>
          ) : (
            <p className="wempty wempty--light">{c("lat.empty")}</p>
          )}
        </div>
      </section>
      )}

      <div className="wtabs">
        <div className="wtabs__inner" role="tablist">
          {tabs.map(([k, label]) => (
            <button key={k} role="tab" aria-selected={tab === k} className={tab === k ? "is-active" : ""} onClick={() => setTab(k)}>
              {label}
            </button>
          ))}
        </div>
      </div>

      {show("videos") && <VideosSection />}
      {show("audio") && <AudioSection tone="soft" />}
      {show("podcast") && <PodcastSection />}
      {show("articles") && <ArticlesSection tone="soft" />}
      
    </>
  );
}

/* --------------------------------------------------------- Article detail */
function RichText({ text = "" }) {
  const blocks = String(text).split(/\n{2,}/);
  return blocks.map((b, i) => {
    if (b.startsWith("## ")) return <h2 key={i}>{b.slice(3)}</h2>;
    const lines = b.split("\n");
    if (lines.every((l) => l.startsWith("- "))) return <ul key={i}>{lines.map((l, k) => <li key={k}>{l.slice(2)}</li>)}</ul>;
    return <p key={i}>{b}</p>;
  });
}

export function ArticleDetail() {
  const { slug } = useParams();
  const { settings } = useSettings();
  const [a, setA] = useState(undefined);
  useEffect(() => {
    setA(undefined);
    api
      .get("articles", slug)
      .then(setA)
      .catch(() => setA(defaultContent.articles.find((x, i) => `s${i}` === slug) || null));
  }, [slug]);
  useTitle(a ? `${a.title} — ${settings.siteName}` : settings.siteName);

  if (a === undefined) return <div className="page-state">Loading…</div>;
  if (a === null)
    return (
      <div className="page-state">
        <h1>Article not found</h1>
        <Link to="/watch#articles">← Back to articles</Link>
      </div>
    );
  return (
    <article className="art">
      <div className="art__inner">
        <Link to="/watch#articles" className="art__back">← All articles</Link>
        <h1 className="art__title">{a.title}</h1>
        <p className="art__meta">{settings.siteName}{a.date && <> · {formatDate(a.date)}</>}</p>
        {a.excerpt && <p className="art__lead">{a.excerpt}</p>}
        {a.cover && <img className="art__cover" src={img(a.cover)} alt="" />}
        {a.videoUrl && <div className="art__video"><VideoPlayer url={a.videoUrl} poster={a.cover} /></div>}
        <div className="art__body"><RichText text={a.body} /></div>
        {a.gallery?.length > 0 && <div className="art__gallery">{a.gallery.map((g, i) => <img key={i} src={img(g)} alt="" loading="lazy" />)}</div>}
      </div>
    </article>
  );
}

/* --------------------------------------------------------------- Connect */
export function Connect() {
  const { settings } = useSettings();
  const c = useC();
  useTitle(`Plan Your Visit — ${settings.siteName}`);
  const [form, setForm] = useState({ name: "", email: "", topic: "Prayer request", message: "" });
  const [state, setState] = useState({ status: "idle", message: "" });
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setState({ status: "loading", message: "" });
    try {
      await api.contact({ name: form.name, email: form.email, message: `[${form.topic}] ${form.message}` });
      setForm({ name: "", email: "", topic: form.topic, message: "" });
      setState({ status: "ok", message: c("contact.ok") });
    } catch (err) {
      setState({ status: "error", message: err.message });
    }
  };

  return (
    <>
      <Hero p="connect" />
      <section className="sec sec--white">
        <div className="wrap">
          <Squiggle />
          <p className="eyebrow">{c("cn.label")}</p>
          <h2 className="display"><Rich text={c("cn.heading")} /></h2>
          <p className="lead">{c("cn.text")}</p>
          <div className="cols3">
            {[["a", "pin"], ["b", "clock"], ["c", "mail"]].map(([k, ic]) => (
              <article className="wk" key={k}>
                <Icon name={ic} size={28} stroke={1.4} />
                <h3>{c(`cn.${k}.t`)}</h3>
                <p style={{ whiteSpace: "pre-line" }}>{c(`cn.${k}.d`)}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="sec sec--soft" id="prayer">
        <div className="wrap contact">
          <div>
            <Squiggle />
            <p className="eyebrow">{c("contact.label")}</p>
            <h2 className="display"><Rich text={c("contact.heading")} /></h2>
            <p className="lead">{c("contact.text")}</p>
          </div>
          <form onSubmit={submit} className="cform">
            <label>Name<input value={form.name} onChange={set("name")} required autoComplete="name" /></label>
            <label>Email<input type="email" value={form.email} onChange={set("email")} required autoComplete="email" /></label>
            <label>
              Topic
              <select value={form.topic} onChange={set("topic")}>
                <option>Prayer request</option>
                <option>Planning a visit</option>
                <option>Joining a ministry</option>
                <option>General question</option>
              </select>
            </label>
            <label>Message<textarea rows="5" value={form.message} onChange={set("message")} required /></label>
            <button type="submit" className="btn btn--solid" disabled={state.status === "loading"}>
              {state.status === "loading" ? "Sending…" : c("contact.btn")} <Arrow />
            </button>
            {state.message && <p className={"cform__msg cform__msg--" + state.status}>{state.message}</p>}
          </form>
        </div>
      </section>

      <section className="sec sec--white" id="give">
        <div className="wrap giving">
          <Icon name="give" size={44} stroke={1.2} />
          <p className="eyebrow">{c("give.label")}</p>
          <h2 className="display display--sm">{c("give.heading")}</h2>
          <p className="lead" style={{ whiteSpace: "pre-line" }}>{c("give.text")}</p>
          {c("give.btn") && (
            <SmartLink to={c("give.btnl")} className="btn btn--solid">
              {c("give.btn")} <Arrow />
            </SmartLink>
          )}
        </div>
      </section>
    </>
  );
}

export function NotFound() {
  useTitle("Page not found");
  return (
    <div className="page-state">
      <h1>Page not found</h1>
      <Link to="/">← Back home</Link>
    </div>
  );
}
