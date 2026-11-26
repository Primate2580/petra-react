import { useEffect, useMemo, useRef } from "react";

/**
 * The line-art emblem in every hero.
 *  – it turns as you scroll (angle follows window.scrollY)
 *  – it keeps drifting on its own when you are not scrolling
 *  – inner details float and twinkle (CSS)
 * Each layer has its own speed/direction, so the rings move against each other.
 */

const rad = (d) => (d * Math.PI) / 180;
const pt = (r, a) => [200 + r * Math.cos(rad(a)), 200 + r * Math.sin(rad(a))];
const SPARK = "M0 -7 L2 -2 L7 0 L2 2 L0 7 L-2 2 L-7 0 L-2 -2Z";

function useSpin(layerRefs, cfg) {
  const root = useRef(null);
  useEffect(() => {
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { rootMargin: "120px" });
    if (root.current) io.observe(root.current);
    const start = performance.now();
    let raf;
    const tick = (now) => {
      if (visible) {
        const t = (now - start) / 1000;
        const y = window.scrollY;
        layerRefs.current.forEach((el, i) => {
          if (!el) return;
          const c = cfg[i];
          el.style.transform = `rotate(${(reduce ? 0 : t * c.idle) + y * c.scroll}deg)`;
        });
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, []); // eslint-disable-line
  return root;
}

/* ------------------------------------------------------------ shared frame */
function OuterRing() {
  const ticks = useMemo(
    () =>
      Array.from({ length: 120 }, (_, i) => {
        const a = i * 3;
        const long = i % 5 === 0;
        const [x1, y1] = pt(long ? 171 : 176, a);
        const [x2, y2] = pt(186, a);
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} />;
      }),
    []
  );
  return (
    <g className="em-line">
      <circle cx="200" cy="200" r="196" strokeDasharray="1 5.4" strokeLinecap="round" />
      <circle cx="200" cy="200" r="168" strokeWidth="1" />
      {ticks}
    </g>
  );
}

function MidRing() {
  const blob = useMemo(() => {
    const pts = [];
    for (let a = 0; a <= 360; a += 4) {
      const r = 138 + 7 * Math.sin(rad(a * 6)) + 4 * Math.sin(rad(a * 11 + 30));
      pts.push(pt(r, a).map((n) => n.toFixed(1)).join(" "));
    }
    return "M" + pts.join(" L") + "Z";
  }, []);
  return (
    <g className="em-line">
      <circle cx="200" cy="200" r="158" strokeDasharray="9 8" />
      <path d={blob} />
    </g>
  );
}

const Spark = ({ x, y, s = 1, d = 0 }) => (
  <path className="em-spark" d={SPARK} transform={`translate(${x} ${y}) scale(${s})`} style={{ animationDelay: `${d}s`, transformOrigin: `${x}px ${y}px` }} fill="currentColor" stroke="none" />
);

/* --------------------------------------------------------------- icon art */
function Art({ kind }) {
  switch (kind) {
    case "rock":
      return (
        <g transform="translate(200 205)">
          <circle r="104" strokeDasharray="2 7" />
          <path d="M-92 72 L-46 -4 L-16 34 L26 -50 L92 72 Z" />
          <path d="M-16 34 L6 72 M26 -50 L42 -12 L54 -24 M-46 -4 L-34 14" />
          <path d="M26 -50 V-82 M14 -70 H38" strokeWidth="2.2" />
          <circle cx="-56" cy="-52" r="16" />
          {Array.from({ length: 10 }, (_, i) => {
            const a = i * 36;
            const [x1, y1] = [-56 + 23 * Math.cos(rad(a)), -52 + 23 * Math.sin(rad(a))];
            const [x2, y2] = [-56 + 31 * Math.cos(rad(a)), -52 + 31 * Math.sin(rad(a))];
            return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} />;
          })}
          <path d="M-104 72 H104 M-70 82 H-30 M20 82 H70" />
          <Spark x={70} y={-70} s={1.2} />
          <Spark x={88} y={-24} s={0.8} d={0.6} />
          <Spark x={-84} y={16} s={0.9} d={1.1} />
        </g>
      );
    case "hands":
      return (
        <g transform="translate(200 200)">
          <circle r="62" />
          <circle r="76" strokeDasharray="3 6" />
          <path d="M0 -34V34M-20 -10H20" strokeWidth="2.2" />
          {[0, 90, 180, 270].map((a) => (
            <g key={a} transform={`rotate(${a})`}>
              <path d="M0 -92 C 22 -92 30 -118 14 -138 C 4 -126 -4 -126 -14 -138 C -30 -118 -22 -92 0 -92Z" />
              <path d="M0 -100 V-126" />
            </g>
          ))}
          {[45, 135, 225, 315].map((a) => (
            <path key={a} d="M0 -96 L5 -108 L0 -120 L-5 -108Z" transform={`rotate(${a})`} />
          ))}
          <Spark x={0} y={0} s={1.5} />
        </g>
      );
    case "stars":
      return (
        <g transform="translate(200 200)">
          <rect x="-96" y="-84" width="76" height="52" rx="12" />
          <path d="M-80 -32 l-4 16 16 -16" />
          <path d="M-74 -66h44M-74 -52h28" />
          <rect x="6" y="-62" width="78" height="54" rx="12" />
          <path d="M66 -8 l10 14 -2 -14" />
          <path d="M28 -44 v22 M20 -36h16" strokeWidth="2.2" />
          <rect x="-66" y="12" width="82" height="56" rx="12" />
          <path d="M-52 68 l-6 16 18 -16" />
          <path d="M-26 28 q-12 14 0 28 q12 -14 0 -28z" />
          <circle r="108" strokeDasharray="2 7" />
          <Spark x={70} y={36} s={1.3} />
          <Spark x={-100} y={-4} s={0.9} d={0.7} />
          <Spark x={44} y={86} s={0.8} d={1.3} />
        </g>
      );
    case "play":
      return (
        <g transform="translate(200 198)">
          <rect x="-72" y="-50" width="144" height="94" rx="14" />
          <rect x="-62" y="-40" width="124" height="74" rx="8" strokeWidth="1" />
          <path d="M-12 -24 L30 -3 L-12 18Z" />
          <path d="M-36 62H36M0 44V62" />
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <path d={`M${-92 - i * 14} ${-22 - i * 8} a ${44 + i * 14} ${44 + i * 14} 0 0 0 0 ${44 + i * 16}`} strokeDasharray={i === 2 ? "3 6" : undefined} />
              <path d={`M${92 + i * 14} ${-22 - i * 8} a ${44 + i * 14} ${44 + i * 14} 0 0 1 0 ${44 + i * 16}`} strokeDasharray={i === 2 ? "3 6" : undefined} />
            </g>
          ))}
          <path d="M0 -84V-62M-8 -76H8" strokeWidth="2.2" />
          <Spark x={-66} y={-76} s={1} />
          <Spark x={74} y={-70} s={1.2} d={0.8} />
        </g>
      );
    case "house":
      return (
        <g transform="translate(200 205)">
          <circle r="104" strokeDasharray="2 7" />
          <path d="M-100 72 C-60 24 -20 18 0 18 C30 18 66 30 100 72Z" />
          <path d="M-44 20 V-20 L0 -54 L44 -20 V20" />
          <path d="M-10 20 V-2 H10 V20" />
          <rect x="-34" y="-8" width="14" height="14" rx="2" />
          <rect x="20" y="-8" width="14" height="14" rx="2" />
          <path d="M0 -54 V-84 M-11 -72 H11" strokeWidth="2.2" />
          <path d="M-90 72 H90 M-64 56 l8 -8 M50 50 l10 -8" />
          <Spark x={-78} y={-50} s={1.1} />
          <Spark x={78} y={-36} s={0.9} d={0.9} />
        </g>
      );
    case "book":
      return (
        <g transform="translate(200 214)">
          <path d="M-84 46 C-52 30 -22 32 0 46 C22 32 52 30 84 46 V-14 C52 -30 22 -28 0 -14 C-22 -28 -52 -30 -84 -14Z" />
          <path d="M0 -14 V46" />
          <path d="M-66 -2 C-46 -10 -26 -8 -12 0 M-66 16 C-46 8 -26 10 -12 18 M12 0 C26 -8 46 -10 66 -2 M12 18 C26 10 46 8 66 16" strokeWidth="1.1" />
          <path d="M0 -92 V-46 M-15 -72 H15" strokeWidth="2.2" />
          {Array.from({ length: 7 }, (_, i) => {
            const a = -150 + i * 20;
            const [x1, y1] = [104 * Math.cos(rad(a)), -30 + 104 * Math.sin(rad(a))];
            const [x2, y2] = [118 * Math.cos(rad(a)), -30 + 118 * Math.sin(rad(a))];
            return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} />;
          })}
          <Spark x={-88} y={-70} s={1} />
          <Spark x={90} y={-60} s={1.2} d={0.7} />
        </g>
      );
    default:
      return null;
  }
}

