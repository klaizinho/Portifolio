"use client";
/* The project panel (dialog) and the video lightbox, plus the scroll-in reveal. */
import { useEffect, useRef } from "react";
import { PMEDIA } from "@/lib/content";
import { fmtV, media, playSafe } from "@/lib/format";
import { grpItems, useSite } from "./Site";
import { ProjectThumb } from "./Work";

export function ProjectPanel() {
  const { t, lang, catLabel, panel, closePanel, openLightbox } = useSite();
  const closeBtn = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!panel) return;
    closeBtn.current?.focus();
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") closePanel(); };
    document.addEventListener("keydown", k);
    return () => document.removeEventListener("keydown", k);
  }, [panel, closePanel]);
  const p = panel?.p;
  const posts = p ? grpItems(p) : [];
  const ms = p ? PMEDIA[p.id] : undefined;
  return (
    <div className="panel-wrap" hidden={!p} onClick={(e) => { if (e.target === e.currentTarget) closePanel(); }}>
      {p && (
        <div className="panel" role="dialog" aria-modal="true" aria-labelledby="pTitle">
          <div className="panel-top"><span className="label">{catLabel(p.cat)} · {p.fmt}</span><button type="button" className="x" ref={closeBtn} aria-label="Close" onClick={closePanel}>✕</button></div>
          <ProjectThumb p={p} />
          <h3 id="pTitle">{p.title[lang]}</h3>
          <dl>
            <div><dt className="type">{t("p_client")}</dt><dd>{p.client}</dd></div>
            <div><dt className="type">{t("spec_fmt")}</dt><dd>{p.fmt}</dd></div>
            <div><dt className="type">{t("p_role")}</dt><dd>{p.role[lang]}</dd></div>
          </dl>
          <p className="desc">{p.desc[lang]}</p>
          <div style={{ marginTop: 22 }}>
            {ms && (
              <button type="button" className="btn btn-ink" onClick={(e) => openLightbox(ms.map(([m, title]) => ({ m, c: p.client, t: title, h: p.fmt.startsWith("16:9") })), 0, e.currentTarget)}>
                {(ms.length > 1 ? t("lb_watch_n").replace("%n", String(ms.length)) : t("lb_watch")) + " ▶"}
              </button>
            )}
            {p.url ? <a className="btn btn-terra" href={p.url} target="_blank" rel="noopener">{t("watch")} ↗</a> : <p className="soon">{t("soon")}</p>}
            {posts.length > 1 && (
              <ul className="pp-list">
                {posts.map((x) => <li key={x.k}><a href={x.u} target="_blank" rel="noopener"><span>{x.t}</span><b>{fmtV(x.v, lang)} ↗</b></a></li>)}
              </ul>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export function Lightbox() {
  const { t, lang, lightbox, openLightbox, closeLightbox } = useSite();
  const v = useRef<HTMLVideoElement>(null), x = useRef<HTMLButtonElement>(null);
  const list = lightbox?.list ?? [], n = list.length;
  const i = lightbox ? ((lightbox.i % n) + n) % n : 0, it = list[i];
  const show = (k: number) => lightbox && openLightbox(list, ((k % n) + n) % n, lightbox.from);

  useEffect(() => { if (lightbox) x.current?.focus(); }, [!!lightbox]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { if (it) playSafe(v.current); }, [it]);
  useEffect(() => {
    if (!lightbox) return;
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") closeLightbox(); if (e.key === "ArrowRight") show(i + 1); if (e.key === "ArrowLeft") show(i - 1); };
    document.addEventListener("keydown", k);
    return () => document.removeEventListener("keydown", k);
  });

  return (
    <div className={"lb" + (it?.h ? " h" : "")} hidden={!lightbox} role="dialog" aria-modal="true" onClick={(e) => { if (e.target === e.currentTarget) closeLightbox(); }}>
      <div className="lb-in">
        <button type="button" className="lb-x" ref={x} aria-label="Close" onClick={closeLightbox}>×</button>
        <div className="lb-v">{it && <video ref={v} key={it.m} controls playsInline src={media(it.m, "mp4")} poster={media(it.m, "jpg")} />}</div>
        <div className="lb-cap">
          <div><p className="lb-c">{it?.c ?? ""}</p><p className="lb-t">{it?.t ?? ""}</p></div>
          <div className="lb-nav" style={{ display: n > 1 ? "" : "none" }}>
            <button type="button" className="lb-p" aria-label="Previous" onClick={() => show(i - 1)}>←</button>
            <span className="tc lb-n">{i + 1} / {n}</span>
            <button type="button" className="lb-nx" aria-label="Next" onClick={() => show(i + 1)}>→</button>
          </div>
          {it?.u && <a className="lb-o" href={it.u} target="_blank" rel="noopener">{(it.v ? `${fmtV(it.v, lang)} ${t("rc_views")} · ` : "") + t("lb_post")} ↗</a>}
        </div>
      </div>
    </div>
  );
}

/** sections below the first screen slide in when they scroll into view */
export function Reveal() {
  const { reduce } = useSite();
  useEffect(() => {
    if (reduce || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) { en.target.classList.remove("pre"); io.unobserve(en.target); } }), { rootMargin: "0px 0px -8% 0px" });
    document.querySelectorAll(".rv").forEach((n) => { if (n.getBoundingClientRect().top > innerHeight) { n.classList.add("pre"); io.observe(n); } });
    return () => io.disconnect();
  }, [reduce]);
  return null;
}
