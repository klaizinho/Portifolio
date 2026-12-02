"use client";
/* "Under the video": the real Premiere timeline of TJ Power's 5.1M-view episode,
   built track by track as you scroll. The canvas is redrawn imperatively; texts are React. */
import { useCallback, useEffect, useRef, useState } from "react";
import { UNDER_STEPS as STEPS } from "@/lib/content";
import { TLD } from "@/lib/timeline";
import { asset, mmss, playSafe } from "@/lib/format";
import { useSite } from "./Site";

const COL = ["#F4EBDA", "#F4EBDA", "#F4EBDA", "#F4EBDA", "#DE966E", "#6F8A92", "#6E8B63", "#56846A", "#B5532F", "#B5532F"];
const STAGE_OF = [3, 3, 3, 3, 2, 0, 0, 4, 4, 4]; /* which step fills each track */
const N = STEPS.length;
const ez = (x: number) => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };
const FRAMES = ["under-a", "under-b", "under-e", "under-d", "under-c"];

export default function Under() {
  const { t, lang, reduce } = useSite();
  const sec = useRef<HTMLElement>(null), stage = useRef<HTMLDivElement>(null), cv = useRef<HTMLCanvasElement>(null);
  const frame = useRef<HTMLDivElement>(null), prevBox = useRef<HTMLDivElement>(null), vid = useRef<HTMLVideoElement>(null);
  const flash = useRef<HTMLSpanElement>(null), num = useRef<HTMLSpanElement>(null), tip = useRef<HTMLSpanElement>(null), nav = useRef<HTMLOListElement>(null);
  const [step, setStep] = useState(0);
  const S = useRef({ step: -1, q: 0, hoverX: -1, dirty: false, vis: false, lang: "en", reduce: false });
  S.current.lang = lang; S.current.reduce = reduce;

  const range = useCallback(() => {
    const s = sec.current!, st = stage.current!;
    return { start: s.offsetTop - (parseFloat(getComputedStyle(st).top) || 0), len: Math.max(1, s.offsetHeight - st.offsetHeight) };
  }, []);
  const geom = () => { const c = cv.current!, w = c.clientWidth, h = c.clientHeight, lab = w < 600 ? 34 : 96; return { w, h, x0: lab, x1: w - 8, rul: 22, gg: 8, rh: (h - 22 - 8 - 6) / 10 }; };
  const span = () => { const s = S.current, z = s.step === 5 ? ez(s.q / 0.8) : 0; return TLD.dur * Math.pow(100 / TLD.dur, z); };

  const draw = useCallback(() => {
    const s = S.current; s.dirty = false;
    const c = cv.current; if (!c) return; const ctx = c.getContext("2d"); if (!ctx) return;
    const g = geom(); if (!g.w || !g.h) return;
    const d = Math.min(2, window.devicePixelRatio || 1);
    if (c.width !== Math.round(g.w * d) || c.height !== Math.round(g.h * d)) { c.width = Math.round(g.w * d); c.height = Math.round(g.h * d); }
    ctx.setTransform(d, 0, 0, d, 0, 0); ctx.clearRect(0, 0, g.w, g.h);
    const Tw = span(), sx = (g.x1 - g.x0) / Tw, wide = g.x0 > 60, step = s.step, q = s.q;
    /* ruler */
    const st = [5, 10, 30, 60, 120, 300].filter((v) => v * sx >= 64)[0] || 300;
    ctx.font = "11px ui-monospace,Menlo,Consolas,monospace"; ctx.textBaseline = "top";
    for (let tt = 0; tt <= Tw; tt += st) { const x = g.x0 + tt * sx; ctx.fillStyle = "rgba(244,235,218,.35)"; ctx.fillRect(x, 4, 1, 14); ctx.fillStyle = "rgba(244,235,218,.6)"; ctx.fillText(mmss(tt), x + 4, 4); }
    let ph = g.x0;
    TLD.tr.forEach((tr, i) => {
      const y = g.rul + i * g.rh + (i >= 6 ? g.gg : 0), h = g.rh - 3;
      ctx.fillStyle = "rgba(244,235,218,.05)"; ctx.fillRect(g.x0, y, g.x1 - g.x0, h);
      ctx.fillStyle = "rgba(244,235,218,.9)"; ctx.font = "600 12px system-ui,sans-serif"; ctx.textBaseline = "middle"; ctx.fillText(tr.n, 8, y + h / 2);
      if (wide) { ctx.fillStyle = "rgba(244,235,218,.45)"; ctx.fillText(tr.d, 34, y + h / 2); }
      const so = STAGE_OF[i], rv = step > so ? 1 : step === so ? q : 0, main = i === 5 || i === 6;
      const cutRv = main ? (step > 1 ? 1 : step === 1 ? q : 0) : rv, xr = g.x0 + Math.min(Tw, TLD.dur * cutRv) * sx;
      if (main && rv > 0 && cutRv < 1) { /* the uncut recording: one long block */
        const xa = Math.max(xr, g.x0), xb = g.x0 + Math.min(Tw, TLD.dur * rv) * sx;
        if (xb > xa) { ctx.globalAlpha = 0.45; ctx.fillStyle = COL[i]; ctx.fillRect(xa, y + 2, xb - xa, h - 4); ctx.globalAlpha = 1; }
        if (step === 0) ph = Math.max(ph, xb);
      }
      if (cutRv > 0) {
        const cc = tr.c;
        for (let k = 0; k < cc.length; k += 2) {
          const s0 = cc[k] / 10; if (s0 > Tw) break; const xs = g.x0 + s0 * sx; if (xs > xr) break;
          const xe = Math.min(g.x0 + (s0 + cc[k + 1] / 10) * sx, xr, g.x1);
          ctx.globalAlpha = (k / 2) % 2 ? 0.76 : 1; ctx.fillStyle = COL[i]; ctx.fillRect(xs, y + 2, Math.max(1, xe - xs - 1), h - 4);
        }
        ctx.globalAlpha = 1; if (step === so || (main && step === 1)) ph = Math.max(ph, xr);
      }
    });
    if (step === 5) ph = g.x0 + (g.x1 - g.x0) * Math.min(1, q * 0.9);
    const yb = g.rul + 10 * g.rh + g.gg - 2;
    ctx.fillStyle = "#DE966E"; ctx.fillRect(ph - 1, 2, 2, yb);
    ctx.beginPath(); ctx.moveTo(ph - 7, 0); ctx.lineTo(ph + 7, 0); ctx.lineTo(ph, 11); ctx.closePath(); ctx.fill();
    if (s.hoverX >= g.x0 && s.hoverX <= g.x1) { ctx.fillStyle = "rgba(244,235,218,.55)"; ctx.fillRect(s.hoverX, 18, 1, yb - 18); }
  }, []);
  const redraw = useCallback(() => { const s = S.current; if (!s.dirty) { s.dirty = true; requestAnimationFrame(draw); } }, [draw]);

  const writeNum = useCallback(() => {
    const s = S.current, st = STEPS[s.step]; if (!st || !num.current) return;
    num.current.textContent = st.n < 0 ? (s.lang === "pt" ? "5,1M" : "5.1M") : String(Math.round(st.n * ez(s.q / 0.85)));
  }, []);

  useEffect(() => {
    const s = S.current;
    const fitFrame = () => {
      const pb = prevBox.current, fr = frame.current; if (!pb || !fr) return;
      const w = pb.clientWidth, h = pb.clientHeight; if (!w) return;
      let fw = Math.min(w - 6, ((h - 6) * 16) / 9); if (h < 40) fw = w - 6;
      fr.style.width = Math.round(fw) + "px"; fr.style.height = Math.round((fw * 9) / 16) + "px";
    };
    const onScr = () => {
      const rg = range(), p = Math.min(1, Math.max(0, (scrollY - rg.start) / rg.len)), sx = Math.min(N - 0.0001, p * N), i = Math.floor(sx);
      s.q = Math.min(1, Math.max(0, (sx - i - 0.06) / 0.72));
      if (i !== s.step) {
        s.step = i; setStep(i);
        if (i === 5 && s.vis && !s.reduce) playSafe(vid.current); else vid.current?.pause();
        const nb = nav.current?.children[i] as HTMLElement | undefined, nv = nav.current;
        if (nb && nv && nv.scrollWidth > nv.clientWidth + 4) nv.scrollTo({ left: Math.max(0, nb.offsetLeft - nv.offsetLeft - 60), behavior: s.reduce ? "auto" : "smooth" });
        const f = flash.current; if (f) { f.classList.remove("go"); void f.offsetWidth; if (!s.reduce) f.classList.add("go"); }
      }
      writeNum(); redraw();
    };
    const rs = () => { fitFrame(); s.dirty = false; onScr(); };
    let rt: ReturnType<typeof setTimeout>;
    const onResize = () => { clearTimeout(rt); rt = setTimeout(rs, 120); };
    const io = new IntersectionObserver((es) => { s.vis = es[0].isIntersecting; if (!s.vis) vid.current?.pause(); else if (s.step === 5 && !s.reduce) playSafe(vid.current); });
    io.observe(sec.current!);
    addEventListener("scroll", onScr, { passive: true }); addEventListener("resize", onResize);
    rs(); const t2 = setTimeout(rs, 400);
    return () => { io.disconnect(); removeEventListener("scroll", onScr); removeEventListener("resize", onResize); clearTimeout(rt); clearTimeout(t2); };
  }, [range, redraw, writeNum]);
  useEffect(() => { writeNum(); }, [lang, writeNum]);

  const cur = STEPS[step];
  const jump = (i: number) => { const rg = range(); window.scrollTo({ top: Math.round(rg.start + (rg.len * (i + 0.86)) / N), behavior: reduce ? "auto" : "smooth" }); };

  return (
    <section className="un" id="under" ref={sec} aria-label="Under the video: the real Premiere timeline of a 5.1M-view episode">
      <div className="un-stage" ref={stage}>
        <div className="un-prev" ref={prevBox}>
          <div className="un-frame" ref={frame}>
            {FRAMES.map((f, k) => <img key={f} src={asset(`media/${f}.jpg`)} alt="" loading={k ? "lazy" : undefined} className={k === Math.min(step, 4) ? "on" : undefined} />)}
            <video ref={vid} muted loop playsInline preload="none" poster={asset("media/under-e.jpg")} src={asset("media/under-final.mp4")} aria-hidden="true" className={step === 5 ? "on" : undefined} />
            <span className="un-flash" ref={flash} aria-hidden="true" />
            <span className="un-tag tc">{cur.tag}</span>
          </div>
        </div>
        <div className="un-info">
          <p className="un-kick"><span>TJ Power</span> <span>{t("un_k")}</span></p>
          <h2 className="un-title">{t("un_t")}</h2>
          <p className="un-big"><span className="n" ref={num}>0</span><span className="l">{cur.lab[lang]}</span></p>
          <p className="un-desc">{cur.d[lang]}</p>
          <a className="un-link" href="https://www.youtube.com/watch?v=0S0aCIoJUl8" target="_blank" rel="noopener" hidden={step !== 5}>{t("un_watch")}</a>
          <ol className="un-nav" ref={nav}>
            {STEPS.map((s, i) => (
              <li key={i}>
                <button type="button" aria-current={i === step} className={i < step ? "done" : undefined} onClick={() => jump(i)}>
                  <b>0{i + 1}</b><span>{s.nav[lang]}</span>
                </button>
              </li>
            ))}
          </ol>
        </div>
        <div className="un-tl">
          <canvas ref={cv} role="img" aria-label="Premiere timeline of the episode: 6 video tracks and 4 audio tracks, 1,071 clips"
            onPointerMove={(e) => {
              const s = S.current, r = cv.current!.getBoundingClientRect(), g = geom(), tp = tip.current!;
              s.hoverX = e.clientX - r.left;
              if (s.hoverX < g.x0 || s.hoverX > g.x1) { s.hoverX = -1; tp.hidden = true; }
              else { tp.hidden = false; tp.style.left = s.hoverX + "px"; tp.textContent = mmss(((s.hoverX - g.x0) / (g.x1 - g.x0)) * span()); }
              redraw();
            }}
            onPointerLeave={() => { S.current.hoverX = -1; if (tip.current) tip.current.hidden = true; redraw(); }} />
          <span className="un-tip tc" ref={tip} hidden />
        </div>
        <p className="un-meta tc"><span>Worst to best.prproj</span><span>{t("un_meta")}</span></p>
      </div>
    </section>
  );
}
