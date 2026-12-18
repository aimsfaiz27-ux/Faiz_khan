"use client";

import { useCallback, useEffect, useId, useRef, useState, type CSSProperties } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type Variants } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  BedDouble,
  CalendarRange,
  DoorOpen,
  MapPin,
  UtensilsCrossed,
  Volume2,
  VolumeX,
  Waves,
} from "lucide-react";

const FILM_WEBM_LARGE =
  "https://cdn.21st.dev/assets/mirror/34/3498d12907e4dfba681c054a5aaebc46deed0fa51e9cc58adbfd7d96e86c425d.webm";
const FILM_MP4_LARGE =
  "https://cdn.21st.dev/assets/mirror/8a/8a1a09c935d9e62af10e30c8cdfab2025876d518cd21aad9aea55dfc8fa36566.mp4";
const FILM_WEBM =
  "https://cdn.21st.dev/assets/mirror/b5/b53eca8efc99193bfbd09e482a9d86aa86b44ddffd5c1be467511364b1a11d9f.webm";
const FILM_MP4 =
  "https://cdn.21st.dev/assets/mirror/b6/b6a771ced9b5a916301cafa6cef4ba34f59775ebbc70b42f268158c25a08512a.mp4";
const WIDE = "(min-width: 1000px)";
const POSTER =
  "https://cdn.21st.dev/assets/mirror/d8/d8ed81c5636e431eb2c1417528f68ce48ee2688c45ece4b52814a6892a213060.webp";
const H264_LARGE = 'video/mp4; codecs="avc1.640032"';
const H264 = 'video/mp4; codecs="avc1.64001f"';

const ROOM_IMAGES = [
  "https://cdn.21st.dev/assets/mirror/4f/4ff64198d8ab147f39a5ed8e2e9c06b49b01028c61c3d4869eb941dcbd9dcd11.webp",
  "https://cdn.21st.dev/assets/mirror/41/41184d71781138b8a4df7f3a435e5fd325712e07b477daa3a25573c3218db17a.webp",
  "https://cdn.21st.dev/assets/mirror/5c/5c567befff1841e46cfe6ea534d12912237ba32e43a80f4d267e7864e9a3d870.webp",
] as const;

const ROOM_ALTS = [
  "Stone gate arch opening onto the evening courtyard pool",
  "Long water reflection pool lined with trees and lit arches",
  "Arcade colonnade at dusk with low seating beside the water",
] as const;

const ROOM_ICONS = [DoorOpen, Waves, UtensilsCrossed] as const;
const FACT_ICONS = [MapPin, CalendarRange, BedDouble] as const;

type Beat = { enter: readonly [number, number]; exit: readonly [number, number] };

const SHOWN = [-1, -0.5] as const;
const NEVER = [2, 2] as const;

const BEATS = {
  nav: { enter: SHOWN, exit: NEVER },
  kicker: { enter: SHOWN, exit: [0.16, 0.205] },
  title: { enter: SHOWN, exit: [0.168, 0.22] },
  noteNumber: { enter: [0.315, 0.345], exit: [0.405, 0.45] },
  noteText: { enter: [0.322, 0.355], exit: [0.41, 0.458] },
  row1: { enter: [0.545, 0.57], exit: [0.71, 0.748] },
  row2: { enter: [0.57, 0.595], exit: [0.71, 0.748] },
  row3: { enter: [0.595, 0.62], exit: [0.71, 0.748] },
  brand: { enter: [0.55, 0.575], exit: [0.71, 0.748] },
  kicker2: { enter: [0.845, 0.87], exit: NEVER },
  title2: { enter: [0.852, 0.885], exit: NEVER },
  cta: { enter: [0.875, 0.905], exit: NEVER },
} satisfies Record<string, Beat>;

type Name = keyof typeof BEATS;

const FRAME_RATE = 24;
const HALT = 7.89;

const TRAVEL: readonly (readonly [number, number])[] = [
  [0, 0],
  [0.2, 1.15],
  [0.32, 2.45],
  [0.44, 2.85],
  [0.54, 4.1],
  [0.74, 5.48],
  [0.84, 6.87],
  [0.95, HALT],
];
const FILM_END = TRAVEL[TRAVEL.length - 1][0];

const TANGENTS = (() => {
  const n = TRAVEL.length;
  const d: number[] = [];
  for (let i = 0; i < n - 1; i += 1) {
    d.push((TRAVEL[i + 1][1] - TRAVEL[i][1]) / (TRAVEL[i + 1][0] - TRAVEL[i][0]));
  }
  const m = new Array<number>(n);
  m[0] = d[0];
  m[n - 1] = d[n - 2];
  for (let i = 1; i < n - 1; i += 1) m[i] = d[i - 1] * d[i] <= 0 ? 0 : (d[i - 1] + d[i]) / 2;
  for (let i = 0; i < n - 1; i += 1) {
    const a = m[i] / d[i];
    const b = m[i + 1] / d[i];
    const q = a * a + b * b;
    if (q > 9) {
      const t = 3 / Math.sqrt(q);
      m[i] = t * a * d[i];
      m[i + 1] = t * b * d[i];
    }
  }
  return m;
})();

const filmTime = (p: number) => {
  if (p >= FILM_END) return HALT;
  let i = 0;
  while (i < TRAVEL.length - 2 && p > TRAVEL[i + 1][0]) i += 1;
  const [x0, y0] = TRAVEL[i];
  const [x1, y1] = TRAVEL[i + 1];
  const h = x1 - x0;
  const t = Math.min(1, Math.max(0, (p - x0) / h));
  const t2 = t * t;
  const t3 = t2 * t;
  return (
    (2 * t3 - 3 * t2 + 1) * y0 +
    (t3 - 2 * t2 + t) * h * TANGENTS[i] +
    (-2 * t3 + 3 * t2) * y1 +
    (t3 - t2) * h * TANGENTS[i + 1]
  );
};

const ZOOM = 0.055;
const HUB = 4;

const DUSK: (Beat & { coverage: number })[] = [
  { enter: [0.29, 0.33], exit: [0.44, 0.49], coverage: 0.2 },
  { enter: [0.8, 0.87], exit: NEVER, coverage: 0.34 },
];

const clamp = (v: number, a = 0, b = 1) => (v < a ? a : v > b ? b : v);
const arrive = (t: number) => (t <= 0 ? 0 : t >= 1 ? 1 : 1 - Math.pow(1 - t, 3));
const walk = (t: number) => (t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t));
const driveOn = (t: number) => (t <= 0 ? 0 : t >= 1 ? 1 : t * (1.6 - 0.6 * t));

