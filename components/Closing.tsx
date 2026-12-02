"use client";
/* About, process route, contact + brief builder, footer. */
import { useEffect, useRef, useState } from "react";
import { CATS, CRAFT, STEPS } from "@/lib/content";
import { asset } from "@/lib/format";
import { useSite } from "./Site";

export function About() {
  const { t, lang } = useSite();
  return (
    <section className="sec" id="about" style={{ paddingTop: 0 }}>
      <div className="wrap ident">
        <figure className="portrait rv">
          <div className="pp">
            <span className="pp-sun" aria-hidden="true" />
            <img src={asset("img/selfie-print.webp")} alt="Halftone print portrait of Guilherme Klai in a cap, smiling at the camera" width={760} height={975} />
          </div>
          <figcaption><span>Guilherme Klai</span><span>{t("pp_cap")}</span></figcaption>
        </figure>
        <div className="rv">
          <span className="label" style={{ background: "var(--green)" }}>{t("about_eye")}</span>
          <h2 style={{ marginTop: 18 }}><b>2.</b> <span>{t("about_t")}</span></h2>
          <p className="q">{t("about_q")}</p>
          <p className="body" dangerouslySetInnerHTML={{ __html: t("about_p") }} />
          <div className="kit">
            <div><h3>{t("kit_sw")}</h3><div className="tags">{["Premiere Pro", "After Effects", "CapCut", "Canva", "Motion.so", "Claude Code", "HyperFrames", "Remotion"].map((x) => <span key={x}>{x}</span>)}</div></div>
            <div><h3>{t("kit_craft")}</h3><div className="tags">{CRAFT[lang].map((x) => <span key={x}>{x}</span>)}</div></div>
          </div>
          <div className="polas">
            <figure className="pola" style={{ margin: 0 }}><img src={asset("img/ice.jpg")} alt="Guilherme holding a chunk of glacier ice by a lake in Patagonia" /><span>{t("pola1")}</span></figure>
            <figure className="pola" style={{ margin: 0 }}><img src={asset("img/arms-photo.jpg")} alt="Guilherme with arms crossed in front of Monte Fitz Roy" /><span>{t("pola2")}</span></figure>
          </div>
        </div>
      </div>
      <div className="wrap" style={{ marginTop: "clamp(64px,8vw,104px)" }}>
        <div className="logos rv"><span className="type">{t("edited_for")}</span>
          <div className="wordmarks">{["Nicky Byrne HQ", "James Caan", "LADbible × Cowshed", "TJ Power", "High Performance Podcast", "Oyinkro", "Dr. Julie Smith", "James Smith"].map((x) => <b key={x}>{x}</b>)}</div>
        </div>
        <div className="quote rv"><span className="label" style={{ alignSelf: "start", justifySelf: "start" }}>{t("kind")}</span>
          <div><blockquote>{t("quote")}</blockquote><cite>[Name] · [Channel or company]</cite></div></div>
      </div>
    </section>
  );
}

