"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDownToLine, ArrowUpRight, Send, X } from "lucide-react";
import { SITE_INFO } from "@/lib/constants";
import { FUR_IMAGE_DATA_URI } from "@/lib/fur-asset";
import { sanitizeCopyText } from "@/lib/copy-guard";
import { isTouchDevice } from "@/lib/gsap";
import { useMotionState } from "@/components/system/motion-context";
import { usePageTransition } from "@/components/system/transition-context";

interface ChatMessage {
  id: string;
  role: "assistant" | "user";
  content: string;
  action?: "projects" | "cv" | "contact" | "whatsapp";
}

const INITIAL_MESSAGE: ChatMessage = {
  id: "fayro-welcome",
  role: "assistant",
  content:
    "Hey I am Fayro. Ask me about Faiz in English or Roman Urdu or Swedish or Spanish.",
};

const QUICK_CHIPS = [
  "About Faiz",
  "RAG and SaaS",
  "Show projects",
  "Contact WhatsApp",
] as const;

const MAX_INPUT = 300;

/**
 * Renders the fuzzy brown Fayro canvas sprite extracted from LivingFurFooter
 * so both the floating launcher and chat header share the living fur look.
 */
function FayroFurOrb({
  size,
  eyeOffset,
  isBlinking,
  annoyed,
}: {
  size: number;
  eyeOffset: { x: number; y: number };
  isBlinking: boolean;
  annoyed: boolean;
}) {
  const canvasRef = React.useRef<HTMLCanvasElement>(null);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = size * dpr;
    canvas.height = size * dpr;

    let disposed = false;
    const img = new Image();
    img.onload = () => {
      if (disposed) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, size, size);

      const c = size / 2;
      const r = size * 0.44;

      ctx.save();
      ctx.beginPath();
      ctx.arc(c, c, r, 0, Math.PI * 2);
      ctx.clip();

      const base = ctx.createRadialGradient(c * 0.72, c * 0.58, 2, c, c, r);
      base.addColorStop(0, "#e6d6c6");
      base.addColorStop(0.65, "#bfa388");
      base.addColorStop(1, "#8c6b51");
      ctx.fillStyle = base;
      ctx.fillRect(0, 0, size, size);

      ctx.save();
      ctx.filter = "sepia(0.84) hue-rotate(-24deg) saturate(0.92) brightness(0.93)";
      ctx.drawImage(img, 420, 435, 340, 340, 0, 0, size, size);
      ctx.restore();

      const shade = ctx.createRadialGradient(c * 0.72, c * 0.66, 4, c, c, r);
      shade.addColorStop(0, "rgba(255,245,235,0.12)");
      shade.addColorStop(0.7, "rgba(140,107,81,0)");
      shade.addColorStop(1, "rgba(58,40,30,0.34)");
      ctx.fillStyle = shade;
      ctx.fillRect(0, 0, size, size);
      ctx.restore();

      let seed = 4242;
      const rand = () => {
        seed = (Math.imul(seed, 1664525) + 1013904223) | 0;
        return (seed >>> 0) / 4294967296;
      };
      const furColors = ["#cbb29a", "#dfd0c0", "#a68a73", "#ebdacc"];
      ctx.lineCap = "round";
      const fibers = size > 48 ? 950 : 380;
      for (let i = 0; i < fibers; i++) {
        const a = rand() * Math.PI * 2;
        const dist = r * 0.92 + rand() * (size * 0.06);
        const x = c + Math.cos(a) * dist;
        const y = c + Math.sin(a) * dist;
        const len = (size / 72) * (2.5 + rand() * 3.8);
        const ex = Math.cos(a) * len;
        const ey = Math.sin(a) * len;
        ctx.strokeStyle = furColors[i % 4];
        ctx.globalAlpha = 0.68;
        ctx.lineWidth = Math.max(0.4, (size / 72) * (0.4 + rand() * 0.4));
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.quadraticCurveTo(x + ex * 0.6 - ey * 0.15, y + ey * 0.6 + ex * 0.15, x + ex, y + ey);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    };
    img.src = FUR_IMAGE_DATA_URI;

    return () => {
      disposed = true;
    };
  }, [size]);

  const eyeSize = Math.round(size * 0.25);
  const pupilSize = Math.round(eyeSize * 0.46);
  const eyeGap = Math.round(size * 0.06);

  return (
    <span
      aria-hidden="true"
      className="relative inline-flex items-center justify-center rounded-full"
      style={{ width: size, height: size }}
    >
      <canvas
        ref={canvasRef}
        className="pointer-events-none block rounded-full"
        style={{ width: size, height: size }}
      />
      <span
        className="pointer-events-none absolute flex items-center"
        style={{
          gap: eyeGap,
          top: "38%",
          left: "50%",
          transform: "translate(-50%, -50%)",
        }}
      >
        {[0, 1].map((idx) => (
          <span
            key={idx}
            className="relative overflow-hidden rounded-full border border-[#3A281E]/20"
            style={{
              width: eyeSize,
              height: eyeSize,
              background:
                "radial-gradient(circle at 34% 26%, #fffef8 0%, #fbf9f5 55%, #ece4db 80%, #c7b29e 100%)",
            }}
          >
            <span
              className="absolute left-1/2 top-1/2 rounded-full bg-[#241710] transition-transform duration-100 ease-out"
              style={{
                width: pupilSize,
                height: pupilSize,
                transform: `translate(-50%, -50%) translate(${eyeOffset.x}px, ${eyeOffset.y}px)`,
              }}
            >
              <span
                className="absolute rounded-full bg-[#fffaf0]"
                style={{ top: "16%", left: "18%", width: "26%", height: "26%" }}
              />
            </span>
            <span
              className="absolute inset-0 rounded-full transition-transform duration-150"
              style={{
                background: "radial-gradient(circle at 35% 20%, #e3cfc0, #b8967c 60%, #8b6a52)",
                transform: isBlinking
                  ? "translateY(0%)"
                  : annoyed
                  ? `translateY(-52%) rotate(${idx === 0 ? 12 : -12}deg)`
                  : "translateY(-108%)",
              }}
            />
          </span>
        ))}
      </span>
    </span>
  );
}

