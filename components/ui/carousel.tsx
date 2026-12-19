"use client";

import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * ══ Carousel ═════════════════════════════════════════════
 * Cards on a turntable that drift at rest, give under the
 * pointer, and can be swiped round.
 *
 * NOTHING EVER LEAVES THE FRAME, and that is the whole
 * arrangement. The cards go round: out to one side, back and
 * small, round to the other side, forward again. The furthest
 * a card ever gets is the radius, which is a number this
 * component chose, so there is no edge to treat and no box to
 * put it in.
 *
 * IT IS THEREFORE ENDLESS. A ring has neither a first nor a
 * last card, so the swipe never runs out and never
 * rubber-bands. Swipe once and the front card shrinks and goes
 * to the back while the next one comes forward.
 *
 * THE ANGLE IS NOT TAKEN MODULO ANYTHING. `turn` counts up and
 * down without limit and the angle is `(i - turn) * step`.
 * Wrapping it to 0..360 would send a card the long way round
 * the moment it crossed the seam.
 *
 * THREE MOTIONS, THREE ELEMENTS, ONE TRANSFORM EACH. The slot
 * carries where the card is on the ring, the floater carries
 * the drift, the card carries the tilt. They are nested rather
 * than composed into one string because they are owned by
 * three different things — the drag, a CSS animation and a
 * pair of springs — and a single element cannot be written by
 * three authors without one of them losing.
 */