const SOUND = {
  birds:
    "https://cdn.21st.dev/assets/mirror/7a/7af382ed61b923aa25a9e8440ebb1612f78fc381113433a1584695442f67ee93.mp3",
  fountain:
    "https://cdn.21st.dev/assets/mirror/6e/6ea75a04a1d2964bee05e6daf24e7553253872305de253c379514d64784c2130.mp3",
  water:
    "https://cdn.21st.dev/assets/mirror/60/6007a02e1f8e559126c9c8f86f06f63b3a2f57cd1c6dc6ad1a52c0241468892e.mp3",
  room:
    "https://cdn.21st.dev/assets/mirror/30/309081f512bb443e92c1296013146c579b45334d30ac70ad58e323823c95898f.mp3",
  crickets:
    "https://cdn.21st.dev/assets/mirror/0a/0a742e7664efd3335d8af4b0cb0c45076f1fee3b460e5da8d4a8a75daed9679e.mp3",
} as const;
const CALLS = [
  "https://cdn.21st.dev/assets/mirror/1a/1aee8e33751c07a4b1d46d08c0955d4eb7f3f40e705c5caea0e8a8e16ea62518.mp3",
  "https://cdn.21st.dev/assets/mirror/d4/d4b6bf9be056f8e8516ab1a83c6d5bc733be7a885b83968484685935c32a0f1d.mp3",
] as const;
const PEACOCK =
  "https://cdn.21st.dev/assets/mirror/70/7081f15bbc778cb5568df9f2647574fd35c552634804a46f1c5b5045c845e604.mp3";
const GATE =
  "https://cdn.21st.dev/assets/mirror/99/99f7816b647ad80c5f8c189edf9b7a755e054352ddab9715d8ff7315cfcf73f9.mp3";
const GATE_TIME = 2.8;
const TIP = { birds: 0.9, fountain: 0.45, water: 0.3, room: 0.75, crickets: 0.32 } as const;

type Track = keyof typeof SOUND;
type Mix = Record<Track, number> & { muffled: number };

type Anlage = {
  set: (m: Mix) => void;
  gate: () => void;
  toggle: (soundOn: boolean) => void;
  setVisible: (yes: boolean) => void;
  close: () => void;
};

const bounds = (b: AudioBuffer) => {
  const d = b.getChannelData(0);
  let a = 0;
  while (a < Math.min(d.length, 6000) && Math.abs(d[a]) < 1e-4) a += 1;
  let e = d.length - 1;
  while (e > d.length - 6000 && e > a && Math.abs(d[e]) < 1e-4) e -= 1;
  return [a / b.sampleRate, (e + 1) / b.sampleRate] as const;
};

const buildSound = (): Anlage | null => {
  const Ctx =
    window.AudioContext ??
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;
  const ctx = new Ctx();
  const sum = ctx.createGain();
  sum.gain.value = 0;
  sum.connect(ctx.destination);
  const muffled = ctx.createBiquadFilter();
  muffled.type = "lowpass";
  muffled.frequency.value = 16000;
  muffled.Q.value = 0.4;
  muffled.connect(sum);
  const tracks: Record<Track, GainNode> = {
    birds: ctx.createGain(),
    fountain: ctx.createGain(),
    water: ctx.createGain(),
    room: ctx.createGain(),
    crickets: ctx.createGain(),
  };
  tracks.birds.connect(muffled);
  tracks.fountain.connect(muffled);
  tracks.water.connect(muffled);
  tracks.crickets.connect(muffled);
  tracks.room.connect(sum);
  for (const g of Object.values(tracks)) g.gain.value = 0;

  let calls: AudioBuffer[] = [];
  let soundOn = false;
  let onScreen = true;
  let peacock: AudioBuffer | null = null;
  let air: AudioBuffer | null = null;
  let nextCall = 0;
  let nextPeacock = 0;
  let sleep = 0;
  const alt: Mix = { birds: -1, fountain: -1, water: -1, room: -1, crickets: -1, muffled: -1 };

  const loadBuffer = async (url: string) => {
    const reply = await fetch(url);
    return ctx.decodeAudioData(await reply.arrayBuffer());
  };
  void Promise.all([...Object.values(SOUND), ...CALLS, PEACOCK, GATE].map(loadBuffer))
    .then((puffer) => {
      (Object.keys(SOUND) as Track[]).forEach((track, i) => {
        const b = puffer[i];
        const [a, e] = bounds(b);
        const q = ctx.createBufferSource();
        q.buffer = b;
        q.loop = true;
        q.loopStart = a;
        q.loopEnd = e;
        q.connect(tracks[track]);
        q.start(0, a + Math.random() * (e - a));
      });
      calls = puffer.slice(Object.keys(SOUND).length, -2);
      peacock = puffer[puffer.length - 2];
      air = puffer[puffer.length - 1];
    })
    .catch(() => {});

  const updateLevel = () => {
    const loud = soundOn && onScreen;
    window.clearTimeout(sleep);
    if (loud && ctx.state !== "running") void ctx.resume();
    sum.gain.setTargetAtTime(loud ? 1 : 0, ctx.currentTime, loud ? 0.6 : 0.2);
    if (!loud) sleep = window.setTimeout(() => void ctx.suspend(), 1200);
  };

  const call = (strength: number, b = calls[Math.floor(Math.random() * calls.length)]) => {
    if (!b) return;
    const q = ctx.createBufferSource();
    q.buffer = b;
    q.playbackRate.value = 0.93 + Math.random() * 0.14;
    const g = ctx.createGain();
    g.gain.value = (0.3 + Math.random() * 0.35) * strength;
    q.connect(g);
    if (typeof ctx.createStereoPanner === "function") {
      const side = ctx.createStereoPanner();
      side.pan.value = (Math.random() * 2 - 1) * 0.75;
      g.connect(side);
      side.connect(muffled);
    } else {
      g.connect(muffled);
    }
    q.start();
  };

  return {
    set(m) {
      if (!soundOn || ctx.state !== "running") return;
      const current = ctx.currentTime;
      for (const track of Object.keys(SOUND) as Track[]) {
        if (Math.abs(m[track] - alt[track]) < 0.01) continue;
        alt[track] = m[track];
        tracks[track].gain.setTargetAtTime(m[track] * TIP[track], current, 0.35);
      }
      if (Math.abs(m.muffled - alt.muffled) >= 0.01) {
        alt.muffled = m.muffled;
        muffled.frequency.setTargetAtTime(16000 * Math.pow(900 / 16000, m.muffled), current, 0.35);
      }
      const clock = performance.now();
      if (calls.length && m.birds > 0.35 && clock > nextCall) {
        if (nextCall) call(m.birds);
        nextCall = clock + 3500 + Math.random() * 6500;
      }
      if (peacock && m.fountain > 0.4 && clock > nextPeacock) {
        if (nextPeacock) call(0.55, peacock);
        nextPeacock = clock + 16000 + Math.random() * 20000;
      }
    },
    gate() {
      if (!soundOn || !air || ctx.state !== "running") return;
      const q = ctx.createBufferSource();
      q.buffer = air;
      const g = ctx.createGain();
      g.gain.value = 0.7;
      q.connect(g);
      g.connect(sum);
      q.start();
    },
    toggle(yes) {
      soundOn = yes;
      updateLevel();
    },
    setVisible(yes) {
      onScreen = yes;
      updateLevel();
    },
    close() {
      window.clearTimeout(sleep);
      void ctx.close();
    },
  };
};

const curve = (points: readonly (readonly [number, number])[], u: number) => {
  if (u <= points[0][0]) return points[0][1];
  for (let i = 0; i < points.length - 1; i += 1) {
    const [x0, y0] = points[i];
    const [x1, y1] = points[i + 1];
    if (u <= x1) return y0 + (y1 - y0) * walk((u - x0) / (x1 - x0));
  }
  return points[points.length - 1][1];
};

