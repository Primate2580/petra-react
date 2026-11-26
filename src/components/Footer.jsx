import { useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api.js";
import { useC } from "../context/SiteContext.jsx";
import { Icon, Social } from "./icons.jsx";
import { Rich, SmartLink } from "./util.jsx";

function Steps() {
  return (
    <svg className="foot__steps" viewBox="0 0 80 96" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d="M6 90V30C6 14 20 4 40 4s34 10 34 26v60M6 90h68M6 74h20v16M26 58h20v32M46 42h20v48" />
      <path d="M40 12v14M33 19h14" />
    </svg>
  );
}

export default function Footer() {
  const c = useC();
  const [first, setFirst] = useState("");
  const [email, setEmail] = useState("");
  const [state, setState] = useState({ status: "idle", message: "" });

  const submit = async (e) => {
    e.preventDefault();
    setState({ status: "loading", message: "" });
    try {
      await api.subscribe(first, email);
      setFirst("");
      setEmail("");
      setState({ status: "ok", message: c("news.ok") });
    } catch (err) {
      setState({ status: "error", message: err.message });
    }
  };

  return (
    <footer className="foot" id="footer">
      <div className="foot__inner">
        <div className="foot__lead">
          <Steps />
          <div>
            <h2 className="foot__heading">
              <Rich text={c("foot.heading")} />
            </h2>
            <form className="foot__form" onSubmit={submit} id="newsletter">
              <strong>{c("news.title")}</strong>
              <p>{c("news.text")}</p>
              <div className="foot__fields">
                <input value={first} onChange={(e) => setFirst(e.target.value)} placeholder={c("news.ph1")} aria-label="First name" autoComplete="given-name" />
                <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder={c("news.ph2")} aria-label="Email address" autoComplete="email" />
                <button type="submit" className="btn btn--solid" disabled={state.status === "loading"}>
                  {state.status === "loading" ? "Sending…" : c("news.btn")}
                </button>
              </div>
              {state.message && <p className={"foot__msg foot__msg--" + state.status} role="status">{state.message}</p>}
            </form>
          </div>
        </div>

        <ul className="foot__links">
          {[1, 2, 3, 4].map((n) => (
            <li key={n}>
              <SmartLink to={c(`foot.a${n}l`)}>{c(`foot.a${n}`)}</SmartLink>
            </li>
          ))}
        </ul>

        <ul className="foot__contact">
          {c("foot.email") && (
            <li>
              <a href={`mailto:${c("foot.email")}`}>{c("foot.email")}</a>
            </li>
          )}
          {c("foot.phone") && <li>{c("foot.phone")}</li>}
          {c("foot.address") && <li style={{ whiteSpace: "pre-line" }}>{c("foot.address")}</li>}
        </ul>

        <div className="foot__social">
          {["instagram", "facebook", "youtube"].map((k) => (
            <a key={k} href={c(`social.${k}`) || "#"} aria-label={k} target="_blank" rel="noopener noreferrer">
              {Social[k]}
            </a>
          ))}
        </div>
      </div>

      <div className="foot__bar">
        <nav aria-label="Footer">
          <Link to="/">Home</Link>
          <Link to="/watch">{c("nav.watch")}</Link>
          <Link to="/events">{c("nav.events")}</Link>
          <Link to="/ministries">{c("nav.ministries")}</Link>
          <Link to="/about">{c("nav.who")}</Link>
        </nav>
        <p>
          © {new Date().getFullYear()} {c("foot.copy")} · {c("foot.tag")}
        </p>
      </div>
    </footer>
  );
}
