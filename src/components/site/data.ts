import { COLORS } from "../color-bars/types";

export const EMAIL = "hello@qxenith.com";

export const STUDIO = {
  name: "QXENITH",
  tagline: "Digital studio.",
  city: "San José, Costa Rica",
  coords: "9.9281  -84.0907",
  timeZone: "America/Costa_Rica",
  bio: "Design and code for brands, products and websites. Ideas worth existing, built with purpose.",
  bioKr: "우리는 존재할 가치가 있는 아이디어를 만들어냅니다.",
  updated: "12.2026",
};

export const SOCIALS = [
  { label: "ig", name: "Instagram", href: "#" },
  { label: "ln", name: "LinkedIn", href: "#" },
  { label: "gh", name: "GitHub", href: "#" },
  { label: "be", name: "Behance", href: "#" },
];

export type Category = "Web" | "UI/UX" | "Brand" | "Apps";
export const CATEGORIES: Category[] = ["Web", "UI/UX", "Brand", "Apps"];

export interface Project {
  slug: string;
  name: string;
  category: Category;
  year: string;
  line: string;
  /** One of the five brand colours; the project's bar, dot and stage use it. */
  colorIdx: number;
  /** Image (.jpg/.png/.webp) or video (.mp4/.webm) under /public. Empty = placeholder art. */
  media?: string;
  /** True until the real project replaces this entry. */
  placeholder?: boolean;
}

/**
 * PLACEHOLDER PROJECTS — replace with real work.
 * Put media files in /public/work/ and set `media: "/work/name.mp4"`.
 */
export const PROJECTS: Project[] = [
  { slug: "nebula", name: "Nebula", category: "Web", year: "2026", line: "Platform site with a live product tour.", colorIdx: 0, placeholder: true },
  { slug: "kaze", name: "Kaze", category: "Web", year: "2025", line: "Commerce for a small fashion label.", colorIdx: 1, placeholder: true },
  { slug: "pulse", name: "Pulse", category: "UI/UX", year: "2025", line: "Dashboard that makes metrics readable.", colorIdx: 2, placeholder: true },
  { slug: "orion", name: "Orion", category: "Apps", year: "2025", line: "Mobile app for booking local guides.", colorIdx: 3, placeholder: true },
  { slug: "flux", name: "Flux", category: "Brand", year: "2024", line: "Identity system built from one modular mark.", colorIdx: 4, placeholder: true },
];

export const color = (p: Project) => COLORS[p.colorIdx];

export const SERVICES = ["Web development", "UI/UX design", "Brand identity", "Mobile apps"];

export const PROCESS = [
  { num: "01", title: "Discover", desc: "Vision, audience and goals." },
  { num: "02", title: "Define", desc: "Structure, wireframes, roadmap." },
  { num: "03", title: "Build", desc: "Design and code in short sprints." },
  { num: "04", title: "Launch", desc: "Fast deploy, then support." },
];
