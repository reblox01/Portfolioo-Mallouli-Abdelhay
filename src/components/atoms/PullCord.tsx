"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";

/**
 * FeralUI PullCord, hand-rolled: a light-switch pull cord simulated
 * with Verlet integration. Yank it down and the site crossfades
 * between light and dark. Keyboard and click toggle too. Reduced
 * motion gets a still cord and an instant toggle.
 */
const POINTS = 15;
const SEGMENT = 11;
const WIDTH = 48;
const HEIGHT = 230;
const ANCHOR = { x: WIDTH / 2, y: 0 };
const STORAGE_KEY = "sohail-theme";

type Point = { x: number; y: number; px: number; py: number };

function restPoints(): Point[] {
  return Array.from({ length: POINTS }, (_, i) => ({
    x: ANCHOR.x,
    y: ANCHOR.y + i * SEGMENT,
    px: ANCHOR.x,
    py: ANCHOR.y + i * SEGMENT,
  }));
}

export function PullCord() {
  const t = useTranslations("nav");
  const [dark, setDark] = useState(
    () => typeof document !== "undefined" && document.documentElement.dataset.theme === "dark",
  );
  const [mounted, setMounted] = useState(false);
  const pointsRef = useRef<Point[]>(restPoints());
  const pathRef = useRef<SVGPathElement>(null);
  const beadsRef = useRef<SVGGElement>(null);
  const handleRef = useRef<HTMLButtonElement>(null);
  const dragRef = useRef<{ id: number; startY: number; yanked: boolean } | null>(null);
  const pointerRef = useRef<{ x: number; y: number } | null>(null);
  const rafRef = useRef<number | null>(null);
  const reduceRef = useRef(false);

  const applyTheme = useCallback((nextDark: boolean, persist = true) => {
    setDark(nextDark);
    document.documentElement.dataset.theme = nextDark ? "dark" : "light";
    if (persist) {
      try {
        localStorage.setItem(STORAGE_KEY, nextDark ? "dark" : "light");
      } catch {
        /* private mode: theme still applies for the session */
      }
    }
  }, []);

  const toggle = useCallback(() => {
    applyTheme(document.documentElement.dataset.theme !== "dark");
    // Recoil impulse so the cord swings after a toggle.
    const points = pointsRef.current;
    const last = points[POINTS - 1];
    last.px -= 7;
    last.py += 5;
  }, [applyTheme]);

  useEffect(() => {
    reduceRef.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let initial = document.documentElement.dataset.theme === "dark";
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored === "dark" || stored === "light") initial = stored === "dark";
      else if (window.matchMedia("(prefers-color-scheme: dark)").matches) initial = true;
    } catch {
      /* keep dataset value from the init script */
    }
    document.documentElement.dataset.theme = initial ? "dark" : "light";
    if (initial !== dark) {
      // Sync label state from the init script without a render loop.
      queueMicrotask(() => setDark(initial));
    }
    queueMicrotask(() => setMounted(true));
  }, [dark]);

  useEffect(() => {
    if (!mounted || reduceRef.current) return;
    const points = pointsRef.current;
    let frame = 0;

    const render = () => {
      const path = pathRef.current;
      if (path) {
        const d = points
          .map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(1)},${p.y.toFixed(1)}`)
          .join(" ");
        path.setAttribute("d", d);
      }
      const beads = beadsRef.current;
      if (beads) {
        [...beads.children].forEach((bead, i) => {
          const p = points[Math.min(i + 1, POINTS - 1)];
          bead.setAttribute("cx", p.x.toFixed(1));
          bead.setAttribute("cy", p.y.toFixed(1));
        });
      }
      const handle = handleRef.current;
      const last = points[POINTS - 1];
      if (handle) {
        handle.style.transform = `translate(${last.x - 22}px, ${last.y - 6}px)`;
      }
    };

    const step = () => {
      frame += 1;
      const pointer = pointerRef.current;
      for (let i = 1; i < POINTS; i += 1) {
        const p = points[i];
        const vx = (p.x - p.px) * 0.985;
        const vy = (p.y - p.py) * 0.985;
        p.px = p.x;
        p.py = p.y;
        p.x += vx + Math.sin(frame / 46 + i / 3) * 0.012;
        p.y += vy + 0.42;
      }
      if (pointer) {
        const last = points[POINTS - 1];
        last.x = pointer.x;
        last.y = pointer.y;
      }
      for (let iter = 0; iter < 5; iter += 1) {
        points[0].x = ANCHOR.x;
        points[0].y = ANCHOR.y;
        for (let i = 0; i < POINTS - 1; i += 1) {
          const a = points[i];
          const b = points[i + 1];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const dist = Math.hypot(dx, dy) || 0.0001;
          const diff = (dist - SEGMENT) / dist;
          if (i === 0) {
            b.x -= dx * diff;
            b.y -= dy * diff;
          } else if (pointer && i === POINTS - 2) {
            a.x += dx * diff;
            a.y += dy * diff;
          } else {
            a.x += dx * diff * 0.5;
            a.y += dy * diff * 0.5;
            b.x -= dx * diff * 0.5;
            b.y -= dy * diff * 0.5;
          }
        }
      }
      render();
      rafRef.current = requestAnimationFrame(step);
    };

    render();
    rafRef.current = requestAnimationFrame(step);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [mounted]);

  const localPoint = (event: React.PointerEvent) => {
    const rect = (event.currentTarget as HTMLElement)
      .closest("[data-pullcord]")
      ?.getBoundingClientRect();
    if (!rect) return { x: ANCHOR.x, y: SEGMENT * (POINTS - 1) };
    return {
      x: Math.min(WIDTH - 4, Math.max(4, event.clientX - rect.left)),
      y: Math.min(HEIGHT - 30, Math.max(40, event.clientY - rect.top)),
    };
  };

  const onPointerDown = (event: React.PointerEvent<HTMLButtonElement>) => {
    try {
      event.currentTarget.setPointerCapture(event.pointerId);
    } catch {
      /* synthetic or already-released pointer: drag still tracked */
    }
    dragRef.current = { id: event.pointerId, startY: event.clientY, yanked: false };
    pointerRef.current = localPoint(event);
  };

  const onPointerMove = (event: React.PointerEvent<HTMLButtonElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.id !== event.pointerId) return;
    pointerRef.current = localPoint(event);
    if (!drag.yanked && event.clientY - drag.startY > 64) {
      drag.yanked = true;
      toggle();
    }
  };

  const endDrag = (event: React.PointerEvent<HTMLButtonElement>) => {
    const drag = dragRef.current;
    dragRef.current = null;
    pointerRef.current = null;
    // A plain click (no real pull) still toggles, for mouse and touch.
    if (drag && !drag.yanked && Math.abs(event.clientY - drag.startY) < 8) {
      toggle();
    }
  };

  const label = dark ? t("pullCordLight") : t("pullCordDark");
  const restY = SEGMENT * (POINTS - 1);

  return (
    <div
      data-pullcord
      className="fixed top-20 right-1 z-40 h-[230px] w-12 select-none sm:right-3"
      style={{ opacity: mounted ? 1 : 0, transition: "opacity 300ms ease" }}
    >
      <span aria-hidden="true" className="absolute top-0 left-1/2 h-2 w-8 -translate-x-1/2 rounded-b-full bg-primary shadow" />
      <svg
        width={WIDTH}
        height={HEIGHT}
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        className="pointer-events-none absolute inset-0 overflow-visible"
        aria-hidden="true"
      >
        <path
          ref={pathRef}
          d={`M${ANCHOR.x},0 L${ANCHOR.x},${restY}`}
          fill="none"
          stroke="var(--color-primary)"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <g ref={beadsRef} fill="var(--color-primary)">
          {Array.from({ length: POINTS - 2 }, (_, i) => (
            <circle key={i} cx={ANCHOR.x} cy={(i + 1) * SEGMENT} r="2.6" opacity="0.85" />
          ))}
        </g>
      </svg>
      <button
        ref={handleRef}
        type="button"
        aria-label={label}
        aria-pressed={dark}
        title={label}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={() => {
          dragRef.current = null;
          pointerRef.current = null;
        }}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            toggle();
          }
        }}
        className="absolute top-0 left-0 grid size-11 cursor-grab touch-none place-items-center rounded-full border border-white/25 bg-surface-dark text-primary shadow-2xl active:cursor-grabbing"
        style={{ transform: `translate(${ANCHOR.x - 22}px, ${restY - 6}px)` }}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M9 18h6M10 21h4M12 3a6 6 0 0 1 3.5 10.9c-.7.5-1 1.3-1 2.1h-5c0-.8-.3-1.6-1-2.1A6 6 0 0 1 12 3Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill={dark ? "currentColor" : "none"}
          />
        </svg>
      </button>
    </div>
  );
}
