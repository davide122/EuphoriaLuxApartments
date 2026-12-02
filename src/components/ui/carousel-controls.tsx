"use client";

import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

type Position = { overflow: boolean; first: number; last: number; previous: boolean; next: boolean };

// Controls the native scroll rail: swiping, keyboard and buttons share one position.
export function CarouselControls({ railId, label, count, className = "" }: {
  railId: string; label: string; count: number; className?: string;
}) {
  const [position, setPosition] = useState<Position>({ overflow: true, first: 1, last: 1, previous: false, next: count > 1 });
  useRailNudge(railId);

  useEffect(() => {
    const rail = document.getElementById(railId);
    if (!rail) return;
    const sync = () => {
      const bounds = rail.getBoundingClientRect();
      const cards = Array.from(rail.children).slice(0, count) as HTMLElement[];
      const visible = cards.flatMap((card, index) => {
        const rect = card.getBoundingClientRect();
        const overlap = Math.min(rect.right, bounds.right) - Math.max(rect.left, bounds.left);
        return overlap >= Math.min(rect.width, bounds.width) * 0.5 ? [index + 1] : [];
      });
      setPosition({ overflow: rail.clientWidth > 0 && rail.scrollWidth > rail.clientWidth + 2,
        first: visible[0] ?? 1, last: visible.at(-1) ?? 1,
        previous: rail.scrollLeft > 2, next: rail.scrollLeft < rail.scrollWidth - rail.clientWidth - 2 });
    };
    const keydown = (event: KeyboardEvent) => {
      if (event.target !== rail || event.altKey || event.ctrlKey || event.metaKey) return;
      if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
      event.preventDefault();
      scrollCarousel(railId, count, event.key === "ArrowLeft" ? "previous" : event.key === "ArrowRight" ? "next" : event.key === "Home" ? "first" : "last");
    };
    const observer = new ResizeObserver(sync);
    observer.observe(rail);
    Array.from(rail.children).forEach(child => observer.observe(child));
    rail.addEventListener("scroll", sync, { passive: true });
    rail.addEventListener("keydown", keydown);
    sync();
    return () => { observer.disconnect(); rail.removeEventListener("scroll", sync); rail.removeEventListener("keydown", keydown); };
  }, [railId, count]);

  if (!position.overflow || count < 2) return <span id={`${railId}-hint`} className="sr-only">Tutti i contenuti sono visibili.</span>;
  return <div className={`carousel-controls ${className}`}>
    <div className="min-w-0">
      <p className="text-sm font-medium text-noir-mist">{label}</p>
      <p id={`${railId}-hint`} className="mt-1 text-xs leading-5 text-noir-muted">
        <span className="sm:hidden">Scorri verso sinistra o usa le frecce.</span>
        <span className="hidden sm:inline">Usa le frecce o scorri in orizzontale.</span>
      </p>
    </div>
    <div className="flex shrink-0 items-center gap-2">
      <span className="mr-1 min-w-12 text-center text-xs tabular-nums text-noir-champagne" role="status" aria-atomic="true">
        <span className="sr-only">Contenuti visibili: </span>{position.first}{position.last !== position.first ? `–${position.last}` : ""}<span className="text-noir-muted"> / {count}</span>
      </span>
      <button type="button" className="carousel-arrow" aria-label={`${label}: precedente`} aria-controls={railId} disabled={!position.previous} onClick={() => scrollCarousel(railId, count, "previous")}><ArrowLeft size={20} aria-hidden="true" /></button>
      <button type="button" className="carousel-arrow" aria-label={`${label}: successivo`} aria-controls={railId} disabled={!position.next} onClick={() => scrollCarousel(railId, count, "next")}><ArrowRight size={20} aria-hidden="true" /></button>
    </div>
  </div>;
}

function scrollCarousel(railId: string, count: number, direction: "previous" | "next" | "first" | "last") {
  const rail = document.getElementById(railId);
  if (!rail) return;
  const max = rail.scrollWidth - rail.clientWidth;
  const padding = parseFloat(getComputedStyle(rail).paddingLeft) || 0;
  const stops = [...new Set([0, ...Array.from(rail.children).slice(0, count).map(child =>
    Math.max(0, Math.min(max, (child as HTMLElement).offsetLeft - padding))), max])].sort((a, b) => a - b);
  const left = direction === "first" ? 0 : direction === "last" ? max : direction === "next"
    ? stops.find(stop => stop > rail.scrollLeft + 2) ?? max
    : stops.findLast(stop => stop < rail.scrollLeft - 2) ?? 0;
  rail.scrollTo({ left, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
}

/** Fa "accennare" lo scorrimento laterale una sola volta, quando il carosello entra in vista. */
export function useRailNudge(railId: string) {
  useEffect(() => {
    const rail = document.getElementById(railId);
    if (!rail || typeof IntersectionObserver === "undefined") return;
    let timer = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      if (rail.scrollWidth <= rail.clientWidth + 2 || rail.scrollLeft > 2) return;
      rail.dataset.nudge = "true";
      timer = window.setTimeout(() => { delete rail.dataset.nudge; }, 2200);
    }, { threshold: 0.55 });
    observer.observe(rail);
    return () => { observer.disconnect(); window.clearTimeout(timer); };
  }, [railId]);
}
