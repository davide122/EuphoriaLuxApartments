"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { noir, suites } from "@/lib/noir";
import { clamp, ease, heroRoomImages, smooth } from "./hero-scene-data";
import type { createHeroScene } from "./hero-scene";
import styles from "./hero-section.module.css";

const CHAPTERS = [
  {
    kicker: `Suite · ${suites[0].size}`,
    title: suites[0].name,
    description: "Letto, sauna e Jacuzzi in un unico spazio.",
  },
  {
    kicker: `Suite · ${suites[1].size}`,
    title: suites[1].name,
    description: "Una spa privata, un living e la vostra cucina.",
  },
  {
    kicker: "Euphoria Luxury Suites",
    title: "Solo voi.",
    description: "Il vostro tempo, per una sera o una notte.",
  },
] as const;

const STEPS = [
  { label: "Scorri per entrare", target: 1.18 },
  { label: "Scopri Infinity", target: 2.45 },
  { label: "Prenota", target: 3.5 },
  { label: "Continua sul sito", target: 3.5 },
] as const;

const LIGHTS = [
  { name: "Viola", hue: 0, swatch: "#e1a4ff" },
  { name: "Rosa", hue: 40, swatch: "#ff9cc0" },
  { name: "Blu", hue: -55, swatch: "#8cbbff" },
  { name: "Ambra", hue: 100, swatch: "#ffca87" },
] as const;

type Room = 0 | 1;
type DialogPage = "menu" | "suites" | "detail" | "lights" | "place";

function createSoundscape() {
  const context = new AudioContext();
  const volume = context.createGain();
  volume.gain.value = 0;
  volume.connect(context.destination);

  [146.83, 220, 293.66, 329.63, 369.99, 440, 554.37].forEach(
    (frequency, index) => {
      const oscillator = context.createOscillator();
      const gain = context.createGain();
      const slow = context.createOscillator();
      const depth = context.createGain();
      oscillator.frequency.value = frequency;
      slow.frequency.value = 0.036 + index * 0.011;
      gain.gain.value = depth.gain.value = 0.032 / (1 + index * 0.36);
      slow.connect(depth).connect(gain.gain);
      oscillator.connect(gain).connect(volume);
      slow.start();
      oscillator.start();
    },
  );

  return { context, volume };
}