const KLANG = {
  fountain: [
    [2.5, 0],
    [4, 0.55],
    [5.25, 0.9],
    [7.9, 1],
  ],
  birds: [
    [0, 1],
    [2.65, 0.85],
    [4.4, 0.45],
    [7.9, 0.35],
  ],
  water: [
    [2.2, 0],
    [4, 0.8],
    [5.25, 1],
  ],
  room: [
    [0, 0.15],
    [3.5, 0.2],
    [5.25, 0.55],
  ],
  crickets: [
    [4.4, 0],
    [5.9, 0.7],
    [7.9, 1],
  ],
  muffled: [
    [2.6, 0],
    [3.2, 0.45],
    [3.9, 0],
  ],
} as const;

const STILE = `
.arrival-palace-scroll {
  --aps-grotesk: var(--font-albert-sans), "Albert Sans", ui-sans-serif, system-ui, sans-serif;
  --aps-serif: var(--font-instrument-serif), "Instrument Serif", ui-serif, Georgia, serif;
  --aps-elfenbein: #f3ebe0;
  --aps-gold: #c9a468;
  --aps-nacht: #0a0705;
  --aps-base: #141312;
  --aps-base-high: #1d1c1a;
  --aps-text-soft: rgba(243, 235, 224, 0.64);
  position: relative;
  width: 100%;
  background: var(--aps-base);
  color: var(--aps-elfenbein);
  font-family: var(--aps-grotesk);
  isolation: isolate;
}
.arrival-palace-scroll *,
.arrival-palace-scroll *::before,
.arrival-palace-scroll *::after { box-sizing: border-box; }

.arrival-palace-scroll .aps-segment {
  position: relative;
  height: 700svh;
  background: var(--aps-base);
  color: var(--aps-elfenbein);
  isolation: isolate;
}

.arrival-palace-scroll .aps-frame {
  position: sticky;
  top: 0;
  z-index: 1;
  width: 100%;
  height: 100svh;
  overflow: hidden;
}

.arrival-palace-scroll .aps-film {
  position: absolute;
  inset: 0;
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transform-origin: 50% 52%;
  pointer-events: none;
  user-select: none;
}

.arrival-palace-scroll .aps-veil {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background:
    linear-gradient(
      to bottom,
      rgba(10, 7, 5, 0.3) 0%,
      rgba(10, 7, 5, 0.23) 4.5%,
      rgba(10, 7, 5, 0.168) 9%,
      rgba(10, 7, 5, 0.117) 13.5%,
      rgba(10, 7, 5, 0.075) 18%,
      rgba(10, 7, 5, 0.042) 22.5%,
      rgba(10, 7, 5, 0.019) 27%,
      rgba(10, 7, 5, 0.005) 31.5%,
      rgba(10, 7, 5, 0) 36%
    ),
    linear-gradient(
      to top,
      rgba(10, 7, 5, 0.6) 0%,
      rgba(10, 7, 5, 0.46) 5.5%,
      rgba(10, 7, 5, 0.34) 11%,
      rgba(10, 7, 5, 0.235) 16.5%,
      rgba(10, 7, 5, 0.15) 22%,
      rgba(10, 7, 5, 0.084) 27.5%,
      rgba(10, 7, 5, 0.038) 33%,
      rgba(10, 7, 5, 0.01) 38.5%,
      rgba(10, 7, 5, 0) 44%
    ),
    linear-gradient(
      to right,
      rgba(10, 7, 5, 0.4) 0%,
      rgba(10, 7, 5, 0.306) 6%,
      rgba(10, 7, 5, 0.225) 12%,
      rgba(10, 7, 5, 0.156) 18%,
      rgba(10, 7, 5, 0.1) 24%,
      rgba(10, 7, 5, 0.056) 30%,
      rgba(10, 7, 5, 0.025) 36%,
      rgba(10, 7, 5, 0.006) 42%,
      rgba(10, 7, 5, 0) 48%
    );
}

.arrival-palace-scroll .aps-dusk {
  position: absolute;
  inset: 0;
  background: var(--aps-nacht);
  opacity: 0;
  pointer-events: none;
}

.arrival-palace-scroll .aps-grain-track {
  position: absolute;
  inset: 0;
  z-index: 3;
  pointer-events: none;
}
.arrival-palace-scroll .aps-grain {
  position: sticky;
  top: 0;
  width: 100%;
  height: 100vh;
  height: 100lvh;
  background-repeat: repeat;
  image-rendering: pixelated;
}

.arrival-palace-scroll .aps-outro {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 2;
  height: 56svh;
  pointer-events: none;
  background: linear-gradient(
    to bottom,
    rgba(20, 19, 18, 0) 0%,
    rgba(20, 19, 18, 0.002) 5.88%,
    rgba(20, 19, 18, 0.016) 11.75%,
    rgba(20, 19, 18, 0.049) 17.63%,
    rgba(20, 19, 18, 0.104) 23.5%,
    rgba(20, 19, 18, 0.18) 29.38%,
    rgba(20, 19, 18, 0.275) 35.25%,
    rgba(20, 19, 18, 0.384) 41.13%,
    rgba(20, 19, 18, 0.5) 47%,
    rgba(20, 19, 18, 0.616) 52.88%,
    rgba(20, 19, 18, 0.725) 58.75%,
    rgba(20, 19, 18, 0.82) 64.63%,
    rgba(20, 19, 18, 0.896) 70.5%,
    rgba(20, 19, 18, 0.951) 76.38%,
    rgba(20, 19, 18, 0.984) 82.25%,
    rgba(20, 19, 18, 0.998) 88.13%,
    rgb(20, 19, 18) 94%,
    rgb(20, 19, 18) 100%
  );
}
.arrival-palace-scroll .aps-outro::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  top: 100%;
  height: 4px;
  background: var(--aps-base);
}

.arrival-palace-scroll .aps-nav {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  z-index: 9;
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 18px;
  padding: calc(24px + var(--aps-nav-offset, 0px)) 6vw 24px;
  font-size: 10px;
  font-weight: 500;
  letter-spacing: 0.34em;
  text-transform: uppercase;
  color: rgba(243, 235, 224, 0.84);
  text-shadow: 0 1px 12px rgba(10, 7, 5, 0.55);
}
.arrival-palace-scroll .aps-nav a {
  color: inherit;
  text-decoration: none;
  transition: color 0.45s ease;
}
.arrival-palace-scroll .aps-nav a:hover,
.arrival-palace-scroll .aps-nav a:focus-visible { color: var(--aps-elfenbein); }
.arrival-palace-scroll .aps-nav-brand { color: var(--aps-elfenbein); }
.arrival-palace-scroll .aps-nav-place { text-align: center; }
.arrival-palace-scroll .aps-nav-menue { justify-self: end; }
.arrival-palace-scroll .aps-sound {
  display: inline-flex;
  align-items: center;
  gap: 0.9em;
  margin: -8px;
  padding: 8px;
  border: 0;
  background: none;
  color: inherit;
  font: inherit;
  letter-spacing: inherit;
  text-transform: inherit;
  cursor: pointer;
  transition: color 0.45s ease;
}
.arrival-palace-scroll .aps-sound:hover,
.arrival-palace-scroll .aps-sound:focus-visible { color: var(--aps-elfenbein); }
.arrival-palace-scroll .aps-sound:focus-visible { outline: 1px solid currentColor; outline-offset: 2px; }
.arrival-palace-scroll .aps-sound-arrow { transition: transform 0.35s cubic-bezier(0.2, 0.7, 0.2, 1); }
.arrival-palace-scroll .aps-sound:hover .aps-sound-arrow,
.arrival-palace-scroll .aps-sound:focus-visible .aps-sound-arrow { transform: translate(2px, -2px); }
.arrival-palace-scroll .aps-nav-brand i {
  font-style: normal;
  margin-left: 1em;
  color: rgba(243, 235, 224, 0.42);
}

.arrival-palace-scroll .aps-nav > * { animation: aps-rein 1.1s cubic-bezier(0.22, 1, 0.36, 1) 0.15s both; }
.arrival-palace-scroll .aps-rein {
  display: inline-block;
  animation: aps-rein 1.2s cubic-bezier(0.22, 1, 0.36, 1) 0.45s both;
}
.arrival-palace-scroll .aps-title .aps-rein { animation-delay: 0.65s; }
@keyframes aps-rein {
  from { opacity: 0; transform: translate3d(0, 14px, 0); }
  to { opacity: 1; transform: none; }
}

.arrival-palace-scroll .aps-stage {
  position: absolute;
  inset: 0;
  z-index: 6;
  pointer-events: none;
}
.arrival-palace-scroll .aps-stage > * { position: absolute; }

.arrival-palace-scroll .aps-kicker {
  margin: 0;
  font-size: 10.5px;
  font-weight: 500;
  letter-spacing: 0.34em;
  text-transform: uppercase;
  color: rgba(243, 235, 224, 0.7);
}
.arrival-palace-scroll .aps-title {
  margin: 0.42em 0 0;
  font-family: var(--aps-serif);
  font-style: italic;
  font-weight: 400;
  font-size: clamp(52px, 8.4vw, 124px);
  max-width: 8ch;
  line-height: 0.94;
  letter-spacing: -0.012em;
  color: var(--aps-elfenbein);
}

.arrival-palace-scroll .aps-opening {
  left: 6vw;
  right: 6vw;
  top: 33svh;
}

.arrival-palace-scroll .aps-note {
  left: 6vw;
  right: 6vw;
  bottom: 12svh;
  text-align: center;
}
.arrival-palace-scroll .aps-note-number {
  margin: 0;
  font-size: 10px;
  font-weight: 500;
  letter-spacing: 0.3em;
  text-transform: uppercase;
  color: var(--aps-gold);
}
.arrival-palace-scroll .aps-note-text {
  max-width: 24ch;
  margin: 14px auto 0;
  font-family: var(--aps-serif);
  font-size: clamp(22px, 2.1vw, 30px);
  line-height: 1.26;
  color: var(--aps-elfenbein);
  text-wrap: balance;
}

.arrival-palace-scroll .aps-statement {
  left: 6vw;
  right: 6vw;
  top: 26svh;
  max-width: 17ch;
  margin: 0;
  font-family: var(--aps-serif);
  font-weight: 400;
  font-size: clamp(40px, 6.2vw, 94px);
  line-height: 1.04;
  letter-spacing: -0.008em;
  color: var(--aps-elfenbein);
}
.arrival-palace-scroll .aps-statement span { display: block; }

.arrival-palace-scroll .aps-brand {
  right: 6vw;
  top: calc(26svh + 0.9em);
  margin: 0;
  font-size: 10px;
  font-weight: 500;
  letter-spacing: 0.3em;
  text-transform: uppercase;
  text-align: right;
  color: rgba(243, 235, 224, 0.82);
  text-shadow: 0 1px 12px rgba(10, 7, 5, 0.55);
}
.arrival-palace-scroll .aps-brand b { font-weight: 500; color: var(--aps-gold); }

.arrival-palace-scroll .aps-target {
  left: 6vw;
  right: 6vw;
  top: 23svh;
  text-align: center;
}
.arrival-palace-scroll .aps-target .aps-title {
  max-width: none;
  text-wrap: balance;
}

.arrival-palace-scroll .aps-cta-wrap {
  display: flex;
  justify-content: center;
  margin-top: 42px;
  pointer-events: auto;
}
.arrival-palace-scroll .aps-cta {
  position: relative;
  display: grid;
  place-items: center;
  width: 132px;
  height: 132px;
  padding: 0;
  border: 1px solid rgba(243, 235, 224, 0.4);
  border-radius: 50%;
  background: transparent;
  color: var(--aps-elfenbein);
  font: inherit;
  cursor: pointer;
  transition: border-color 0.5s ease, background-color 0.5s ease;
}
.arrival-palace-scroll .aps-cta:hover,
.arrival-palace-scroll .aps-cta:focus-visible {
  border-color: rgba(243, 235, 224, 0.85);
  background-color: rgba(243, 235, 224, 0.07);
}
.arrival-palace-scroll .aps-ring {
  position: absolute;
  inset: 0;
  animation: aps-dreht 34s linear infinite;
}
.arrival-palace-scroll .aps-ring svg { display: block; width: 100%; height: 100%; }
.arrival-palace-scroll .aps-ring text {
  font-family: var(--aps-grotesk);
  font-size: 9.2px;
  font-weight: 500;
  letter-spacing: 0.02em;
  fill: rgba(243, 235, 224, 0.7);
}
.arrival-palace-scroll .aps-arrow { display: grid; place-items: center; }
.arrival-palace-scroll .aps-arrow svg { width: 19px; height: 19px; }

@keyframes aps-dreht {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

.arrival-palace-scroll [data-aps] { opacity: 0; }

.arrival-palace-scroll .aps-house {
  padding: clamp(104px, 11vw, 168px) 6vw clamp(136px, 15vw, 232px);
  text-align: center;
}
.arrival-palace-scroll .aps-label {
  display: block;
  margin: 0;
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.3em;
  text-transform: uppercase;
  color: var(--aps-gold);
}
.arrival-palace-scroll .aps-house-title {
  max-width: 15ch;
  margin: 30px auto 0;
  font-family: var(--aps-serif);
  font-weight: 400;
  font-size: clamp(40px, 5.4vw, 80px);
  line-height: 1.02;
  letter-spacing: -0.01em;
  color: var(--aps-elfenbein);
  text-wrap: balance;
}
.arrival-palace-scroll .aps-italic {
  font-family: var(--aps-serif);
  font-style: italic;
  font-weight: 400;
}
.arrival-palace-scroll .aps-house-text {
  max-width: 34rem;
  margin: 40px auto 0;
  font-size: clamp(16px, 1.2vw, 18px);
  line-height: 1.75;
  color: var(--aps-text-soft);
}
.arrival-palace-scroll .aps-facts {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 40px clamp(48px, 8vw, 128px);
  margin: clamp(64px, 7vw, 104px) 0 0;
}
.arrival-palace-scroll .aps-facts dd { margin: 0; }
.arrival-palace-scroll .aps-fact-title {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 9px;
  font-size: 10px;
  font-weight: 500;
  letter-spacing: 0.3em;
  text-transform: uppercase;
  color: var(--aps-gold);
}
.arrival-palace-scroll .aps-fact-title svg { width: 15px; height: 15px; flex: none; }
.arrival-palace-scroll .aps-fact-value {
  display: block;
  margin-top: 14px;
  font-family: var(--aps-serif);
  font-size: clamp(22px, 1.9vw, 28px);
  line-height: 1.2;
  color: var(--aps-elfenbein);
}
.arrival-palace-scroll .aps-full svg {
  width: 16px;
  height: 16px;
  transition: transform 0.35s cubic-bezier(0.2, 0.7, 0.2, 1);
}
.arrival-palace-scroll .aps-full:hover svg,
.arrival-palace-scroll .aps-full:focus-visible svg { transform: translateX(3px); }

.arrival-palace-scroll .aps-rooms {
  padding: 0 6vw clamp(136px, 15vw, 224px);
}
.arrival-palace-scroll .aps-rooms-head {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 36px 48px;
}
.arrival-palace-scroll .aps-rooms-title {
  max-width: 17ch;
  margin: 24px 0 0;
  font-family: var(--aps-serif);
  font-weight: 400;
  font-size: clamp(34px, 3.7vw, 56px);
  line-height: 1.06;
  letter-spacing: -0.008em;
  color: var(--aps-elfenbein);
  text-wrap: balance;
}
.arrival-palace-scroll .aps-full {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  height: 50px;
  padding: 0 20px 0 22px;
  border-radius: 8px;
  background: var(--aps-gold);
  color: var(--aps-base);
  font-size: 14px;
  font-weight: 600;
  text-decoration: none;
  transition: background-color 0.35s ease;
}
.arrival-palace-scroll .aps-full:hover,
.arrival-palace-scroll .aps-full:focus-visible { background: #d6b47c; }
.arrival-palace-scroll .aps-full:focus-visible {
  outline: 1px solid var(--aps-gold);
  outline-offset: 3px;
}

.arrival-palace-scroll .aps-raster {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: clamp(28px, 3.3vw, 52px);
  margin: clamp(64px, 7.4vw, 112px) 0 0;
  padding: 0;
  list-style: none;
}
.arrival-palace-scroll .aps-room-image {
  position: relative;
  aspect-ratio: 4 / 3;
  overflow: hidden;
  border-radius: 12px;
  background: var(--aps-base-high);
}
.arrival-palace-scroll .aps-room-image img {
  position: absolute;
  left: 0;
  top: -10%;
  display: block;
  width: 100%;
  height: 120%;
  object-fit: cover;
}
.arrival-palace-scroll .aps-room-art {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: 30px;
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: var(--aps-gold);
}
.arrival-palace-scroll .aps-room-art svg { width: 16px; height: 16px; flex: none; }
.arrival-palace-scroll .aps-room-title {
  margin: 16px 0 0;
  font-family: var(--aps-serif);
  font-weight: 400;
  font-size: clamp(26px, 2.2vw, 32px);
  line-height: 1.1;
  color: var(--aps-elfenbein);
}
.arrival-palace-scroll .aps-room-text {
  max-width: 34ch;
  margin: 14px 0 0;
  font-size: 15px;
  line-height: 1.7;
  color: var(--aps-text-soft);
}

@media (max-width: 820px) {
  .arrival-palace-scroll .aps-segment { height: 490svh; }
  .arrival-palace-scroll .aps-outro { height: 46svh; }
  .arrival-palace-scroll .aps-nav {
    grid-template-columns: 1fr auto;
    padding: calc(20px + var(--aps-nav-offset, 0px)) 7vw 20px;
    letter-spacing: 0.26em;
  }
  .arrival-palace-scroll .aps-nav-place { display: none; }
  .arrival-palace-scroll .aps-opening { left: 7vw; right: 7vw; top: 50svh; }
  .arrival-palace-scroll .aps-title { font-size: clamp(42px, 13vw, 76px); }
  .arrival-palace-scroll .aps-note { left: 7vw; right: 7vw; bottom: 13svh; }
  .arrival-palace-scroll .aps-note-text { font-size: 22px; }
  .arrival-palace-scroll .aps-statement {
    left: 7vw;
    right: 7vw;
    top: 42svh;
    max-width: none;
    font-size: clamp(36px, 11.5vw, 68px);
  }
  .arrival-palace-scroll .aps-brand {
    left: 7vw;
    right: auto;
    top: calc(42svh - 30px);
    text-align: left;
  }
  .arrival-palace-scroll .aps-target { left: 7vw; right: 7vw; top: 32svh; }
  .arrival-palace-scroll .aps-facts { flex-direction: column; gap: 34px; margin-top: 56px; }
  .arrival-palace-scroll .aps-fact-value { margin-top: 10px; font-size: 22px; }
  .arrival-palace-scroll .aps-cta-wrap { margin-top: 30px; }
  .arrival-palace-scroll .aps-cta { width: 108px; height: 108px; }
  .arrival-palace-scroll .aps-house { padding-left: 7vw; padding-right: 7vw; }
  .arrival-palace-scroll .aps-house-title { margin-top: 24px; }
  .arrival-palace-scroll .aps-house-text { margin-top: 32px; }
  .arrival-palace-scroll .aps-rooms { padding-left: 7vw; padding-right: 7vw; }
  .arrival-palace-scroll .aps-rooms-title { margin-top: 20px; }
  .arrival-palace-scroll .aps-raster { grid-template-columns: 1fr; gap: 72px; }
  .arrival-palace-scroll .aps-room-art { margin-top: 24px; }
}

@media (prefers-reduced-motion: reduce) {
  .arrival-palace-scroll .aps-segment { height: 100svh; }
  .arrival-palace-scroll .aps-outro { height: 9svh; }
  .arrival-palace-scroll .aps-dusk { opacity: 0.22; }
  .arrival-palace-scroll [data-aps] { opacity: 1; }
  .arrival-palace-scroll .aps-ring,
  .arrival-palace-scroll .aps-nav > *,
  .arrival-palace-scroll .aps-rein { animation: none; }
  .arrival-palace-scroll .aps-stage {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: center;
    padding: 12svh 6vw 14svh;
  }
  .arrival-palace-scroll .aps-title { font-size: clamp(42px, 6.2vw, 88px); }
  .arrival-palace-scroll .aps-stage > * {
    position: static;
    left: auto;
    right: auto;
    top: auto;
    bottom: auto;
    max-width: 22ch;
    text-align: left;
  }
  .arrival-palace-scroll .aps-statement,
  .arrival-palace-scroll .aps-brand,
  .arrival-palace-scroll .aps-target-word { display: none; }
  .arrival-palace-scroll .aps-note { margin-top: 26px; max-width: 34ch; }
  .arrival-palace-scroll .aps-note-text { margin-left: 0; font-size: clamp(18px, 1.7vw, 24px); }
  .arrival-palace-scroll .aps-cta-wrap { justify-content: flex-start; margin-top: 34px; }
  .arrival-palace-scroll .aps-room-image img { top: 0; height: 100%; }
}
`;

