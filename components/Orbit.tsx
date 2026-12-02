"use client";
/* Hero: a ring of projected frames circles above the editor's head. Scrolling (or dragging,
   arrow keys, the arrow buttons) turns the ring; the front card lifts into a screen and plays.
   Layout runs every frame, so card geometry is written straight to the DOM from refs;
   everything textual is rendered by React. */
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { ORBIT, OCAT, OWORD } from "@/lib/content";
import { asset, eo3, fmtV, playSafe, ss, tc, thumb } from "@/lib/format";
import { grpItems, projById, useSite } from "./Site";

const N = ORBIT.length;
const clipSrc = (k: string) => asset(`clips/${k}.mp4`);

export default function Orbit() {
  const { t, lang, reduce, openPanel } = useSite();
  const secRef = useRef<HTMLElement>(null), stageRef = useRef<HTMLDivElement>(null), figRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<HTMLDivElement>(null), beamRef = useRef<HTMLDivElement>(null), wordBoxRef = useRef<HTMLDivElement>(null);
  const tcRef = useRef<HTMLSpanElement>(null), barRef = useRef<HTMLElement>(null), h1Ref = useRef<HTMLHeadingElement>(null);
  const cards = useRef<(HTMLButtonElement | null)[]>([]);
  const vids = useRef<HTMLVideoElement[][]>(ORBIT.map(() => []));
  const [cur, setCur] = useState(0);
  const [ghost, setGhost] = useState<{ w: string; id: number } | null>(null);
  const wordRef = useRef<string>("");

  /* mutable engine state (never triggers renders) */
  const S = useRef({ F: 0, tgt: 0, vel: 0, inK: 0, mx: 0, my: 0, lastT: 0, t0: 0, cur: -1, dragging: false, nav: false, visible: true, G: {} as Record<string, number> & { mob?: boolean }, on: [] as boolean[], reduce: false });
  S.current.reduce = reduce;

  const range = useCallback(() => {
    const sec = secRef.current!, st = stageRef.current!;
    const start = sec.offsetTop - (parseFloat(getComputedStyle(st).top) || 0);
    return { start, len: Math.max(1, sec.offsetHeight - st.offsetHeight) };
  }, []);
  const go = useCallback((i: number, instant = false) => {
    i = Math.max(0, Math.min(N - 1, i));
    const rg = range(); S.current.nav = true;
    window.scrollTo({ top: Math.round(rg.start + (rg.len * i) / (N - 1)) + 2, behavior: instant || S.current.reduce ? "auto" : "smooth" });
    setTimeout(() => { S.current.nav = false; }, 900);
  }, [range]);

  const measure = useCallback(() => {
    const st = stageRef.current, fig = figRef.current, h1 = h1Ref.current; if (!st || !fig || !h1) return;
    const r = st.getBoundingClientRect(), W = r.width, H = r.height, mob = W < 760;
    const fr = fig.getBoundingClientRect(), fx = fr.left - r.left, fy = fr.top - r.top;
    const G: Record<string, number> & { mob?: boolean } = { W, H, fh: fr.height };
    G.mob = mob;
    G.cx = fx + fr.width * 0.47;
    G.cy = fy + fr.height * (mob ? 0.03 : 0.05);
    G.rx = mob ? W * 0.46 : Math.min(W * 0.37, 580);
    G.ry = mob ? H * 0.045 : H * 0.085;
    G.rh = mob ? Math.max(42, H * 0.065) : Math.max(56, Math.min(96, H * 0.1));
    st.style.setProperty("--hx", G.cx + "px"); st.style.setProperty("--hy", G.cy - H * 0.08 + "px");
    const ringTop = G.cy - G.ry - G.rh * 0.5;
    const ib = h1.getBoundingClientRect().bottom - r.top;
    if (mob) st.style.setProperty("--cty", ib + 8 + "px");
    const topMin = mob ? ib + 58 : 18;
    if (!mob) { st.style.setProperty("--nx", fx + fr.width * 0.94 + "px"); st.style.setProperty("--ny", fy + fr.height * 0.41 + "px"); }
    const pth = pathRef.current!;
    pth.style.width = G.rx * 2 + "px"; pth.style.height = G.ry * 2 + "px";
    pth.style.transform = `translate(${G.cx - G.rx}px,${G.cy - G.ry}px)`;
    G.sx = mob ? W * 0.5 : G.cx;
    G.hBot = ringTop - (mob ? 10 : 16);
    G.vBot = ringTop + G.rh * 0.35;
    G.sh = Math.max(80, Math.min(mob ? H * 0.24 : H * 0.34, G.hBot - topMin, ((mob ? W * 0.86 : W * 0.4) * 9) / 16));
    G.svh = Math.max(120, Math.min(mob ? H * 0.34 : H * 0.46, G.vBot - topMin));
    S.current.G = G;
  }, []);

  const fitWord = useCallback(() => {
    const box = wordBoxRef.current, W = S.current.G.W; if (!box || !W) return;
    box.style.fontSize = "";
    const max = parseFloat(getComputedStyle(box).fontSize), word = box.querySelector<HTMLElement>("#ohWord");
    const ww = word ? word.getBoundingClientRect().width : 0, lim = W * 0.96;
    if (ww > lim) box.style.fontSize = (max * lim) / ww + "px";
  }, []);

  const layout = useCallback((now = performance.now()) => {
    const s = S.current, g = s.G; if (!g.W) return;
    const step = (Math.PI * 2) / N, kin = eo3(s.inK), live = !s.reduce;
    const gcx = g.cx + (g.mob ? 0 : s.mx * 16), gry = g.ry * (1 + (g.mob ? 0 : s.my * 0.45)), grx = g.rx * (0.2 + 0.8 * kin);
    const tilt = Math.max(-13, Math.min(13, -s.vel * 5.5));
    let best: { lift: number; cx: number; cy: number; w: number; h: number } | null = null;
    ORBIT.forEach((o, i) => {
      const b = cards.current[i]; if (!b) return;
      let d = i - s.F; while (d > N / 2) d -= N; while (d < -N / 2) d += N;
      const a = Math.PI / 2 + d * step, z = Math.sin(a), sc = 0.5 + (0.5 * (z + 1)) / 2;
      const lift = ss(0.42, 0.1, Math.abs(i - s.F));
      const rh = g.rh * sc, rw = o.v ? rh * 0.62 : o.sq ? rh * 1.05 : (rh * 16) / 9;
      const bob = live ? Math.sin(now / 1100 + i * 1.9) * g.rh * 0.07 : 0;
      const rx = gcx + Math.cos(a) * grx, ry = g.cy + Math.sin(a) * gry + bob;
      const shh = o.v ? g.svh : o.sq ? Math.min(g.svh * 0.8, g.sh * 1.3) : g.sh;
      const sw = o.v ? (shh * 9) / 16 : o.sq ? shh : (shh * 16) / 9, scy = (o.v ? g.vBot : g.hBot) - shh / 2;
      const w = rw + (sw - rw) * lift, h = rh + (shh - rh) * lift, cx = rx + (g.sx - rx) * lift, cy = ry + (scy - ry) * lift;
      const rot = Math.sin(d * step) * -62 * (1 - lift) + tilt * lift;
      b.style.width = w.toFixed(1) + "px"; b.style.height = h.toFixed(1) + "px";
      b.style.transform = `translate3d(${(cx - w / 2).toFixed(1)}px,${(cy - h / 2).toFixed(1)}px,0) perspective(900px) rotateY(${rot.toFixed(2)}deg)`;
      b.style.zIndex = String(lift > 0.05 ? 7 : z > 0 ? 6 : 2);
      b.style.opacity = ((0.42 + (0.58 * (z + 1)) / 2 + lift) * kin).toFixed(3);
      b.style.setProperty("--g", (1 - lift).toFixed(3));
      b.style.setProperty("--bz", lift > 0.05 || z > -0.15 ? "0" : ((-z - 0.15) * 1.9).toFixed(2));
      b.tabIndex = lift > 0.5 ? 0 : -1;
      if (!best || lift > best.lift) best = { lift, cx, cy, w, h };
      const on = lift > 0.85;
      if (on !== s.on[i]) {
        s.on[i] = on; b.classList.toggle("on", on);
        vids.current[i].forEach((v) => (on && s.visible && !s.reduce ? playSafe(v) : v.pause()));
      }
    });
    const beam = beamRef.current;
    if (beam && best) {   /* the projection: a cone of light from his eyes up to the lifted screen */
      const B = best as { lift: number; cx: number; cy: number; w: number; h: number };
      const sx = g.cx + g.fh * 0.012, sy = g.cy + g.fh * 0.045, yb = B.cy + B.h / 2 - 2, xl = B.cx - B.w / 2 + 4, xr = B.cx + B.w / 2 - 4;
      beam.style.clipPath = `polygon(${(sx - 7).toFixed(1)}px ${sy.toFixed(1)}px,${xl.toFixed(1)}px ${yb.toFixed(1)}px,${xr.toFixed(1)}px ${yb.toFixed(1)}px,${(sx + 7).toFixed(1)}px ${sy.toFixed(1)}px)`;
      beam.style.opacity = (Math.pow(B.lift, 2) * kin * (live ? 0.86 + 0.14 * Math.sin(now / 90) * Math.sin(now / 37) : 1)).toFixed(3);
      beam.style.setProperty("--by", sy.toFixed(0) + "px"); beam.style.setProperty("--bx", sx.toFixed(0) + "px");
    }
    const c = Math.max(0, Math.min(N - 1, Math.round(s.F)));
    if (c !== s.cur) { s.cur = c; s.t0 = performance.now(); setCur(c); }
  }, []);

  const onScroll = useCallback(() => {
    const s = S.current; if (!secRef.current) return;
    const rg = range(), p = Math.min(1, Math.max(0, (scrollY - rg.start) / rg.len)), raw = p * (N - 1), base = Math.floor(raw), fr = raw - base;
    if (s.dragging) return;
    s.tgt = Math.min(N - 1, base + ss(0.22, 0.78, fr));
    if (s.reduce) { s.F = s.tgt; layout(); }
  }, [range, layout]);

  /* the engine: rAF loop, scroll, resize, visibility, drag, keys */
  useEffect(() => {
    const s = S.current, st = stageRef.current!, sec = secRef.current!;
    s.inK = s.reduce ? 1 : 0; s.t0 = performance.now();
    sec.style.setProperty("--ohN", String(N));
    const resize = () => {
      const hd = document.querySelector<HTMLElement>(".top");
      if (hd) document.documentElement.style.setProperty("--hh", hd.offsetHeight + "px");
      measure(); fitWord(); onScroll(); layout();
    };
    let raf = 0;
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - (s.lastT || now)) / 1000); s.lastT = now;
      if (s.visible && !s.reduce) {
        if (s.inK < 1) s.inK = Math.min(1, s.inK + dt / 1.25);
        const prev = s.F; s.F += (s.tgt - s.F) * (1 - Math.exp(-dt * 8.5)); if (Math.abs(s.tgt - s.F) < 0.0004) s.F = s.tgt;
        s.vel += ((s.F - prev) / Math.max(dt, 0.001) - s.vel) * Math.min(1, dt * 10);
        layout(now);
      }
      if (s.visible && s.cur >= 0) {
        const secs = (now - s.t0) / 1000, k = (secs % 8) / 8;
        if (tcRef.current) tcRef.current.textContent = tc(secs);
        if (barRef.current) barRef.current.style.width = (k * 100).toFixed(1) + "%";
        const pb = cards.current[s.cur]?.querySelector<HTMLElement>(".pb");
        if (pb) pb.style.width = (s.on[s.cur] ? (k * 100).toFixed(1) : 0) + "%";
      }
      raf = requestAnimationFrame(tick);
    };
    let rt: ReturnType<typeof setTimeout>;
    const onResize = () => { clearTimeout(rt); rt = setTimeout(resize, 120); };
    const io = new IntersectionObserver((es) => {
      s.visible = es[0].isIntersecting;
      ORBIT.forEach((_, i) => vids.current[i].forEach((v) => (s.visible && s.on[i] && !s.reduce ? playSafe(v) : v.pause())));
    });
    io.observe(sec);

    /* drag / swipe sideways turns the reel; mouse position tilts it */
    let sx = 0, sy = 0, base = 0, mode = 0, moved = false;
    const down = (e: PointerEvent) => { if (e.button) return; sx = e.clientX; sy = e.clientY; base = s.tgt; mode = 1; moved = false; };
    const move = (e: PointerEvent) => {
      if (!mode) {
        if (e.pointerType === "mouse") { const r = st.getBoundingClientRect(); s.mx = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1)); s.my = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1)); }
        return;
      }
      const dx = e.clientX - sx, dy = e.clientY - sy;
      if (mode === 1) { if (Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy) * 1.2) { mode = 2; s.dragging = true; st.classList.add("dragging"); } else if (Math.abs(dy) > 14) { mode = 0; return; } }
      if (mode === 2) { moved = true; s.tgt = Math.max(0, Math.min(N - 1, base - dx / Math.max(220, (s.G.W || 0) * 0.3))); }
    };
    const end = () => {
      if (mode === 2) { const i = Math.round(s.tgt + (s.tgt > base ? 0.25 : s.tgt < base ? -0.25 : 0)); s.dragging = false; st.classList.remove("dragging"); go(i); }
      mode = 0;
    };
    const clickCap = (e: MouseEvent) => { if (moved) { e.stopPropagation(); e.preventDefault(); moved = false; } };
    const noDrag = (e: DragEvent) => e.preventDefault();
    const keys = (e: KeyboardEvent) => {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      if (!s.visible || document.querySelector(".lb:not([hidden]), .panel-wrap:not([hidden])")) return;
      const tg = e.target as HTMLElement | null, tn = tg?.tagName;
      if (tn === "INPUT" || tn === "TEXTAREA" || tn === "SELECT" || tg?.closest?.(".gc-track, video")) return;
      const rg = range(); if (scrollY > rg.start + rg.len + 40) return;
      go(s.cur + (e.key === "ArrowRight" ? 1 : -1));
    };
    st.addEventListener("dragstart", noDrag);
    st.addEventListener("pointerdown", down);
    st.addEventListener("click", clickCap, true);
    addEventListener("pointermove", move, { passive: true });
    addEventListener("pointerup", end); addEventListener("pointercancel", end);
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onResize);
    document.addEventListener("keydown", keys);
    resize(); raf = requestAnimationFrame(tick);
    document.fonts?.ready.then(resize);
    return () => {
      cancelAnimationFrame(raf); io.disconnect(); clearTimeout(rt);
      st.removeEventListener("dragstart", noDrag); st.removeEventListener("pointerdown", down); st.removeEventListener("click", clickCap, true);
      removeEventListener("pointermove", move); removeEventListener("pointerup", end); removeEventListener("pointercancel", end);
      removeEventListener("scroll", onScroll); removeEventListener("resize", onResize); document.removeEventListener("keydown", keys);
    };
  }, [measure, fitWord, onScroll, layout, go, range]);

  /* reduced motion arrives after mount: skip the entrance and place the ring at once */
  useEffect(() => { if (reduce) { S.current.inK = 1; S.current.F = S.current.tgt; layout(); } }, [reduce, layout]);

  /* language changes the category row and labels: re-measure */
  useLayoutEffect(() => { measure(); fitWord(); onScroll(); layout(); }, [lang, measure, fitWord, onScroll, layout]);

  /* the big category word behind him: razor-cut swap when the category changes */
  const o = ORBIT[cur], p = projById(o.pid);
  const word = OWORD[o.cat][lang];
  useEffect(() => {
    const old = wordRef.current;
    if (old && old !== word && !reduce) {
      const id = Date.now(); setGhost({ w: old, id });
      const tm = setTimeout(() => setGhost((g) => (g && g.id === id ? null : g)), 620);
      wordRef.current = word; fitWord();
      return () => clearTimeout(tm);
    }
    wordRef.current = word; fitWord();
  }, [word, reduce, fitWord]);

  const views = (() => {
    if (!p) return "";
    const it = grpItems(p);
    if (it.length > 1) return `${fmtV(p.views, lang)} ${t("rc_views")} · ${it.length} ${t("rc_videos")}`;
    return p.views ? `${fmtV(p.views, lang)} ${t("rc_views")}` : p.fmt;
  })();
  const pad = (n: number) => (n < 10 ? "0" : "") + n;

  return (
    <section className="oh" id="top" ref={secRef} aria-label="Guilherme Klai, video editor: selected work">
      <div className="oh-stage" id="ohStage" ref={stageRef}>
        <div className="oh-halo" aria-hidden="true" />
        <div className="oh-word" aria-hidden="true" ref={wordBoxRef}>
          <span id="ohWord" key={word} className={wordRef.current && wordRef.current !== word && !reduce ? "swap" : ghost ? "swap" : ""} data-w={word}>{word}</span>
          {ghost && <><span className="ghost" data-w={ghost.w}>{ghost.w}</span><i className="cutl" /></>}
        </div>
        <div className="oh-intro">
          <h1 ref={h1Ref}><span className="oh-name">Guilherme Klai</span> <span className="oh-role">{t("oh_role")}</span></h1>
          <p className="oh-lede">{t("oh_lede")}</p>
          <div className="oh-ctas"><a className="btn btn-ink" href="#work">{t("oh_cta1")}</a><a className="btn btn-ghost" href="#contact">{t("cta_brief")}</a></div>
        </div>
        <ol className="oh-cats" aria-label="Formats">
          {Object.keys(OCAT).map((c) => {
            const idx = ORBIT.map((x, i) => (x.cat === c ? i : -1)).filter((i) => i >= 0);
            return (
              <li key={c}>
                <button type="button" data-c={c} aria-current={o.cat === c} onClick={() => go(idx[0])}>
                  <span className="lg">{OCAT[c][lang]}</span><span className="sh">{OWORD[c][lang]}</span><sup>{pad(idx.length)}</sup>
                </button>
              </li>
            );
          })}
        </ol>
        <div className="oh-path" ref={pathRef} aria-hidden="true" />
        <div className="oh-beam" ref={beamRef} aria-hidden="true" />
        <div className="oh-ring">
          {ORBIT.map((it, i) => {
            const pr = projById(it.pid);
            const wipe = it.kind === "wipe";
            const cls = "oh-card" + (wipe ? " wipe" + (it.vr ? " wv" : "") : it.clip || it.src ? " vid" : " kb");
            const reg = (v: HTMLVideoElement | null) => { if (v && !vids.current[i].includes(v)) { v.muted = true; vids.current[i].push(v); } };
            const vprops = { muted: true, loop: true, playsInline: true, "aria-hidden": true, onPlaying: (e: React.SyntheticEvent<HTMLVideoElement>) => e.currentTarget.classList.add("ok") } as const;
            return (
              <button key={i} type="button" className={cls} ref={(el) => { cards.current[i] = el; }}
                aria-label={`${OCAT[it.cat][lang]}: ${pr ? pr.title[lang] + ", " + pr.client : ""}`}
                onClick={(e) => { if (i === S.current.cur) { if (pr) openPanel(pr, e.currentTarget); } else go(i); }}
                onFocus={() => { if (!S.current.nav) go(i, true); }}>
                <span className="m">
                  {wipe ? (
                    <>
                      <img alt="" draggable={false} decoding="async" src={thumb(it.raw!)} />
                      <img alt="" draggable={false} decoding="async" className="after" src={thumb(it.img)} />
                      {it.vr && <video ref={reg} preload="metadata" src={asset(it.vr)} {...vprops} />}
                      {it.vf && <video ref={reg} preload="metadata" className="after" src={asset(it.vf)} {...vprops}
                        onTimeUpdate={(e) => { const a = vids.current[i][0], b = e.currentTarget; if (a && a !== b && Math.abs(a.currentTime - b.currentTime) > 0.25) a.currentTime = b.currentTime; }} />}
                      <span className="wl" />
                    </>
                  ) : (
                    <>
                      <img alt="" draggable={false} decoding="async" src={thumb(it.img)} />
                      {it.src && <video ref={reg} preload="metadata" src={asset(it.src)} {...vprops} onError={(e) => e.currentTarget.remove()} />}
                      {!it.src && it.clip && <video ref={reg} preload="auto" src={clipSrc(it.clip)} {...vprops} onError={(e) => e.currentTarget.remove()} />}
                    </>
                  )}
                </span>
                <span className="pb" />
                <span className="ptag">{wipe ? t("oh_compare") : it.clip || it.src ? "▶ " + t("oh_playing") : "▶ " + t("oh_preview")}</span>
                {wipe && <><span className="wtag l">{t("raw")}</span><span className="wtag r">{t("final")}</span></>}
              </button>
            );
          })}
        </div>
        <div className="oh-fig" ref={figRef}>
          <img src={asset("img/hero-fig.webp")} alt="Halftone print of Guilherme shading his eyes with one hand, looking up at his projects circling above his head" width={980} height={1072} />
        </div>
        <div className="oh-now">
          <div className="oh-now-top"><span className="oh-live"><i /><span>{OCAT[o.cat][lang]}</span></span><span className="tc" ref={tcRef}>00:00:00:00</span></div>
          <p className="oh-title">{p?.title[lang]}</p>
          <p className="oh-client">{p ? `${p.client} · ${views}` : ""}</p>
          <div className="oh-bar"><i ref={barRef} /></div>
          <button type="button" className="oh-open" onClick={(e) => { if (p) openPanel(p, e.currentTarget); }}>{t("oh_open")}</button>
        </div>
        <div className="oh-foot">
          <button type="button" className="oh-arr" aria-label={t("rc_prev")} onClick={() => go(S.current.cur - 1)}>&#8592;</button>
          <span className="tc">{pad(cur + 1)} / {pad(N)}</span>
          <button type="button" className="oh-arr" aria-label={t("rc_next")} onClick={() => go(S.current.cur + 1)}>&#8594;</button>
          <span>{t("oh_scroll")}</span>
        </div>
        <span className="crop c1" aria-hidden="true" /><span className="crop c2" aria-hidden="true" /><span className="crop c3" aria-hidden="true" /><span className="crop c4" aria-hidden="true" />
      </div>
    </section>
  );
}