/* 0..100 into the two numbers a spring actually has. */
const springOf = (tune: number) => ({
  /* stiffness: how hard it is pulled toward the target */
  k: 0.08 + (tune / 100) * 0.16,
  /* decay, per frame: how much of the velocity survives */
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

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

/* How long it takes, slower to faster, as a multiplier on
   whatever the component's own tuned duration is. */
const rate = (speed: number) => 1.6 - (speed / 100) * 1.2;

/* The card is the pictures' own ratio, near enough — 206x292
   is 0.708 against their 2:3, so `cover` trims about six per
   cent off the height. */
const CARD_W = 206;
const CARD_H = 292;

/* Sized for the default ring plus about eighteen pixels of
   margin. Nothing here hides its overflow, so at the far
   corners of the knobs the ring simply paints outside the
   frame instead of clipping. */
const STAGE_W = 476;
const STAGE_H = 340;

const ORBIT = 138;
const DEPTH = 100;
const DEPTH_MAX = 150;
const CORNER = 20;
const FLOAT = 15;
const SINK = 50;
const SETTLE = 50;

/* How far back the ring leans. A card at the back rides this
   much higher than one at the front, so the depth reads. */
const LEAN = 38;

/* How many px of drag turn the ring one position. */
const PULL = 140;

/* How far ahead of the release the throw looks, in ms of
   travel, and how many positions it may skip. */
const TOSS = 150;
const MOST = 2;

const BASE = 620;

const MAX_SHOTS = 5;

const DEFAULT_PHOTOS = [
  "/lab/lotus.jpg",
  "/lab/passionflower.jpg",
  "/lab/waterfall.jpg",
  "/lab/tea-hills.jpg",
  "/lab/sigiriya.jpg",
];

/* Which one is at the front when it opens — by name, not by
   index, so adding a picture does not silently change the
   opening view. Falls back to the middle of the ring. */
const FRONT = "lotus";

/* Every card sits at its own angle — numbers that are not a
   pattern, no two the same and no symmetry to spot. */
const ANGLE = [-4.2, 2.6, -1.4, 3.8, 1.7];

/* The drift's periods, deliberately awkward so no two cards
   are ever doing the same thing. */
const PERIOD = [4.7, 5.9, 6.7, 5.3, 7.1, 6.1];

type Spot = { x: number; y: number; s: number; z: number };

/* Where a card sits, given where the ring is. One function,
   read by the first paint and by the drag both. */
const spotOf = (i: number, turn: number, orbit: number, depth: number, n: number): Spot => {
  const th = (i - turn) * ((Math.PI * 2) / n);
  const f = (Math.cos(th) + 1) / 2;
  return {
    x: Math.sin(th) * orbit,
    y: -(1 - f) * LEAN,
    s: mix(1 - clamp(depth, 0, DEPTH_MAX) / 200, 1, f),
    /* Paint order is a z-index, by hand. Everything here is 2D
       — scale and offset, not translateZ — so nothing sorts
       itself and `f` already knows which is nearer. */
    z: Math.round(f * 100),
  };
};

const write = (el: HTMLElement, sp: Spot, angle: number) => {
  el.style.transform = `translate(-50%, -50%) translate(${sp.x.toFixed(2)}px, ${sp.y.toFixed(
    2
  )}px) rotate(${angle}deg) scale(${sp.s.toFixed(4)})`;
  el.style.zIndex = String(sp.z);
};

const out = (t: number) => 1 - (1 - t) ** 4;

export interface CarouselProps {
  /** How far out to the sides the ring reaches, in px. Default: 138 */
  orbit?: number;
  /** How much smaller the back of the ring is, 0..150. Default: 100 */
  depth?: number;
  /** Card corner radius in px (clamped 0..40). Default: 20 */
  corner?: number;
  /** How much cards drift at rest, 0..100. Default: 15 */
  float?: number;
  /** How deep the pointer presses, 0..100. Default: 50 */
  sink?: number;
  /** How quickly a swipe settles, 0..100. Default: 50 */
  settle?: number;
  /** Seconds for one whole turn of the ring. 0 is off. Default: 0 */
  spin?: number;
  /** Portrait image URLs (up to 5). Default: five local showcase photos */
  images?: string[];
  className?: string;
  style?: React.CSSProperties;
}

export function Carousel({
  orbit = ORBIT,
  depth = DEPTH,
  corner = CORNER,
  float = FLOAT,
  sink = SINK,
  settle = SETTLE,
  spin = 0,
  images = DEFAULT_PHOTOS,
  className,
  style,
}: CarouselProps = {}) {
  const still = stillness();

  const photos = (images.length > 0 ? images : DEFAULT_PHOTOS).slice(0, MAX_SHOTS);
  const n = photos.length;
  const opensOn = (() => {
    const i = photos.findIndex((src) => {
      const base = src
        .split("/")
        .pop()
        ?.replace(/\.[^.]+$/, "");
      return base === FRONT;
    });
    return i < 0 ? Math.floor((n - 1) / 2) : i;
  })();

  const slots = useRef<(HTMLDivElement | null)[]>([]);
  /* Where the ring is, as a continuous position in card-steps:
     0 puts the first card at the front, 1.5 is halfway between
     the second and third. It changes every frame of a drag,
     which is exactly the value that must not be state — React
     renders when a knob moves, the ring is painted.

     It is NOT clamped and NOT wrapped. This is the number a
     modulo would ruin. */
  const turn = useRef(opensOn);
  const raf = useRef(0);
  const drag = useRef<{
    x0: number;
    t0: number;
    last: number;
    t: number;
    vx: number;
    moved: boolean;
  } | null>(null);
  const [held, setHeld] = useState(false);

  const paint = useCallback(() => {
    for (let i = 0; i < n; i += 1) {
      const el = slots.current[i];
      if (el) write(el, spotOf(i, turn.current, orbit, depth, n), ANGLE[i % ANGLE.length]);
    }
  }, [orbit, depth, n]);

  /* Placed on mount, and again whenever a knob changes the
     arithmetic under it. */
  useLayoutEffect(paint, [paint]);

  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  /* The ring turning itself. Its own frame loop and its own
     handle, deliberately not `raf` — that one belongs to the
     settle after a swipe. Held pauses it. */
  useEffect(() => {
    if (spin <= 0 || still || held) return;
    let id = 0;
    let prev = 0;
    const step = (t: number) => {
      /* N cards over `spin` seconds is one whole revolution */
      if (prev) turn.current += ((t - prev) / 1000) * (n / spin);
      prev = t;
      paint();
      id = requestAnimationFrame(step);
    };
    id = requestAnimationFrame(step);
    return () => cancelAnimationFrame(id);
  }, [spin, still, held, paint, n]);

  /* The settle: quart-out from wherever the ring currently is
     to a whole position. It reads its start from the live value
     rather than from where the drag began, so a second swipe
     during one turns the ring further instead of snapping it
     back. */
  const glide = (to: number) => {
    cancelAnimationFrame(raf.current);
    const from = turn.current;
    if (still || from === to) {
      turn.current = to;
      paint();
      return;
    }
    const ms = BASE * rate(clamp(settle, 0, 100));
    const t0 = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - t0) / ms);
      turn.current = mix(from, to, out(p));
      paint();
      if (p < 1) raf.current = requestAnimationFrame(tick);
      else raf.current = 0;
    };
    raf.current = requestAnimationFrame(tick);
  };

  const go = (d: number) => glide(Math.round(turn.current) + d);

  const down = (e: React.PointerEvent) => {
    cancelAnimationFrame(raf.current);
    drag.current = {
      x0: e.clientX,
      t0: turn.current,
      last: e.clientX,
      t: e.timeStamp,
      vx: 0,
      moved: false,
    };
    setHeld(true);
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      /* not a live pointer */
    }
  };

  const move = (e: React.PointerEvent) => {
    const g = drag.current;
    if (!g) return;
    const dx = e.clientX - g.x0;
    if (!g.moved && Math.abs(dx) > 3) g.moved = true;

    /* px per ms, smoothed against the previous reading so one
       jittery frame cannot fake a flick — and measured from
       the LAST position rather than from the grab, because the
       speed at release is the only part of a swipe that says
       how far it meant to go. */
    const dt = Math.max(1, e.timeStamp - g.t);
    g.vx = (g.vx + (e.clientX - g.last) / dt) / 2;
    g.last = e.clientX;
    g.t = e.timeStamp;

    /* No rubber band, because there is no end. The drag is a
       plain one-to-one and keeps going as long as you do. */
    turn.current = g.t0 - dx / PULL;
    paint();
  };

  const up = () => {
    const g = drag.current;
    if (!g) return;
    drag.current = null;
    setHeld(false);
    /* Where it would come to rest if it kept going, capped so
       a hard flick cannot spin the ring past where you can
       follow it. */
    const carry = clamp((-g.vx * TOSS) / PULL, -MOST, MOST);
    const to = Math.round(turn.current + carry);
    glide(to);
  };

  const key = (e: React.KeyboardEvent) => {
    const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    go(d);
  };

  const r = clamp(corner, 0, 40);

  return (
    <div
      data-interactive
      className={cn("relative shrink-0 select-none", className)}
      style={{ width: STAGE_W, height: STAGE_H, ...style }}
    >
      <div
        className="absolute inset-0 cursor-grab touch-pan-y rounded-3xl outline-none select-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-slate-400/70 active:cursor-grabbing dark:focus-visible:outline-zinc-500"
        data-held={held}
        role="group"
        aria-label="Card carousel"
        aria-roledescription="carousel"
        tabIndex={0}
        onKeyDown={key}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={up}
      >
        {photos.map((shot, i) => (
          <div
            key={`${shot}-${i}`}
            ref={(el) => {
              slots.current[i] = el;
            }}
            className="absolute top-1/2 left-1/2 [transform:translate(-50%,-50%)] will-change-transform"
            style={{ width: CARD_W, height: CARD_H }}
          >
            {/* The drift. Its own element, so the keyframes own
                this transform outright and neither the ring nor
                the tilt ever writes it. The period is per card
                and the amplitudes are the knob. */}
            <div
              className="h-full w-full animate-[car-drift_5.9s_ease-in-out_infinite] [perspective:900px] motion-reduce:animate-none"
              style={
                {
                  /* At Float 0 the keyframes come off rather than
                     running at zero amplitude. */
                  animationName: float <= 0 ? "none" : undefined,
                  animationDuration: `${PERIOD[i % PERIOD.length]}s`,
                  "--lift": `${((clamp(float, 0, 100) / 100) * 16).toFixed(2)}px`,
                  "--sway": `${((clamp(float, 0, 100) / 100) * 1.4).toFixed(2)}deg`,
                } as React.CSSProperties
              }
            >
              <Card
                shot={shot}
                corner={r}
                sink={sink}
                /* A card under a finger that is turning the ring
                   is not being pressed, it is being carried — and
                   two gestures fighting for one transform is the
                   one way this can look broken. */
                off={held || still}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* One card, and the press is its own. A component per card
   rather than a loop, because the tilt is a pair of springs
   and a hook cannot be called n times from the parent. It
   costs nothing at rest: a spring at its target runs no loop
   at all. */
function Card({
  shot,
  corner,
  sink,
  off,
}: {
  shot: string;
  corner: number;
  sink: number;
  off: boolean;
}) {
  const skin = useRef<HTMLDivElement | null>(null);
  const [pt, setPt] = useState({ x: 0, y: 0 });
  const [on, setOn] = useState(false);
  const still = stillness();

  /* Where the pointer is, as -1..1 on each axis, sprung. The
     spring is on the POSITION rather than on the rotation, so
     the transform and both gradients are three readings of one
     number instead of three things animating toward the same
     place. */
  const live = on && !off;
  const sx = useSpring(live ? pt.x : 0, 50, still);
  const sy = useSpring(live ? pt.y : 0, 50, still);
  const lit = useSpring(live ? 1 : 0, 50, still);

  const deep = clamp(sink, 0, 100) / 100;
  const max = deep * 13;
  /* It sinks, it does not lift — the point you are over goes
     away and the far side comes up, so the card is being
     touched rather than displayed. */
  const rx = -sy * max;
  const ry = sx * max;

  /* The pointer in the card's own terms, as a percentage, so a
     gradient placed in pixels would land somewhere else at a
     different scale. */
  const px = ((sx + 1) / 2) * 100;
  const py = ((sy + 1) / 2) * 100;
  const dark = deep * 0.5 * lit;
  /* The rim is a hint, not a highlight: a white wash sliding
     across the photograph would read as a sheen laid on the
     picture rather than as the far edge of a dented surface
     catching light. */
  const rim = deep * 0.16 * lit;

  const track = (e: React.PointerEvent) => {
    const el = skin.current;
    if (!el) return;
    const b = el.getBoundingClientRect();
    setPt({
      x: clamp(((e.clientX - b.left) / b.width) * 2 - 1, -1, 1),
      y: clamp(((e.clientY - b.top) / b.height) * 2 - 1, -1, 1),
    });
    setOn(true);
  };

  return (
    <div
      ref={skin}
      className="relative h-full w-full bg-cover bg-center bg-no-repeat shadow-[0_12px_28px_-10px_rgba(var(--shadow-rgb,23,24,26),0.28)] will-change-transform"
      onPointerMove={track}
      /* `out` with a containment test rather than `leave` — a
         scripted pointer can walk off carrying
         `relatedTarget: null`, which React does not synthesise
         a leave from. */
      onPointerOut={(e) => {
        const el = skin.current;
        const to = e.relatedTarget as Node | null;
        if (!el || !to || !el.contains(to)) setOn(false);
      }}
      onPointerCancel={() => setOn(false)}
      style={{
        borderRadius: corner,
        backgroundImage: `url(${shot})`,
        /* translateZ FIRST, so the retreat is measured in the
           room's axes rather than in the card's own — after a
           rotation the card's z points off to one side and
           "back" stops meaning back. */
        transform: `translateZ(${(-10 * deep * lit).toFixed(2)}px) rotateX(${rx.toFixed(
          2
        )}deg) rotateY(${ry.toFixed(2)}deg)`,
      }}
    >
      {/* The dent, and the rim opposite it. The shadow pools
          where the surface is deepest, under the pointer, and
          the light catches the far edge that has risen — so the
          two are placed at mirrored points and neither is
          centred on anything. This layer is what makes the
          transform read as a press. */}
      <span
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          borderRadius: corner,
          backgroundImage: `radial-gradient(44% 36% at ${px.toFixed(1)}% ${py.toFixed(
            1
          )}%, rgba(9, 14, 28, ${dark.toFixed(3)}) 0%, rgba(9, 14, 28, 0) 100%), radial-gradient(54% 44% at ${(
            100 - px
          ).toFixed(1)}% ${(100 - py).toFixed(1)}%, rgba(255, 255, 255, ${rim.toFixed(
            3
          )}) 0%, rgba(255, 255, 255, 0) 100%)`,
        }}
      />
    </div>
  );
}
