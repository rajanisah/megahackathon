import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Volume2, VolumeX, Sparkles, ChevronRight } from "lucide-react";
import { sounds } from "@/utils/sounds";

interface CinematicBootSplashProps {
  onComplete?: () => void;
}

const BOOT_LOGS = [
  "INITIALIZING NEURAL CORE v4.8...",
  "CONNECTING QUANTUM MESH & AGENT NODES...",
  "SYNCHRONIZING GLOBAL HACKATHON MATRIX...",
  "HOLOGRAPHIC BUS VERIFIED...",
  "SYSTEM ONLINE • WELCOME TO MEGA AI 2026",
];

export const CinematicBootSplash: React.FC<CinematicBootSplashProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [logIndex, setLogIndex] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [shouldRender, setShouldRender] = useState(true);
  const [audioStarted, setAudioStarted] = useState(false);
  const [autoplayBlocked, setAutoplayBlocked] = useState(true);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const triggerAudio = async () => {
    try {
      const success = await sounds.playBootSequence();
      if (success) {
        setAudioStarted(true);
        setAutoplayBlocked(false);
      }
    } catch {
      // Ignored
    }
  };

  useEffect(() => {
    // Check prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
      setIsFinished(true);
      setShouldRender(false);
      onComplete?.();
      return;
    }

    // Lock scrolling while splash screen is active
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // Attempt automatic playback immediately
    triggerAudio();

    // Global listener on first user touch/pointer to unlock browser audio policy immediately
    const handleFirstInteraction = () => {
      triggerAudio();
      window.removeEventListener("pointerdown", handleFirstInteraction);
      window.removeEventListener("touchstart", handleFirstInteraction);
      window.removeEventListener("keydown", handleFirstInteraction);
    };

    window.addEventListener("pointerdown", handleFirstInteraction);
    window.addEventListener("touchstart", handleFirstInteraction);
    window.addEventListener("keydown", handleFirstInteraction);

    // Canvas particle & circuit grid animation
    const canvas = canvasRef.current;
    let animId: number;
    if (canvas) {
      const ctx = canvas.getContext("2d");
      if (ctx) {
        let w = (canvas.width = window.innerWidth);
        let h = (canvas.height = window.innerHeight);

        const handleResize = () => {
          if (!canvas) return;
          w = canvas.width = window.innerWidth;
          h = canvas.height = window.innerHeight;
        };
        window.addEventListener("resize", handleResize);

        const nodeCount = w < 768 ? 25 : 45;
        const nodes: Array<{
          x: number;
          y: number;
          vx: number;
          vy: number;
          size: number;
          color: string;
        }> = [];

        for (let i = 0; i < nodeCount; i++) {
          nodes.push({
            x: Math.random() * w,
            y: Math.random() * h,
            vx: (Math.random() - 0.5) * 0.7,
            vy: (Math.random() - 0.5) * 0.7,
            size: Math.random() * 2 + 1,
            color: Math.random() > 0.4 ? "#00f0ff" : "#ff00a0",
          });
        }

        const renderCanvas = () => {
          ctx.clearRect(0, 0, w, h);

          // Subtle digital scanlines
          ctx.fillStyle = "rgba(0, 240, 255, 0.015)";
          for (let y = 0; y < h; y += 4) {
            ctx.fillRect(0, y, w, 1);
          }

          // Connecting neural circuits
          ctx.lineWidth = 0.5;
          for (let i = 0; i < nodes.length; i++) {
            const n = nodes[i];
            n.x += n.vx;
            n.y += n.vy;

            if (n.x < 0) n.x = w;
            if (n.x > w) n.x = 0;
            if (n.y < 0) n.y = h;
            if (n.y > h) n.y = 0;

            for (let j = i + 1; j < nodes.length; j++) {
              const n2 = nodes[j];
              const dx = n.x - n2.x;
              const dy = n.y - n2.y;
              const dist = Math.sqrt(dx * dx + dy * dy);

              if (dist < 110) {
                ctx.strokeStyle = `rgba(0, 240, 255, ${0.22 * (1 - dist / 110)})`;
                ctx.beginPath();
                ctx.moveTo(n.x, n.y);
                ctx.lineTo(n2.x, n2.y);
                ctx.stroke();
              }
            }

            ctx.beginPath();
            ctx.arc(n.x, n.y, n.size, 0, Math.PI * 2);
            ctx.fillStyle = n.color;
            ctx.shadowColor = n.color;
            ctx.shadowBlur = 6;
            ctx.fill();
            ctx.shadowBlur = 0;
          }

          animId = requestAnimationFrame(renderCanvas);
        };

        renderCanvas();
      }
    }

    // Smooth progress progression over 2.6 seconds
    const startTime = performance.now();
    const duration = 2600;

    const updateInterval = setInterval(() => {
      const elapsed = performance.now() - startTime;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);

      const nextLog = Math.min(BOOT_LOGS.length - 1, Math.floor((pct / 100) * BOOT_LOGS.length));
      setLogIndex(nextLog);

      if (pct >= 100) {
        clearInterval(updateInterval);
        setTimeout(() => {
          setIsFinished(true);
          document.body.style.overflow = originalOverflow;
          onComplete?.();
          setTimeout(() => setShouldRender(false), 700);
        }, 300);
      }
    }, 28);

    // Hard fallback safety timer (maximum 3.8s so site never hangs)
    const safetyTimer = setTimeout(() => {
      setIsFinished(true);
      document.body.style.overflow = originalOverflow;
      onComplete?.();
      setTimeout(() => setShouldRender(false), 700);
    }, 3800);

    return () => {
      clearInterval(updateInterval);
      clearTimeout(safetyTimer);
      window.removeEventListener("pointerdown", handleFirstInteraction);
      window.removeEventListener("touchstart", handleFirstInteraction);
      window.removeEventListener("keydown", handleFirstInteraction);
      document.body.style.overflow = originalOverflow;
      if (animId) cancelAnimationFrame(animId);
    };
  }, [onComplete]);

  if (!shouldRender) return null;

  return (
    <AnimatePresence>
      {!isFinished && (
        <motion.div
          key="cinematic-splash"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.05,
            filter: "blur(12px)",
            transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
          }}
          onClick={triggerAudio}
          className="fixed inset-0 z-[99999] flex flex-col items-center justify-center bg-[#020617] text-foreground select-none overflow-hidden cursor-pointer"
        >
          {/* Canvas Background (Scanlines & Neural Circuit Mesh) */}
          <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none z-0" />

          {/* Vignette & Ambient Radial Glow */}
          <div className="absolute inset-0 bg-radial-gradient from-primary/10 via-background/80 to-[#020617] pointer-events-none z-0" />

          {/* Top HUD Bar */}
          <div className="absolute top-5 left-5 right-5 flex justify-between items-center text-[10px] sm:text-xs font-mono tracking-widest text-primary/70 z-30 pointer-events-none">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-primary animate-ping" />
              <span>MEGA_SYS // PURBANCHAL UNIVERSITY</span>
            </div>

            <div className="flex items-center gap-3">
              <div className="hidden sm:block text-muted-foreground/60">DEC 4, 2026 • 10:00 AM</div>
            </div>
          </div>

          {/* Centerpiece: Holographic AI Core & Branding */}
          <div className="relative z-10 flex flex-col items-center justify-center max-w-xl mx-auto px-6 text-center">
            {/* Holographic AI Rotating Core */}
            <div className="relative w-28 h-28 sm:w-36 sm:h-36 mb-5 flex items-center justify-center">
              {/* Outer Counter-Rotating Ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 7, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 rounded-full border border-dashed border-primary/50"
                style={{
                  boxShadow: "0 0 25px rgba(0, 240, 255, 0.3)",
                }}
              />

              {/* Inner Reverse Ring */}
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "linear" }}
                className="absolute inset-3 rounded-full border-t-2 border-r-2 border-secondary/70"
                style={{
                  boxShadow: "0 0 20px rgba(255, 0, 160, 0.35)",
                }}
              />

              {/* Central Glowing Energy Nucleus */}
              <motion.div
                animate={{
                  scale: [1, 1.15, 1],
                  boxShadow: [
                    "0 0 20px rgba(0, 240, 255, 0.6)",
                    "0 0 45px rgba(255, 0, 160, 0.9)",
                    "0 0 20px rgba(0, 240, 255, 0.6)",
                  ],
                }}
                transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
                className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-gradient-to-tr from-primary via-white to-secondary flex items-center justify-center p-0.5"
              >
                <div className="w-full h-full rounded-full bg-[#020617] flex items-center justify-center">
                  <div className="w-4 h-4 rounded-full bg-primary animate-pulse" />
                </div>
              </motion.div>
            </div>

            {/* Event Name Reveal with Light Sweep */}
            <motion.div
              initial={{ y: 15, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1, duration: 0.6 }}
              className="relative mb-1"
            >
              <h1 className="font-display text-4xl sm:text-6xl font-black tracking-wider leading-none text-transparent bg-clip-text bg-gradient-to-r from-primary via-cyan-100 to-secondary drop-shadow-[0_0_25px_rgba(0,240,255,0.7)]">
                MEGA
              </h1>
              <h2 className="font-display text-2xl sm:text-4xl font-extrabold tracking-widest text-foreground mt-1">
                AI HACKATHON
              </h2>
            </motion.div>

            {/* Sub-tagline */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.25, duration: 0.5 }}
              className="text-[11px] sm:text-xs font-display tracking-[0.25em] text-primary uppercase mb-6 font-semibold"
            >
              BUILD • INNOVATE • WIN
            </motion.p>

            {/* High-Tech Progress Bar */}
            <div className="w-64 sm:w-80 relative mb-4">
              <div className="h-1.5 w-full bg-card rounded-full overflow-hidden border border-border/80 relative">
                <motion.div
                  className="h-full bg-gradient-to-r from-primary via-cyan-300 to-secondary relative"
                  style={{ width: `${progress}%` }}
                >
                  <div className="absolute right-0 top-0 bottom-0 w-3 bg-white shadow-[0_0_12px_#00f0ff]" />
                </motion.div>
              </div>

              {/* Progress Percentage & Label */}
              <div className="flex justify-between items-center text-xs font-mono text-muted-foreground mt-2">
                <span className="text-[11px] text-primary/80 tracking-wider">SYNCING NEURAL MESH</span>
                <span className="text-primary font-bold">{progress}%</span>
              </div>
            </div>

            {/* Typing Boot Logs Terminal Line */}
            <div className="h-6 flex items-center justify-center font-mono text-[11px] sm:text-xs text-muted-foreground/80 tracking-wider mb-5">
              <span className="text-secondary mr-2">&gt;</span>
              <motion.span
                key={logIndex}
                initial={{ opacity: 0, x: -6 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.2 }}
              >
                {BOOT_LOGS[logIndex]}
              </motion.span>
            </div>

            {/* Audio Unlock / Interactive Prompt */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mt-2"
            >
              {audioStarted ? (
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/40 text-primary text-xs font-mono tracking-wider">
                  <div className="flex items-center gap-0.5">
                    <span className="w-1 h-3 bg-primary animate-[bounce_1s_infinite_100ms] rounded-full" />
                    <span className="w-1 h-4 bg-cyan-300 animate-[bounce_1s_infinite_200ms] rounded-full" />
                    <span className="w-1 h-2 bg-secondary animate-[bounce_1s_infinite_300ms] rounded-full" />
                  </div>
                  <span>AI SOUND ACTIVE</span>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    triggerAudio();
                  }}
                  className="group relative inline-flex items-center gap-2 px-5 py-2 rounded-full bg-gradient-to-r from-primary/20 via-secondary/20 to-primary/20 border-2 border-primary text-primary hover:text-white hover:bg-primary hover:shadow-[0_0_25px_rgba(0,240,255,0.7)] transition-all duration-300 text-xs sm:text-sm font-display font-bold tracking-wider animate-pulse cursor-pointer"
                >
                  <Volume2 size={16} className="text-primary group-hover:text-white" />
                  <span>ENTER EXPERIENCE 🔊</span>
                  <ChevronRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
                </button>
              )}
            </motion.div>
          </div>

          {/* Bottom Footer Label */}
          <div className="absolute bottom-5 text-[10px] tracking-[0.2em] font-mono text-muted-foreground/50 uppercase pointer-events-none">
            POWERED BY INNOVATION • MEGA AI 2026 • TAP SCREEN TO UNMUTE
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CinematicBootSplash;
