import type { Lang } from "./content";

const BASE = process.env.NEXT_PUBLIC_BASE_PATH || "";

/** Prefix a file in /public with the site's base path (GitHub Pages serves the site under /Portifolio). */
export const asset = (p: string) => `${BASE}/${p.replace(/^\//, "")}`;
export const thumb = (k: string) => (k ? asset(`th/${k}.webp`) : "");
export const media = (name: string, ext: "mp4" | "jpg") => asset(`media/${name}.${ext}`);

/** 1.3M / 643K / 920 (comma decimal in Portuguese) */
export function fmtV(n: number, lang: Lang): string {
  if (n >= 1e6) return (Math.round(n / 1e5) / 10).toString().replace(".", lang === "pt" ? "," : ".") + "M";
  if (n >= 1e3) return Math.round(n / 1e3) + "K";
  return String(n);
}

const p2 = (n: number) => (n < 10 ? "0" : "") + n;
/** hh:mm:ss:ff timecode */
export function tc(sec: number, fps = 25): string {
  const f = Math.floor((sec % 1) * fps), s = Math.floor(sec) % 60, m = Math.floor(sec / 60) % 60, h = Math.floor(sec / 3600);
  return `${p2(h)}:${p2(m)}:${p2(s)}:${p2(f)}`;
}
/** 00:00 style */
export function mmss(s: number): string {
  s = Math.max(0, s);
  return (s < 600 ? "0" : "") + Math.floor(s / 60) + ":" + (s % 60 < 10 ? "0" : "") + Math.floor(s % 60);
}
export const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
/** smoothstep */
export function ss(e0: number, e1: number, x: number) { const t = clamp((x - e0) / (e1 - e0), 0, 1); return t * t * (3 - 2 * t); }
export function eo3(x: number) { x = clamp(x, 0, 1); return 1 - Math.pow(1 - x, 3); }
/** play() that never throws on autoplay refusal */
export function playSafe(v: HTMLVideoElement | null | undefined) {
  if (!v) return; v.muted = v.muted; const p = v.play(); if (p && p.catch) p.catch(() => {});
}
