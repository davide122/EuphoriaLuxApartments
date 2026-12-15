"use client";

import { ArrowDown } from "lucide-react";
import { useEffect, useRef } from "react";
import type { createPortalLight } from "./portal-light";

export function OccasionsPortal() {
  const portal = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = portal.current;
    if (!root) return;
    const view = root.querySelector("canvas");
    const frameElement = root.querySelector<HTMLElement>(
      ".occasions-portal-aperture",
    );
    if (!view || !frameElement) return;
    const element = root;
    const canvas = view;
    const aperture = frameElement;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    let attempted = false;
    let disposed = false;
    let frame = 0;
    let lastFrame = 0;
    let progress = 0.42;
    let measure = true;
    let shader: ReturnType<typeof createPortalLight> | undefined;

    function requestDraw() {
      if (!frame && visible && !document.hidden && !preference.matches) {
        frame = window.requestAnimationFrame(draw);
      }
    }

    function draw(now: number) {
      frame = 0;
      if (!visible || document.hidden || preference.matches) return;
      if (measure) {
        const bounds = element.getBoundingClientRect();
        const position =
          (window.innerHeight - bounds.top) /
          (window.innerHeight + bounds.height);
        progress = Math.max(0, Math.min(1, position));
        element.style.setProperty("--portal-progress", String(progress));
        measure = false;
      }
      if (shader && now - lastFrame >= 1000 / 30) {
        shader.render(progress, now / 1000);
        lastFrame = now;
      }
      if (shader) requestDraw();
    }

    function scheduleMeasure() {
      measure = true;
      requestDraw();
    }

    function resize() {
      shader?.resize(
        element.clientWidth,
        element.clientHeight,
        aperture.offsetWidth,
      );
      scheduleMeasure();
    }

    function updateMotion() {
      if (preference.matches) {
        element.style.removeProperty("--portal-progress");
        element.removeAttribute("data-webgl");
        return;
      }
      scheduleMeasure();
      if (!visible) return;
      if (shader) {
        element.dataset.webgl = "true";
        return;
      }
      if (attempted) return;
      attempted = true;
      void import("./portal-light")
        .then(({ createPortalLight }) => {
          if (disposed) return;
          if (preference.matches || !visible) {
            attempted = false;
            return;
          }
          try {
            shader = createPortalLight(canvas);
            element.dataset.webgl = "true";
            resize();
          } catch {
            // The photographic aperture and its CSS reflection remain visible.
          }
        })
        .catch(() => undefined);
    }

    function contextLost(event: Event) {
      event.preventDefault();
      const lost = shader;
      shader = undefined;
      lost?.dispose();
      element.removeAttribute("data-webgl");
    }

    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) updateMotion();
    });
    const dimensions = new ResizeObserver(resize);
    visibility.observe(element);
    dimensions.observe(element);
    window.addEventListener("scroll", scheduleMeasure, { passive: true });
    document.addEventListener("visibilitychange", requestDraw);
    preference.addEventListener("change", updateMotion);
    canvas.addEventListener("webglcontextlost", contextLost);

    return () => {
      disposed = true;
      window.cancelAnimationFrame(frame);
      visibility.disconnect();
      dimensions.disconnect();
      window.removeEventListener("scroll", scheduleMeasure);
      document.removeEventListener("visibilitychange", requestDraw);
      preference.removeEventListener("change", updateMotion);
      canvas.removeEventListener("webglcontextlost", contextLost);
      shader?.dispose();
    };
  }, []);

  return (
    <div ref={portal} className="occasions-portal">
      <div className="occasions-portal-atmosphere" aria-hidden="true">
        <div className="occasions-portal-aperture" />
        <div className="occasions-portal-reflection" />
        <canvas />
      </div>
      <div className="occasion-heading noir-container">
        <div className="euphoria-kicker">Le vostre occasioni</div>
        <h2 id="occasions-heading">
          Che cosa volete <em>vivere?</em>
        </h2>
        <p>
          Una ricorrenza, un’idea, una sorpresa.
          <br />
          Due suite. Il resto parla di voi.
        </p>
        <a
          href="#occasioni-scelta"
          className="occasions-portal-next"
          aria-label="Vai alle occasioni"
        >
          <ArrowDown size={20} aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
