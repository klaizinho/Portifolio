"use client";
/* Colour grade wipe, selected work grid, the vertical feed. */
import { useEffect, useRef, useState } from "react";
import { CATS, FEED, MEDIA, PROJECTS, type Project } from "@/lib/content";
import { asset, fmtV, playSafe, thumb } from "@/lib/format";
import { useSite } from "./Site";
import { Knob } from "./Compare";
import { usePostClick } from "./Results";
import { THUMB_KEYS } from "@/lib/thumbs";

const GR = [
  { raw: asset("img/grade-raw.jpg"), fin: asset("img/grade-final.jpg"), v: false, vid: [asset("media/grade-caan-raw.mp4"), asset("media/grade-caan-final.mp4")], cap: "case_cap", alt: ["alt_rev_raw", "alt_rev_fin"] },
  { raw: asset("img/oyin-raw.jpg"), fin: asset("img/oyin-final.jpg"), v: true, vid: [asset("media/grade-oyin-raw.mp4"), asset("media/grade-oyin-final.mp4")], cap: "case_cap2", alt: ["alt_oy_raw", "alt_oy_fin"] },
];

export function Grade() {
  const { t, reduce } = useSite();
  const [sel, setSel] = useState(0), [pos, setPos] = useState(50);
  const ba = useRef<HTMLDivElement>(null), vr = useRef<HTMLVideoElement>(null), vf = useRef<HTMLVideoElement>(null);
  const g = GR[sel];

  useEffect(() => { if (!reduce) { playSafe(vr.current); playSafe(vf.current); } }, [sel, reduce]);
  /* drag anywhere on the frame */
  useEffect(() => {
    const el = ba.current!; let dragging = false;
    const from = (e: PointerEvent) => { const r = el.getBoundingClientRect(); setPos(Math.max(0, Math.min(100, ((e.clientX - r.left) / r.width) * 100))); };
    const down = (e: PointerEvent) => { if ((e.target as HTMLElement).tagName === "INPUT") return; dragging = true; from(e); };
    const move = (e: PointerEvent) => { if (dragging) from(e); };
    const up = () => { dragging = false; };
    el.addEventListener("pointerdown", down); addEventListener("pointermove", move); addEventListener("pointerup", up);
    /* a little wiggle the first time it comes into view */
    let io: IntersectionObserver | null = null;
    if (!reduce) {
      io = new IntersectionObserver((es) => {
        if (!es[0].isIntersecting) return; io?.disconnect();
        const t0 = performance.now();
        const an = (now: number) => { const k = (now - t0) / 1600; if (k >= 1) { setPos(50); return; } setPos(50 + Math.sin(k * Math.PI * 2) * 28 * (1 - k)); requestAnimationFrame(an); };
        requestAnimationFrame(an);
      }, { threshold: 0.5 });
      io.observe(el);
    }
    return () => { el.removeEventListener("pointerdown", down); removeEventListener("pointermove", move); removeEventListener("pointerup", up); io?.disconnect(); };
  }, [reduce]);

  return (
    <section className="sec" id="grade">
      <div className="wrap grade-grid">
        <div className="rv">
          <h2 className="sec-title"><span>{t("case_t1")}</span> <span className="pr">{t("case_t2")}</span></h2>
          <p className="sec-lede" style={{ marginTop: 18 }}>{t("case_p")}</p>
          <div className="gtabs" role="group" aria-label="Choose a grade">
            <button type="button" aria-pressed={sel === 0} onClick={() => setSel(0)}><b>James Caan</b><span>{t("g_rev")}</span></button>
            <button type="button" aria-pressed={sel === 1} onClick={() => setSel(1)}><b>Oyinkro</b><span>{t("g_oyin")}</span></button>
          </div>
          <ul className="steps-list">
            {[1, 2, 3].map((n) => <li key={n}><span className="tc">0{n}</span><span>{t(`case_s${n}`)}</span></li>)}
          </ul>
        </div>
        <div className="gview rv">
          <div className={"ba is-vid" + (g.v ? " vert" : "")} ref={ba} style={{ ["--pos" as string]: pos + "%" }}>
            <img src={g.raw} alt={t(g.alt[0])} />
            <video ref={vr} className="bav" muted loop playsInline preload="none" aria-hidden="true" src={g.vid[0]} poster={g.raw} />
            <video ref={vf} className="bav after" muted loop playsInline preload="none" aria-hidden="true" src={g.vid[1]} poster={g.fin}
              onTimeUpdate={(e) => { const a = vr.current, b = e.currentTarget; if (a && Math.abs(a.currentTime - b.currentTime) > 0.25) a.currentTime = b.currentTime; }} />
            <img className="after" src={g.fin} alt={t(g.alt[1])} />
            <span className="tag l type">{t("raw")}</span><span className="tag r type">{t("final")}</span>
            <div className="handle"><Knob /></div>
            <input type="range" min={0} max={100} value={Math.round(pos)} aria-label="Compare raw and graded footage" onChange={(e) => setPos(+e.target.value)} />
          </div>
          <p className="gcap">{t(g.cap)}</p>
        </div>
      </div>
    </section>
  );
}

