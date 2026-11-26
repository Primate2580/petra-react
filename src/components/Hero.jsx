import { useEffect } from "react";
import "../styles/extras.css";
import { HeroFilter, heroPhotoStyle } from "./heroPhoto.js";
import Emblem from "./Emblems.jsx";
import { Arrow, Social } from "./icons.jsx";
import { Rich, SmartLink, img } from "./util.jsx";
import { useC, useSettings } from "../context/SiteContext.jsx";

/** The layered waves at the bottom of every hero (colours come from Admin → Theme). */
function Waves() {
  return (
    <svg className="hero__waves" viewBox="0 0 1440 320" preserveAspectRatio="none" aria-hidden="true">
      <path className="wv wv--c" d="M120 320 C230 244 360 262 490 296 C640 334 770 226 930 248 C1090 270 1190 336 1440 262 V320Z" />
      <path className="wv wv--b" d="M430 320 C540 268 650 300 770 268 C910 232 1010 300 1130 254 C1250 212 1340 252 1440 232 V320Z" />
      <path className="wv wv--a" d="M880 262 C980 196 1090 236 1190 184 C1290 132 1370 172 1440 150 V320 H880Z" />
      <path className="wv wv--w" d="M0 320 V306 C260 290 430 322 670 308 C910 294 1040 250 1220 262 C1320 268 1390 256 1440 244 V320Z" />
    </svg>
  );
}

/**
 * One hero for every page. All of its content comes from the editable
 * content registry (keys  <page>.hero.*  ).
 */
export default function Hero({ p }) {
  const c = useC();
  const { settings } = useSettings();
  const home = p === "home";
  const style = c(`${p}.hero.style`) || "dawn";
  const emblem = c(`${p}.hero.emblem`) || "wheel";
  const image = c(`${p}.hero.image`);
  const mode = c(`${p}.hero.mode`) || "auto";
  const focus = c(`${p}.hero.focus`) || "50% 25%";
  const isCut = mode === "cutout" || (mode === "auto" && /\.(png|webp)(\?|#|$)/i.test(image || ""));
  const b1 = c(`${p}.hero.b1`);
  const adj = heroPhotoStyle((k) => c(`${p}.hero.${k}`), p);
  const wavesOn = settings.theme?.waves !== "off" && style !== "light";

  useEffect(() => {
    document.body.dataset.hero = style;
    return () => {
      delete document.body.dataset.hero;
    };
  }, [style]);

  return (
    <section className={`hero hero--${style}${home ? " hero--home" : ""}`}>
      <div className="hero__bg" aria-hidden="true" />

      {image && (
        <div className={"hero__photo " + (isCut ? "is-cut" : "is-blend")} style={adj.wrap}>
          <HeroFilter id={p} amount={adj.sharp} />
          <img src={img(image)} alt="" style={{ ...adj.img, ...(isCut ? {} : { objectPosition: focus }) }} />
        </div>
      )}

      <div className="hero__emblem">
        <Emblem kind={emblem} text={c(`${p}.hero.emblemText`)} />
      </div>

      {wavesOn && <Waves />}

      {home && (
        <aside className="hero__social" aria-label="Social links">
          {["instagram", "facebook", "youtube"].map((k) => (
            <a key={k} href={c(`social.${k}`) || "#"} aria-label={k} target="_blank" rel="noopener noreferrer">
              {Social[k]}
            </a>
          ))}
        </aside>
      )}

      <div className="hero__copy">
        <h1 className="hero__title">
          <Rich text={c(`${p}.hero.title`)} />
        </h1>
        {c(`${p}.hero.sub`) && <p className="hero__sub">{c(`${p}.hero.sub`)}</p>}
        {b1 && (
          <SmartLink to={c(`${p}.hero.b1l`)} className="btn btn--solid hero__btn">
            {b1} <Arrow />
          </SmartLink>
        )}
      </div>
    </section>
  );
}
