"use client";
/* Before / after pieces: the High Performance trailer wipe and the Alex phone-clip vs short. */
import { useEffect, useRef, useState } from "react";
import { AB } from "@/lib/content";
import { media, mmss, playSafe } from "@/lib/format";
import { useSite } from "./Site";

const Knob = () => (
  <span className="knob" aria-hidden="true">
    <svg width="22" height="14" viewBox="0 0 22 14"><path d="M7 2 2 7l5 5M15 2l5 5-5 5" stroke="currentColor" strokeWidth="2" fill="none" /></svg>
  </span>
);
export { Knob };

/** trial edit vs finished trailer: one frame, a wipe, the sound follows the bigger side */
export function TrailerWipe() {
  const { t } = useSite();
  const frame = useRef<HTMLDivElement>(null), a = useRef<HTMLVideoElement>(null), b = useRef<HTMLVideoElement>(null);
  const [pos, setPos] = useState(50), [playing, setPlaying] = useState(false), [soundOn, setSoundOn] = useState(false), [time, setTime] = useState(0);

  useEffect(() => {
    if (a.current) a.current.muted = !(soundOn && pos > 50);
    if (b.current) b.current.muted = !(soundOn && pos <= 50);
  }, [soundOn, pos]);
  useEffect(() => {
    const io = new IntersectionObserver((es) => { if (!es[0].isIntersecting) { a.current?.pause(); b.current?.pause(); setPlaying(false); } });
    if (frame.current) io.observe(frame.current);
    return () => io.disconnect();
  }, []);
  const play = () => {
    const A = a.current!, B = b.current!;
    if (!playing) { if (B.ended || B.currentTime === 0) { A.currentTime = 0; B.currentTime = 0; } playSafe(A); playSafe(B); setPlaying(true); }
    else { A.pause(); B.pause(); setPlaying(false); }
  };

  return (
    <section className="sec band band-green torn-both" id="before-after">
      <div className="wrap">
        <div className="sec-head rv">
          <h2 className="sec-title">{t("rg_t")}</h2>
          <p className="sec-lede">{t("rg_p")}</p>
        </div>
        <div className="tw rv">
          <div className="tw-frame" ref={frame} style={{ ["--pos" as string]: pos + "%" }}>
            <video ref={a} muted loop playsInline preload="auto" poster={media("poster-trial", "jpg")} src={media("hp-trial", "mp4")} aria-hidden="true" />
            <video ref={b} className="after" muted loop playsInline preload="auto" poster={media("poster-final", "jpg")} src={media("hp-final", "mp4")} aria-hidden="true"
              onTimeUpdate={(e) => { const B = e.currentTarget, A = a.current; setTime(B.currentTime); if (A && Math.abs(A.currentTime - B.currentTime) > 0.4 && B.currentTime < A.duration) A.currentTime = B.currentTime; }}
              onSeeked={(e) => { if (a.current) a.current.currentTime = Math.min(e.currentTarget.currentTime, a.current.duration || 0); }} />
            <span className="tw-tag l">{t("rg_a")}</span><span className="tw-tag r">{t("rg_b")}</span>
            <div className="tw-handle"><Knob /></div>
            <input type="range" min={0} max={100} value={pos} aria-label="Compare the trial edit and the finished trailer" onChange={(e) => setPos(+e.target.value)} />
          </div>
          <div className="tw-bar">
            <button type="button" className="tw-btn" onClick={play}><span className="i">{playing ? "❚❚" : "▶"}</span> <span>{t(playing ? "rg_pause" : "rg_play")}</span></button>
            <button type="button" className="tw-btn ghost" aria-pressed={soundOn} onClick={() => { setSoundOn(!soundOn); if (!playing) play(); }}>
              <span>{t(soundOn ? "rg_sound_off" : "rg_sound")}</span>
            </button>
            <span className="tw-tc tc">{mmss(time)}</span>
            <span className="tw-hint">{t("rg_hint")}</span>
          </div>
        </div>
        <ul className="rough-list rv">
          {[1, 2, 3].map((n) => <li key={n}><b>{t(`rg_l${n}`)}</b><span>{t(`rg_l${n}d`)}</span></li>)}
        </ul>
      </div>
    </section>
  );
}

