"use client";

import { type CSSProperties, type ReactNode, useEffect, useRef } from "react";

/**
 * Reveal "progressive enhancement":
 * - nell'HTML il contenuto è SEMPRE visibile (Google, LCP, utenti senza JS)
 * - lo script inline in <head> aggiunge `js-reveal` a <html>: solo allora gli elementi
 *   non ancora visti partono nascosti e appaiono quando entrano nello schermo.
 * Un solo IntersectionObserver condiviso per tutta la pagina.
 */
let sharedObserver: IntersectionObserver | null = null;
function observer() {
  if (sharedObserver || typeof IntersectionObserver === "undefined") return sharedObserver;
  (window as Window & { __revealReady?: boolean }).__revealReady = true;
  sharedObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("is-in");
        sharedObserver?.unobserve(entry.target);
      }
    },
    { rootMargin: "0px 0px -12% 0px" }
  );
  return sharedObserver;
}

export function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    const io = observer();
    if (!el) return;
    if (!io) {
      el.classList.add("is-in");
      return;
    }
    io.observe(el);
    return () => io.unobserve(el);
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal ${className}`}
      style={delay ? ({ "--reveal-delay": `${delay}s` } as CSSProperties) : undefined}
    >
      {children}
    </div>
  );
}
