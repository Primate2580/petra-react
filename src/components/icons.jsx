/* Small line-icon set used across the site (24×24, stroke = currentColor). */
const P = {
  pray: "M12 21c-3.6-1.6-6-4.1-6-8V8.5l3 2V5.8c0-.8 1-1.1 1.4-.4L12 8.6l1.6-3.2c.4-.7 1.4-.4 1.4.4v4.7l3-2V13c0 3.9-2.4 6.4-6 8z",
  globe: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c2.6 2.6 3.8 5.6 3.8 9s-1.2 6.4-3.8 9c-2.6-2.6-3.8-5.6-3.8-9S9.4 5.6 12 3z",
  book: "M4 5.5C4 4.7 4.7 4 5.5 4H11v15H5.5A1.5 1.5 0 0 0 4 20.5zM20 5.5c0-.8-.7-1.5-1.5-1.5H13v15h5.5a1.5 1.5 0 0 1 1.5 1.5z",
  music: "M9 18V6l10-2v12M9 18a2.5 2.5 0 1 1-2.5-2.5A2.5 2.5 0 0 1 9 18zM19 16a2.5 2.5 0 1 1-2.5-2.5A2.5 2.5 0 0 1 19 16z",
  heart: "M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z",
  chat: "M4 5h16v11H9l-5 4zM8 9.5h8M8 12.5h5",
  child: "M12 4a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM6 20c0-3.3 2.7-6 6-6s6 2.7 6 6",
  star: "M12 3l2 7 7 2-7 2-2 7-2-7-7-2 7-2z",
  users: "M9 5a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM3 19c0-3 2.7-5.5 6-5.5s6 2.5 6 5.5M16 6a2.6 2.6 0 1 1 0 5.2M17 14c2.4.4 4 2.3 4 5",
  home: "M4 11l8-7 8 7v9H4zM10 20v-6h4v6",
  screen: "M5 5h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zM8 21h8M12 18v3M10.5 8.5v5l4-2.5z",
  shield: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z",
  door: "M6 21V4h12v17M4 21h16M15 12.5v.1",
  cross: "M12 3v18M6.5 9h11",
  search: "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-4-4",
  calendar: "M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zM4 10h16M8 3v4M16 3v4",
  pin: "M12 21s-6-5.6-6-11a6 6 0 0 1 12 0c0 5.4-6 11-6 11zM12 7.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z",
  clock: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3 2",
  mail: "M4 6h16v12H4zM4 7l8 6 8-6",
  give: "M3 14h4l3 2h5.5a1.5 1.5 0 0 0 0-3H11M7 14v6M10 16l6.5 1.5L21 14.5M14 4c1.6-1.2 3.5.4 2.5 2L14 9l-2.5-3c-1-1.6.9-3.2 2.5-2z",
  serve: "M8 5.5a2.2 2.2 0 1 0 0 .01M16 5.5a2.2 2.2 0 1 0 0 .01M12 20v-7M5 20v-6c0-1.5 1.2-2.5 2.5-2.5h9c1.3 0 2.5 1 2.5 2.5v6M5 20h14",
  updates: "M4 17c3-1 5-4 7-7s3-5 6-6M8 20c4-1 7-4 9-8M3 21l3-1",
};

export function Icon({ name, size = 24, stroke = 1.6, className = "", style }) {
  return (
    <svg className={"ico " + className} style={style} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={P[name] || P.star} />
    </svg>
  );
}

export function Arrow({ size = 22 }) {
  return (
    <svg className="arrow" width={size} height={size * 0.6} viewBox="0 0 28 16" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M1 8h25M19 1.5L26 8l-7 6.5" />
    </svg>
  );
}

export function Chevron({ dir = "right", size = 10 }) {
  const d = { right: "M2 1l5 5-5 5", left: "M8 1L3 6l5 5", down: "M1 2l5 5 5-5" }[dir];
  return (
    <svg width={size} height={size} viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

export const Social = {
  instagram: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
      <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  ),
  facebook: (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M13.5 21v-8.2h2.8l.4-3.2h-3.2V7.5c0-.9.3-1.6 1.6-1.6h1.7V3c-.3 0-1.3-.1-2.5-.1-2.5 0-4.1 1.5-4.1 4.2v2.4H7.5v3.2h2.7V21h3.3z" />
    </svg>
  ),
  youtube: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
      <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
      <path d="M10 9.2v5.6l5-2.8z" fill="currentColor" stroke="none" />
    </svg>
  ),
};

/** The little hand-drawn wave used above headings (Fairhaven style). */
export function Squiggle({ className = "" }) {
  return (
    <svg className={"squig " + className} width="86" height="14" viewBox="0 0 86 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <path d="M2 8c5-8 9 6 14 0s9 6 14 0 9 6 14 0 9 6 14 0 9 6 14 0" />
    </svg>
  );
}
