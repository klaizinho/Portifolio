"use client";
/* Field notes, showreel, kit and "What I cut" (the track list). */
import { useEffect, useRef, useState } from "react";
import { KIT, SHOWREEL, TRACKS } from "@/lib/content";
import { asset, media, tc } from "@/lib/format";
import { useSite } from "./Site";

export function FieldNotes() {
  const { t } = useSite();
  return (
    <section className="sec" id="field" style={{ paddingBottom: 0 }}>
      <div className="wrap post">
        <div className="print rv" style={{ transform: "rotate(-.8deg)" }}>
          <span className="tape" style={{ top: -12, left: "8%", transform: "rotate(-6deg)" }} aria-hidden="true" />
          <span className="stampc" aria-hidden="true">EL CHALTÉN<br />PATAGONIA<br />2026</span>
          <div className="plate"><img src={asset("img/fitzroy.webp")} alt="Woodcut-style print of Guilherme saluting by a glacial lake below Monte Fitz Roy, Patagonia" /></div>
          <div className="pcap"><span className="caption">Pl. I — Monte Fitz Roy</span><span className="type tc" style={{ color: "var(--ink-mute)" }}>49°16′S 73°03′W</span></div>
        </div>
        <div className="journal rv">
          <span className="label" style={{ background: "var(--green)" }}>{t("fn_eye")}</span>
          <h2 className="sec-title" style={{ marginTop: 18 }}><span>{t("fn_t1")}</span> <span className="pr">{t("fn_t2")}</span></h2>
          <p style={{ marginTop: 20 }} dangerouslySetInnerHTML={{ __html: t("fn_p") }} />
          <div className="coords type" style={{ marginTop: 22 }}><span>{t("fn_c1")}</span><span>{t("fn_c2")}</span></div>
        </div>
      </div>
    </section>
  );
}

export function Showreel() {
  const { t } = useSite();
  const vid = useRef<HTMLVideoElement>(null), tcRef = useRef<HTMLSpanElement>(null), bar = useRef<HTMLElement>(null);
  const [started, setStarted] = useState(false);
  const play = () => { const v = vid.current; if (!v) return; setStarted(true); v.muted = false; const p = v.play(); if (p && p.catch) p.catch(() => {}); };
  return (
    <section className="sec" id="reel">
      <div className="wrap reel-grid">
        <div className="rv">
          <span className="label">00:00:24:00 — V1</span>
          <h2 className="sec-title" style={{ marginTop: 18 }}><span>{t("reel_t1")}</span> <span className="pr">2026</span></h2>
          <p className="sec-lede" style={{ marginTop: 18 }}>{t("reel_p")}</p>
          <dl className="specs">
            <div><dt className="type">{t("spec_len")}</dt><dd>{SHOWREEL.len}</dd></div>
            <div><dt className="type">{t("spec_fmt")}</dt><dd>{SHOWREEL.fmt}</dd></div>
            <div><dt className="type">{t("spec_tools")}</dt><dd>Premiere · After Effects</dd></div>
            <div><dt className="type">{t("spec_flow")}</dt><dd>{t("spec_flow_v")}</dd></div>
          </dl>
        </div>
        <div className="print rv" style={{ transform: "rotate(1deg)" }}>
          <span className="tape" style={{ top: -12, left: "12%", transform: "rotate(-6deg)" }} aria-hidden="true" />
          <span className="tape" style={{ top: -10, right: "12%", transform: "rotate(5deg)" }} aria-hidden="true" />
          <div className="plate">
            <div className={"player has-vid" + (started ? " started" : "")}>
              <video ref={vid} preload="metadata" playsInline controls={started} poster={media(SHOWREEL.file, "jpg")} src={media(SHOWREEL.file, "mp4")}
                aria-label="Guilherme Klai showreel 2026"
                onTimeUpdate={(e) => { const v = e.currentTarget; if (tcRef.current) tcRef.current.textContent = tc(v.currentTime); if (bar.current && v.duration) bar.current.style.width = (v.currentTime / v.duration) * 100 + "%"; }} />
              {!started && (
                <button type="button" className="reel-start" onClick={play} aria-label={t("reel_note")}>
                  <span className="ptop tc" aria-hidden="true"><span>SHOWREEL_2026.mp4</span><span>1920×1080 · 25 FPS</span></span>
                  <span className="play" aria-hidden="true"><svg width="28" height="28" viewBox="0 0 14 14"><path d="M4 2v10l8-5z" fill="currentColor" /></svg></span>
                  <span className="note">{t("reel_note")}</span>
                  <span className="pbar tc" aria-hidden="true"><span ref={tcRef}>00:00:00:00</span><span className="ptrack"><i ref={bar} /></span><span>00:01:04:07</span></span>
                </button>
              )}
            </div>
          </div>
          <div className="pcap"><span className="caption">It. Showreel</span><span className="type" style={{ color: "var(--ink-mute)" }}>Nº 01 / 2026</span></div>
        </div>
      </div>
    </section>
  );
}

