import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useC, useCollection, useSettings } from "../context/SiteContext.jsx";
import { Arrow, Icon, Social } from "./icons.jsx";
import { SmartLink, img } from "./util.jsx";

export function Brand({ light = false, onClick }) {
  const { settings } = useSettings();
  const c = useC();
  return (
    <Link to="/" className={"brand" + (light ? " brand--light" : "")} aria-label={`${settings.siteName} home`} onClick={onClick}>
      {settings.logoUrl ? (
        <img src={img(settings.logoUrl)} alt={settings.siteName} className="brand__img" />
      ) : (
        <>
          <span className="brand__main">{c("brand.main")}</span>
          <span className="brand__sub">{c("brand.sub")}</span>
        </>
      )}
    </Link>
  );
}

/** Menu structure — top-level names come from the editable content. */
function useNav() {
  const c = useC();
  return [
    {
      key: "watch",
      label: c("nav.watch"),
      to: "/watch",
      kids: [
        ["Latest Message", "/watch"],
        ["Messages & Videos", "/watch#videos"],
        ["Audio", "/watch#audio"],
        ["Podcast", "/watch#podcast"],
        ["Articles", "/watch#articles"],
      ],
    },
    {
      key: "events",
      label: c("nav.events"),
      to: "/events",
      kids: [
        ["Upcoming Events", "/events#upcoming"],
        ["Weekly Gatherings", "/events#weekly"],
        ["Plan Your Visit", "/connect"],
      ],
    },
    {
      key: "ministries",
      label: c("nav.ministries"),
      to: "/ministries",
      kids: [
        [c("min.g.word"), "/ministries#word"],
        [c("min.g.reach"), "/ministries#reach"],
        [c("min.g.worship"), "/ministries#worship"],
        [c("min.g.families"), "/ministries#families"],
        [c("min.g.serve"), "/ministries#serve"],
      ],
    },
    {
      key: "who",
      label: c("nav.who"),
      to: "/about",
      kids: [
        ["Our Story", "/about#story"],
        ["Why Petra", "/about#name"],
        ["What We Believe", "/about#believe"],
        ["Leadership", "/about#leadership"],
        ["Membership", "/about#standard"],
      ],
    },
  ];
}

const PAGES = [
  ["Home", "/"],
  ["Watch", "/watch"],
  ["Events", "/events"],
  ["Ministries", "/ministries"],
  ["About Us", "/about"],
  ["Our Story", "/about#story"],
  ["What We Believe", "/about#believe"],
  ["Leadership", "/about#leadership"],
  ["Membership Standard", "/about#standard"],
  ["Plan Your Visit", "/connect"],
  ["Prayer Requests", "/connect#prayer"],
  ["Give", "/connect#give"],
];

function SearchPanel({ onGo }) {
  const c = useC();
  const [q, setQ] = useState("");
  const ref = useRef(null);
  const { items: ministries } = useCollection("ministries");
  const { items: events } = useCollection("events");
  const { items: videos } = useCollection("videos");
  const { items: articles } = useCollection("articles");
  useEffect(() => ref.current?.focus(), []);

  const index = useMemo(
    () => [
      ...PAGES.map(([t, to]) => ({ t, to, k: "Page" })),
      ...ministries.map((m) => ({ t: m.title, to: "/ministries", k: "Ministry" })),
      ...events.map((e) => ({ t: e.title.replace(/\n/g, " "), to: "/events", k: "Event" })),
      ...videos.map((v) => ({ t: v.title, to: "/watch#videos", k: "Message" })),
      ...articles.map((a) => ({ t: a.title, to: `/articles/${a.slug || a.id}`, k: "Article" })),
    ],
    [ministries, events, videos, articles]
  );
  const results = q.trim() ? index.filter((r) => r.t.toLowerCase().includes(q.trim().toLowerCase())).slice(0, 8) : [];

  return (
    <div className="msearch">
      <input ref={ref} value={q} onChange={(e) => setQ(e.target.value)} placeholder={c("nav.searchPh")} aria-label="Search the site" />
      {q.trim() && (
        <ul>
          {results.map((r) => (
            <li key={r.k + r.t + r.to}>
              <Link to={r.to} onClick={onGo}>
                <span>{r.t}</span>
                <small>{r.k}</small>
              </Link>
            </li>
          ))}
          {!results.length && <li className="msearch__none">No matches.</li>}
        </ul>
      )}
    </div>
  );
}

