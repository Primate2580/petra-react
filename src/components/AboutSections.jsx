import { useEffect, useState } from "react";
import { useC } from "../context/SiteContext.jsx";
import { VALUE_ICONS } from "../../shared/content.js";
import { Arrow, Icon, Squiggle } from "./icons.jsx";
import { Rich, SmartLink, img } from "./util.jsx";

export const ABOUT_IDS = ["story", "name", "mission", "believe", "leadership", "pastors", "standard", "visit"];

/** Elevation-style sticky list on the right that follows your scroll. */
export function SideIndex() {
  const c = useC();
  const [active, setActive] = useState("story");
  useEffect(() => {
    const els = ABOUT_IDS.map((id) => document.getElementById(id)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => {
        const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (vis[0]) setActive(vis[0].target.id);
      },
      { rootMargin: "-20% 0px -65% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  const go = (id) => (e) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  return (
    <nav className="sidx" aria-label="On this page">
      {ABOUT_IDS.map((id) => (
        <a key={id} href={`#${id}`} className={active === id ? "is-active" : ""} onClick={go(id)}>
          {c(`ab.i.${id}`)}
        </a>
      ))}
    </nav>
  );
}

export function Story() {
  const c = useC();
  return (
    <section className="ab" id="story">
      <Squiggle />
      <p className="eyebrow">{c("story.label")}</p>
      <h2 className="display">
        <Rich text={c("story.heading")} />
      </h2>
      <div className="ab__two">
        <div className="prose">
          <p className="lead">{c("story.p1")}</p>
          <p>{c("story.p2")}</p>
          <p>{c("story.p3")}</p>
        </div>
        <figure className="ab__photo">
          <img src={img(c("story.image"))} alt="" loading="lazy" />
        </figure>
      </div>
      <div className="facts">
        {[1, 2, 3, 4].map((n) => (
          <div key={n}>
            <strong>{c(`fact.${n}.n`)}</strong>
            <span>{c(`fact.${n}.l`)}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export function NameSection() {
  const c = useC();
  return (
    <section className="ab" id="name">
      <Squiggle />
      <p className="eyebrow">{c("name.label")}</p>
      <h2 className="display">
        <Rich text={c("name.heading")} />
      </h2>
      <p className="lead">{c("name.text")}</p>
      <div className="verses">
        {[1, 2, 3].map((n) => (
          <blockquote key={n} className="verse-card">
            <span className="verse-card__cap">{c(`name.v${n}.c`)}</span>
            <p>“{c(`name.v${n}.t`)}”</p>
            <cite>{c(`name.v${n}.r`)}</cite>
          </blockquote>
        ))}
      </div>
    </section>
  );
}

export function MissionVision() {
  const c = useC();
  return (
    <section className="ab" id="mission">
      <div className="mv">
        <article className="mv__card mv__card--blue">
          <Icon name="cross" size={34} stroke={1.3} />
          <h3>
            <Rich text={c("mv.mh")} />
          </h3>
          <p>{c("mv.mt")}</p>
        </article>
        <article className="mv__card mv__card--gold">
          <Icon name="star" size={34} stroke={1.3} />
          <h3>
            <Rich text={c("mv.vh")} />
          </h3>
          <p>{c("mv.vt")}</p>
        </article>
      </div>
    </section>
  );
}

/** Modelled on Fairhaven's "What We Believe": a heading, then an accordion of statements. */
export function Believe() {
  const c = useC();
  const [open, setOpen] = useState(1);
  return (
    <section className="ab ab--believe" id="believe">
      <div className="believe">
        <div className="believe__head">
          <Squiggle />
          <p className="eyebrow">{c("bel.label")}</p>
          <h2 className="display">{c("bel.heading")}</h2>
          <p>{c("bel.intro")}</p>
          <div className="believe__icon">
            <Icon name={VALUE_ICONS[open - 1]} size={130} stroke={0.9} />
          </div>
        </div>
        <div className="acc">
          {[1, 2, 3, 4, 5, 6, 7].map((n) => (
            <div className={"acc__item" + (open === n ? " is-open" : "")} key={n}>
              <button type="button" className="acc__btn" aria-expanded={open === n} onClick={() => setOpen(open === n ? 0 : n)}>
                <span className="acc__num">{String(n).padStart(2, "0")}</span>
                <span className="acc__title">{c(`bel.${n}.t`)}</span>
                <span className="acc__plus" aria-hidden="true" />
              </button>
              <div className="acc__panel">
                <div>
                  <p>{c(`bel.${n}.d`)}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Leadership() {
  const c = useC();
  return (
    <section className="ab" id="leadership">
      <Squiggle />
      <p className="eyebrow">{c("lead.label")}</p>
      <h2 className="display">
        <Rich text={c("lead.heading")} />
      </h2>
      <p className="lead">{c("lead.intro")}</p>
      <div className="tiers">
        {[1, 2, 3, 4].map((n) => (
          <div className={"tier tier--" + n} key={n}>
            <span className="tier__n">{n}</span>
            <div>
              <h3>{c(`lead.${n}.t`)}</h3>
              <p>{c(`lead.${n}.d`)}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Pastors() {
  const c = useC();
  return (
    <section className="ab" id="pastors">
      <div className="pastors">
        <figure>
          <img src={img(c("pas.image"))} alt="" loading="lazy" />
        </figure>
        <div>
          <p className="eyebrow">{c("pas.label")}</p>
          <h2 className="display display--sm">{c("pas.heading")}</h2>
          <p>{c("pas.text")}</p>
          {c("pas.btn") && (
            <SmartLink to={c("pas.btnl")} className="btn btn--outline">
              {c("pas.btn")} <Arrow />
            </SmartLink>
          )}
        </div>
      </div>
    </section>
  );
}

export function Standard() {
  const c = useC();
  return (
    <section className="ab" id="standard">
      <Squiggle />
      <p className="eyebrow">{c("std.label")}</p>
      <h2 className="display">
        <Rich text={c("std.heading")} />
      </h2>
      <p className="lead">{c("std.intro")}</p>
      <ol className="std">
        {Array.from({ length: 9 }, (_, i) => (
          <li key={i}>
            <span>{i + 1}</span>
            <p>{c(`std.${i + 1}`)}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function VisitPanel({ p = "visit" }) {
  const c = useC();
  return (
    <section className="ab" id={p === "visit" ? "visit" : undefined}>
      <div className="vpanel">
        <Icon name="home" size={40} stroke={1.3} />
        <h2>{c(`${p}.heading`)}</h2>
        <p>{c(`${p}.text`)}</p>
        <SmartLink to={c(`${p}.btnl`)} className="btn btn--light">
          {c(`${p}.btn`)} <Arrow />
        </SmartLink>
      </div>
    </section>
  );
}