const SOFT = [0.22, 1, 0.36, 1] as const;

const LEVEL: Variants = {
  exit: { opacity: 0, y: 18 },
  enter: { opacity: 1, y: 0, transition: { duration: 0.9, ease: SOFT } },
};

const sequence = (calm: boolean, lag = 0) =>
  calm
    ? {}
    : {
        initial: "exit",
        whileInView: "enter",
        viewport: { once: true, margin: "0px 0px -12% 0px" },
        variants: {
          exit: {},
          enter: { transition: { staggerChildren: 0.14, delayChildren: lag } },
        },
      };

const GRAIN = { bright: 0.034, dark: 0.056, tile: 256 };

const grainTile = () => {
  const c = document.createElement("canvas");
  c.width = GRAIN.tile;
  c.height = GRAIN.tile;
  const ctx = c.getContext("2d");
  if (!ctx) return null;
  const image = ctx.createImageData(GRAIN.tile, GRAIN.tile);
  const d = image.data;
  for (let i = 0; i < d.length; i += 4) {
    const bright = Math.random() < 0.5;
    const value = bright ? 255 : 0;
    d[i] = value;
    d[i + 1] = value;
    d[i + 2] = value;
    d[i + 3] = Math.round(Math.random() * (bright ? GRAIN.bright : GRAIN.dark) * 255);
  }
  ctx.putImageData(image, 0, 0);
  return c.toDataURL("image/png");
};