export function FurChatbot() {
  const { reducedMotion } = useMotionState();
  const { navigate } = usePageTransition();

  const [open, setOpen] = React.useState(false);
  const [messages, setMessages] = React.useState<ChatMessage[]>([INITIAL_MESSAGE]);
  const [input, setInput] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [streaming, setStreaming] = React.useState(false);
  const [liveAnnouncement, setLiveAnnouncement] = React.useState("");
  const [isBlinking, setIsBlinking] = React.useState(false);
  const [annoyed, setAnnoyed] = React.useState(false);
  const [eyeOffset, setEyeOffset] = React.useState({ x: 0, y: 0 });

  const toggleBtnRef = React.useRef<HTMLButtonElement>(null);
  const inputRef = React.useRef<HTMLInputElement>(null);
  const scrollListRef = React.useRef<HTMLDivElement>(null);
  const streamTimerRef = React.useRef<number | null>(null);
  const msgSeqRef = React.useRef(0);

  React.useEffect(() => {
    const onExternalOpen = () => {
      setOpen(true);
    };
    window.addEventListener("faiz:open-chat", onExternalOpen);
    return () => window.removeEventListener("faiz:open-chat", onExternalOpen);
  }, []);

  React.useEffect(() => {
    if (reducedMotion) return;
    const blinkInterval = window.setInterval(() => {
      setIsBlinking(true);
      window.setTimeout(() => setIsBlinking(false), 150);
    }, 3400);

    return () => window.clearInterval(blinkInterval);
  }, [reducedMotion]);

  React.useEffect(() => {
    if (reducedMotion || isTouchDevice()) return;

    const handlePointerMove = (e: MouseEvent) => {
      const btn = toggleBtnRef.current;
      if (!btn) return;
      const rect = btn.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.hypot(dx, dy) || 1;
      const maxOffset = 3.2;
      setEyeOffset({
        x: (dx / dist) * Math.min(maxOffset, dist * 0.02),
        y: (dy / dist) * Math.min(maxOffset, dist * 0.02),
      });
    };

    window.addEventListener("mousemove", handlePointerMove, { passive: true });
    return () => window.removeEventListener("mousemove", handlePointerMove);
  }, [reducedMotion]);

  React.useEffect(() => {
    if (!open) return;
    const focusTimer = window.setTimeout(() => inputRef.current?.focus(), 120);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleBtnRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  React.useEffect(() => {
    if (scrollListRef.current) {
      scrollListRef.current.scrollTop = scrollListRef.current.scrollHeight;
    }
  }, [messages, loading]);

  React.useEffect(() => {
    return () => {
      if (streamTimerRef.current) window.clearInterval(streamTimerRef.current);
    };
  }, []);

  const streamWordByWord = React.useCallback(
    (fullText: string, action?: "projects" | "cv" | "contact" | "whatsapp") => {
      const clean = sanitizeCopyText(fullText);
      msgSeqRef.current += 1;
      const replyId = `fayro-${msgSeqRef.current}`;

      if (reducedMotion) {
        setMessages((prev) => [
          ...prev,
          { id: replyId, role: "assistant", content: clean, action },
        ]);
        setLiveAnnouncement(clean);
        setStreaming(false);
        return;
      }

      const words = clean.split(" ");
      let index = 0;
      setStreaming(true);
      setMessages((prev) => [
        ...prev,
        { id: replyId, role: "assistant", content: words[0] ?? "", action },
      ]);

      if (streamTimerRef.current) window.clearInterval(streamTimerRef.current);
      streamTimerRef.current = window.setInterval(() => {
        index += 1;
        if (index >= words.length) {
          if (streamTimerRef.current) window.clearInterval(streamTimerRef.current);
          streamTimerRef.current = null;
          setStreaming(false);
          setLiveAnnouncement(clean);
          return;
        }
        const slice = words.slice(0, index + 1).join(" ");
        setMessages((prev) =>
          prev.map((m) => (m.id === replyId ? { ...m, content: slice } : m))
        );
      }, 34);
    },
    [reducedMotion]
  );

  const sendMessage = async (rawText: string) => {
    const trimmed = sanitizeCopyText(rawText).slice(0, MAX_INPUT);
    if (!trimmed || loading || streaming) return;

    msgSeqRef.current += 1;
    const userMsg: ChatMessage = {
      id: `user-${msgSeqRef.current}`,
      role: "user",
      content: trimmed,
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: nextHistory.map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });

      const data = (await res.json()) as {
        reply?: string;
        action?: "projects" | "cv" | "contact" | "whatsapp";
        mood?: string;
      };

      const isAnnoyed =
        data.mood === "annoyed" ||
        (data.reply ?? "").toLowerCase().includes("loluu");
      setAnnoyed(isAnnoyed);

      const replyText =
        data.reply ||
        "I could not complete that right now. Please visit the contact section below.";
      setLoading(false);
      streamWordByWord(replyText, data.action);
    } catch {
      setLoading(false);
      setAnnoyed(false);
      streamWordByWord(
        "I am offline at the moment. Please message Faiz on WhatsApp or visit Contact.",
        "whatsapp"
      );
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3 md:bottom-7 md:right-7">
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {liveAnnouncement}
      </div>

      <AnimatePresence>
        {open && (
          <motion.section
            id="fayro-chat-panel"
            aria-label="Fayro portfolio chat assistant"
            initial={reducedMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
            transition={{ duration: reducedMotion ? 0.01 : 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="flex h-[500px] max-h-[76vh] w-[calc(100vw-40px)] max-w-[390px] origin-bottom-right flex-col border border-[#3A281E] bg-[#F3F0EB] text-[#1F1F1D]"
          >
            <header className="flex items-center justify-between border-b border-[#3A281E] bg-[#3A281E] px-4 py-3 text-[#F3F0EB]">
              <div className="flex items-center gap-3">
                <FayroFurOrb
                  size={34}
                  eyeOffset={eyeOffset}
                  isBlinking={isBlinking}
                  annoyed={annoyed}
                />
                <div>
                  <h2 className="font-serif text-lg leading-none text-[#F3F0EB]">FAYRO</h2>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.2em] text-[#E6D7C8]">
                    Multilingual Guide
                  </p>
                </div>
              </div>

              <button
                type="button"
                aria-label="Close Fayro chat"
                onClick={() => {
                  setOpen(false);
                  toggleBtnRef.current?.focus();
                }}
                className="inline-flex h-8 w-8 items-center justify-center border border-[#A68A73]/40 text-[#F3F0EB] transition-colors duration-200 hover:border-[#E6D7C8] hover:text-[#E6D7C8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E6D7C8]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </header>

            <div
              ref={scrollListRef}
              className="flex-1 space-y-3 overflow-y-auto px-4 py-4"
            >
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${
                    msg.role === "user" ? "items-end" : "items-start"
                  }`}
                >
                  <div
                    className={`max-w-[86%] border px-3.5 py-2.5 text-sm leading-relaxed ${
                      msg.role === "user"
                        ? "border-[#3A281E] bg-[#3A281E] text-[#F3F0EB]"
                        : "border-[#DAD6CF] bg-[#F3F0EB] text-[#1F1F1D]"
                    }`}
                  >
                    <p>{msg.content}</p>
                    {msg.role === "assistant" && msg.action && !streaming && (
                      <div className="mt-2.5 border-t border-[#DAD6CF] pt-2">
                        {msg.action === "cv" ? (
                          <a
                            href={SITE_INFO.cvPath}
                            download
                            className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#6E503B] hover:text-[#0D0F0E]"
                          >
                            <span>Download CV</span>
                            <ArrowDownToLine className="h-3 w-3" aria-hidden="true" />
                          </a>
                        ) : msg.action === "whatsapp" ? (
                          <a
                            href={SITE_INFO.whatsappPrefillUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#6E503B] hover:text-[#0D0F0E]"
                          >
                            <span>Open WhatsApp</span>
                            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                          </a>
                        ) : (
                          <button
                            type="button"
                            onClick={() => {
                              navigate(
                                msg.action === "projects" ? "/#projects" : "/#contact",
                                "Home"
                              );
                            }}
                            className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#6E503B] hover:text-[#0D0F0E]"
                          >
                            <span>
                              {msg.action === "projects" ? "See Projects" : "Go to Contact"}
                            </span>
                            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {loading && (
                <div className="flex items-start">
                  <div
                    aria-label="Fayro is typing"
                    className="flex items-center gap-1.5 border border-[#DAD6CF] bg-[#F3F0EB] px-4 py-3"
                  >
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#6E503B] [animation-delay:0ms]" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#6E503B] [animation-delay:150ms]" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#6E503B] [animation-delay:300ms]" />
                  </div>
                </div>
              )}
            </div>

            <div className="border-t border-[#DAD6CF] bg-[#F3F0EB] px-4 py-2.5">
              <div className="mb-2.5 flex flex-wrap gap-1.5">
                {QUICK_CHIPS.map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    disabled={loading || streaming}
                    onClick={() => void sendMessage(chip)}
                    className="border border-[#DAD6CF] bg-[#F3F0EB] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#1F1F1D] transition-colors duration-200 hover:border-[#3A281E] hover:bg-[#E6D7C8] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#6E503B] disabled:opacity-50"
                  >
                    {chip}
                  </button>
                ))}
              </div>

              <form onSubmit={handleSubmit} className="flex items-center gap-2">
                <label htmlFor="fayro-input" className="sr-only">
                  Ask Fayro about Faiz Khan
                </label>
                <input
                  ref={inputRef}
                  id="fayro-input"
                  type="text"
                  value={input}
                  maxLength={MAX_INPUT}
                  disabled={loading || streaming}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask in EN Urdu SV or ES"
                  className="h-10 min-w-0 flex-1 border border-[#DAD6CF] bg-[#F3F0EB] px-3 text-sm text-[#1F1F1D] placeholder:text-[#6C716E] focus-visible:border-[#6E503B] focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-[#6E503B] disabled:opacity-50"
                />
                <button
                  type="submit"
                  aria-label="Send message"
                  disabled={!input.trim() || loading || streaming}
                  className="inline-flex h-10 w-10 items-center justify-center border border-[#3A281E] bg-[#3A281E] text-[#F3F0EB] transition-colors duration-200 hover:border-[#6E503B] hover:bg-[#6E503B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6E503B] disabled:opacity-40"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                </button>
              </form>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      <button
        ref={toggleBtnRef}
        type="button"
        aria-label={open ? "Close Fayro assistant" : "Open Fayro assistant"}
        aria-expanded={open}
        aria-controls="fayro-chat-panel"
        data-cursor="Play"
        onClick={() => setOpen((prev) => !prev)}
        className="group relative flex items-center justify-center rounded-full border border-[#3A281E]/45 bg-[#DFCBB7] p-0.5 transition-transform duration-300 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6E503B]"
      >
        <FayroFurOrb
          size={64}
          eyeOffset={eyeOffset}
          isBlinking={isBlinking}
          annoyed={annoyed}
        />
      </button>
    </div>
  );
}
