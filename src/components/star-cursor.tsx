"use client";

import { useEffect } from "react";

const TRAIL_COUNT = 3;
const INTERACTIVE = "a, button, input, textarea, select, [role=button], .cursor-pointer";

/**
 * A ✦ that follows the pointer with a short trail of smaller stars.
 * Skipped entirely on touch devices and when reduced motion is requested.
 */
export default function StarCursor() {
  useEffect(() => {
    if (
      window.matchMedia("(pointer: coarse)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const root = document.documentElement;
    const star = document.createElement("div");
    star.className = "star-cursor";
    star.style.opacity = "0";
    document.body.appendChild(star);

    const trails = Array.from({ length: TRAIL_COUNT }, (_, n) => {
      const el = document.createElement("div");
      el.className = "star-trail";
      el.textContent = "✦";
      el.style.fontSize = `${8 - 2 * n}px`;
      el.style.opacity = "0";
      document.body.appendChild(el);
      return { el, x: 0, y: 0, lerp: 0.1 - 0.02 * n, opacity: 0.4 - 0.12 * n };
    });

    let targetX = 0;
    let targetY = 0;
    let x = 0;
    let y = 0;
    let started = false;
    let frame = 0;

    const place = (el: HTMLElement, px: number, py: number) => {
      el.style.transform = `translate3d(${px}px, ${py}px, 0) translate(-50%, -50%)`;
    };

    const show = (visible: boolean) => {
      star.style.opacity = visible ? "1" : "0";
      trails.forEach((t) => (t.el.style.opacity = visible ? String(t.opacity) : "0"));
    };

    const onMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!started) {
        started = true;
        x = targetX;
        y = targetY;
        trails.forEach((t) => {
          t.x = targetX;
          t.y = targetY;
        });
      }
      show(true);
      const target = e.target as Element | null;
      star.classList.toggle("hovering", !!target?.closest?.(INTERACTIVE));
    };
    const onDown = () => star.classList.add("clicking");
    const onUp = () => star.classList.remove("clicking");
    const onLeave = () => show(false);

    const tick = () => {
      x += (targetX - x) * 0.2;
      y += (targetY - y) * 0.2;
      place(star, x, y);
      let leadX = x;
      let leadY = y;
      for (const t of trails) {
        t.x += (leadX - t.x) * t.lerp;
        t.y += (leadY - t.y) * t.lerp;
        place(t.el, t.x, t.y);
        leadX = t.x;
        leadY = t.y;
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    root.addEventListener("mouseleave", onLeave);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      root.removeEventListener("mouseleave", onLeave);
      star.remove();
      trails.forEach((t) => t.el.remove());
    };
  }, []);

  return null;
}
