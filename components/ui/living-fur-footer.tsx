/* eslint-disable @next/next/no-img-element */
"use client";

import * as React from "react";
import { FUR_IMAGE_DATA_URI } from "@/lib/fur-asset";

export interface LivingFurNavItem {
  label: string;
  href?: string;
  download?: boolean;
  external?: boolean;
  onClick?: () => void;
}

export interface LivingFurNavGroup {
  title: string;
  items: LivingFurNavItem[];
}

export interface LivingFurFooterProps {
  className?: string;
  brandTitle?: string;
  brandHref?: string;
  brandDownload?: boolean;
  leftGroups?: [LivingFurNavGroup, LivingFurNavGroup];
  rightGroups?: [LivingFurNavGroup, LivingFurNavGroup];
  centerLabel?: string;
  centerHref?: string;
  centerDownload?: boolean;
  hintTitle?: string;
  hintBodyLine1?: string;
  hintBodyLine2?: string;
  copyright?: string;
  year?: string;
  sound?: boolean;
  showNavGroups?: boolean;
  showHint?: boolean;
  showBottomOverlay?: boolean;
  onCreatureClick?: () => void;
}

interface BurstParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  angle: number;
  spin: number;
  len: number;
  life: number;
  age: number;
  phase: number;
  width: number;
  color: string;
}

interface GustWave {
  x: number;
  y: number;
  ux: number;
  uy: number;
  t: number;
}

interface FurFiber {
  x: number;
  y: number;
  angle: number;
  l: number;
  color: number;
  phase: number;
  curv: number;
}

interface LogoFiber {
  x: number;
  y: number;
  a: number;
  l: number;
  p: number;
  c: number;
}

interface MiniSoftie {
  x: number;
  y: number;
  rad: number;
  vx: number;
  vy: number;
  appear: number;
  roll: number;
  grab: number | null;
  squish: number;
  sv: number;
  offX?: number;
  offY?: number;
  samples?: Array<{ x: number; y: number; t: number }>;
  el?: HTMLButtonElement;
}

const DEFAULT_LEFT_GROUPS: [LivingFurNavGroup, LivingFurNavGroup] = [
  {
    title: "Resume",
    items: [
      { label: "Download CV", href: "/Faiz-Khan-CV.pdf", download: true },
      { label: "Timeline", href: "/#experience" },
    ],
  },
  {
    title: "Explore",
    items: [
      { label: "Selected Work", href: "/#projects" },
      { label: "Motion Lab", href: "/motion" },
    ],
  },
];

const DEFAULT_RIGHT_GROUPS: [LivingFurNavGroup, LivingFurNavGroup] = [
  {
    title: "Capabilities",
    items: [
      { label: "Core Stack", href: "/#skills" },
      { label: "About Faiz", href: "/#about" },
    ],
  },
  {
    title: "Connect",
    items: [
      { label: "Contact", href: "/#contact" },
      { label: "Email Faiz", href: "mailto:Faizkhan@webixus.com" },
    ],
  },
];

const LFF_CSS = `
@scope (.living-fur-host) {
.lff-shell{color-scheme:light;--bg:#F3F0EB;--ink:#3A281E}*{box-sizing:border-box}
.lff-shell{margin:0;color:var(--ink);background:var(--bg);font-family:var(--font-sans),'Inter',Arial,sans-serif;-webkit-font-smoothing:antialiased}
a{color:inherit;text-decoration:none}
a:hover{text-decoration:underline;text-underline-offset:5px}
a:focus-visible,button:focus-visible{outline:2px solid currentColor;outline-offset:5px}
.lff-shell{height:max(700px,calc(100svh - 104px));min-height:700px;position:relative;overflow:hidden;isolation:isolate;background:var(--bg);letter-spacing:-.012em}
.lff-shell::before{content:'';position:absolute;inset:0;pointer-events:none;z-index:3;opacity:.13;background-image:url(data:image/png;base64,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);background-size:48px 48px;mix-blend-mode:multiply}
.top{position:relative;z-index:4;display:grid;grid-template-columns:1fr 1fr 2fr 1fr 1fr;gap:clamp(12px,2.4vw,40px);padding:clamp(32px,4.5vh,54px) clamp(24px,4.6vw,72px);align-items:start}
.top-brand-only{display:flex;justify-content:center;padding:clamp(32px,4.5vh,54px) 24px 0}
.links h2{font-size:clamp(12px,1.05vw,15px);font-weight:800;margin:3px 0 12px;letter-spacing:.04em;text-transform:uppercase}
.links a,.links .lff-nav-btn{position:relative;display:block;width:max-content;max-width:100%;font-size:clamp(13px,1.15vw,17px);line-height:1.9;font-weight:600;letter-spacing:-.012em;transition:color .25s,transform .28s cubic-bezier(.2,.8,.2,1);padding:1px 0;background:none;border:0;color:inherit;font-family:inherit;cursor:pointer;text-align:left}
.links a::after,.links .lff-nav-btn::after{content:'';position:absolute;left:0;bottom:2px;width:100%;height:1.5px;border-radius:4px;background:currentColor;transform:scaleX(0);transform-origin:left;transition:transform .32s cubic-bezier(.2,.8,.2,1)}
.links a:hover,.links a:focus-visible,.links .lff-nav-btn:hover,.links .lff-nav-btn:focus-visible{color:#6E503B;transform:translateX(4px);text-decoration:none}
.links a:hover::after,.links a:focus-visible::after,.links .lff-nav-btn:hover::after,.links .lff-nav-btn:focus-visible::after{transform:scaleX(1)}
.brand{justify-self:center;line-height:1;position:relative;margin-top:-3px;isolation:isolate;transition:transform .35s cubic-bezier(.2,.8,.2,1)}
.brand:hover{transform:translateY(-3px) scale(1.025);text-decoration:none}
.brand svg{display:block;width:clamp(180px,22vw,310px);height:auto;overflow:visible;transition:color .45s;color:#3A281E}
.brand:hover svg,.brand:focus-visible svg{color:#6E503B}
.brand-fur{position:absolute;inset:-12px;width:calc(100% + 24px);height:calc(100% + 24px);pointer-events:none;z-index:2;opacity:0;transition:opacity .4s}
.brand:is(:hover,:focus-visible) .brand-fur{opacity:1}
.stage{position:absolute;width:min(100%,1600px);height:min(82%,1050px);bottom:0;left:49%;transform:translateX(-50%) translate(var(--sway,0px),var(--lift,0px)) scale(var(--sx,1),var(--sy,1)) rotate(var(--tilt,0deg));transform-origin:50% 100%;will-change:transform;z-index:1;pointer-events:none}
.fur-image,.fur-canvas{position:absolute;inset:0;width:100%;height:100%;display:block;object-fit:fill;filter:sepia(0.84) hue-rotate(calc(-24deg + var(--hue,0deg))) saturate(calc(var(--sat,1) * 0.92)) brightness(0.93);will-change:filter}
.fur-canvas{opacity:0}
.stage.ready .fur-canvas{opacity:1}
.stage.ready .fur-image{visibility:hidden}
.eyes{position:absolute;left:50%;top:41.86%;width:18.5%;display:flex;gap:5%;transform:translate(-50%,-50%) scale(var(--eye-scale,1));transform-origin:center;filter:drop-shadow(0 4px 5px #3a281e35)}
.eye{width:47.5%;aspect-ratio:1;border-radius:50%;position:relative;overflow:hidden;background:radial-gradient(circle at 34% 26%,#fffef8 0%,#fbf9f5 54%,#ece4db 77%,#c7b29e 100%);box-shadow:inset 0 -3px 11px #6e503b24,0 2px 6px #3a281e28;transition:box-shadow .3s}
.stage[data-mood=sleeping] .eye{box-shadow:inset 0 -3px 11px #6e503b24,0 1px 3px #3a281e20}
.pupil{position:absolute;width:43%;aspect-ratio:1;left:50%;top:50%;border-radius:50%;background:#241710;transform:translate(-50%,-50%) translate(var(--gx,-4px),var(--gy,-3px));box-shadow:inset 0 -2px 4px #120b0766}
.pupil:after{content:'';position:absolute;top:15%;left:18%;width:16%;height:16%;border-radius:50%;background:#fffaf0}
.lid{position:absolute;inset:-1%;border-radius:50%;background:radial-gradient(circle at 35% 20%,#e3cfc0,#b8967c 60%,#8b6a52);transform:translateY(-105%);box-shadow:0 2px 4px #3a281e40;filter:hue-rotate(calc(var(--hue,0deg) * 0.25)) saturate(var(--sat,1))}
.hit{position:absolute;z-index:2;inset:18% 0 0;clip-path:ellipse(49% 92% at 50% 100%);border:0;background:transparent;cursor:grab;touch-action:pan-y}
.hit:active{cursor:grabbing}
.contact{position:absolute;z-index:4;bottom:clamp(26px,5vh,52px);left:50%;transform:translateX(-50%);font-weight:800;color:#fffef6;text-shadow:0 1px 5px #3a281e80;font-size:clamp(16px,1.9vw,28px);letter-spacing:-.025em;white-space:nowrap;transition:transform .3s ease,color .3s ease;display:flex;align-items:center;gap:8px}
.contact:hover{transform:translateX(-50%) translateY(-4px);text-decoration:none;color:#fff}
.contact-dot{width:7px;height:7px;border-radius:50%;background:currentColor;opacity:0;transform:scale(.3);transition:opacity .25s,transform .25s}
.contact:hover .contact-dot{opacity:1;transform:scale(1)}
.legal{position:absolute;z-index:4;bottom:clamp(28px,5.3vh,54px);left:clamp(20px,4.5vw,68px);right:clamp(20px,4.5vw,68px);display:flex;justify-content:space-between;align-items:center;font-size:12px;font-weight:600;letter-spacing:0;pointer-events:none}
.legal-left{display:flex;align-items:center;gap:12px}
.sound-toggle{pointer-events:auto;color:inherit;display:inline-flex;align-items:center;gap:5px;border:0;background:transparent;padding:4px 2px;font:inherit;cursor:pointer;opacity:.72;transition:opacity .2s}
.sound-toggle:hover{opacity:1}
.sound-toggle svg{width:14px;height:14px;display:block}
.sound-toggle[aria-pressed="false"] .sound-waves{display:none}
.sound-toggle[aria-pressed="true"] .sound-off{display:none}
.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
.burst{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:3}
.baby-layer{position:absolute;inset:0;width:100%;height:100%;z-index:2;pointer-events:none}
.play-hint{position:absolute;z-index:4;right:clamp(20px,4.6vw,72px);top:clamp(165px,27vh,280px);max-width:170px;font-size:12px;line-height:1.55;font-weight:600;opacity:.72;pointer-events:none}
.play-hint span{display:block;font-weight:800;letter-spacing:.015em;margin-bottom:3px}
.mini-controls{position:absolute;inset:0;pointer-events:none;z-index:3;overflow:hidden}
.mini-grab{position:absolute;left:0;top:0;border:0;border-radius:50%;background:transparent;pointer-events:auto;touch-action:none;cursor:grab;padding:0;will-change:transform}
.mini-grab:active,.mini-grab:hover{cursor:grab}
.mini-grab:active{cursor:grabbing}
.mini-grab:focus-visible{outline:2px solid #6E503B;outline-offset:3px}
.mini-clear{position:absolute;z-index:5;right:clamp(20px,4.6vw,72px);top:calc(clamp(165px,27vh,280px) + 99px);font:inherit;font-size:11px;color:var(--ink);border:1px solid #3a281e24;border-radius:99px;background:#F3F0EBeb;padding:7px 12px;cursor:pointer;transition:opacity .2s}
.mini-clear[hidden]{display:none}
@media(min-width:1601px){.stage{width:min(100%,1740px)}}
@media(max-width:850px){.top{gap:12px;padding:28px 24px}.brand svg{width:clamp(140px,22vw,245px)}.stage{width:max(100%,920px);height:80%}.play-hint{display:none}}
@media(max-width:600px){
  .lff-shell{height:max(720px,95svh);min-height:720px}
  .top{grid-template-columns:repeat(4,1fr);gap:10px;padding:24px 16px}
  .top-brand-only{display:flex;justify-content:center;padding:28px 16px 0}
  .brand{grid-column:1/-1;grid-row:1;justify-self:center;margin:0 0 12px}
  .brand svg{width:200px}
  .links h2{font-size:11px;margin:0 0 5px}
  .links a,.links .lff-nav-btn{font-size:10.5px;line-height:2}
  .stage{left:49%;width:max(690px,145%);height:68%}
  .eyes{width:18.5%}
  .hit{inset:34% 0 0}
  .contact{bottom:28px;letter-spacing:-.025em}
  .legal{bottom:9px;left:15px;right:15px;font-size:10px}
  .legal-left{gap:7px}
  .sound-toggle svg{width:12px;height:12px}
  .sound-toggle{padding:3px 1px}
  .mini-clear{top:215px;right:12px}
}
@media(prefers-reduced-motion:reduce){
  .fur-canvas,.brand-fur,.baby-layer,.burst,.mini-controls,.mini-clear{display:none!important}
  .stage.ready .fur-image{visibility:visible}
  .stage{transform:translateX(-50%);will-change:auto}
  .brand,.brand svg,.links a,.links a::after,.links .lff-nav-btn,.links .lff-nav-btn::after,.contact,.contact-dot{transition:none}
}
}
`;

