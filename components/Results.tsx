"use client";
/* Marquee band + "Posted, watched, counted": one carousel per client with real view counts. */
import { useEffect, useRef, useState } from "react";
import { MARQUEE, MEDIA, POSTS, type Post } from "@/lib/content";
import { fmtV, tc, thumb } from "@/lib/format";
import { postMediaList, useSite } from "./Site";

export function Marquee() {
  const { lang } = useSite();
  const words = MARQUEE[lang];
  return (
    <div className="mq-clip">
      <div className="marquee band band-ink" aria-hidden="true">
        <div className="mq-track">
          {[0, 1].flatMap((r) => words.flatMap((w, i) => [
            <span key={`${r}-${i}-w`}>{w}</span>,
            <b key={`${r}-${i}-b`}>{"✦ " + tc((r * 6 + i) * 7.4).slice(3, 8)}</b>,
          ]))}
        </div>
      </div>
    </div>
  );
}

type Group = { name: string; items: Post[]; tot: number };
function groupsOf(): Group[] {
  const m: Record<string, Group> = {}, order: string[] = [];
  POSTS.forEach((x) => {
    const g = x.c.split(" × ")[0];
    if (!m[g]) { m[g] = { name: g, items: [], tot: 0 }; order.push(g); }
    m[g].items.push(x); m[g].tot += x.v;
  });
  return order.map((k) => m[k]).sort((a, b) => b.tot - a.tot);
}
const GROUPS = groupsOf();

/** a posted video: opens the local file in the lightbox when there is one, else the original post */
export function usePostClick() {
  const { openLightbox } = useSite();
  return (e: React.MouseEvent<HTMLAnchorElement>, k: string) => {
    if (!MEDIA[k]) return;
    e.preventDefault();
    const list = postMediaList();
    openLightbox(list, Math.max(0, list.findIndex((x) => x.k === k)), e.currentTarget);
  };
}

function Carousel({ gr }: { gr: Group }) {
  const { t, lang, reduce } = useSite();
  const tr = useRef<HTMLDivElement>(null);
  const [i, setI] = useState(0);
  const onPost = usePostClick();
  const n = gr.items.length;
  const go = (d: number) => {
    const el = tr.current; if (!el) return;
    const w = el.clientWidth, k = Math.max(0, Math.min(n - 1, Math.round(el.scrollLeft / w) + d));
    el.scrollTo({ left: k * w, behavior: reduce ? "auto" : "smooth" });
  };
  useEffect(() => {
    const el = tr.current; if (!el) return;
    let rt = 0;
    const upd = () => setI(Math.max(0, Math.min(n - 1, Math.round(el.scrollLeft / Math.max(1, el.clientWidth)))));
    const on = () => { cancelAnimationFrame(rt); rt = requestAnimationFrame(upd); };
    el.addEventListener("scroll", on, { passive: true });
    return () => { el.removeEventListener("scroll", on); cancelAnimationFrame(rt); };
  }, [n]);

  return (
    <div className="gc">
      <div className="gc-top">
        <h3 className="gc-name">{gr.name}</h3>
        <p className="gc-tot"><b>{fmtV(gr.tot, lang)}</b>{` ${t("rc_views")} · ${n} ${t(n === 1 ? "rc_video" : "rc_videos")}`}</p>
      </div>
      <div className="gc-frame">
        <div className="gc-track" ref={tr} tabIndex={0} aria-label={gr.name}
          onKeyDown={(e) => { if (n < 2) return; if (e.key === "ArrowRight") { e.preventDefault(); go(1); } if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); } }}>
          {gr.items.map((x) => (
            <a key={x.k} className={"gc-slide" + (x.vert ? " v" : x.sq ? " sq" : " h")} href={x.u} target="_blank" rel="noopener"
              data-k={MEDIA[x.k] ? x.k : undefined} aria-label={`${x.t}, ${fmtV(x.v, lang)} ${t("rc_views")} (${x.p})`} onClick={(e) => onPost(e, x.k)}>
              <img className="bg" alt="" loading="lazy" src={thumb(x.k)} />
              <img className="fg" alt="" loading="lazy" src={thumb(x.k)} />
              <span className="rc-v">{fmtV(x.v, lang)}<small>{t("rc_views")}</small></span>
              <span className="rc-p">{x.p} ↗</span>
              {MEDIA[x.k] && <span className="gc-play">▶</span>}
            </a>
          ))}
        </div>
        {n > 1 && (
          <>
            <button type="button" className="gc-arr prev" aria-label={t("rc_prev")} disabled={i === 0} onClick={() => go(-1)}>&#8592;</button>
            <button type="button" className="gc-arr next" aria-label={t("rc_next")} disabled={i === n - 1} onClick={() => go(1)}>&#8594;</button>
            <div className="gc-dots">{gr.items.map((x, k) => <i key={x.k} className={k === i ? "on" : undefined} />)}</div>
          </>
        )}
      </div>
      <div className="gc-cap"><p className="rc-t">{gr.items[i].t}</p><span className="gc-n tc">{i + 1} / {n}</span></div>
    </div>
  );
}

export default function Results() {
  const { t, lang } = useSite();
  let tot = 0, yt = 0, ig = 0;
  POSTS.forEach((x) => { tot += x.v; if (x.p === "YouTube") yt += x.v; else ig += x.v; });
  return (
    <section className="sec" id="reach">
      <div className="wrap">
        <div className="reach-head rv">
          <p className="reach-big"><span>{fmtV(tot, lang)}</span> <span>{t("rc_views")}</span></p>
          <div>
            <h2 className="sec-title">{t("rc_t")}</h2>
            <p className="sec-lede">{t("rc_p")}</p>
            <p className="reach-split">
              <span><b>{fmtV(yt, lang)}</b> YouTube</span><span><b>{fmtV(ig, lang)}</b> Instagram</span>
              <span className="reach-date">{t("rc_date")}</span>
            </p>
          </div>
        </div>
        <ol className="reach-grid">
          {GROUPS.map((g) => <li key={g.name}><Carousel gr={g} /></li>)}
        </ol>
      </div>
    </section>
  );
}
