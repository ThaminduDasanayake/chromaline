"use client";

import React, { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * ══ Image Accordion ═══════════════════════════════════════
 * A fixed-width strip of portrait pictures cropped to slivers.
 * Point at one and it opens while its neighbours pay for the
 * difference with a smooth gaussian falloff.
 *
 * ── THE ROW IS A FIXED WIDTH ──────────────────────────────
 * The strip stays 340x300 whatever happens inside it. Opening
 * a picture is a negotiation rather than an expansion: every
 * pixel one gains, the others give up. Flexbox handles the
 * arithmetic through one grow number per picture.
 *
 * ── THE SWELL CARRIES ─────────────────────────────────────
 * The neighbours of the open picture open a little too. A
 * gaussian falloff over the distance in pictures makes the
 * row lean toward the pointer instead of switching abruptly.
 *
 * ── WHY POINTING IS STABLE ────────────────────────────────
 * The picture you point at is the one that grows. Its edges
 * move away from the pointer, never across it, so it cannot
 * shrink out from under the cursor.
 */

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

/* 0..100 into the two numbers a spring actually has. */
const springOf = (tune: number) => ({
  k: 0.08 + (tune / 100) * 0.16,
  d: 0.62 + (tune / 100) * 0.2,
});

function useSpring(target: number, tune = 50, instant = false) {
  const [at, setAt] = useState(target);
  const cur = useRef(target);
  const vel = useRef(0);
  const raf = useRef(0);

  useEffect(() => {
    if (instant) {
      cur.current = target;
      vel.current = 0;
      const id = requestAnimationFrame(() => setAt(target));
      return () => cancelAnimationFrame(id);
    }
    const { k, d } = springOf(tune);
    let prev = 0;
    const tick = (t: number) => {
      const dt = prev ? clamp((t - prev) / 16.67, 0, 2.5) : 1;
      prev = t;
      vel.current += (target - cur.current) * k * dt;
      vel.current *= Math.pow(d, dt);
      cur.current += vel.current * dt;
      if (Math.abs(target - cur.current) < 0.02 && Math.abs(vel.current) < 0.02) {
        cur.current = target;
        vel.current = 0;
        setAt(target);
        raf.current = 0;
        return;
      }
      setAt(cur.current);
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf.current);
      raf.current = 0;
    };
  }, [target, tune, instant]);

  return at;
}

const stillness = () =>
  typeof window !== "undefined" &&
  !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

const DEFAULT_PHOTOS = [
  "/lab/stack-psychedelic-1.jpg",
  "/lab/stack-psychedelic-2.jpg",
  "/lab/stack-psychedelic-3.jpg",
  "/lab/stack-psychedelic-4.jpg",
  "/lab/stack-psychedelic-5.jpg",
];

const MAX_PICTURES = 5;

/* The corner follows the gap, capped at its own maximum. */
const RMAX = 12;

/* How much the open picture takes, as a share of a resting one. */
const lift = (open: number) => 0.4 + (clamp(open, 0, 100) / 100) * 2.8;

/* How far the swell carries into neighbouring pictures. */
const fall = (d: number, reach: number) => {
  const s = 0.35 + (clamp(reach, 0, 100) / 100) * 0.9;
  return Math.exp(-((d / s) ** 2));
};

export interface ImageAccordionProps {
  /** How much the open picture takes, 0..100. Default: 50 */
  open?: number;
  /** How far the swell carries into neighbours, 0..100. Default: 35 */
  reach?: number;
  /** Spring tuning, 0..100. Default: 10 */
  bounce?: number;
  /** Air between pictures in px (clamped 0..20). Default: 8 */
  gap?: number;
  /** Portrait image URLs (up to 5). Default: five local showcase photos */
  images?: string[];
  className?: string;
  style?: React.CSSProperties;
}

export function ImageAccordion({
  open = 50,
  reach = 35,
  bounce = 10,
  gap = 8,
  images = DEFAULT_PHOTOS,
  className,
  style,
}: ImageAccordionProps = {}) {
  const [at, setAt] = useState<number | null>(null);
  const still = stillness();

  /* One spring per picture, and no stagger: the five widths are
     one measurement being divided, so they move together. */
  const want = (i: number) => (at === null ? 0 : fall(Math.abs(i - at), reach) * 100);
  const a0 = useSpring(want(0), bounce, still);
  const a1 = useSpring(want(1), bounce, still);
  const a2 = useSpring(want(2), bounce, still);
  const a3 = useSpring(want(3), bounce, still);
  const a4 = useSpring(want(4), bounce, still);
  const swell = [a0, a1, a2, a3, a4];

  const pics = images.slice(0, MAX_PICTURES);
  const g = clamp(gap, 0, 20);
  const k = lift(open);
  const radius = Math.min(RMAX, g);

  return (
    <div
      className={cn(
        "relative flex h-[300px] w-[340px] overflow-hidden bg-slate-200 select-none dark:bg-zinc-800",
        className
      )}
      style={{ gap: g, borderRadius: radius, ...style }}
      role="group"
      aria-label="Image accordion"
      onPointerOut={(e) => {
        const to = e.relatedTarget as Node | null;
        if (!to || !e.currentTarget.contains(to)) setAt(null);
      }}
      onPointerCancel={() => setAt(null)}
      onBlur={(e) => {
        const to = e.relatedTarget as Node | null;
        if (!to || !e.currentTarget.contains(to)) setAt(null);
      }}
    >
      {pics.map((src, i) => {
        const u = swell[i] / 100;
        return (
          <div
            key={`${src}-${i}`}
            className="relative min-w-0 basis-0 overflow-hidden outline-none focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-white/80"
            data-open={at === i || undefined}
            tabIndex={0}
            aria-label={`Open image ${i + 1}`}
            style={{
              flexGrow: 1 + k * u,
              borderRadius: radius,
            }}
            onPointerEnter={() => {
              if (at === i) return;
              setAt(i);
            }}
            onFocus={() => setAt(i)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setAt(i);
              }
            }}
          >
            {/* `object-cover` re-frames instead of stretching, so
                widening the cell simply admits more of the photo. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={src}
              alt=""
              draggable={false}
              className="pointer-events-none block h-full w-full object-cover"
            />
          </div>
        );
      })}
    </div>
  );
}

export { ImageAccordion as Accordion };
