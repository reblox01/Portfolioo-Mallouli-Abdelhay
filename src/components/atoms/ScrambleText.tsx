"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Hover.dev style encrypt/scramble label. The real text stays in the
 * accessible name; the animated glyphs are aria-hidden decoration.
 * Reduced motion and touch simply keep the plain label.
 */
const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#/_<>";

export function ScrambleText({ text, className }: { text: string; className?: string }) {
  const [display, setDisplay] = useState(text);
  const frame = useRef<number | null>(null);

  useEffect(() => () => {
    if (frame.current) cancelAnimationFrame(frame.current);
  }, []);

  const run = () => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (frame.current) cancelAnimationFrame(frame.current);
    const start = performance.now();
    const duration = 420;
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const settled = Math.floor(progress * text.length);
      setDisplay(
        text
          .split("")
          .map((char, index) =>
            char === " " || index < settled
              ? char
              : GLYPHS[Math.floor(Math.random() * GLYPHS.length)],
          )
          .join(""),
      );
      if (progress < 1) frame.current = requestAnimationFrame(tick);
      else setDisplay(text);
    };
    frame.current = requestAnimationFrame(tick);
  };

  return (
    <span
      className={className}
      onMouseEnter={run}
      onFocus={run}
      aria-label={text}
    >
      <span aria-hidden="true">{display}</span>
    </span>
  );
}