export function LivingFurFooter({
  className = "",
  brandTitle = "Faiz CV",
  brandHref = "/Faiz-Khan-CV.pdf",
  brandDownload = true,
  leftGroups = DEFAULT_LEFT_GROUPS,
  rightGroups = DEFAULT_RIGHT_GROUPS,
  centerLabel = "Download CV",
  centerHref = "/Faiz-Khan-CV.pdf",
  centerDownload = true,
  hintTitle = "Made to be touched.",
  hintBodyLine1 = "Tap to chat or brush and hold.",
  hintBodyLine2 = "Grab and toss the minis.",
  copyright = "Faiz Khan Portfolio",
  year = "2026",
  sound = true,
  showNavGroups = true,
  showHint = true,
  showBottomOverlay = true,
  onCreatureClick,
}: LivingFurFooterProps) {
  const host = React.useRef<HTMLDivElement>(null);
  const creatureClickRef = React.useRef<(() => void) | undefined>(onCreatureClick);

  React.useEffect(() => {
    creatureClickRef.current = onCreatureClick;
  }, [onCreatureClick]);

  React.useEffect(() => {
    const root = host.current;
    if (!root) return;

    const stage = root.querySelector<HTMLDivElement>("#stage");
    const shell = root.querySelector<HTMLDivElement>("#lffShell");
    const img = root.querySelector<HTMLImageElement>("#furImage");
    const canvas = root.querySelector<HTMLCanvasElement>("#fur");
    const eyes = root.querySelector<HTMLDivElement>(".eyes");
    const pupils = Array.from(root.querySelectorAll<HTMLDivElement>(".pupil"));
    const lids = Array.from(root.querySelectorAll<HTMLDivElement>(".lid"));
    const petButton = root.querySelector<HTMLButtonElement>("#pet");
    const soundToggle = root.querySelector<HTMLButtonElement>("#soundToggle");
    const soundLabel = root.querySelector<HTMLSpanElement>("#soundLabel");
    const burstCanvas = root.querySelector<HTMLCanvasElement>("#burst");
    const babyCanvas = root.querySelector<HTMLCanvasElement>("#babyLayer");
    const miniControls = root.querySelector<HTMLDivElement>("#miniControls");
    const miniClear = root.querySelector<HTMLButtonElement>("#miniClear");
    const brand = root.querySelector<HTMLAnchorElement>(".brand");
    const logoCanvas = root.querySelector<HTMLCanvasElement>("#brandFur");

    if (
      !stage ||
      !shell ||
      !img ||
      !canvas ||
      !eyes ||
      !petButton ||
      !soundToggle ||
      !soundLabel ||
      !burstCanvas ||
      !babyCanvas ||
      !miniControls ||
      !miniClear ||
      !brand ||
      !logoCanvas ||
      pupils.length === 0
    ) {
      return;
    }

    const ctx = canvas.getContext("2d", { alpha: true });
    const bc = burstCanvas.getContext("2d");
    const babyCtx = babyCanvas.getContext("2d");
    const logoCtx = logoCanvas.getContext("2d");
    if (!ctx) return;

    let disposed = false;
    const controller = new AbortController();
    const observers: Array<{ disconnect: () => void }> = [];

    function listen<K extends keyof WindowEventMap>(
      target: EventTarget,
      event: K | string,
      handler: EventListenerOrEventListenerObject,
      options: AddEventListenerOptions = {}
    ) {
      target.addEventListener(event, handler, { ...options, signal: controller.signal });
    }

    function observeSize(handler: ResizeObserverCallback, target: Element) {
      const o = new ResizeObserver(handler);
      observers.push(o);
      o.observe(target);
    }

    function observeView(handler: IntersectionObserverCallback, target: Element) {
      const o = new IntersectionObserver(handler);
      observers.push(o);
      o.observe(target);
    }

    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    const W = 1448;
    const H = 946;
    const cols = 20;
    const rows = 14;
    const dx = W / cols;
    const dy = H / rows;
    const verts = new Float32Array((cols + 1) * (rows + 1) * 2);

    const clamp = (x: number, a: number, b: number) => Math.max(a, Math.min(x, b));
    const mix = (a: number, b: number, t: number) => a + (b - a) * t;

    let ready = false;
    let visible = true;
    let raf = 0;
    let lastPaint = -1;
    let frames = 0;
    let px = W / 2;
    let py = H * 0.4;
    let tx = px;
    let ty = py;
    let active = 0;
    let targetActive = 0;
    let gx = -4;
    let gy = -3;
    let petAt = -1e5;
    let blinkAt = performance.now() + 2400;
    let seed = 8871;

    function rand() {
      seed = (Math.imul(seed, 1664525) + 1013904223) | 0;
      return (seed >>> 0) / 4294967296;
    }

    // Local, procedural ASMR audio: no remote samples or microphone access.
    let audio: AudioContext | null = null;
    let master: GainNode | null = null;
    let noise: AudioBuffer | null = null;
    let rustleGain: GainNode | null = null;
    let rustleFilter: BiquadFilterNode | null = null;
    let rustleSource: AudioBufferSourceNode | null = null;
    let muted = !sound;
    let lastMove: { x: number; y: number; t: number } | null = null;
    let rustleTimer = 0;

    function soundState() {
      if (!soundToggle || !soundLabel) return;
      soundToggle.setAttribute("aria-pressed", String(!muted));
      soundToggle.setAttribute("aria-label", muted ? "Enable sound" : "Mute sound");
      soundToggle.title = muted ? "Sound off" : "Sound on";
      soundLabel.textContent = muted ? "Sound off" : "Sound on";
      soundToggle.dataset.audioState = audio?.state || "locked";
    }

    function unlockAudio(): Promise<boolean> {
      if (muted) return Promise.resolve(false);
      try {
        if (!audio) {
          const w = window as unknown as {
            AudioContext?: typeof AudioContext;
            webkitAudioContext?: typeof AudioContext;
          };
          const AudioCtor = w.AudioContext || w.webkitAudioContext;
          if (!AudioCtor) return Promise.resolve(false);
          audio = new AudioCtor();
          master = audio.createGain();
          master.gain.value = 0.45;
          master.connect(audio.destination);
          noise = audio.createBuffer(1, audio.sampleRate * 3, audio.sampleRate);
          const data = noise.getChannelData(0);
          let brown = 0;
          for (let i = 0; i < data.length; i++) {
            const white = Math.random() * 2 - 1;
            brown = 0.88 * brown + 0.12 * white;
            data[i] = white * 0.58 + brown * 0.42;
          }
          rustleSource = audio.createBufferSource();
          rustleSource.buffer = noise;
          rustleSource.loop = true;
          const hp = audio.createBiquadFilter();
          hp.type = "highpass";
          hp.frequency.value = 400;
          rustleFilter = audio.createBiquadFilter();
          rustleFilter.type = "lowpass";
          rustleFilter.frequency.value = 2800;
          rustleGain = audio.createGain();
          rustleGain.gain.value = 0;
          rustleSource.connect(hp).connect(rustleFilter).connect(rustleGain).connect(master);
          rustleSource.start();
          listen(audio, "statechange", soundState);
        }
        return audio
          .resume()
          .then(() => {
            soundState();
            return !muted && audio?.state === "running";
          })
          .catch(() => false);
      } catch {
        return Promise.resolve(false);
      }
    }

    function quietRustle() {
      if (!audio || !rustleGain || !soundToggle) return;
      const t = audio.currentTime;
      rustleGain.gain.setTargetAtTime(0, t, 0.065);
      soundToggle.dataset.rustling = "false";
    }

    function rustle(ev: Event) {
      const e = ev as PointerEvent;
      if (muted || !audio || !rustleGain || !rustleFilter || !soundToggle || audio.state !== "running") {
        return;
      }
      const now = performance.now();
      if (lastMove) {
        const dt = Math.max(8, now - lastMove.t);
        const speed = Math.min(2.4, Math.hypot(e.clientX - lastMove.x, e.clientY - lastMove.y) / dt);
        const level = Math.pow(Math.min(1, speed / 1.35), 0.72) * 0.092;
        const t = audio.currentTime;
        rustleGain.gain.setTargetAtTime(level, t, 0.032);
        rustleFilter.frequency.setTargetAtTime(1350 + speed * 1050, t, 0.065);
        soundToggle.dataset.rustling = String(level > 0.003);
        window.clearTimeout(rustleTimer);
        rustleTimer = window.setTimeout(quietRustle, 100);
      }
      lastMove = { x: e.clientX, y: e.clientY, t: now };
    }

    function puff() {
      void unlockAudio().then((ok) => {
        if (!ok || disposed || !audio || !noise || !master || !soundToggle) return;
        const t = audio.currentTime;
        const src = audio.createBufferSource();
        src.buffer = noise;
        const hp = audio.createBiquadFilter();
        hp.type = "highpass";
        hp.frequency.value = 520;
        const lp = audio.createBiquadFilter();
        lp.type = "lowpass";
        lp.frequency.setValueAtTime(3600, t);
        lp.frequency.exponentialRampToValueAtTime(1150, t + 0.38);
        const g = audio.createGain();
        g.gain.setValueAtTime(0, t);
        g.gain.linearRampToValueAtTime(0.17, t + 0.045);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.48);
        src.connect(hp).connect(lp).connect(g).connect(master);
        src.start(t, Math.random() * 1.8);
        src.stop(t + 0.5);
        soundToggle.dataset.puffs = String(Number(soundToggle.dataset.puffs || 0) + 1);
      });
    }

    listen(soundToggle, "click", () => {
      muted = !muted;
      if (muted) {
        quietRustle();
        if (master && audio) master.gain.setTargetAtTime(0, audio.currentTime, 0.025);
      } else {
        void unlockAudio().then((ok) => {
          if (ok && master && audio) master.gain.setTargetAtTime(0.45, audio.currentTime, 0.035);
        });
      }
      soundState();
    });

    listen(petButton, "pointerenter", () => {
      lastMove = null;
    });
    listen(petButton, "pointermove", rustle, { passive: true });
    listen(petButton, "pointerleave", () => {
      lastMove = null;
      quietRustle();
    });
    listen(petButton, "pointercancel", quietRustle);
    listen(document, "visibilitychange", () => {
      if (document.hidden) quietRustle();
    });
    listen(
      shell,
      "pointerdown",
      (ev: Event) => {
        const target = ev.target as HTMLElement | null;
        if (!target?.closest("#soundToggle")) {
          void unlockAudio();
        }
      },
      { passive: true }
    );

    let bits: BurstParticle[] = [];
    let burstTime = 0;
    let burstW = 0;
    let burstH = 0;
    let burstDpr = 1;

    function burstResize() {
      if (!shell || !burstCanvas) return;
      const r = shell.getBoundingClientRect();
      burstDpr = Math.min(devicePixelRatio || 1, 2.5);
      burstW = r.width;
      burstH = r.height;
      burstCanvas.width = Math.max(1, Math.round(r.width * burstDpr));
      burstCanvas.height = Math.max(1, Math.round(r.height * burstDpr));
    }

    function releaseFur(e: MouseEvent) {
      if (!bc || reduce.matches || !shell || !stage || !burstCanvas) return;
      const r = shell.getBoundingClientRect();
      const sr = stage.getBoundingClientRect();
      const x = e.detail === 0 ? sr.left - r.left + sr.width * 0.5 : e.clientX - r.left;
      const y = e.detail === 0 ? sr.top - r.top + sr.height * 0.45 : e.clientY - r.top;
      const colors = ["#d8c3ae", "#e3d1bf", "#c4a78d", "#ad8b6e"];
      for (let i = 0; i < 108; i++) {
        const a = -Math.PI / 2 + (rand() - 0.5) * Math.PI * 1.8;
        const v = 65 + rand() * 135;
        bits.push({
          x: x + (rand() - 0.5) * 24,
          y: y + (rand() - 0.5) * 18,
          vx: Math.cos(a) * v,
          vy: Math.sin(a) * v - 25,
          angle: rand() * Math.PI * 2,
          spin: (rand() - 0.5) * 2.1,
          len: 10 + rand() * 5,
          life: 1.25 + rand() * 0.35,
          age: 0,
          phase: rand() * 6.28,
          width: 0.36 + rand() * 0.14,
          color: colors[i % 4],
        });
      }
      if (bits.length > 540) bits = bits.slice(-540);
      burstCanvas.dataset.total = String(Number(burstCanvas.dataset.total || 0) + 108);
      start();
    }

    function drawBurst(now: number) {
      if (!bc || !burstCanvas) return;
      const dt = Math.min(0.04, Math.max(0, (now - (burstTime || now)) / 1000));
      burstTime = now;
      bc.setTransform(burstDpr, 0, 0, burstDpr, 0, 0);
      bc.clearRect(0, 0, burstW, burstH);
      if (reduce.matches) {
        bits = [];
        return;
      }
      bits = bits.filter((p) => p.age < p.life);
      for (const p of bits) {
        p.age += dt;
        p.vx *= Math.pow(0.53, dt);
        p.vy += 72 * dt;
        p.x += p.vx * dt + Math.sin(p.age * 6 + p.phase) * dt * 13;
        p.y += p.vy * dt;
        p.angle += p.spin * dt;
        const a = p.angle;
        const l = p.len;
        const ex = Math.cos(a) * l;
        const ey = Math.sin(a) * l;
        bc.globalAlpha = Math.min(1, p.age * 12) * (1 - Math.pow(p.age / p.life, 2)) * 0.85;
        bc.lineWidth = p.width;
        bc.lineCap = "round";
        bc.strokeStyle = p.color;
        bc.beginPath();
        bc.moveTo(p.x, p.y);
        bc.quadraticCurveTo(p.x + ex * 0.48 - ey * 0.17, p.y + ey * 0.48 + ex * 0.17, p.x + ex, p.y + ey);
        bc.stroke();
      }
      bc.globalAlpha = 1;
      burstCanvas.dataset.particles = String(bits.length);
    }

    observeSize(burstResize, shell);
    burstResize();

    let lastInteraction = performance.now();
    let wakeAt = -1e5;
    let downPoint: { x: number; y: number } | null = null;
    let holdTimer = 0;
    let held = false;
    let suppressClick = false;
    let dragged = false;
    let prevStroke: { x: number; y: number; t: number; cx: number; cy: number } | null = null;
    let lastGust = -1e5;
    let squash = 0;
    let squashVelocity = 0;
    let sway = 0;
    let swayVelocity = 0;
    let hue = 0;
    let sat = 1;
    let sleep = 0;
    let mood = "curious";
    let lastFrame = performance.now();

    const combCols = 35;
    const combRows = 24;
    const combX = new Float32Array(combCols * combRows);
    const combY = new Float32Array(combCols * combRows);
    let combStrength = 0;
    let gusts: GustWave[] = [];

    function grooming(x: number, y: number): [number, number] {
      const a = clamp((x / W) * (combCols - 1), 0, combCols - 1.001);
      const b = clamp((y / H) * (combRows - 1), 0, combRows - 1.001);
      const i = a | 0;
      const j = b | 0;
      const k = j * combCols + i;
      const u = a - i;
      const v = b - j;
      const sample = (arr: Float32Array) =>
        mix(mix(arr[k], arr[k + 1], u), mix(arr[k + combCols], arr[k + combCols + 1], u), v);
      return [sample(combX), sample(combY)];
    }

    function brush(x: number, y: number, vx: number, vy: number) {
      if (!stage) return;
      const length = Math.hypot(vx, vy);
      if (length < 0.1) return;
      const ux = vx / length;
      const uy = vy / length;
      const r = 115;
      const force = clamp(length * 0.85, 8, 36);
      for (let j = 0; j < combRows; j++) {
        for (let i = 0; i < combCols; i++) {
          const dxBrush = (i / (combCols - 1)) * W - x;
          const dyBrush = (j / (combRows - 1)) * H - y;
          const d2 = dxBrush * dxBrush + dyBrush * dyBrush;
          if (d2 > r * r) continue;
          const k = j * combCols + i;
          const w = Math.exp(-d2 / 4800) * 0.62;
          combX[k] = mix(combX[k], ux * force, w);
          combY[k] = mix(combY[k], uy * force, w);
        }
      }
      combStrength = 1;
      stage.dataset.groomed = "true";
    }

    function gustSound(direction: number) {
      if (muted || !audio || !noise || !master || audio.state !== "running") return;
      const t = audio.currentTime;
      const src = audio.createBufferSource();
      const filter = audio.createBiquadFilter();
      const gain = audio.createGain();
      src.buffer = noise;
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(1900, t);
      filter.frequency.exponentialRampToValueAtTime(650, t + 0.65);
      filter.Q.value = 0.55;
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(0.13, t + 0.14);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.8);
      src.connect(filter).connect(gain);
      if (audio.createStereoPanner) {
        const pan = audio.createStereoPanner();
        pan.pan.setValueAtTime(-direction * 0.75, t);
        pan.pan.linearRampToValueAtTime(direction * 0.75, t + 0.65);
        gain.connect(pan).connect(master);
      } else {
        gain.connect(master);
      }
      src.start(t, Math.random());
      src.stop(t + 0.85);
    }

    function stroke(ev: Event) {
      const e = ev as PointerEvent;
      if (reduce.matches || !stage) return;
      const now = performance.now();
      const r = stage.getBoundingClientRect();
      const x = ((e.clientX - r.left) / r.width) * W;
      const y = ((e.clientY - r.top) / r.height) * H;
      if (sleep > 0.2 && prevStroke && Math.hypot(x - prevStroke.x, y - prevStroke.y) > 5) {
        wakeAt = now;
        sleep = 0;
      }
      lastInteraction = now;
      if (prevStroke) {
        const dt = Math.max(8, now - prevStroke.t);
        const vx = x - prevStroke.x;
        const vy = y - prevStroke.y;
        const speed = Math.hypot(e.clientX - prevStroke.cx, e.clientY - prevStroke.cy) / dt;
        if (Math.hypot(vx, vy) > 1) {
          const steps = Math.min(8, Math.max(1, Math.ceil(Math.hypot(vx, vy) / 45)));
          for (let i = 1; i <= steps; i++) {
            brush(
              mix(prevStroke.x, x, i / steps),
              mix(prevStroke.y, y, i / steps),
              vx / steps,
              vy / steps
            );
          }
          swayVelocity += clamp(vx * 0.018, -1.2, 1.2);
          if (speed > 1.05 && now - lastGust > 750) {
            const length = Math.max(1, Math.hypot(vx, vy));
            gusts.push({ x, y, ux: vx / length, uy: vy / length, t: now });
            lastGust = now;
            stage.dataset.gusts = String(Number(stage.dataset.gusts || 0) + 1);
            gustSound(vx < 0 ? -1 : 1);
          }
        }
      }
      prevStroke = { x, y, t: now, cx: e.clientX, cy: e.clientY };
      if (downPoint && Math.hypot(e.clientX - downPoint.x, e.clientY - downPoint.y) > 15) {
        dragged = true;
        window.clearTimeout(holdTimer);
      }
    }

    listen(petButton, "pointermove", stroke, { passive: true });
    listen(petButton, "pointerleave", () => {
      prevStroke = null;
    });

    let babies: MiniSoftie[] = [];
    let babyTexture: HTMLCanvasElement | null = null;
    let miniTime = 0;
    let miniSerial = 0;

    function makeBaby() {
      const c = document.createElement("canvas");
      c.width = c.height = 320;
      const b = c.getContext("2d");
      if (!b || !img) return c;
      b.save();
      b.beginPath();
      b.arc(160, 160, 146, 0, Math.PI * 2);
      b.clip();
      const base = b.createRadialGradient(112, 90, 10, 160, 160, 150);
      base.addColorStop(0, "#e6d6c6");
      base.addColorStop(0.65, "#bfa388");
      base.addColorStop(1, "#8c6b51");
      b.fillStyle = base;
      b.fillRect(0, 0, 320, 320);
      b.save();
      b.filter = "sepia(0.84) hue-rotate(-24deg) saturate(0.92) brightness(0.93)";
      b.drawImage(img, 420, 435, 340, 340, 0, 0, 320, 320);
      b.restore();
      const shade = b.createRadialGradient(114, 105, 14, 160, 165, 155);
      shade.addColorStop(0, "#fff5eb1b");
      shade.addColorStop(0.7, "#8c6b5100");
      shade.addColorStop(1, "#3a281e4f");
      b.fillStyle = shade;
      b.fillRect(0, 0, 320, 320);
      b.restore();
      b.lineCap = "round";
      const miniColors = ["#cbb29a", "#dfd0c0", "#a68a73", "#ebdacc"];
      for (let i = 0; i < 4400; i++) {
        const a = rand() * Math.PI * 2;
        const r = 138 + rand() * 9;
        const x = 160 + Math.cos(a) * r;
        const y = 160 + Math.sin(a) * r;
        const l = 5 + rand() * 9;
        const ex = Math.cos(a) * l;
        const ey = Math.sin(a) * l;
        b.strokeStyle = miniColors[i % 4];
        b.globalAlpha = 0.55;
        b.lineWidth = 0.25 + rand() * 0.32;
        b.beginPath();
        b.moveTo(x, y);
        b.quadraticCurveTo(x + ex * 0.6 - ey * 0.15, y + ey * 0.6 + ex * 0.15, x + ex, y + ey);
        b.stroke();
      }
      b.globalAlpha = 1;
      return c;
    }

    const groundY = () => burstH - (burstW < 600 ? 62 : 76);

    function miniRemove(m: MiniSoftie) {
      m.el?.remove();
    }

    function clearMinis() {
      for (const m of babies) miniRemove(m);
      babies = [];
      if (miniClear) miniClear.hidden = true;
      if (stage) {
        stage.dataset.babyActive = "false";
        stage.dataset.miniCount = "0";
      }
    }

    listen(miniClear, "click", clearMinis);

    function addMini(m: MiniSoftie) {
      if (!miniControls || !shell) return;
      const el = document.createElement("button");
      el.className = "mini-grab";
      el.type = "button";
      el.setAttribute(
        "aria-label",
        `Mini Softie ${++miniSerial}. Drag or use arrow keys to move or space to bounce.`
      );
      el.style.width = el.style.height = `${m.rad * 2}px`;
      el.style.visibility = "hidden";
      m.el = el;
      miniControls.append(el);

      const local = (e: PointerEvent): [number, number] => {
        const r = shell.getBoundingClientRect();
        return [e.clientX - r.left, e.clientY - r.top];
      };

      listen(el, "pointerdown", (ev: Event) => {
        const e = ev as PointerEvent;
        if (m.grab !== null) return;
        e.preventDefault();
        e.stopPropagation();
        void unlockAudio();
        const [x, y] = local(e);
        m.grab = e.pointerId;
        m.offX = m.x - x;
        m.offY = m.y - y;
        m.samples = [{ x: m.x, y: m.y, t: performance.now() }];
        m.vx = m.vy = 0;
        el.setPointerCapture(e.pointerId);
        el.style.cursor = "grabbing";
        lastInteraction = performance.now();
      });

      listen(el, "pointermove", (ev: Event) => {
        const e = ev as PointerEvent;
        if (m.grab !== e.pointerId) return;
        const [x, y] = local(e);
        m.x = clamp(x + (m.offX || 0), m.rad, burstW - m.rad);
        m.y = clamp(y + (m.offY || 0), m.rad, groundY() - m.rad);
        const t = performance.now();
        m.samples = (m.samples || []).concat({ x: m.x, y: m.y, t }).filter((p) => t - p.t < 140);
        m.vx = m.vy = 0;
      });

      const release = (ev: Event, cancel = false) => {
        const e = ev as PointerEvent;
        if (m.grab !== e.pointerId) return;
        const t = performance.now();
        const samples = m.samples || [];
        const p = samples[0];
        const q = samples.at(-1);
        const d = p && q ? Math.max(0.025, (t - p.t) / 1000) : 1;
        const fresh = q && t - q.t < 100;
        if (!cancel && fresh && p && q) {
          m.vx = clamp((q.x - p.x) / d, -1100, 1100);
          m.vy = clamp((q.y - p.y) / d, -1000, 1000);
        } else {
          m.vx = m.vy = 0;
        }
        m.grab = null;
        el.style.cursor = "grab";
        if (el.hasPointerCapture(e.pointerId)) el.releasePointerCapture(e.pointerId);
      };

      listen(el, "pointerup", (e) => release(e));
      listen(el, "pointercancel", (e) => release(e, true));
      listen(el, "lostpointercapture", (e) => release(e, true));
      listen(el, "keydown", (ev: Event) => {
        const e = ev as KeyboardEvent;
        const dirs: Record<string, [number, number]> = {
          ArrowLeft: [-230, 0],
          ArrowRight: [230, 0],
          ArrowUp: [0, -430],
          ArrowDown: [0, 180],
          " ": [0, -460],
          Enter: [0, -460],
        };
        const dir = dirs[e.key];
        if (!dir) return;
        e.preventDefault();
        m.vx += dir[0];
        m.vy += dir[1];
        lastInteraction = performance.now();
      });
    }

    function spawnBaby(e: PointerEvent) {
      if (reduce.matches || !ready || !shell || !stage || !miniClear) return;
      const now = performance.now();
      const fr = shell.getBoundingClientRect();
      const total = fr.width < 600 ? 12 : 18;
      const base = clamp(fr.width * 0.022, 13, 28);
      const x0 = clamp(e.clientX - fr.left, base + 8, fr.width - base - 8);
      const y0 = clamp(e.clientY - fr.top, base + 8, groundY() - base - 35);
      for (let i = 0; i < total; i++) {
        const r = base * (0.82 + rand() * 0.32);
        const spread = (i / (total - 1) - 0.5) * 2;
        const angle = -Math.PI / 2 + spread * 1.25;
        const speed = 170 + rand() * 270;
        const m: MiniSoftie = {
          x: clamp(x0 + spread * base * 0.7, r, fr.width - r),
          y: y0 + (rand() - 0.5) * 8,
          rad: r,
          vx: Math.cos(angle) * speed + (rand() - 0.5) * 100,
          vy: Math.sin(angle) * speed,
          appear: now + i * 29,
          roll: rand() * 6.28,
          grab: null,
          squish: 0,
          sv: 0,
        };
        addMini(m);
        babies.push(m);
      }
      while (babies.length > 54) {
        const idx = babies.findIndex((m) => m.grab === null);
        if (idx < 0) break;
        miniRemove(babies[idx]);
        babies.splice(idx, 1);
      }
      miniClear.hidden = false;
      stage.dataset.babies = String(Number(stage.dataset.babies || 0) + total);
      stage.dataset.babyActive = "true";
      squashVelocity -= 0.22;
      puff();
    }

    function stepMinis(dt: number, now: number) {
      const floor = groundY();
      const w = burstW;
      const gravity = 1080;
      const live = babies.filter((m) => now >= m.appear);
      for (const m of live) {
        if (m.grab !== null) continue;
        const r = m.rad;
        m.vy += gravity * dt;
        m.vx *= Math.exp(-0.32 * dt);
        m.x += m.vx * dt;
        m.y += m.vy * dt;
        if (m.x < r) {
          m.x = r;
          m.vx = Math.abs(m.vx) * 0.58;
        }
        if (m.x > w - r) {
          m.x = w - r;
          m.vx = -Math.abs(m.vx) * 0.58;
        }
        if (m.y < r) {
          m.y = r;
          m.vy = Math.abs(m.vy) * 0.45;
        }
        if (m.y > floor - r) {
          m.y = floor - r;
          if (m.vy > 55) {
            m.sv += clamp(m.vy / 125, 0, 5);
            m.vy = -m.vy * 0.47;
          } else {
            m.vy = 0;
          }
          m.vx *= Math.exp(-4.3 * dt);
        }
        m.roll += (m.vx / r) * dt * 0.6;
        m.sv += (-m.squish * 95 - m.sv * 15) * dt;
        m.squish = clamp(m.squish + m.sv * dt, -0.14, 0.28);
      }

      for (let pass = 0; pass < 3; pass++) {
        for (let i = 0; i < live.length; i++) {
          for (let j = i + 1; j < live.length; j++) {
            const a = live[i];
            const b = live[j];
            let dxP = b.x - a.x;
            let dyP = b.y - a.y;
            let d = Math.hypot(dxP, dyP);
            const min = (a.rad + b.rad) * 0.87;
            if (d >= min) continue;
            if (d < 0.01) {
              dxP = 1;
              dyP = 0;
              d = 1;
            }
            const nx = dxP / d;
            const ny = dyP / d;
            const ia = a.grab === null ? 1 : 0;
            const ib = b.grab === null ? 1 : 0;
            const sum = ia + ib;
            if (!sum) continue;
            const corr = ((min - d) * 0.75) / sum;
            a.x -= nx * corr * ia;
            a.y -= ny * corr * ia;
            b.x += nx * corr * ib;
            b.y += ny * corr * ib;
            const rel = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny;
            if (rel < 0) {
              const impulse = (-rel * 1.25) / sum;
              a.vx -= impulse * nx * ia;
              a.vy -= impulse * ny * ia;
              b.vx += impulse * nx * ib;
              b.vy += impulse * ny * ib;
            }
          }
        }
      }

      for (const m of live) {
        if (m.grab !== null) continue;
        m.x = clamp(m.x, m.rad, w - m.rad);
        m.y = clamp(m.y, m.rad, floor - m.rad);
        if (m.y >= floor - m.rad && m.vy > 0) m.vy = 0;
      }
    }

    function drawBaby(now: number) {
      if (!babyCtx || !babyCanvas || !stage) return;
      const w = burstW;
      const h = burstH;
      const d = burstDpr;
      if (babyCanvas.width !== Math.round(w * d) || babyCanvas.height !== Math.round(h * d)) {
        babyCanvas.width = Math.round(w * d);
        babyCanvas.height = Math.round(h * d);
      }
      const b = babyCtx;
      b.setTransform(d, 0, 0, d, 0, 0);
      b.clearRect(0, 0, w, h);
      const elapsed = Math.min(0.09, Math.max(0, (now - (miniTime || now)) / 1000));
      miniTime = now;
      if (reduce.matches) {
        clearMinis();
        return;
      }
      if (!babies.length) return;
      if (!babyTexture) babyTexture = makeBaby();
      const n = Math.max(1, Math.ceil(elapsed / 0.012));
      for (let i = 0; i < n; i++) stepMinis(elapsed / n, now);

      let grounded = 0;
      for (const m of babies) {
        if (now < m.appear) continue;
        const r = m.rad;
        const x = m.x;
        const y = m.y;
        const life = clamp((now - m.appear) / 150, 0, 1);
        const q = m.squish;
        const height = Math.max(0, groundY() - y - r);
        if (height < 2) grounded++;

        b.save();
        b.translate(x, y + q * r * 0.55);
        b.scale((1 + q * 0.75) * life, (1 - q) * life);
        b.save();
        b.rotate(m.roll);
        b.filter = `hue-rotate(${hue}deg) saturate(${sat})`;
        b.drawImage(babyTexture, -r, -r, r * 2, r * 2);
        b.restore();

        for (const k of [-1, 1]) {
          const xx = k * r * 0.245;
          const yy = -r * 0.13;
          const er = r * 0.225;
          const g = b.createRadialGradient(xx - er * 0.28, yy - er * 0.3, 0, xx, yy, er);
          g.addColorStop(0, "#fffef7");
          g.addColorStop(0.78, "#f5eee6");
          g.addColorStop(1, "#c7b19b");
          b.fillStyle = g;
          b.beginPath();
          b.arc(xx, yy, er, 0, Math.PI * 2);
          b.fill();
          b.fillStyle = "#241710";
          b.beginPath();
          b.arc(xx + clamp(m.vx / 1200, -0.17, 0.17) * er, yy - er * 0.06, er * 0.44, 0, Math.PI * 2);
          b.fill();
          b.fillStyle = "#fff";
          b.beginPath();
          b.arc(xx - er * 0.14, yy - er * 0.23, er * 0.1, 0, Math.PI * 2);
          b.fill();
        }
        b.restore();

        if (m.el) {
          m.el.style.visibility = "visible";
          m.el.style.transform = `translate(${x - r}px,${y - r}px)`;
          m.el.style.zIndex = m.grab === null ? String(Math.round(y)) : "9999";
        }
      }
      stage.dataset.miniCount = String(babies.length);
      stage.dataset.grounded = String(grounded);
      stage.dataset.babyActive = "true";
    }

    let logoFibers: LogoFiber[] = [];
    let logoHover = false;
    let logoSize: [number, number] = [0, 0];

    function prepareLogo() {
      if (!logoCtx || !brand || !logoCanvas) return;
      const svg = brand.querySelector("svg");
      if (!svg) return;
      const r = svg.getBoundingClientRect();
      const w = Math.ceil(r.width);
      const h = Math.ceil(r.height);
      if (w < 1 || h < 1) return;
      const clone = svg.cloneNode(true) as SVGElement;
      clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
      clone.setAttribute("width", String(w));
      clone.setAttribute("height", String(h));
      clone.style.color = "#3A281E";
      const im = new Image();
      im.onload = () => {
        const c = document.createElement("canvas");
        c.width = w;
        c.height = h;
        const b = c.getContext("2d");
        if (!b) return;
        b.drawImage(im, 0, 0, w, h);
        const data = b.getImageData(0, 0, w, h).data;
        const at = (x: number, y: number) => (x >= 0 && y >= 0 && x < w && y < h ? data[(y * w + x) * 4 + 3] : 0);
        logoFibers = [];
        for (let y = 1; y < h - 1; y++) {
          for (let x = 1; x < w - 1; x++) {
            if (at(x, y) < 150) continue;
            const dxL = at(x - 2, y) - at(x + 2, y);
            const dyL = at(x, y - 2) - at(x, y + 2);
            if (Math.hypot(dxL, dyL) < 80) continue;
            for (let j = 0; j < 2; j++) {
              logoFibers.push({
                x: x + 12 + rand() - 0.5,
                y: y + 12 + rand() - 0.5,
                a: Math.atan2(dyL, dxL) + (rand() - 0.5) * 0.8,
                l: 2.5 + rand() * 5.5,
                p: rand() * 6.28,
                c: j % 2,
              });
            }
          }
        }
        logoSize = [w + 24, h + 24];
        const d = Math.min(devicePixelRatio || 1, 2.5);
        logoCanvas.width = Math.round(logoSize[0] * d);
        logoCanvas.height = Math.round(logoSize[1] * d);
      };
      im.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(new XMLSerializer().serializeToString(clone));
    }

    function drawLogo(t: number) {
      if (!logoCtx || !logoCanvas || !logoHover || reduce.matches || !logoFibers.length) return;
      const [w, h] = logoSize;
      const b = logoCtx;
      b.setTransform(logoCanvas.width / w, 0, 0, logoCanvas.height / h, 0, 0);
      b.clearRect(0, 0, w, h);
      b.lineCap = "round";
      b.lineWidth = 0.36;
      for (let j = 0; j < 2; j++) {
        b.beginPath();
        for (const f of logoFibers) {
          if (f.c !== j) continue;
          const a = f.a + Math.sin(t * 2.7 + f.p) * 0.22;
          const ex = Math.cos(a) * f.l;
          const ey = Math.sin(a) * f.l;
          b.moveTo(f.x, f.y);
          b.quadraticCurveTo(f.x + ex * 0.5 - ey * 0.15, f.y + ey * 0.5 + ex * 0.15, f.x + ex, f.y + ey);
        }
        b.strokeStyle = j ? "#A68A73" : "#6E503B";
        b.globalAlpha = 0.78;
        b.stroke();
      }
      b.globalAlpha = 1;
    }

    listen(brand, "pointerenter", () => {
      logoHover = true;
    });
    listen(brand, "pointerleave", () => {
      logoHover = false;
    });
    listen(brand, "focus", () => {
      logoHover = true;
    });
    listen(brand, "blur", () => {
      logoHover = false;
    });
    observeSize(prepareLogo, brand);
    prepareLogo();

    const fibers: FurFiber[] = [];
    const palette = ["#dfd0bf", "#e8dbcd", "#cab198", "#b39477", "#d3bfa9", "#f0e6da"];

    function prepareFibers() {
      if (!img) return;
      const tmp = document.createElement("canvas");
      tmp.width = W;
      tmp.height = H;
      const c = tmp.getContext("2d", { willReadFrequently: true });
      if (!c) return;
      c.drawImage(img, 0, 0);
      const d = c.getImageData(0, 0, W, H).data;
      let count = 0;
      while (fibers.length < 7600 && count++ < 36000) {
        const x = 8 + rand() * (W - 16);
        const y = 8 + rand() * (H - 16);
        const ix = x | 0;
        const iy = y | 0;
        const i = (iy * W + ix) * 4;
        if (d[i + 3] < 170) continue;
        const sx = x - 665;
        const sy = y - 235;
        const angle = Math.atan2(sy + Math.sin(x * 0.018 + y * 0.012) * 37, sx) + (rand() - 0.5) * 0.28;
        const l = 22 + rand() * 12;
        const color = d[i + 1] > 222 ? 1 : d[i + 1] > 208 ? 0 : d[i + 1] > 194 ? 4 : d[i + 1] > 178 ? 2 : 3;
        fibers.push({ x, y, angle, l, color, phase: rand() * 6.28, curv: (rand() - 0.5) * 0.24 });
      }
    }

    function displacement(x: number, y: number, t: number): [number, number] {
      const edge = Math.min(1, y / 36, (H - y) / 40);
      const fall = Math.exp(-((x - px) ** 2 + (y - py) ** 2) / 19000) * active;
      const vx = x - px;
      const vy = y - py;
      const dist = Math.max(50, Math.hypot(vx, vy));
      const pet = clamp(1 - (t * 1000 - petAt) / 1200, 0, 1);
      const windX = 3.0 * Math.sin(y * 0.013 + x * 0.007 - t * 1.65) + 1.4 * Math.cos(x * 0.02 - y * 0.009 + t * 2.15);
      const windY = 2.2 * Math.sin(x * 0.011 - y * 0.006 + t * 1.25);
      const [cx, cy] = grooming(x, y);
      let wx = 0;
      let wy = 0;
      for (const g of gusts) {
        const age = t - g.t / 1000;
        const along = (x - g.x) * g.ux + (y - g.y) * g.uy;
        const band = along - age * 900 + 70;
        const amp = Math.exp(-(band * band) / 24000) * Math.sin(band * 0.024) * Math.max(0, 1 - age / 1.9) * 24;
        wx += g.ux * amp;
        wy += g.uy * amp;
      }
      return [
        (windX + (vx / dist) * fall * (5 + pet * 3) + cx * 0.35 + wx * 0.35) * edge,
        (windY + (vy / dist) * fall * (4 + pet * 2) + cy * 0.35 + wy * 0.35) * edge,
      ];
    }

    function tri(
      sx: number,
      sy: number,
      ax: number,
      ay: number,
      bx: number,
      by: number,
      cx: number,
      cy: number,
      flip: boolean,
      scaleX: number,
      scaleY: number
    ) {
      if (!ctx || !img) return;
      const u = flip ? -dx : dx;
      const v = flip ? -dy : dy;
      const a = (bx - ax) / u;
      const b = (by - ay) / u;
      const c = (cx - ax) / v;
      const d = (cy - ay) / v;
      const e = ax - a * sx - c * sy;
      const f = ay - b * sx - d * sy;
      const mx = (ax + bx + cx) / 3;
      const my = (ay + by + cy) / 3;
      const expand = (x: number, y: number): [number, number] => {
        const l = Math.max(1, Math.hypot(x - mx, y - my));
        return [x + ((x - mx) / l) * 0.7, y + ((y - my) / l) * 0.7];
      };
      const p = expand(ax, ay);
      const q = expand(bx, by);
      const r = expand(cx, cy);
      ctx.save();
      ctx.setTransform(scaleX, 0, 0, scaleY, 0, 0);
      ctx.beginPath();
      ctx.moveTo(p[0], p[1]);
      ctx.lineTo(q[0], q[1]);
      ctx.lineTo(r[0], r[1]);
      ctx.closePath();
      ctx.clip();
      ctx.setTransform(a * scaleX, b * scaleY, c * scaleX, d * scaleY, e * scaleX, f * scaleY);
      const x0 = Math.max(0, Math.min(sx, sx + u) - 2);
      const y0 = Math.max(0, Math.min(sy, sy + v) - 2);
      const x1 = Math.min(W, Math.max(sx, sx + u) + 2);
      const y1 = Math.min(H, Math.max(sy, sy + v) + 2);
      ctx.drawImage(img, x0, y0, x1 - x0, y1 - y0, x0, y0, x1 - x0, y1 - y0);
      ctx.restore();
    }

    function paint(t: number) {
      if (!ready || reduce.matches || !ctx || !canvas || !stage) return;
      const sx = canvas.width / W;
      const sy = canvas.height / H;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      for (let j = 0; j <= rows; j++) {
        for (let i = 0; i <= cols; i++) {
          const x = i * dx;
          const y = j * dy;
          const [u, v] = displacement(x, y, t);
          const k = 2 * (j * (cols + 1) + i);
          verts[k] = x + u;
          verts[k + 1] = y + v;
        }
      }
      for (let j = 0; j < rows; j++) {
        for (let i = 0; i < cols; i++) {
          const k = 2 * (j * (cols + 1) + i);
          const l = k + 2;
          const m = k + 2 * (cols + 1);
          const n = m + 2;
          tri(i * dx, j * dy, verts[k], verts[k + 1], verts[l], verts[l + 1], verts[m], verts[m + 1], false, sx, sy);
          tri(
            (i + 1) * dx,
            (j + 1) * dy,
            verts[n],
            verts[n + 1],
            verts[m],
            verts[m + 1],
            verts[l],
            verts[l + 1],
            true,
            sx,
            sy
          );
        }
      }
      ctx.setTransform(sx, 0, 0, sy, 0, 0);
      ctx.lineCap = "round";
      ctx.lineWidth = 0.3;
      const paths = palette.map(() => new Path2D());
      for (const h of fibers) {
        const [u, v] = displacement(h.x, h.y, t);
        const x = h.x + u;
        const y = h.y + v;
        const comb = grooming(h.x, h.y);
        const ex = Math.cos(h.angle) * h.l + comb[0] * 0.45;
        const ey = Math.sin(h.angle) * h.l + comb[1] * 0.45;
        const fall = Math.exp(-((h.x - px) ** 2 + (h.y - py) ** 2) / 21000) * active;
        const w = Math.sin(t * 2.4 + h.phase) * 2.8 + u * 0.5 + fall * 2.5;
        const wy = Math.cos(t * 2 + h.phase) * 2.1 + v * 0.45;
        const p = paths[h.color];
        p.moveTo(x, y);
        p.bezierCurveTo(
          x + ex * 0.28,
          y + ey * 0.28,
          x + ex * 0.72 - ey * h.curv + w * 0.5,
          y + ey * 0.72 + ex * h.curv + wy * 0.5,
          x + ex + w,
          y + ey + wy
        );
      }
      ctx.globalAlpha = 0.2;
      for (let i = 0; i < paths.length; i++) {
        ctx.strokeStyle = palette[i];
        ctx.stroke(paths[i]);
      }
      ctx.globalAlpha = 1;
      stage.classList.add("ready");
      frames++;
      canvas.dataset.frames = String(frames);
    }

    function resize() {
      if (!stage || !canvas) return;
      const r = stage.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
      const w = Math.max(1, Math.round(r.width * dpr));
      const h = Math.max(1, Math.round(r.height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        lastPaint = -1;
      }
      if (ready) paint(performance.now() / 1000);
    }

    function start() {
      if (!disposed && !raf && ready && visible && !document.hidden && !reduce.matches) {
        raf = requestAnimationFrame(frame);
      }
    }

    function stop() {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    }

    function frame(now: number) {
      raf = 0;
      if (!stage || !eyes) return;
      const t = now / 1000;
      const dt = Math.min(0.05, Math.max(0.001, (now - lastFrame) / 1000));
      lastFrame = now;
      px = mix(px, tx, 0.12);
      py = mix(py, ty, 0.12);
      active = mix(active, targetActive, 0.11);

      const decay = Math.exp(-dt / 3.2);
      for (let i = 0; i < combX.length; i++) {
        combX[i] *= decay;
        combY[i] *= decay;
      }
      combStrength *= decay;
      if (combStrength < 0.08) stage.dataset.groomed = "false";
      gusts = gusts.filter((g) => now - g.t < 1900);

      const idle = now - lastInteraction;
      const sleepTarget = clamp((idle - 8500) / 3500, 0, 1);
      sleep = mix(sleep, sleepTarget, 1 - Math.exp(-dt * 3));
      const surprise = clamp(1 - (now - wakeAt) / 750, 0, 1);
      const pet = clamp(1 - (now - petAt) / 1000, 0, 1);

      squashVelocity += (-squash * 48 - squashVelocity * 12) * dt;
      squash = clamp(squash + squashVelocity * dt, -0.045, 0.055);
      swayVelocity += (-sway * 48 - swayVelocity * 15) * dt;
      sway = clamp(sway + swayVelocity * dt, -3, 3);
      const breathe = Math.sin(t * (sleep > 0.5 ? 1.5 : 2.1)) * 0.003;
      const pulse = Math.sin(t * 4.2 + Math.max(0, squash) * 6) * Math.min(0.008, Math.abs(squash) * 0.045);

      stage.style.setProperty("--sx", String(1 + squash * 0.65 - breathe + pulse));
      stage.style.setProperty("--sy", String(1 - squash * 0.9 + breathe - pulse * 0.82));
      stage.style.setProperty("--sway", `${sway}px`);
      stage.style.setProperty("--tilt", `${clamp(sway * 0.04, -0.35, 0.35)}deg`);
      stage.style.setProperty("--lift", `${-surprise * 2}px`);

      const pos = clamp(tx / W, 0, 1);
      const colorTarget = targetActive ? (pos < 0.5 ? mix(-42, 0, pos * 2) : mix(0, 170, (pos - 0.5) * 2)) : 0;
      hue = mix(hue, colorTarget, 1 - Math.exp(-dt * 1.1));
      sat = mix(sat, targetActive ? 0.88 : 1, 1 - Math.exp(-dt * 1.1));
      stage.style.setProperty("--hue", `${hue}deg`);
      stage.style.setProperty("--sat", String(sat));
      stage.dataset.hue = hue.toFixed(1);

      const er = stage.getBoundingClientRect();
      const r = eyes.getBoundingClientRect();
      const xx = er.left + (tx / W) * er.width - (r.left + r.width / 2);
      const yy = er.top + (ty / H) * er.height - (r.top + r.height / 2);
      const dist = Math.max(1, Math.hypot(xx, yy));
      const parentEl = pupils[0].parentElement;
      const range = (parentEl ? parentEl.offsetWidth : 40) * 0.21;
      gx = mix(gx, (xx / dist) * Math.min(range, dist * 0.065) * active * (1 - sleep) - 3 * (1 - active), 0.14);
      gy = mix(gy, (yy / dist) * Math.min(range, dist * 0.065) * active * (1 - sleep) - 2 * (1 - active), 0.14);

      let blink = 0;
      const age = now - blinkAt;
      if (age >= 0 && age < 220) blink = Math.sin((age / 220) * Math.PI);
      else if (age >= 220) blinkAt = now + 2600 + rand() * 3400;
      blink = surprise > 0.25 ? 0 : Math.max(blink, pet * 0.88, sleep * 0.99);
      mood = surprise > 0.25 ? "startled" : sleep > 0.8 ? "sleeping" : sleep > 0.2 ? "drowsy" : pet > 0.25 ? "happy" : "curious";
      stage.dataset.mood = mood;
      eyes.style.setProperty("--eye-scale", String(1 + surprise * 0.1));
      pupils.forEach((p) => {
        p.style.setProperty("--gx", `${gx}px`);
        p.style.setProperty("--gy", `${gy}px`);
      });
      lids.forEach((l) => {
        l.style.transform = `translateY(${-(1 - blink) * 105}%)`;
      });

      drawBurst(now);
      drawBaby(now);
      drawLogo(t);
      if (now - lastPaint >= 32) {
        lastPaint = now;
        paint(t);
      }
      start();
    }

    function pointer(ev: Event) {
      const e = ev as PointerEvent;
      if (!stage) return;
      const r = stage.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width) * W;
      ty = ((e.clientY - r.top) / r.height) * H;
      targetActive = 1;
    }

    listen(shell, "pointermove", pointer, { passive: true });
    listen(shell, "pointerleave", () => {
      targetActive = 0;
    });

    listen(petButton, "pointerdown", (ev: Event) => {
      const e = ev as PointerEvent;
      pointer(e);
      const now = performance.now();
      if (sleep > 0.2) {
        wakeAt = now;
        sleep = 0;
      }
      lastInteraction = now;
      downPoint = { x: e.clientX, y: e.clientY };
      held = false;
      dragged = false;
      suppressClick = false;
      window.clearTimeout(holdTimer);
      squashVelocity += 0.2;
      swayVelocity += (e.clientX < window.innerWidth * 0.5 ? -1 : 1) * 0.25;
      holdTimer = window.setTimeout(() => {
        if (downPoint && !dragged) {
          held = true;
          suppressClick = true;
          spawnBaby(e);
        }
      }, 620);
    });

    const endHold = (ev: Event) => {
      const e = ev as PointerEvent;
      window.clearTimeout(holdTimer);
      if (held || dragged) suppressClick = true;
      downPoint = null;
      if (e.pointerType !== "mouse") {
        targetActive = 0;
        prevStroke = null;
      }
    };

    listen(petButton, "pointerup", endHold);
    listen(petButton, "pointercancel", endHold);
    listen(petButton, "pointerleave", (e) => {
      if (downPoint) endHold(e);
    });

    listen(petButton, "click", (ev: Event) => {
      const e = ev as MouseEvent;
      if (suppressClick && e.detail !== 0) {
        suppressClick = false;
        return;
      }
      const now = performance.now();
      if (sleep > 0.2) {
        wakeAt = now;
        sleep = 0;
      }
      lastInteraction = now;
      if (now - wakeAt > 750) petAt = now;
      squashVelocity += 0.35;
      swayVelocity += (e.clientX < window.innerWidth * 0.5 ? -1 : 1) * 0.35;
      releaseFur(e);
      puff();
      creatureClickRef.current?.();
    });

    listen(petButton, "dblclick", () => {
      if (!stage) return;
      combX.fill(0);
      combY.fill(0);
      combStrength = 0;
      stage.dataset.groomed = "false";
      stage.dataset.resets = String(Number(stage.dataset.resets || 0) + 1);
      squashVelocity -= 0.12;
    });

    function init() {
      if (disposed || ready || !stage) return;
      try {
        prepareFibers();
        ready = true;
        resize();
        start();
      } catch (err) {
        console.warn("Softie texture fallback:", err);
        stage.classList.remove("ready");
        ready = false;
        stop();
      }
    }

    soundState();
    if (img.complete && img.naturalWidth) init();
    else listen(img, "load", init, { once: true });

    observeSize(resize, stage);
    observeView((es) => {
      visible = es[0]?.isIntersecting ?? true;
      if (visible) start();
      else stop();
    }, shell);
    listen(document, "visibilitychange", () => {
      if (document.hidden) stop();
      else start();
    });
    listen(reduce, "change", () => {
      if (reduce.matches) {
        stop();
        bits = [];
        clearMinis();
        drawBurst(performance.now());
        stage?.classList.remove("ready");
      } else {
        resize();
        start();
      }
    });

    return () => {
      disposed = true;
      controller.abort();
      observers.forEach((o) => o.disconnect());
      stop();
      window.clearTimeout(holdTimer);
      window.clearTimeout(rustleTimer);
      clearMinis();
      stage?.classList.remove("ready");
      if (audio && audio.state !== "closed") {
        audio.close().catch(() => {});
      }
    };
  }, [sound]);

  const renderGroup = (group: LivingFurNavGroup) => (
    <nav key={group.title} className="links" aria-label={group.title}>
      <h2>{group.title}</h2>
      {group.items.map((item) =>
        item.onClick ? (
          <button key={item.label} type="button" className="lff-nav-btn" onClick={item.onClick}>
            {item.label}
          </button>
        ) : (
          <a
            key={item.label}
            href={item.href || "#"}
            download={item.download || undefined}
            target={item.external ? "_blank" : undefined}
            rel={item.external ? "noopener noreferrer" : undefined}
          >
            {item.label}
          </a>
        )
      )}
    </nav>
  );

  return (
    <div ref={host} className={`living-fur-host w-full ${className}`}>
      <style>{LFF_CSS}</style>
      <div id="lffShell" className="lff-shell">
        <div className={showNavGroups ? "top" : "top top-brand-only"}>
          {showNavGroups ? leftGroups.map(renderGroup) : null}

          <a
            className="brand"
            href={brandHref}
            download={brandDownload || undefined}
            aria-label={brandTitle}
            onClick={(e) => {
              if (brandHref === "#fayro") {
                e.preventDefault();
                creatureClickRef.current?.();
              }
            }}
          >
            <svg viewBox="0 0 320 76" role="img" aria-label={brandTitle}>
              <text
                x="160"
                y="58"
                textAnchor="middle"
                fill="currentColor"
                fontFamily="Georgia, serif"
                fontSize="58"
                fontWeight="700"
                letterSpacing="-1.5"
              >
                {brandTitle}
              </text>
            </svg>
            <canvas className="brand-fur" id="brandFur" aria-hidden="true" />
          </a>

          {showNavGroups ? rightGroups.map(renderGroup) : null}
        </div>

        <div className="stage" id="stage">
          <img className="fur-image" id="furImage" src={FUR_IMAGE_DATA_URI} alt="" decoding="sync" />
          <canvas className="fur-canvas" id="fur" aria-hidden="true" />
          <div className="eyes" aria-hidden="true">
            <div className="eye">
              <div className="pupil" />
              <div className="lid" />
            </div>
            <div className="eye">
              <div className="pupil" />
              <div className="lid" />
            </div>
          </div>
        </div>

        <button
          type="button"
          className="hit"
          id="pet"
          aria-label="Pet Fayro. Click to chat and release fur or double click to reset or hold to release draggable mini Fayros."
        >
          <span className="sr">Pet Fayro</span>
        </button>

        <canvas className="baby-layer" id="babyLayer" aria-hidden="true" />
        <div className="mini-controls" id="miniControls" aria-label="Movable fluffy blobs" />
        <button className="mini-clear" id="miniClear" type="button" hidden>
          Reset minis
        </button>

        {showHint && (
          <div className="play-hint" aria-hidden="true">
            <span>{hintTitle}</span>
            {hintBodyLine1}
            <br />
            {hintBodyLine2}
          </div>
        )}

        <canvas className="burst" id="burst" aria-hidden="true" />

        {showBottomOverlay && (
          <a
            className="contact"
            href={centerHref}
            download={centerDownload || undefined}
            data-cursor="View"
          >
            {centerLabel}
            <span className="contact-dot" aria-hidden="true" />
          </a>
        )}

        <div
          className="legal"
          hidden={!showBottomOverlay}
          aria-hidden={!showBottomOverlay}
          style={showBottomOverlay ? undefined : { display: "none" }}
        >
          <div className="legal-left">
            <span>{copyright}</span>
            <button
              type="button"
              className="sound-toggle"
              id="soundToggle"
              aria-pressed="true"
              aria-label="Mute sound"
              title="Sound on"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M11 5 6 9H3v6h3l5 4z" />
                <g className="sound-waves">
                  <path d="M15 9a4 4 0 0 1 0 6M18 6a8 8 0 0 1 0 12" />
                </g>
                <path className="sound-off" d="m16 9 5 6m0-6-5 6" />
              </svg>
              <span id="soundLabel">Sound on</span>
            </button>
          </div>
          <span>{year}</span>
        </div>
      </div>
    </div>
  );
}

export default LivingFurFooter;