const TBG: Record<string, [string, string, string]> = {
  long: ["#2F4A3A", "#DE966E", "#1F3328"], podcast: ["#8A3A20", "#F4EBDA", "#4A4136"], reels: ["#6E8B63", "#B5532F", "#2F4A3A"],
  trailers: ["#4A4136", "#B5532F", "#8A3A20"], colour: ["#6F8A92", "#DE966E", "#2F4A3A"],
};
const ROTS = ["-2deg", "1.5deg", "-1deg", "2deg", "-1.5deg", "1deg"];

/** the illustrated thumbnail used by the grid cards and the project panel */
export function ProjectThumb({ p, className = "thumb" }: { p: Project; className?: string }) {
  const { t, lang, catLabel } = useSite();
  const c = TBG[p.cat] || TBG.long;
  const has = !!p.thumb && THUMB_KEYS.has(p.thumb);
  const vert = has && (p.fmt.startsWith("9:16") || p.fmt === "1:1");
  return (
    <div className={className + (has ? " has-img" : "") + (vert ? " vert" : "")} style={{ ["--tbg" as string]: c[0], ["--sunc" as string]: c[1], ["--hill" as string]: c[2] }}>
      {has ? (
        <>
          {vert && <img className="bgb" alt="" src={thumb(p.thumb)} />}
          <img className="real" alt="" loading="lazy" src={thumb(p.thumb)} />
        </>
      ) : (
        <><span className="sunc" /><span className="hill" /><span className="word">{catLabel(p.cat)}</span></>
      )}
      <span className="fmt type">{p.fmt}</span>
      {p.views > 0 && <span className="vw">{fmtV(p.views, lang)}<small>{t("rc_views")}</small></span>}
    </div>
  );
}