export function HeroSection() {
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const fallback = useRef<HTMLCanvasElement>(null);
  const intro = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const kicker = useRef<HTMLParagraphElement>(null);
  const chapter = useRef<HTMLDivElement>(null);
  const progress = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const restart = useRef<(() => void) | null>(null);
  const audio = useRef<ReturnType<typeof createSoundscape> | null>(null);
  const [chapterIndex, setChapter] = useState(0);
  const [step, setStep] = useState(0);
  const [dialogPage, setDialogPage] = useState<DialogPage>("menu");
  const [room, setRoom] = useState<Room>(0);
  const [photo, setPhoto] = useState(0);
  const [light, setLight] = useState(0);
  const [sound, setSound] = useState(false);

  useEffect(() => {
    const root = section.current!;
    const viewport = stage.current!;
    const view = canvas.current!;
    const flat = fallback.current!;
    const title = intro.current!;
    const letters = Array.from(heading.current!.children) as HTMLElement[];
    const subtitle = kicker.current!;
    const panel = chapter.current!;
    const bar = progress.current!;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let scene: ReturnType<typeof createHeroScene> = null;
    let active = true;
    let disposed = false;
    let frame = 0;
    let start = 0;
    let position = 0;
    let tx = 0;
    let ty = 0;
    let mx = 0;
    let my = 0;
    let currentChapter = 0;
    let currentStep = 0;

    function requestDraw() {
      if (active && !document.hidden && !frame)
        frame = requestAnimationFrame(draw);
    }

    function draw(now: number) {
      frame = 0;
      const reduced = motion.matches;
      const target =
        3.5 *
        clamp(
          -root.getBoundingClientRect().top /
            Math.max(1, root.offsetHeight - viewport.offsetHeight),
        );
      position += (target - position) * (reduced ? 1 : 0.19);
      if (Math.abs(target - position) < 0.0006) position = target;
      mx = reduced ? 0 : mx + (tx - mx) * 0.055;
      my = reduced ? 0 : my + (ty - my) * 0.055;
      const time = reduced || !start ? 4 : Math.max(0, (now - start) / 1000);
      const age = target > 0.02 ? 5 : time;
      scene?.render(position, time, age, mx, my);

      title.style.opacity = String(1 - smooth(position / 0.53));
      title.style.transform = `translateY(-50%) scale(${1 + position ** 2 * 1.65})`;
      letters.forEach((letter, index) => {
        const entry = 1 - ease((age - 0.35 - 0.082 * index) / 1.62);
        letter.style.transform = reduced
          ? ""
          : `perspective(500px) translate3d(${(index - 3.5) * entry * 3}vw,${entry * 9 + Math.sin(time * 0.72 + index * 0.5) * 0.24}vh,${-entry * 300}px) rotateX(${entry * 82}deg)`;
        letter.style.opacity = String(1 - entry);
      });
      subtitle.style.opacity = String(smooth((age - 1.18) / 1.1));

      const last = position > 2.99;
      const index = last ? 2 : position < 1.86 ? 0 : 1;
      const visibility = last
        ? smooth((position - 2.99) / 0.36)
        : smooth((position - 0.64) / 0.36) *
            (1 - smooth((position - 1.44) / 0.36)) +
          smooth((position - 1.93) / 0.38) *
            (1 - smooth((position - 2.64) / 0.35));
      if (currentChapter !== index) {
        currentChapter = index;
        setChapter(index);
      }
      panel.style.opacity = String(visibility);
      panel.style.transform = reduced
        ? ""
        : `translateY(-50%) perspective(900px) rotateX(${(1 - visibility) * 45}deg) scale(${0.68 + 0.32 * visibility})`;
      panel.inert = visibility < 0.3;
      const nextStep =
        position < 0.88 ? 0 : position < 2 ? 1 : position < 2.96 ? 2 : 3;
      if (currentStep !== nextStep) {
        currentStep = nextStep;
        setStep(nextStep);
      }
      bar.style.transform = `scaleX(${position / 3.5})`;
      if (!reduced && scene) requestDraw();
    }

    function resize() {
      scene?.resize(viewport.offsetWidth, viewport.offsetHeight);
      requestDraw();
    }

    function movePointer(event: PointerEvent) {
      if (event.pointerType === "touch") return;
      const bounds = viewport.getBoundingClientRect();
      tx = (event.clientX - bounds.left) / bounds.width - 0.5;
      ty = (event.clientY - bounds.top) / bounds.height - 0.5;
    }

    function resetPointer() {
      tx = ty = 0;
    }

    function useFallback(event: Event) {
      event.preventDefault();
      view.hidden = true;
      flat.hidden = false;
      requestDraw();
    }

    restart.current = () => {
      start = performance.now();
      position = 0;
      requestDraw();
    };
    const observer = new IntersectionObserver(([entry]) => {
      active = entry.isIntersecting;
      if (active) {
        requestDraw();
      } else {
        cancelAnimationFrame(frame);
        frame = 0;
        if (audio.current) {
          const { volume, context } = audio.current;
          volume.gain.setTargetAtTime(0, context.currentTime, 0.09);
          setSound(false);
        }
      }
    });
    observer.observe(viewport);

    const sizeObserver = new ResizeObserver(resize);
    sizeObserver.observe(viewport);
    addEventListener("scroll", requestDraw, { passive: true });
    document.addEventListener("visibilitychange", requestDraw);
    viewport.addEventListener("pointermove", movePointer);
    viewport.addEventListener("pointerleave", resetPointer);
    view.addEventListener("webglcontextlost", useFallback);
    motion.addEventListener("change", requestDraw);

    requestDraw();
    void import("./hero-scene")
      .then(async ({ createHeroScene, loadHeroImages }) => {
        const images = await loadHeroImages();
        if (disposed) return;
        scene = createHeroScene(view, flat, images);
        if (!scene) return;
        start = performance.now();
        resize();
      })
      .catch(() => {
        // The CSS backdrop and scroll controls remain available if a scene asset fails.
      });

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      observer.disconnect();
      sizeObserver.disconnect();
      removeEventListener("scroll", requestDraw);
      document.removeEventListener("visibilitychange", requestDraw);
      viewport.removeEventListener("pointermove", movePointer);
      viewport.removeEventListener("pointerleave", resetPointer);
      view.removeEventListener("webglcontextlost", useFallback);
      motion.removeEventListener("change", requestDraw);
      scene?.dispose();
      restart.current = null;
      if (audio.current) void audio.current.context.close();
      audio.current = null;
    };
  }, []);

  function travel(target: number) {
    const root = section.current!;
    const distance = root.offsetHeight - stage.current!.offsetHeight;
    window.scrollTo({
      top:
        window.scrollY +
        root.getBoundingClientRect().top +
        (target / 3.5) * distance,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  }

  function show(page: DialogPage) {
    setDialogPage(page);
    const modal = dialog.current!;
    if (!modal.open) modal.showModal();
    modal.scrollTop = 0;
  }

  function explore(index: Room) {
    setRoom(index);
    setPhoto(0);
    show("detail");
  }

  async function toggleSound() {
    try {
      const soundscape = (audio.current ??= createSoundscape());
      const { context, volume } = soundscape;
      await context.resume();
      if (audio.current !== soundscape) return;
      volume.gain.setTargetAtTime(
        sound ? 0 : 1,
        context.currentTime,
        sound ? 0.09 : 0.55,
      );
      setSound(!sound);
    } catch {
      setSound(false);
    }
  }

  const current = CHAPTERS[chapterIndex];
  const headings = {
    menu: "Euphoria",
    suites: "Le suite",
    detail: `Suite ${suites[room].name}`,
    lights: "Cambia luce",
    place: "Dove siamo",
  };

  return (
    <section
      id="hero"
      ref={section}
      className={styles.hero}
      aria-labelledby="euphoria-hero-title"
    >
      <div ref={stage} className={styles.stage}>
        <div
          className={styles.sky}
          aria-hidden="true"
          style={{ filter: `hue-rotate(${LIGHTS[light].hue}deg)` }}
        >
          <canvas ref={canvas} hidden />
          <canvas ref={fallback} hidden />
        </div>

        <header className={styles.top}>
          <button
            type="button"
            className={styles.menu}
            onClick={() => show("menu")}
            aria-label="Menu"
            aria-haspopup="dialog"
          >
            <i aria-hidden="true" />
            Menu
          </button>
          <button
            type="button"
            className={styles.logo}
            aria-label="Rivedi introduzione"
            onClick={() => {
              window.scrollTo({ top: 0, behavior: "instant" });
              restart.current?.();
            }}
          >
            E<sup aria-hidden="true">✦</sup>
          </button>
          <Link className={styles.pill} href="/prenota">
            Prenota
          </Link>
        </header>

        <div ref={intro} className={styles.intro}>
          <h1
            ref={heading}
            id="euphoria-hero-title"
            aria-label="Euphoria Luxury Suites"
          >
            {[..."Euphoria"].map((letter, index) => (
              <span key={index} aria-hidden="true">
                {letter}
              </span>
            ))}
          </h1>
          <p ref={kicker} className={styles.kicker} aria-hidden="true">
            Luxury Suites
          </p>
        </div>

        <div ref={chapter} className={styles.chapter} inert>
          <small>{current.kicker}</small>
          <h2>{current.title}</h2>
          <p>{current.description}</p>
          {chapterIndex === 2 ? (
            <Link className={styles.pill} href="/prenota">
              Verifica disponibilità
            </Link>
          ) : (
            <button
              type="button"
              className={styles.pill}
              onClick={() => explore(chapterIndex === 1 ? 1 : 0)}
              aria-haspopup="dialog"
            >
              Esplora la suite
            </button>
          )}
        </div>

        <div className={styles.bottom}>
          <button
            type="button"
            className={styles.location}
            onClick={() => show("place")}
            aria-label="Porto Empedocle, Sicilia"
            aria-haspopup="dialog"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M20 10c0 5-8 12-8 12s-8-7-8-12a8 8 0 1116 0" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <span>Porto Empedocle, Sicilia</span>
          </button>

          {step === 3 ? (
            <a className={styles.cue} href="#occasioni">
              <span>{STEPS[step].label}</span>
              <i aria-hidden="true" />
            </a>
          ) : (
            <button
              className={styles.cue}
              type="button"
              onClick={() => travel(STEPS[step].target)}
            >
              <span>{STEPS[step].label}</span>
              <i aria-hidden="true" />
            </button>
          )}

          <button
            type="button"
            className={styles.sound}
            data-playing={sound}
            aria-pressed={sound}
            aria-label="Audio ambientale"
            onClick={() => void toggleSound()}
          >
            <span className={styles.wave} aria-hidden="true">
              <i />
              <i />
              <i />
              <i />
              <i />
            </span>
            <span className={styles.soundLabel} aria-hidden="true">
              {sound ? "Audio on" : "Audio off"}
            </span>
          </button>
        </div>
        <div ref={progress} className={styles.progress} aria-hidden="true" />
        <noscript>
          <a className={styles.cue} href="#occasioni">
            Scopri Euphoria
          </a>
        </noscript>
      </div>

      <dialog
        ref={dialog}
        className={styles.dialog}
        aria-labelledby="hero-dialog-title"
        data-lenis-prevent
        onClick={(event) => {
          if (event.target !== event.currentTarget) return;
          const { top, right, bottom, left } =
            event.currentTarget.getBoundingClientRect();
          if (
            event.clientX < left ||
            event.clientX > right ||
            event.clientY < top ||
            event.clientY > bottom
          )
            event.currentTarget.close();
        }}
      >
        <form method="dialog">
          <button className={styles.close} aria-label="Chiudi">
            ×
          </button>
        </form>
        <h2 id="hero-dialog-title">{headings[dialogPage]}</h2>
        {dialogPage === "menu" && (
          <nav aria-label="Menu Euphoria">
            <button
              type="button"
              className={styles.choice}
              onClick={() => show("suites")}
            >
              <span>Le suite</span>
            </button>
            <a
              className={styles.choice}
              href="#esperienza"
              onClick={() => dialog.current?.close()}
            >
              <span>Esperienze</span>
            </a>
            <button
              type="button"
              className={styles.choice}
              onClick={() => show("place")}
            >
              <span>Dove siamo</span>
            </button>
            <button
              type="button"
              className={styles.choice}
              onClick={() => show("lights")}
            >
              <span>Cambia luce</span>
            </button>
          </nav>
        )}
        {dialogPage === "suites" &&
          suites.map((suite, index) => (
            <button
              type="button"
              className={styles.choice}
              key={suite.slug}
              onClick={() => {
                dialog.current?.close();
                travel(STEPS[index].target);
              }}
            >
              <span className={styles.thumbnail}>
                <Image src={heroRoomImages[index][0]} fill alt="" unoptimized />
              </span>
              <span>{suite.name}</span>
              {suite.size}
            </button>
          ))}
        {dialogPage === "detail" && (
          <>
            <div className={styles.photo}>
              <Image
                src={heroRoomImages[room][photo]}
                fill
                alt={`Suite ${suites[room].name}, foto ${photo + 1}`}
                unoptimized
              />
            </div>
            <div className={styles.dots}>
              {heroRoomImages[room].map((src, index) => (
                <button
                  type="button"
                  key={src}
                  aria-label={`Foto ${index + 1}`}
                  aria-pressed={photo === index}
                  onClick={() => setPhoto(index)}
                >
                  <i />
                </button>
              ))}
            </div>
            <p>
              {room === 0
                ? "55 m² in un unico ambiente. Dal letto alla sauna, fino alla Jacuzzi privata, tutto a pochi passi."
                : "77 m² con zona notte, living e cucina. Jacuzzi e sauna a uso esclusivo."}
            </p>
            <Link
              className={`${styles.pill} ${styles.primary}`}
              href={`/prenota?suite=${suites[room].slug}`}
              onClick={() => dialog.current?.close()}
            >
              Verifica disponibilità
            </Link>
            <button
              type="button"
              className={styles.pill}
              onClick={() => show("suites")}
            >
              Tutte le suite
            </button>
          </>
        )}
        {dialogPage === "lights" &&
          LIGHTS.map(({ name, swatch }, index) => (
            <button
              type="button"
              className={styles.choice}
              key={name}
              aria-pressed={light === index}
              onClick={() => {
                setLight(index);
                dialog.current?.close();
              }}
            >
              <span>{name}</span>
              <b aria-hidden="true" style={{ color: swatch }}>
                {light === index ? "✓ " : ""}●
              </b>
            </button>
          ))}
        {dialogPage === "place" && (
          <>
            <p>{noir.address}, Sicilia</p>
            <a
              className={`${styles.pill} ${styles.primary}`}
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(noir.address)}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Apri in Google Maps
            </a>
          </>
        )}
      </dialog>
    </section>
  );
}
