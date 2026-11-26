import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useC, useCollection } from "../context/SiteContext.jsx";
import { VALUE_ICONS } from "../../shared/content.js";
import { Arrow, Chevron, Icon, Squiggle } from "./icons.jsx";
import { Rich, SmartLink, formatDate, img } from "./util.jsx";
import { VideoModal, thumbOf } from "./Watch.jsx";

/* ------------------------------------------------ who we are (statement) */
export function Welcome() {
  const c = useC();
  return (
    <section className="sec sec--white welcome" id="welcome">
      <div className="wrap welcome__grid">
        <div>
          <Squiggle />
          <p className="eyebrow">{c("wel.label")}</p>
          <h2 className="display">
            <Rich text={c("wel.heading")} />
          </h2>
        </div>
        <div className="welcome__side">
          <p>{c("wel.text")}</p>
          <div className="row">
            <SmartLink to={c("wel.btnl")} className="btn btn--outline">
              {c("wel.btn")} <Arrow />
            </SmartLink>
            <SmartLink to={c("wel.btn2l")} className="tlink">
              {c("wel.btn2")} <Chevron />
            </SmartLink>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------- find your place (4 columns) */
export function Experience() {
  const c = useC();
  const icons = ["home", "screen", "users", "pray"];
  return (
    <section className="sec sec--soft" id="experience">
      <div className="wrap">
        <header className="sechead">
          <h2 className="display display--sm">{c("exp.heading")}</h2>
          <p>{c("exp.sub")}</p>
        </header>
        <div className="cols4">
          {[1, 2, 3, 4].map((n) => (
            <article className="col4" key={n}>
              <Icon name={icons[n - 1]} size={30} stroke={1.4} />
              <h3>{c(`exp.${n}.t`)}</h3>
              <p>{c(`exp.${n}.d`)}</p>
              <SmartLink to={c(`exp.${n}.l`)} className="tlink">
                {c(`exp.${n}.b`)} <Chevron />
              </SmartLink>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------- built on the Rock */
function RockArt() {
  return (
    <svg className="rockart" viewBox="0 0 520 340" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <text x="260" y="92" textAnchor="middle" className="rockart__word">ROCK</text>
      <path d="M10 300 C80 270 150 230 230 200 C300 175 360 190 420 210 C460 222 495 250 512 280" />
      <path d="M150 232 C180 160 250 130 300 150 C340 166 372 200 392 232" />
      <path d="M215 190 V150 L262 112 L309 150 V196" />
      <path d="M249 196 V166 H275 V196" />
      <path d="M262 112 V80 M250 94 H274" strokeWidth="2.2" />
      <circle cx="104" cy="248" r="9" /><path d="M104 257 v28 M90 268 h28 M96 316 l8 -31 8 31" />
      <circle cx="430" cy="236" r="9" /><path d="M430 245 v26 M417 255 h26 M423 298 l7 -27 7 27" />
      <path d="M60 322 h8 M120 326 h10 M330 316 h10 M470 306 h10" />
      <path d="M382 60 l4 12 12 4 -12 4 -4 12 -4 -12 -12 -4 12 -4z M96 120 l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3z" />
    </svg>
  );
}

export function RockFeature() {
  const c = useC();
  return (
    <section className="sec sec--white rock" id="rock">
      <div className="wrap rock__grid">
        <div className="rock__text">
          <Squiggle />
          <p className="eyebrow">{c("rock.label")}</p>
          <h2 className="display">
            <Rich text={c("rock.heading")} />
          </h2>
          <p>{c("rock.text")}</p>
          <p className="verse">{c("rock.verse")}</p>
          <SmartLink to={c("rock.btnl")} className="btn btn--outline">
            {c("rock.btn")} <Arrow />
          </SmartLink>
          <div>
            <SmartLink to={c("rock.btn2l")} className="tlink tlink--sm">
              {c("rock.btn2")} <Chevron />
            </SmartLink>
          </div>
        </div>
        <RockArt />
      </div>
    </section>
  );
}

/* ------------------------------------ what we're about (carousel) */
export function ValuesCarousel() {
  const c = useC();
  const track = useRef(null);
  const move = (dir) => track.current?.scrollBy({ left: dir * (track.current.firstChild?.offsetWidth + 20 || 320), behavior: "smooth" });
  const tones = ["navy", "teal", "orange", "green", "gold", "blue", "plum"];
  return (
    <section className="sec sec--navy values" id="values">
      <div className="wrap">
        <header className="sechead sechead--light">
          <h2 className="display display--sm">{c("hval.heading")}</h2>
          <p>{c("hval.sub")}</p>
        </header>
      </div>
      <div className="values__rail">
        <div className="values__track" ref={track}>
          {[1, 2, 3, 4, 5, 6, 7].map((n) => (
            <Link to="/about#believe" className={"vcardx vcardx--" + tones[n - 1]} key={n}>
              <span className="vcardx__n">0{n}</span>
              <Icon name={VALUE_ICONS[n - 1]} size={150} stroke={0.8} className="vcardx__ghost" />
              <Icon name={VALUE_ICONS[n - 1]} size={34} stroke={1.5} />
              <h3>{c(`bel.${n}.t`)}</h3>
              <p>{c(`bel.${n}.d`).replace(/^(.{0,120})(\s.*)?$/s, "$1").trim()}…</p>
            </Link>
          ))}
        </div>
      </div>
      <div className="wrap values__ctl">
        <SmartLink to="/about#believe" className="btn btn--light">
          {c("hval.btn")} <Arrow />
        </SmartLink>
        <div className="arrows">
          <button type="button" aria-label="Previous" onClick={() => move(-1)}><Chevron dir="left" size={14} /></button>
          <button type="button" aria-label="Next" onClick={() => move(1)}><Chevron size={14} /></button>
        </div>
      </div>
    </section>
  );
}

/* ----------------------------- a place for you and your family (tiles) */
export function FamilyTiles() {
  const c = useC();
  const { items: ministries } = useCollection("ministries");
  const pick = (title) => ministries.find((m) => m.title.toLowerCase().startsWith(title))?.image;
  const tiles = [
    { tone: "navy", big: true, icon: "child", image: pick("children") },
    { tone: "green", big: true, icon: "home", image: pick("couples") },
    { tone: "teal", icon: "star", image: pick("teenagers") },
    { tone: "dark", icon: "users", image: pick("women") },
    { tone: "orange", icon: "music", image: pick("music") },
  ];
  return (
    <section className="sec sec--dark" id="family">
      <div className="wrap">
        <header className="sechead sechead--light">
          <h2 className="display display--sm">{c("fam.heading")}</h2>
          <p>{c("fam.sub")}</p>
        </header>
        <div className="bento">
          {tiles.map((t, i) => (
            <article key={i} className={`tile tile--${t.tone}${t.big ? " tile--big" : ""}${t.image ? " has-img" : ""}`}>
              {t.image && <img src={img(t.image)} alt="" loading="lazy" />}
              <Icon name={t.icon} size={220} stroke={0.7} className="tile__ghost" />
              <div className="tile__body">
                <small>{c(`fam.${i + 1}.k`)}</small>
                <h3>{c(`fam.${i + 1}.t`)}</h3>
                <SmartLink to={c(`fam.${i + 1}.l`)} className="pillbtn">{c("fam.btn")}</SmartLink>
              </div>
            </article>
          ))}
        </div>
        <div className="center">
          <SmartLink to="/ministries" className="btn btn--light">
            {c("fam.all")} <Arrow />
          </SmartLink>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------ watch the latest message */
export function LatestMessage() {
  const c = useC();
  const { items, loading } = useCollection("videos");
  const [open, setOpen] = useState(null);
  const v = items[0];
  return (
    <section className="sec sec--ink latest" id="latest">
      <div className="wrap">
        <p className="latest__copy">{c("lat.label")}</p>
        <div className="latest__dash" />
        {v ? (
          <div className="latest__card">
            <button type="button" className="latest__thumb" onClick={() => setOpen(v)} aria-label={`Play ${v.title}`}>
              <img src={thumbOf(v)} alt="" />
              <span className="vcard__play" aria-hidden="true">▶</span>
            </button>
            <div>
              <h2>{c("lat.heading")}</h2>
              <p className="latest__title">{v.title}</p>
              {v.date && <small>{formatDate(v.date)}</small>}
              <div>
                <Link to="/watch" className="tlink tlink--light">
                  {c("lat.btn")} <Chevron />
                </Link>
              </div>
            </div>
          </div>
        ) : (
          !loading && (
            <div className="latest__card">
              <Link to="/watch" className="latest__thumb">
                <img src="/images/watch.jpg" alt="" />
                <span className="vcard__play" aria-hidden="true">▶</span>
              </Link>
              <div>
                <h2>{c("lat.heading")}</h2>
                <p className="latest__title">{c("lat.empty")}</p>
                <Link to="/watch" className="tlink tlink--light">{c("lat.btn")} <Chevron /></Link>
              </div>
            </div>
          )
        )}
      </div>
      <VideoModal video={open} onClose={() => setOpen(null)} />
    </section>
  );
}

/* --------------------------- what we're excited about (events) */
export function Excited() {
  const c = useC();
  const { items } = useCollection("events");
  const today = new Date().toISOString().slice(0, 10);
  const upcoming = items.filter((e) => !e.date || e.date >= today).slice(0, 3);
  const cards = upcoming.map((e) => ({ t: e.title.replace(/\n/g, " "), d: e.description || (e.date ? formatDate(e.date) : e.when), l: e.link || "/events", icon: "calendar" }));
  const weekly = [1, 2, 3].map((n) => ({ t: c(`wk.${n}.t`), d: c(`wk.${n}.d`), l: "/events#weekly", icon: ["home", "book", "users"][n - 1] }));
  while (cards.length < 3) cards.push(weekly[cards.length]);
  return (
    <section className="sec sec--white excited" id="excited">
      <div className="wrap excited__grid">
        <div>
          <h2 className="display display--sm">{c("exc.heading")}</h2>
          <p>{c("exc.sub")}</p>
          <Link to="/events" className="btn btn--outline">
            {c("exc.btn")} <Arrow />
          </Link>
        </div>
        {cards.map((k, i) => (
          <article className="ecol" key={i}>
            <Icon name={k.icon} size={26} stroke={1.4} />
            <h3>{k.t}</h3>
            <p>{k.d}</p>
            <SmartLink to={k.l} className="tlink tlink--sm">{c("exc.more")} <Chevron /></SmartLink>
          </article>
        ))}
      </div>
    </section>
  );
}

/* ----------------------------------------- how to get involved (3 cards) */
export function Involved() {
  const c = useC();
  return (
    <section className="sec sec--navy involve" id="involve">
      <div className="wrap">
        <header className="sechead sechead--light">
          <h2 className="display display--sm">{c("inv.heading")}</h2>
          <p>{c("inv.sub")}</p>
        </header>
        <div className="cards3">
          {[1, 2, 3].map((n) => (
            <article className="pcard" key={n}>
              <img src={img(c(`inv.${n}.i`))} alt="" loading="lazy" />
              <div className="pcard__body">
                <h3>{c(`inv.${n}.t`)}</h3>
                <p>{c(`inv.${n}.d`)}</p>
                <SmartLink to={c(`inv.${n}.l`)} className="pillbtn">{c("inv.btn")}</SmartLink>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