export function Work() {
  const { t, lang, reduce, catLabel, openPanel } = useSite();
  const [filter, setFilter] = useState("all");
  const [shown, setShown] = useState(filter);
  const [out, setOut] = useState(false);
  const list = PROJECTS.filter((p) => shown === "all" || p.cat === shown);
  const count = (id: string) => (id === "all" ? PROJECTS.length : PROJECTS.filter((p) => p.cat === id).length);
  const n = PROJECTS.filter((p) => filter === "all" || p.cat === filter).length;

  /* cards fall out, the grid swaps, the new ones drop in one by one */
  const [dropped, setDropped] = useState(Infinity);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  const pick = (id: string) => {
    if (id === filter) return;
    setFilter(id);
    if (reduce) { setShown(id); return; }
    timers.current.forEach(clearTimeout);
    setOut(true);
    timers.current = [setTimeout(() => {
      const next = PROJECTS.filter((p) => id === "all" || p.cat === id);
      setShown(id); setOut(false); setDropped(-1);
      next.forEach((_, i) => timers.current.push(setTimeout(() => setDropped(i), 40 + i * 55)));
    }, 260)];
  };

  return (
    <section className="sec band band-terra lines torn-both" id="work">
      <div className="wrap">
        <div className="sec-head rv">
          <div><span className="label">{n + (n === 1 ? t("clip") : t("clips"))}</span>
            <h2 className="sec-title" style={{ marginTop: 18 }}><span>{t("work_t1")}</span> <span className="pr">{t("work_t2")}</span></h2></div>
          <p className="sec-lede" style={{ color: "#F7E6D8" }}>{t("work_p")}</p>
        </div>
        <div className="filters" role="group" aria-label="Filter projects">
          {CATS.map((c) => (
            <button key={c.id} type="button" className="chip" aria-pressed={filter === c.id} onClick={() => pick(c.id)}>
              {c[lang]}<sup>{count(c.id)}</sup>
            </button>
          ))}
        </div>
        <div className="grid">
          {list.map((p, i) => (
            <button key={p.id} type="button" className={"card" + (out || i > dropped ? " out" : "")} style={{ ["--rot" as string]: ROTS[i % ROTS.length] }}
              onClick={(e) => openPanel(p, e.currentTarget)}>
              <span className="pin" />
              <ProjectThumb p={p} />
              <div className="card-meta">
                <span className="n">{(i + 1 < 10 ? "0" : "") + (i + 1)}</span>
                <div style={{ minWidth: 0 }}><h3>{p.title[lang]}</h3><p>{p.client} · {catLabel(p.cat)}</p></div>
                <span className="arr" aria-hidden="true">→</span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Feed() {
  const { t, lang } = useSite();
  const box = useRef<HTMLDivElement>(null);
  const onPost = usePostClick();
  useEffect(() => {   /* drag to scroll with the mouse */
    const el = box.current!; let down = false, sx = 0, sl = 0;
    const pd = (e: PointerEvent) => { if (e.pointerType !== "mouse") return; down = true; sx = e.clientX; sl = el.scrollLeft; };
    const pm = (e: PointerEvent) => { if (!down) return; const dx = e.clientX - sx; if (Math.abs(dx) > 4) el.classList.add("drag"); el.scrollLeft = sl - dx; };
    const pu = () => { down = false; el.classList.remove("drag"); };
    el.addEventListener("pointerdown", pd); addEventListener("pointermove", pm); addEventListener("pointerup", pu);
    return () => { el.removeEventListener("pointerdown", pd); removeEventListener("pointermove", pm); removeEventListener("pointerup", pu); };
  }, []);
  return (
    <section className="sec" id="feed">
      <div className="wrap">
        <div className="sec-head rv">
          <div><span className="label">9:16 · Reels · Shorts · TikTok</span>
            <h2 className="sec-title" style={{ marginTop: 18 }}><span>{t("feed_t1")}</span> <span className="pr">{t("feed_t2")}</span></h2></div>
          <p className="sec-lede">{t("feed_p")}</p>
        </div>
        <div className="reels" ref={box} tabIndex={0} aria-label="Vertical reels">
          {FEED.map((r) => (
            <div className="phone" key={r.k}>
              <a className="ph-link" href={r.u} target="_blank" rel="noopener" data-k={MEDIA[r.k] ? r.k : undefined}
                aria-label={`${r.c}: ${r.t}, ${fmtV(r.v, lang)} ${t("rc_views")}`} onClick={(e) => onPost(e, r.k)}>
                <div className="screen has-img" style={{ backgroundImage: `url(${thumb(r.k)})` }}>
                  <span className="rp"><svg width="18" height="18" viewBox="0 0 14 14" aria-hidden="true"><path d="M4 2v10l8-5z" fill="currentColor" /></svg></span>
                  <span className="rbar"><i /></span>
                </div>
                <div className="lbl"><span>{r.c}</span><span className="tc">{fmtV(r.v, lang)} ↗</span></div>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