export function Process() {
  const { t, lang } = useSite();
  const box = useRef<HTMLDivElement>(null), bar = useRef<HTMLDivElement>(null);
  const [lit, setLit] = useState(0);
  useEffect(() => {
    const on = () => {
      const el = box.current; if (!el) return;
      const r = el.getBoundingClientRect(), p = Math.min(1, Math.max(0, (innerHeight * 0.85 - r.top) / (innerHeight * 0.6)));
      bar.current?.style.setProperty("--p", (p * 100).toFixed(1) + "%");
      const n = STEPS.filter((_, i) => p >= (i + 0.5) / STEPS.length).length;
      setLit((cur) => Math.max(cur, n));   /* once lit, a step stays lit */
    };
    on(); addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);
  return (
    <section className="sec band band-terra torn-top" id="process">
      <div className="wrap">
        <div className="sec-head rv"><div><span className="label">{t("proc_eye")}</span>
          <h2 className="sec-title" style={{ marginTop: 18 }}><span>{t("proc_t1")}</span> <span className="pr">{t("proc_t2")}</span></h2></div></div>
        <div className="route">
          <div className="steps" ref={box}>
            <div className="bar" ref={bar} />
            {STEPS.map((st, i) => (
              <div key={st.tc} className={"step" + (i < lit ? " lit" : "")}>
                <span className="tc">{st.tc}</span>
                <h3><span className="ul">{st[lang][0]}<svg viewBox="0 0 100 12" preserveAspectRatio="none" aria-hidden="true"><path d="M2 8 C 20 3, 45 10, 62 6 S 90 4, 98 7" /></svg></span></h3>
                <p>{st[lang][1]}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const LENS: [string, string][] = [["u1", "< 1 min"], ["1-5", "1–5 min"], ["5-20", "5–20 min"], ["20+", "20+ min"]];
const EMAIL = "gklaidossantos@gmail.com";

export function Contact() {
  const { t, lang } = useSite();
  const [picked, setPicked] = useState<Record<string, boolean>>({});
  const [len, setLen] = useState("5-20"), [date, setDate] = useState(""), [notes, setNotes] = useState("");
  const [toast, setToast] = useState("");
  const out = useRef<HTMLDivElement>(null), emailRef = useRef<HTMLSpanElement>(null), tm = useRef<ReturnType<typeof setTimeout>>(undefined);

  const fmts = CATS.slice(1).filter((c) => picked[c.id]).map((c) => c[lang]);
  const brief = `${t("bh")}\n\n${t("bf")}: ${fmts.length ? fmts.join(", ") : t("none")}\n${t("bl")}: ${LENS.find((l) => l[0] === len)![1]}\n${t("bd")}: ${date || t("none")}${notes.trim() ? `\n${t("bn")}: ${notes.trim()}` : ""}`;

  const say = (m: string) => { setToast(m); clearTimeout(tm.current); tm.current = setTimeout(() => setToast(""), 5000); };
  const select = (node: HTMLElement | null) => { try { if (!node) return; const r = document.createRange(); r.selectNodeContents(node); const s = getSelection()!; s.removeAllRanges(); s.addRange(r); } catch {} };
  const copy = (text: string, node: HTMLElement | null, ok: string) => {
    if (navigator.clipboard?.writeText) navigator.clipboard.writeText(text).then(() => say(ok), () => { select(node); say(t("copyFail")); });
    else { select(node); say(t("copyFail")); }
  };

  return (
    <section className="sec" id="contact">
      <div className="wrap">
        <div className="horizon">
          <div className="rv"><span className="label">{t("ct_eye2")}</span><h2 className="sec-title" style={{ marginTop: 18 }}><span>{t("ct_h1")}</span> <span className="pr">{t("ct_h2")}</span></h2></div>
        </div>
        <div className="poster">
          <div className="rv">
            <div className="type" style={{ display: "flex", justifyContent: "space-between", gap: 12, color: "var(--ink-mute)" }}><span>{t("ct_k1")}</span><span>Cut / Trim / Grade / Export</span></div>
            <h2 style={{ marginTop: 18 }} dangerouslySetInnerHTML={{ __html: t("ct_t") }} />
            <div className="side"><p>{t("ct_s1")}</p><p>{t("ct_s2")}</p></div>
          </div>
          <div className="poster-art rv">
            <span className="blk" style={{ left: "6%", top: 0, width: "46%", height: "70%" }} aria-hidden="true" />
            <span className="blk" style={{ right: "2%", bottom: "18%", width: "30%", height: "26%", backgroundColor: "var(--green)" }} aria-hidden="true" />
            <img src={asset("img/arms-bw.webp")} alt="Black-and-white cut-out of Guilherme with arms crossed" />
          </div>
        </div>
        <div className="contact">
          <div className="rv">
            <p className="sec-lede" style={{ fontSize: 19, color: "var(--ink)" }}>{t("ct_p")}</p>
            <div className="lines" style={{ marginTop: 28 }}>
              <div className="line"><span className="k type">Email</span><span className="v" ref={emailRef}>{EMAIL}</span>
                <button type="button" className="copy" onClick={() => copy(EMAIL, emailRef.current, t("copiedEmail"))}>{t("copy")}</button></div>
              <div className="line"><span className="k type">LinkedIn</span><a className="v" href="https://www.linkedin.com/in/guilherme-klai/" target="_blank" rel="noopener">guilherme-klai ↗</a></div>
              <div className="line"><span className="k type">Instagram</span><a className="v" href="https://www.instagram.com/guiklai" target="_blank" rel="noopener">@guiklai ↗</a></div>
            </div>
            <p className="toast" role="status" aria-live="polite" style={{ marginTop: 14 }}>{toast}</p>
          </div>
          <form className="brief rv" noValidate onSubmit={(e) => { e.preventDefault(); copy(brief, out.current, t("copied")); }}>
            <div className="stampbox" aria-hidden="true"><b>GK</b>2026</div>
            <h3>{t("b_t")}</h3>
            <p>{t("b_p")}</p>
            <fieldset className="fs"><legend className="type" style={{ color: "var(--ink-mute)" }}>{t("b_fmt")}</legend>
              <div className="opts">
                {CATS.slice(1).map((c) => (
                  <label key={c.id}><input type="checkbox" checked={!!picked[c.id]} onChange={(e) => setPicked({ ...picked, [c.id]: e.target.checked })} /><span>{c[lang]}</span></label>
                ))}
              </div>
            </fieldset>
            <div className="row2">
              <div className="field"><label className="type" htmlFor="bLen">{t("b_len")}</label>
                <select id="bLen" value={len} onChange={(e) => setLen(e.target.value)}>{LENS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select></div>
              <div className="field"><label className="type" htmlFor="bDate">{t("b_date")}</label><input type="date" id="bDate" value={date} onChange={(e) => setDate(e.target.value)} /></div>
            </div>
            <div className="field" style={{ marginTop: 16 }}><label className="type" htmlFor="bNotes">{t("b_notes")}</label>
              <textarea id="bNotes" placeholder={t("b_notes_ph")} value={notes} onChange={(e) => setNotes(e.target.value)} /></div>
            <div className="out tc" ref={out} aria-live="polite">{brief}</div>
            <div className="brief-actions"><button type="submit" className="btn btn-terra">{t("b_copy")}</button><span className="hand" style={{ fontSize: 22, color: "var(--ink-soft)" }}>{t("b_send")}</span></div>
          </form>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  const { t } = useSite();
  return (
    <footer className="band band-ink torn-top">
      <div className="wrap type" style={{ paddingTop: 18 }}><span>© 2026 Guilherme Klai</span><span>{t("foot")}</span><a href="#top">{t("top")}</a></div>
    </footer>
  );
}