export function Kit() {
  const { t, lang } = useSite();
  return (
    <section className="sec" id="tools">
      <div className="wrap">
        <div className="sec-head rv">
          <h2 className="sec-title">{t("tl_t")}</h2>
          <p className="sec-lede">{t("tl_p")}</p>
        </div>
        <ul className="kitlist">
          {KIT.map((x, i) => x.h ? <li key={i} className="kh">{x.h[lang]}</li> : (
            <li key={i}>
              <span className="kn">{x.n}{x.x && <small>{x.x}</small>}</span>
              <span className="kr">{x.r![lang]}</span>
              <p className="kd">{x.d![lang]}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function WhatICut() {
  const { t, lang, reduce } = useSite();
  const [open, setOpen] = useState<string | null>(null);
  const [pre, setPre] = useState(true);
  const seq = useRef<HTMLDivElement>(null), ph = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = seq.current!;
    const on = () => {
      const r = el.getBoundingClientRect(), sp = Math.min(1, Math.max(0, (innerHeight - r.top) / (innerHeight + r.height)));
      if (ph.current) ph.current.style.left = `calc(26% + ${(sp * 74).toFixed(2)}%)`;
    };
    on(); addEventListener("scroll", on, { passive: true });
    let io: IntersectionObserver | null = null;
    if (reduce || el.getBoundingClientRect().top <= innerHeight) setPre(false);
    else { io = new IntersectionObserver((es) => { if (es[0].isIntersecting) { setPre(false); io?.disconnect(); } }, { threshold: 0.25 }); io.observe(el); }
    return () => { removeEventListener("scroll", on); io?.disconnect(); };
  }, [reduce]);

  return (
    <section className="sec band band-green lines torn-both" id="cut">
      <div className="wrap">
        <div className="sec-head rv">
          <div><span className="label" style={{ background: "var(--terra)" }}>Sequence 01 · 6 tracks</span>
            <h2 className="sec-title" style={{ marginTop: 18 }}><span>{t("cut_t1")}</span> <span className="pr">{t("cut_t2")}</span></h2></div>
          <p className="sec-lede">{t("cut_p")}</p>
        </div>
        <div className={"seq" + (pre ? " pre" : "")} ref={seq}>
          <div className="ruler type" aria-hidden="true"><div>Track</div><div className="ticks tc"><span>00:00</span><span>00:30</span><span>01:00</span><span>01:30</span><span>02:00</span></div></div>
          <div>
            {TRACKS.map((tr) => (
              <div key={tr.id} className={"track " + tr.k}>
                <button type="button" className="track-head" aria-expanded={open === tr.id} onClick={() => setOpen(open === tr.id ? null : tr.id)}>
                  <span className="tid mono">{tr.id}</span><strong>{tr.name[lang]}</strong><small>{tr.sub[lang]}</small>
                </button>
                <div className="lane">
                  {tr.clips.map((c, i) => <div key={i} className="clip" style={{ ["--g" as string]: c[0] }}>{c[1][lang]}</div>)}
                </div>
                {open === tr.id && (
                  <div className="detail">{tr.d.map((x, i) => <p key={i}><b>{x[0][lang]}</b>{x[1][lang]}</p>)}</div>
                )}
              </div>
            ))}
          </div>
          <div className="seq-ph" ref={ph} aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