export default function Header() {
  const c = useC();
  const nav = useNav();
  const { pathname, hash } = useLocation();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [pill, setPill] = useState(false);
  const [active, setActive] = useState(null); // which top-level item is hovered / opened
  const [search, setSearch] = useState(false);

  useEffect(() => {
    const on = () => setPill(window.scrollY > 90);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    setOpen(false);
    setSearch(false);
  }, [pathname, hash]);

  useEffect(() => {
    document.body.classList.toggle("no-scroll", open);
    const onKey = (e) => e.key === "Escape" && (search ? setSearch(false) : setOpen(false));
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.classList.remove("no-scroll");
      window.removeEventListener("keydown", onKey);
    };
  }, [open, search]);

  const close = () => setOpen(false);
  const phrase = active ? c(`nav.phrase.${active}`) : c("nav.phrase.default");
  const quick = [1, 2, 3, 4].map((n) => ({ label: c(`nav.q${n}`), to: c(`nav.q${n}l`), icon: ["pray", "serve", "updates", "give"][n - 1] }));

  const openSearch = () => {
    setOpen(true);
    setSearch(true);
  };

  return (
    <>
      <header className={"hdr" + (pill ? " is-pill" : "")}>
        <div className="hdr__inner">
          <Brand />
          <div className="hdr__tools">
            <button type="button" className="hdr__icon" aria-label="Search" onClick={openSearch}>
              <Icon name="search" size={19} stroke={1.9} />
            </button>
            <button type="button" className="hdr__burger" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(true)}>
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

<div className={"mnu" + (open ? " is-open" : "")} inert={open ? undefined : ""} role="dialog" aria-label="Menu">        <div className="mnu__frame" aria-hidden="true" />
        <div className="mnu__inner">
          <div className="mnu__top">
            <Brand light onClick={close} />
            <nav className="mnu__nav" aria-label="Main" onMouseLeave={() => setActive(null)}>
              {nav.map((n) => (
                <div key={n.key} className={"mnu__item" + (active === n.key ? " is-active" : "")} onMouseEnter={() => setActive(n.key)} onFocus={() => setActive(n.key)}>
                  <Link to={n.to} className="mnu__link" tabIndex={open ? 0 : -1} onClick={close}>
                    {n.label}
                  </Link>
                  <ul className="mnu__sub">
                    {n.kids.map(([l, to]) => (
                      <li key={l}>
                        <Link to={to} tabIndex={open ? 0 : -1} onClick={close}>
                          {l}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </nav>
            <div className="mnu__tools">
              <button type="button" className="hdr__icon" aria-label="Search" onClick={() => setSearch((v) => !v)} tabIndex={open ? 0 : -1}>
                <Icon name="search" size={19} stroke={1.9} />
              </button>
              <button type="button" className="mnu__x" aria-label="Close menu" onClick={close} tabIndex={open ? 0 : -1}>
                <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
                  <path d="M2 2l14 14M16 2L2 16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
              </button>
            </div>
          </div>

          {search && open && <SearchPanel onGo={close} />}

          <div className="mnu__body">
            <div className="mnu__social">
              {["instagram", "facebook", "youtube"].map((k) => (
                <a key={k} href={c(`social.${k}`) || "#"} aria-label={k} target="_blank" rel="noopener noreferrer" tabIndex={open ? 0 : -1}>
                  {Social[k]}
                </a>
              ))}
            </div>

            <div className="mnu__phrase">
              <span className="mnu__rule" />
              <p key={phrase}>{phrase}</p>
              <SmartLink to={c("nav.ctal")} className="btn btn--solid" onClick={close} tabIndex={open ? 0 : -1}>
                {c("nav.cta")} <Arrow />
              </SmartLink>
            </div>

            <ul className="mnu__quick">
              {quick.map((q) => (
                <li key={q.label}>
                  <SmartLink to={q.to} onClick={close} tabIndex={open ? 0 : -1}>
                    <span>{q.label}</span>
                    <Icon name={q.icon} size={20} stroke={1.5} />
                  </SmartLink>
                </li>
              ))}
            </ul>

            {/* small screens: tap a heading to open its links */}
            <div className="mnu__mobile">
              {nav.map((n) => (
                <details key={n.key}>
                  <summary>{n.label}</summary>
                  <ul>
                    {n.kids.map(([l, to]) => (
                      <li key={l}>
                        <Link to={to} onClick={close} tabIndex={open ? 0 : -1}>
                          {l}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </details>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