function Row({ title }: { title: { before: string; italic: string } }) {
  return (
    <>
      {title.before}
      <em className="aps-italic">{title.italic}</em>
    </>
  );
}

function RoomImage({ image, alt, calm }: { image: string; alt: string; calm: boolean }) {
  const windowPane = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: windowPane, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-7%", "7%"]);
  return (
    <motion.div ref={windowPane} className="aps-room-image" variants={calm ? undefined : LEVEL}>
      <motion.img
        src={image}
        alt={alt}
        width={960}
        height={720}
        loading="lazy"
        decoding="async"
        draggable={false}
        style={calm ? undefined : { y }}
      />
    </motion.div>
  );
}

export interface ArrivalFact {
  title: string;
  value: string;
}

export interface ArrivalRoomCard {
  art: string;
  title: string;
  text: string;
}

export interface ArrivalPalaceScrollProps {
  navBrand?: string;
  navNumber?: string;
  navPlace?: string;
  openingKicker?: string;
  openingTitle?: string;
  noteNumber?: string;
  noteText?: string;
  statementLines?: [string, string, string];
  brandStepNumber?: string;
  brandStepLabel?: string;
  targetKicker?: string;
  targetTitle?: string;
  ringLabel?: string;
  houseKicker?: string;
  houseTitleBefore?: string;
  houseTitleItalic?: string;
  houseText?: string;
  facts?: [ArrivalFact, ArrivalFact, ArrivalFact];
  stayKicker?: string;
  stayTitleBefore?: string;
  stayTitleItalic?: string;
  stayCtaLabel?: string;
  stayCtaHref?: string;
  onStayCtaClick?: () => void;
  rooms?: [ArrivalRoomCard, ArrivalRoomCard, ArrivalRoomCard];
  navOffsetPx?: number;
}

