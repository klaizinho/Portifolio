"use client";
/* Site-wide state: language, reduced motion, the project panel and the video lightbox. */
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { CATS, POSTS, type Lang, type Project } from "@/lib/content";
import { I18N } from "@/lib/i18n-dict";

export type LbItem = { m: string; c?: string; t?: string; u?: string; v?: number; k?: string; h?: boolean };

type Ctx = {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (k: string) => string;
  reduce: boolean;
  catLabel: (id: string) => string;
  panel: { p: Project; from: HTMLElement | null } | null;
  openPanel: (p: Project, from?: HTMLElement | null) => void;
  closePanel: () => void;
  lightbox: { list: LbItem[]; i: number; from: HTMLElement | null } | null;
  openLightbox: (list: LbItem[], i?: number, from?: HTMLElement | null) => void;
  closeLightbox: () => void;
};

const SiteCtx = createContext<Ctx | null>(null);
export function useSite() {
  const c = useContext(SiteCtx);
  if (!c) throw new Error("useSite outside SiteProvider");
  return c;
}

function initialLang(): Lang {
  try {
    const qp = (location.search.match(/[?&]lang=(en|pt)/) || [])[1];
    if (qp) return qp as Lang;
    const saved = localStorage.getItem("gk-lang");
    if (saved === "en" || saved === "pt") return saved;
  } catch {}
  return (navigator.language || "").toLowerCase().startsWith("pt") ? "pt" : "en";
}

export function SiteProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");
  const [reduce, setReduce] = useState(false);
  const [panel, setPanel] = useState<Ctx["panel"]>(null);
  const [lightbox, setLightbox] = useState<Ctx["lightbox"]>(null);

  useEffect(() => {
    setLangState(initialLang());
    setReduce(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
  }, [lang]);
  useEffect(() => {
    document.body.style.overflow = panel || lightbox ? "hidden" : "";
  }, [panel, lightbox]);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    try { localStorage.setItem("gk-lang", l); } catch {}
  }, []);
  const t = useCallback((k: string) => I18N[lang][k] ?? I18N.en[k] ?? "", [lang]);
  const catLabel = useCallback((id: string) => CATS.find((c) => c.id === id)?.[lang] ?? id, [lang]);

  const value = useMemo<Ctx>(() => ({
    lang, setLang, t, reduce, catLabel,
    panel,
    openPanel: (p, from = null) => setPanel({ p, from }),
    closePanel: () => setPanel((cur) => { cur?.from?.focus(); return null; }),
    lightbox,
    openLightbox: (list, i = 0, from = null) => { setPanel(null); setLightbox({ list, i, from }); },
    closeLightbox: () => setLightbox((cur) => { cur?.from?.focus(); return null; }),
  }), [lang, setLang, t, reduce, catLabel, panel, lightbox]);

  return <SiteCtx.Provider value={value}>{children}</SiteCtx.Provider>;
}

/* ---- shared helpers that depend on the data ---- */
import { MEDIA, PROJECTS } from "@/lib/content";
export const projById = (id: string) => PROJECTS.find((p) => p.id === id) ?? null;

/** posts that belong to a project's client group (shown in the panel and the hero) */
export function grpItems(p: Project) {
  const g = ({ alex: "Alex Partridge", tj: "TJ Power", "nicky-reels": "Nicky Byrne HQ", "jsmith-clips": "James Smith", "jsmith-car": "James Smith", batch: "Batch LDN" } as Record<string, string>)[p.id];
  if (!g) return [];
  return POSTS.filter((x) => x.c.split(" × ")[0] === g && (p.id !== "jsmith-clips" || x.p === "Instagram") && (p.id !== "jsmith-car" || x.p === "YouTube"));
}
/** every posted video with a local file, in the order the lightbox steps through them */
export const postMediaList = (): LbItem[] =>
  POSTS.filter((x) => MEDIA[x.k]).map((x) => ({ m: MEDIA[x.k], c: x.c, t: x.t, u: x.u, v: x.v, k: x.k }));
