"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import Image from "next/image";
import {
  ArrowDown,
  ChevronDown,
  Bath,
  CookingPot,
  Flame,
  KeyRound,
  MessageCircle,
  Tv,
  Wine,
} from "lucide-react";
import { NoirAnchor } from "@/components/ui/noir-anchor";
import { NoirLink } from "@/components/ui/noir-link";
import { noir } from "@/lib/noir";

const HERO_FEATURES = [
  { label: "Jacuzzi privata", icon: Bath },
  { label: "Sauna", icon: Flame },
  { label: "Aperitivo incluso", icon: Wine },
  { label: "Self check-in", icon: KeyRound },
  { label: "Netflix", icon: Tv },
  { label: "Cucina privata", icon: CookingPot },
] as const;

export function HeroSection() {
  const reduced = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const whatsappHref =
    noir.contacts.whatsapp +
    `?text=${encodeURIComponent(
      "Ciao, vorrei verificare disponibilità per Passion o Infinity. Date: __/__/__ → __/__/__. Siamo in __. Grazie."
    )}`;

  return (
    <section id="hero" className="relative isolate min-h-[92svh] overflow-hidden bg-noir-ink sm:min-h-[100svh]">
      <div className="absolute inset-0">
        <Image
          src="/euphoria-suite-spa-privata-porto-empedocle.jpg"
          alt="Euphoria Luxury Suite con sauna, letto e jacuzzi privata"
          fill
          priority
          sizes="(max-width: 639px) 100vw, 1px"
          className="translate-y-[1.5%] scale-[1.04] object-cover object-[32%_center] sm:hidden"
        />
        <Image
          src="/euphoria-suite-spa-privata-porto-empedocle.jpg"
          alt="Euphoria Luxury Suite con sauna, letto e jacuzzi privata"
          fill
          priority
          sizes="(min-width: 640px) 100vw, 1px"
          className="hidden scale-[1.02] object-cover object-[61%_center] sm:block"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,3,9,0.28)_0%,rgba(6,3,9,0.7)_44%,rgba(6,3,9,0.98)_100%)] sm:bg-[linear-gradient(90deg,rgba(6,3,9,0.98)_0%,rgba(6,3,9,0.86)_35%,rgba(6,3,9,0.25)_68%,rgba(6,3,9,0.42)_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(700px_circle_at_76%_12%,rgba(139,92,246,0.22),transparent_58%),radial-gradient(600px_circle_at_58%_70%,rgba(237,63,166,0.12),transparent_60%)]" />
        <div className="euphoria-stars absolute inset-0 opacity-30" />
        <div className="absolute inset-x-0 bottom-0 h-52 bg-[linear-gradient(180deg,transparent,#060309)]" />
      </div>

      <div className="relative z-10 noir-container flex min-h-[92svh] flex-col justify-end pb-24 pt-24 sm:min-h-[100svh] sm:justify-center sm:pb-20 sm:pt-32">
        <motion.h1
          className="euphoria-kicker flex-wrap gap-y-1 leading-5"
          initial={reduced ? false : { y: 12 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.65 }}
        >
          Euphoria · Suite con SPA privata a Porto Empedocle
        </motion.h1>

        <motion.p
          className="noir-h1 mt-4 max-w-[15ch] text-[2.45rem] leading-[0.94] text-noir-mist sm:mt-7 sm:max-w-[13ch] sm:text-7xl sm:leading-[0.9] lg:text-[6.7rem]"
          initial={reduced ? false : { y: 24 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.08 }}
        >
          Il mondo fuori.
          <br /><span className="occasion-script">Voi, dentro.</span>
        </motion.p>

        <motion.p
          className="mt-4 max-w-[42rem] text-pretty text-[0.9375rem] leading-6 text-noir-mist/80 sm:mt-7 sm:text-lg sm:leading-7"
          initial={reduced ? false : { y: 14 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.75, delay: 0.18 }}
        >
          <span className="sm:hidden">
            Suite con SPA privata a Porto Empedocle. Jacuzzi, sauna, privacy totale,
            ingresso autonomo e aperitivo incluso.
          </span>
          <span className="hidden sm:inline">
            Due suite con SPA privata a Porto Empedocle, vicino ad Agrigento. Jacuzzi e sauna
            ad uso esclusivo. Privacy totale per fughe di coppia, compleanni,
            anniversari e proposte di matrimonio.
          </span>
        </motion.p>

        <motion.ul
          className="mt-5 grid max-w-5xl grid-cols-2 border-l border-t border-fuchsia-200/15 text-[11px] leading-4 text-noir-mist/76 sm:mt-8 sm:grid-cols-3 sm:text-xs lg:grid-cols-6"
          aria-label="Servizi principali inclusi nelle suite"
          initial={reduced ? false : { y: 0 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          {HERO_FEATURES.map(({ label, icon: Icon }) => (
            <li
              key={label}
              className={`min-h-12 items-center gap-2 border-b border-r border-white/10 px-3 py-2.5 sm:min-h-14 ${
                label === "Netflix" || label === "Cucina privata" ? "hidden sm:flex" : "flex"
              }`}
            >
              <Icon className="h-3.5 w-3.5 shrink-0 text-noir-champagne sm:h-4 sm:w-4" />
              <span>{label}</span>
            </li>
          ))}
        </motion.ul>

        <motion.div
          className="mt-5 text-sm text-noir-mist/72"
          initial={reduced ? false : { y: 8 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.65, delay: 0.36 }}
        >
          Pernottamento da{" "}
          <strong className="font-medium text-noir-mist">€{noir.startingFrom} a coppia</strong>
        </motion.div>

        <motion.div
          className="mt-5 flex flex-col gap-3 sm:mt-7 sm:flex-row sm:items-center"
          initial={reduced ? false : { y: 18 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
        >
          <NoirAnchor
            href={whatsappHref}
            target="_blank"
            rel="noreferrer"
            variant="primary"
            size="md"
            className="group"
          >
            Chiedi le tue date
            <MessageCircle className="h-4 w-4" />
          </NoirAnchor>
          <NoirLink href="#occasioni" variant="ghost" className="group">
            Trova il tuo momento
            <ArrowDown className="h-4 w-4 text-noir-mist/80 transition group-hover:translate-y-0.5" />
          </NoirLink>
        </motion.div>
      </div>

      <a
        href="#occasioni"
        aria-label="Scorri per scoprire le suite e le occasioni"
        className={`absolute bottom-[max(0.75rem,env(safe-area-inset-bottom))] left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-1.5 text-[10px] uppercase tracking-[0.3em] text-white/70 transition-opacity duration-500 hover:text-white sm:bottom-7 ${
          scrolled ? "pointer-events-none opacity-0" : "opacity-100"
        }`}
      >
        <span>Scorri</span>
        <span className="flex h-9 w-6 justify-center rounded-full border border-white/40 pt-1.5" aria-hidden="true">
          <span className="block h-2 w-1 rounded-full bg-noir-champagne motion-safe:animate-[euphoria-scroll-dot_1.6s_ease-in-out_infinite]" />
        </span>
        <ChevronDown className="h-4 w-4 motion-safe:animate-bounce" aria-hidden="true" />
      </a>
    </section>
  );
}