const DEFAULT_FACTS: [ArrivalFact, ArrivalFact, ArrivalFact] = [
  { title: "Location", value: "Rajasthan India" },
  { title: "Season", value: "October to March" },
  { title: "Residence", value: "12 rooms" },
];

const DEFAULT_ROOMS: [ArrivalRoomCard, ArrivalRoomCard, ArrivalRoomCard] = [
  {
    art: "Four suites",
    title: "The Gate House",
    text: "Above the entrance with a roof terrace that faces the sunset over the old town.",
  },
  {
    art: "Eight rooms",
    title: "The Pool Rooms",
    text: "Each one opens straight onto the water. The pool stays lit until midnight.",
  },
  {
    art: "Dinner at eight",
    title: "The Courtyard",
    text: "One table under the arches and one menu written each morning from the garden.",
  },
];

export function ArrivalPalaceScroll({
  navBrand = "Mahal",
  navNumber = "/ 01",
  navPlace = "Rajasthan India",
  openingKicker = "A place beyond time",
  openingTitle = "Enter slowly.",
  noteNumber = "01 / The arrival",
  noteText = "Architecture shaped by light and water and silence.",
  statementLines = ["Some places", "are meant to", "slow you down."],
  brandStepNumber = "02",
  brandStepLabel = "/ The courtyard",
  targetKicker = "Arrivals from 4 pm",
  targetTitle = "Discover the palace.",
  ringLabel = "EXPLORE · EXPLORE · EXPLORE ·",
  houseKicker = "The palace",
  houseTitleBefore = "Built around one long line of ",
  houseTitleItalic = "water.",
  houseText = "Mahal was built in 1784 as a winter court and has taken guests since 2019. The gate closes at dusk. After that the courtyard belongs to the people staying.",
  facts = DEFAULT_FACTS,
  stayKicker = "Stay",
  stayTitleBefore = "Rooms on the water and dinner under the ",
  stayTitleItalic = "arches.",
  stayCtaLabel = "Check availability",
  stayCtaHref = "#halftone-ai",
  onStayCtaClick,
  rooms = DEFAULT_ROOMS,
  navOffsetPx = 72,
}: ArrivalPalaceScrollProps) {
  const reduce = useReducedMotion();
  const calm = !!reduce;
  const level = calm ? undefined : LEVEL;
  const segment = useRef<HTMLDivElement>(null);
  const frameBox = useRef<HTMLDivElement>(null);
  const film = useRef<HTMLVideoElement>(null);
  const cta = useRef<HTMLButtonElement>(null);
  const houseRef = useRef<HTMLDivElement>(null);
  const arrow = useRef<HTMLSpanElement>(null);
  const blende = useRef<HTMLDivElement>(null);
  const grain = useRef<HTMLDivElement>(null);
  const parts = useRef<Partial<Record<Name, HTMLElement | null>>>({});
  const anlage = useRef<Anlage | null>(null);
  const [sound, setSound] = useState(false);
  const [heard, setHeard] = useState(false);
  const lane = useId().replace(/[^a-zA-Z0-9_-]/g, "");

  const hold = useCallback(
    (name: Name) => (el: HTMLElement | null) => {
      parts.current[name] = el;
    },
    []
  );

  const toggleSound = () => {
    if (!anlage.current) anlage.current = buildSound();
    const fresh = !sound;
    anlage.current?.toggle(fresh);
    setSound(fresh);
    if (fresh) setHeard(true);
  };
  useEffect(() => () => anlage.current?.close(), []);

  useEffect(() => {
    const el = grain.current;
    if (!el) return;
    const tile = grainTile();
    if (!tile) return;
    const side = GRAIN.tile / (window.devicePixelRatio || 1);
    el.style.backgroundImage = `url(${tile})`;
    el.style.backgroundSize = `${side}px ${side}px`;
  }, []);

  useEffect(() => {
    if (calm) return;
    const el = segment.current;
    const image = frameBox.current;
    if (!el || !image) return;
    const v = film.current;

    let kicked = false;
    const wake = () => {
      if (kicked || !v) return;
      v.muted = true;
      v.defaultMuted = true;
      v.setAttribute("muted", "");
      const run = v.play();
      if (!run) return;
      run
        .then(() => {
          kicked = true;
          v.pause();
        })
        .catch(() => {});
    };
    wake();
    window.addEventListener("touchend", wake, { passive: true });
    window.addEventListener("pointerup", wake, { passive: true });

    const pointer = { x: 0, y: 0, shown: false };
    const remember = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.shown = true;
    };
    const forget = () => {
      pointer.shown = false;
    };
    window.addEventListener("pointermove", remember, { passive: true });
    window.addEventListener("pointerleave", forget);

    const lastMap = new WeakMap<HTMLElement, Record<string, string>>();
    const write = (targetEl: HTMLElement, property: string, value: string) => {
      let alt = lastMap.get(targetEl);
      if (!alt) lastMap.set(targetEl, (alt = {}));
      if (alt[property] === value) return;
      alt[property] = value;
      targetEl.style.setProperty(property, value);
    };

    const set = (name: Name, p: number, travel = 18) => {
      const target = parts.current[name];
      if (!target) return;
      const t = BEATS[name];
      const enter = arrive(clamp((p - t.enter[0]) / (t.enter[1] - t.enter[0])));
      const exit = walk(clamp((p - t.exit[0]) / (t.exit[1] - t.exit[0])));
      const visibility = enter * (1 - exit);
      const blur = (1 - enter) * 3 + exit * 1.5;
      write(target, "opacity", visibility.toFixed(3));
      write(
        target,
        "transform",
        `translate3d(0, ${((1 - enter) * travel - exit * 8).toFixed(2)}px, 0)`
      );
      write(target, "filter", blur < 0.01 ? "none" : `blur(${blur.toFixed(2)}px)`);
      write(target, "visibility", visibility < 0.002 ? "hidden" : "visible");
    };

    let frame = 0;
    let running = false;
    let erst = true;
    let actual = 0;
    let angle = 0;
    let lastZoom = "";
    let zoomActual = 0;
    let lastTime = 0;
    let gateReady = true;
    let lastGate = Number.POSITIVE_INFINITY;
    const beat = (current: number) => {
      if (!running) return;
      frame = requestAnimationFrame(beat);
      const dt = lastTime ? Math.min(64, current - lastTime) : 16.7;
      lastTime = current;
      const followRate = 1 - Math.pow(1 - 0.12, dt / 16.7);

      const high = image.clientHeight;
      const r = el.getBoundingClientRect();
      if (r.bottom < -high * 0.3 || r.top > window.innerHeight * 1.3) return;
      const ctaRect = cta.current?.getBoundingClientRect();

      const range = Math.max(1, r.height - high);
      const goal = clamp(-r.top / range);
      if (erst) {
        actual = goal;
        erst = false;
      }
      actual += (goal - actual) * followRate;
      if (Math.abs(goal - actual) < 0.0004) actual = goal;
      const p = actual;

      const time = filmTime(p);
      const imageTime = Math.min((Math.floor(time * FRAME_RATE) + 0.5) / FRAME_RATE, HALT);

      if (gateReady && time >= GATE_TIME && lastGate < GATE_TIME) {
        anlage.current?.gate();
        gateReady = false;
      }
      if (time < GATE_TIME - 0.6) gateReady = true;
      lastGate = time;

      if (v) {
        if (v.readyState >= 1 && !v.seeking && Math.abs(v.currentTime - imageTime) > 0.03) {
          v.currentTime = imageTime;
        }
        const zoomTarget = clamp((-r.top - FILM_END * range) / ((1 - FILM_END) * range + high));
        zoomActual += (zoomTarget - zoomActual) * followRate;
        if (Math.abs(zoomTarget - zoomActual) < 0.0004) zoomActual = zoomTarget;
        const z = driveOn(zoomActual);
        const size = `translate3d(0, ${(-HUB * z).toFixed(2)}px, 0) scale(${(1 + ZOOM * z).toFixed(4)})`;
        if (size !== lastZoom) {
          v.style.transform = size;
          lastZoom = size;
        }
      }

      set("nav", p, 10);
      set("kicker", p, 14);
      set("title", p, 22);
      set("noteNumber", p, 12);
      set("noteText", p, 16);
      set("row1", p, 20);
      set("row2", p, 20);
      set("row3", p, 20);
      set("brand", p, 10);
      set("kicker2", p, 14);
      set("title2", p, 20);
      set("cta", p, 18);

      anlage.current?.set({
        birds: curve(KLANG.birds, time),
        fountain: curve(KLANG.fountain, time),
        water: curve(KLANG.water, time),
        room: curve(KLANG.room, time),
        crickets: curve(KLANG.crickets, time),
        muffled: curve(KLANG.muffled, time),
      });

      const dark = blende.current;
      if (dark) {
        let coverage = 0;
        for (const d of DUSK) {
          const enter = walk(clamp((p - d.enter[0]) / (d.enter[1] - d.enter[0])));
          const exit = walk(clamp((p - d.exit[0]) / (d.exit[1] - d.exit[0])));
          coverage = Math.max(coverage, enter * (1 - exit) * d.coverage);
        }
        write(dark, "opacity", coverage.toFixed(3));
      }

      const arrowEl = arrow.current;
      if (arrowEl && ctaRect && ctaRect.width > 0) {
        let targetAngle = 0;
        if (pointer.shown) {
          const dx = pointer.x - (ctaRect.left + ctaRect.width / 2);
          const dy = pointer.y - (ctaRect.top + ctaRect.height / 2);
          const nah = 1 - clamp((Math.hypot(dx, dy) - ctaRect.width / 2) / 340);
          targetAngle = nah > 0 ? (Math.atan2(dy, dx) * 180) / Math.PI : 0;
          targetAngle *= nah;
        }
        let travel = targetAngle - angle;
        while (travel > 180) travel -= 360;
        while (travel < -180) travel += 360;
        angle += travel * 0.1;
        write(arrowEl, "transform", `rotate(${angle.toFixed(2)}deg)`);
      }
    };

    const start = () => {
      if (running) return;
      running = true;
      frame = requestAnimationFrame(beat);
    };
    const pause = () => {
      running = false;
      cancelAnimationFrame(frame);
    };

    let inImage = false;
    const audible = () => anlage.current?.setVisible(inImage && !document.hidden);
    const awake = new IntersectionObserver(
      ([entry]) => {
        inImage = !!entry?.isIntersecting;
        if (inImage) start();
        else pause();
        audible();
      },
      { rootMargin: "35% 0px" }
    );
    awake.observe(el);
    document.addEventListener("visibilitychange", audible);

    return () => {
      awake.disconnect();
      document.removeEventListener("visibilitychange", audible);
      pause();
      window.removeEventListener("pointermove", remember);
      window.removeEventListener("pointerleave", forget);
      window.removeEventListener("touchend", wake);
      window.removeEventListener("pointerup", wake);
    };
  }, [calm]);

  return (
    <section
      className="arrival-palace-scroll"
      style={{ "--aps-nav-offset": `${navOffsetPx}px` } as CSSProperties}
    >
      <style>{STILE}</style>

      <div className="aps-segment" ref={segment}>
        <div className="aps-frame" ref={frameBox}>
          <video
            ref={film}
            className="aps-film"
            poster={POSTER}
            preload={calm ? "none" : "auto"}
            muted
            playsInline
            disablePictureInPicture
            aria-label="Slow camera drive across a forecourt and stone arch along a courtyard water reflection pool at dusk"
          >
            <source src={FILM_MP4_LARGE} type={H264_LARGE} media={WIDE} />
            <source src={FILM_WEBM_LARGE} type="video/webm" media={WIDE} />
            <source src={FILM_MP4} type={H264} />
            <source src={FILM_WEBM} type="video/webm" />
          </video>

          <div className="aps-veil" aria-hidden />
          <div className="aps-dusk" ref={blende} aria-hidden />

          <nav className="aps-nav" data-aps ref={hold("nav")} aria-label="Scroll Cinema bar">
            <span className="aps-nav-brand">
              {navBrand}
              <i>{navNumber}</i>
            </span>
            <span className="aps-nav-place">{navPlace}</span>
            {calm ? (
              <span />
            ) : (
              <button
                type="button"
                className="aps-nav-menue aps-sound"
                aria-pressed={sound}
                onClick={toggleSound}
              >
                {!heard ? (
                  <>
                    Best with sound
                    <ArrowUpRight
                      className="aps-sound-arrow"
                      size={13}
                      strokeWidth={1.5}
                      aria-hidden
                    />
                  </>
                ) : sound ? (
                  <>
                    <Volume2 size={13} strokeWidth={1.5} aria-hidden />
                    Sound on
                  </>
                ) : (
                  <>
                    <VolumeX size={13} strokeWidth={1.5} aria-hidden />
                    Sound off
                  </>
                )}
              </button>
            )}
          </nav>

          <div className="aps-stage">
            <div className="aps-opening">
              <p className="aps-kicker" data-aps ref={hold("kicker")}>
                <span className="aps-rein">{openingKicker}</span>
              </p>
              <h2 className="aps-title" data-aps ref={hold("title")}>
                <span className="aps-rein">{openingTitle}</span>
              </h2>
            </div>

            <div className="aps-note">
              <p className="aps-note-number" data-aps ref={hold("noteNumber")}>
                {noteNumber}
              </p>
              <p className="aps-note-text" data-aps ref={hold("noteText")}>
                {noteText}
              </p>
            </div>

            <p className="aps-statement">
              {statementLines.map((row, i) => (
                <span key={row} data-aps ref={hold(i === 0 ? "row1" : i === 1 ? "row2" : "row3")}>
                  {row}
                </span>
              ))}
            </p>

            <p className="aps-brand" data-aps ref={hold("brand")}>
              <b>{brandStepNumber}</b> {brandStepLabel}
            </p>

            <div className="aps-target">
              <div className="aps-target-word">
                <p className="aps-kicker" data-aps ref={hold("kicker2")}>
                  {targetKicker}
                </p>
                <h2 className="aps-title" data-aps ref={hold("title2")}>
                  {targetTitle}
                </h2>
              </div>
              <div className="aps-cta-wrap" data-aps ref={hold("cta")}>
                <button
                  type="button"
                  className="aps-cta"
                  ref={cta}
                  aria-label="Scroll to AI implementation steps"
                  onClick={() => houseRef.current?.scrollIntoView({ behavior: "smooth" })}
                >
                  <span className="aps-ring" aria-hidden>
                    <svg viewBox="0 0 132 132">
                      <defs>
                        <path
                          id={`aps-lane-${lane}`}
                          d="M 66,14 a 52,52 0 1,1 -0.1,0"
                          fill="none"
                        />
                      </defs>
                      <text>
                        <textPath
                          href={`#aps-lane-${lane}`}
                          startOffset="0"
                          textLength="326.7"
                          lengthAdjust="spacing"
                        >
                          {ringLabel}
                        </textPath>
                      </text>
                    </svg>
                  </span>
                  <span className="aps-arrow" ref={arrow} aria-hidden>
                    <ArrowRight strokeWidth={1.5} />
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="aps-outro" aria-hidden />
      </div>

      <div className="aps-house" ref={houseRef}>
        <motion.div {...sequence(calm)}>
          <motion.p className="aps-label" variants={level}>
            {houseKicker}
          </motion.p>
          <motion.h2 className="aps-house-title" variants={level}>
            <Row title={{ before: houseTitleBefore, italic: houseTitleItalic }} />
          </motion.h2>
          <motion.p className="aps-house-text" variants={level}>
            {houseText}
          </motion.p>
          <motion.dl className="aps-facts" variants={level}>
            {facts.map((f, idx) => {
              const FactIcon = FACT_ICONS[idx % FACT_ICONS.length];
              return (
                <div key={f.title}>
                  <dt className="aps-fact-title">
                    <FactIcon strokeWidth={1.25} aria-hidden />
                    {f.title}
                  </dt>
                  <dd className="aps-fact-value">{f.value}</dd>
                </div>
              );
            })}
          </motion.dl>
        </motion.div>
      </div>

      <div className="aps-rooms">
        <motion.div className="aps-rooms-head" {...sequence(calm)}>
          <div>
            <motion.p className="aps-label" variants={level}>
              {stayKicker}
            </motion.p>
            <motion.h3 className="aps-rooms-title" variants={level}>
              <Row title={{ before: stayTitleBefore, italic: stayTitleItalic }} />
            </motion.h3>
          </div>
          <motion.div variants={level}>
            <a
              className="aps-full"
              href={stayCtaHref}
              onClick={(e) => {
                if (onStayCtaClick) {
                  e.preventDefault();
                  onStayCtaClick();
                }
              }}
            >
              {stayCtaLabel}
              <ArrowRight strokeWidth={1.5} aria-hidden />
            </a>
          </motion.div>
        </motion.div>

        <ul className="aps-raster">
          {rooms.map((room, i) => {
            const RoomIcon = ROOM_ICONS[i % ROOM_ICONS.length];
            return (
              <motion.li key={room.title} className="aps-room" {...sequence(calm, i * 0.14)}>
                <RoomImage image={ROOM_IMAGES[i]} alt={ROOM_ALTS[i]} calm={calm} />
                <motion.p className="aps-room-art" variants={level}>
                  <RoomIcon strokeWidth={1.25} aria-hidden />
                  {room.art}
                </motion.p>
                <motion.h4 className="aps-room-title" variants={level}>
                  {room.title}
                </motion.h4>
                <motion.p className="aps-room-text" variants={level}>
                  {room.text}
                </motion.p>
              </motion.li>
            );
          })}
        </ul>
      </div>

      <div className="aps-grain-track" aria-hidden>
        <div className="aps-grain" ref={grain} />
      </div>
    </section>
  );
}

export default ArrivalPalaceScroll;
