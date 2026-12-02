"use client";
import { useEffect, useRef, useState } from "react";
import { useSite } from "./Site";
import { tc } from "@/lib/format";
import type { Lang } from "@/lib/content";

const LINKS: [string, string][] = [
  ["#reach", "nav_reach"], ["#reel", "nav_reel"], ["#tools", "nav_tools"], ["#cut", "nav_cut"],
  ["#field", "nav_field"], ["#work", "nav_work"], ["#about", "nav_about"], ["#contact", "nav_contact"],
];

export default function Header() {
  const { t, lang, setLang } = useSite();
  const [open, setOpen] = useState(false);
  const bar = useRef<HTMLDivElement>(null);
  const tcRef = useRef<HTMLSpanElement>(null);

  /* playhead under the header + scroll timecode */
  useEffect(() => {
    const on = () => {
      const d = document.documentElement, max = d.scrollHeight - innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0;
      if (bar.current) bar.current.style.width = p * 100 + "%";
      if (tcRef.current) tcRef.current.textContent = "TC " + tc(p * 250);
    };
    on();
    addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);

  return (
    <header className="top">
      <div className="wrap top-in">
        <a className="brand" href="#top" aria-label="Guilherme Klai, back to top">g<span>.</span>klai</a>
        <nav className="nav" id="nav" hidden={!open}
          onClick={(e) => { if ((e.target as HTMLElement).tagName === "A" && innerWidth <= 900) setOpen(false); }}>
          {LINKS.map(([href, k]) => <a key={k} href={href}>{t(k)}</a>)}
        </nav>
        <div className="tools">
          <span className="tc top-tc" ref={tcRef} aria-hidden="true">TC 00:00:00:00</span>
          <div className="lang" role="group" aria-label="Language">
            {(["en", "pt"] as Lang[]).map((l) => (
              <button key={l} type="button" aria-pressed={lang === l} onClick={() => setLang(l)}>{l.toUpperCase()}</button>
            ))}
          </div>
          <a className="btn btn-terra hire" href="#contact">{t("hire")}</a>
          <button className="menu-btn" type="button" aria-expanded={open} aria-controls="nav" aria-label="Menu" onClick={() => setOpen(!open)}>
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M2 5h14M2 9h14M2 13h14" stroke="currentColor" strokeWidth="1.8" /></svg>
          </button>
        </div>
      </div>
      <div className="playhead" ref={bar} aria-hidden="true" />
    </header>
  );
}