/* ----------------------------------------------------------------- wheel */
const BANDS = [
  { r0: 112, r1: 144, n: 14 },
  { r0: 144, r1: 172, n: 22 },
  { r0: 172, r1: 198, n: 30 },
];

function Wheel({ text }) {
  const refs = useRef([]);
  const root = useSpin(refs, [
    { idle: 5, scroll: 0.16 },
    { idle: -4, scroll: -0.2 },
    { idle: 3, scroll: 0.12 },
  ]);
  return (
    <div className="emblem emblem--wheel" ref={root} aria-hidden="true">
      <svg viewBox="0 0 400 400" className="emblem__svg">
        {BANDS.map((b, i) => (
          <g key={i} ref={(el) => (refs.current[i] = el)} className="em-line em-line--bold" style={{ transformOrigin: "200px 200px" }}>
            <circle cx="200" cy="200" r={b.r0} />
            <circle cx="200" cy="200" r={b.r1} />
            {Array.from({ length: b.n }, (_, k) => {
              const a = (k * 360) / b.n + (i % 2 ? 180 / b.n : 0);
              const [x1, y1] = pt(b.r0, a);
              const [x2, y2] = pt(b.r1, a);
              return <line key={k} x1={x1} y1={y1} x2={x2} y2={y2} />;
            })}
          </g>
        ))}
        <circle cx="200" cy="200" r="96" className="em-line em-line--bold" />
      </svg>
      <div className="emblem__center">
        {String(text || "")
          .split("\n")
          .map((l, i) => (
            <span key={i}>{l}</span>
          ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------ line-art emblem */
export default function Emblem({ kind = "wheel", text = "" }) {
  const refs = useRef([]);
  const root = useSpin(refs, [
    { idle: 4, scroll: 0.14 },
    { idle: -6, scroll: -0.22 },
  ]);
  if (kind === "wheel") return <Wheel text={text} />;
  return (
    <div className="emblem" ref={root} aria-hidden="true">
      <svg viewBox="0 0 400 400" className="emblem__svg">
        <g ref={(el) => (refs.current[0] = el)} style={{ transformOrigin: "200px 200px" }}>
          <OuterRing />
        </g>
        <g ref={(el) => (refs.current[1] = el)} style={{ transformOrigin: "200px 200px" }}>
          <MidRing />
        </g>
        <g className="em-line em-float">
          <Art kind={kind} />
        </g>
      </svg>
    </div>
  );
}