/** Alex Partridge: phone clip that arrives vs illustrated square short that goes out */
export function AlexCompare() {
  const { t, lang, reduce } = useSite();
  const stage = useRef<HTMLDivElement>(null), r = useRef<HTMLVideoElement>(null), f = useRef<HTMLVideoElement>(null);
  const [sel, setSel] = useState(0), [playing, setPlaying] = useState(false), [sound, setSound] = useState(false), [time, setTime] = useState(0);
  const playingRef = useRef(false); playingRef.current = playing;
  const go = () => { playSafe(r.current); playSafe(f.current); setPlaying(true); };
  const stop = () => { r.current?.pause(); f.current?.pause(); setPlaying(false); };
  const restart = () => { if (r.current) r.current.currentTime = 0; if (f.current) f.current.currentTime = 0; go(); };

  useEffect(() => { if (f.current) f.current.muted = !sound; if (r.current) r.current.muted = true; }, [sound, sel]);
  useEffect(() => { if (playingRef.current) go(); }, [sel]);
  useEffect(() => {
    const io = new IntersectionObserver((es) => { if (es[0].isIntersecting) { if (!playingRef.current && !reduce) go(); } else if (playingRef.current) stop(); }, { threshold: 0.35 });
    if (stage.current) io.observe(stage.current);
    return () => io.disconnect();
  }, [reduce]);

  const a = AB[sel];
  return (
    <section className="sec band band-ink" id="alex-ba">
      <div className="wrap">
        <div className="sec-head rv">
          <p className="kicker">{t("ab_k")}</p>
          <h2 className="sec-title">{t("ab_t")}</h2>
          <p className="sec-lede">{t("ab_p")}</p>
        </div>
        <div className="ab rv">
          <div className="ab-tabs" role="group" aria-label="Choose a short">
            {AB.map((x, i) => (
              <button key={x.fin} type="button" aria-pressed={i === sel} onClick={() => setSel(i)}>{x.t[lang]}<small>{x.v} views</small></button>
            ))}
          </div>
          <div className="ab-stage" ref={stage}>
            <figure className="ab-side raw">
              <div className="ab-box"><video ref={r} muted loop playsInline preload="metadata" aria-label="Original phone clip" poster={media(a.raw, "jpg")} src={media(a.raw, "mp4")} /></div>
              <figcaption>{t("ab_raw")}</figcaption>
            </figure>
            <span className="ab-arrow" aria-hidden="true">→</span>
            <figure className="ab-side fin">
              <div className="ab-box"><video ref={f} muted loop playsInline preload="metadata" aria-label="Finished short" poster={media(a.fin, "jpg")} src={media(a.fin, "mp4")} onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)} /></div>
              <figcaption><span>{t("ab_fin")}</span> · <a href={a.u} target="_blank" rel="noopener">{a.v} views ↗</a></figcaption>
            </figure>
          </div>
          <div className="tw-bar">
            <button type="button" className="tw-btn" onClick={() => (playing ? stop() : restart())}><span className="i">{playing ? "❚❚" : "▶"}</span> <span>{t("rg_play")}</span></button>
            <button type="button" className="tw-btn ghost" aria-pressed={sound} onClick={() => { const on = !sound; setSound(on); if (f.current) f.current.muted = !on; if (on && !playing) restart(); }}>
              <span>{t("ab_snd")}</span>
            </button>
            <span className="tw-tc tc">{mmss(time)}</span>
          </div>
        </div>
        <ul className="rough-list rv">
          {[1, 2, 3].map((n) => <li key={n}><b>{t(`ab_l${n}`)}</b><span>{t(`ab_l${n}d`)}</span></li>)}
        </ul>
      </div>
    </section>
  );
}

