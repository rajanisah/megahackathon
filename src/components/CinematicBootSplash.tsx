import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Volume2, VolumeX } from "lucide-react";
import { sounds } from "@/utils/sounds";

interface CinematicBootSplashProps {
  onComplete?: () => void;
}

const BOOT_LOGS = [
  "INITIALIZING NEURAL CORE v4.8...",
  "SYNCING QUANTUM MESH & AGENT PROTOCOLS...",
  "CONNECTING GLOBAL AI HACKATHON MATRIX...",
  "SECURITY & CIRCUIT BUS VERIFIED...",
  "SYSTEM ONLINE • WELCOME OPERATOR",
];

export const CinematicBootSplash: React.FC<CinematicBootSplashProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [logIndex, setLogIndex] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [shouldRender, setShouldRender] = useState(true);
  const [soundActive, setSoundActive] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const startAudioSafely = () => {
    try {
      sounds.playBootSequence();
      setSoundActive(true);
    } catch (e) {
      console.warn("Audio trigger waiting for interaction", e);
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

    // Play loud cinematic futuristic startup boot sequence sound immediately
    startAudioSafely();

    // Trigger on any initial user pointer interaction (click, tap, move, touch) to unlock browser audio policy immediately
    const handleUnlockAudio = () => {
      startAudioSafely();
    };

    window.addEventListener("pointerdown", handleUnlockAudio);
    window.addEventListener("touchstart", handleUnlockAudio);
    window.addEventListener("click", handleUnlockAudio);
    window.addEventListener("keydown", handleUnlockAudio);

    // Background Canvas Particles & Circuit Lines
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

        // Nodes & Connection particles
        const nodeCount = w < 768 ? 24 : 45;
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
            vx: (Math.random() - 0.5) * 0.8,
            vy: (Math.random() - 0.5) * 0.8,
            size: Math.random() * 2 + 1,
            color: Math.random() > 0.4 ? "#00f0ff" : "#ff00a0",
          });
        }

        const renderCanvas = () => {
          ctx.clearRect(0, 0, w, h);

          // Digital Scanlines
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
                ctx.strokeStyle = `rgba(0, 240, 255, ${0.2 * (1 - dist / 110)})`;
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

    // Progress counter: smooth acceleration to 100% over ~2.1 seconds
    const startTime = performance.now();
    const duration = 2100; // 2.1s target duration

    const updateInterval = setInterval(() => {
      const elapsed = performance.now() - startTime;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);

      // Log step progression
      const nextLog = Math.min(BOOT_LOGS.length - 1, Math.floor((pct / 100) * BOOT_LOGS.length));
      setLogIndex(nextLog);

      if (pct >= 100) {
        clearInterval(updateInterval);
        // Short pause at 100% before cinematic dissolve
        setTimeout(() => {
          setIsFinished(true);
          document.body.style.overflow = originalOverflow;
          onComplete?.();
          // Remove from DOM after exit animation completes
          setTimeout(() => setShouldRender(false), 800);
        }, 250);
      }
    }, 28);

    // Hard fallback safety timer (maximum 3.5s so user is never stuck)
    const safetyTimer = setTimeout(() => {
      setIsFinished(true);
      document.body.style.overflow = originalOverflow;
      onComplete?.();
      setTimeout(() => setShouldRender(false), 800);
    }, 3500);

    return () => {
      clearInterval(updateInterval);
      clearTimeout(safetyTimer);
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
            scale: 1.04,
            filter: "blur(10px)",
            transition: { duration: 0.75, ease: [0.16, 1, 0.3, 1] },
          }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#030712] text-foreground select-none overflow-hidden"
        >
          {/* Canvas Background (Scanlines & Neural Circuit Mesh) */}
          <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none z-0" />

          {/* Vignette & Radial Cyan-Magenta Ambient Glow */}
          <div className="absolute inset-0 bg-radial-gradient from-primary/10 via-background/80 to-[#030712] pointer-events-none z-0" />

          {/* Top HUD Coordinates & Instant Audio Enabler */}
          <div className="absolute top-6 left-6 right-6 flex justify-between items-center text-[10px] sm:text-xs font-mono tracking-widest text-primary/60 z-30">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-primary animate-ping" />
              <span>MEGA_AI_SYS // 27.671°N 85.318°E</span>
            </div>

            {/* Tap for Sound Indicator / Unmute Pill */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={(e) => {
                e.stopPropagation();
                startAudioSafely();
              }}
              className="flex items-center gap-1.5 px-3 py-1 rounded-full border border-primary/50 bg-primary/10 text-primary hover:bg-primary/20 transition-colors cursor-pointer text-[10px] tracking-wider"
            >
              {soundActive ? (
                <>
                  <Volume2 size={13} className="text-primary animate-pulse" />
                  <span>AUDIO ACTIVE</span>
                </>
              ) : (
                <>
                  <VolumeX size={13} className="text-secondary animate-bounce" />
                  <span className="text-secondary font-bold">CLICK FOR SOUND</span>
                </>
              )}
            </motion.button>

            <div>BUILD 2026.12.04</div>
          </div>

          {/* Centerpiece: Holographic AI Core & Branding */}
          <div className="relative z-10 flex flex-col items-center justify-center max-w-xl mx-auto px-6 text-center">
            {/* Holographic AI Rotating Core */}
            <div className="relative w-28 h-28 sm:w-36 sm:h-36 mb-6 flex items-center justify-center">
              {/* Outer Counter-Rotating Ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 rounded-full border border-dashed border-primary/40"
                style={{
                  boxShadow: "0 0 25px rgba(0, 240, 255, 0.25)",
                }}
              />

              {/* Inner Reverse Ring */}
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
                className="absolute inset-3 rounded-full border-t-2 border-r-2 border-secondary/60"
                style={{
                  boxShadow: "0 0 20px rgba(255, 0, 160, 0.3)",
                }}
              />

              {/* Central Glowing Energy Nucleus */}
              <motion.div
                animate={{
                  scale: [1, 1.14, 1],
                  boxShadow: [
                    "0 0 20px rgba(0, 240, 255, 0.5)",
                    "0 0 45px rgba(255, 0, 160, 0.8)",
                    "0 0 20px rgba(0, 240, 255, 0.5)",
                  ],
                }}
                transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-gradient-to-tr from-primary via-white to-secondary flex items-center justify-center p-0.5"
              >
                <div className="w-full h-full rounded-full bg-[#030712] flex items-center justify-center">
                  <div className="w-4 h-4 rounded-full bg-primary animate-pulse" />
                </div>
              </motion.div>
            </div>

            {/* Event Name Reveal with Light Sweep */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.15, duration: 0.7 }}
              className="relative mb-2"
            >
              <h1 className="font-display text-4xl sm:text-6xl font-black tracking-wider leading-none text-transparent bg-clip-text bg-gradient-to-r from-primary via-cyan-100 to-secondary drop-shadow-[0_0_20px_rgba(0,240,255,0.6)]">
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
              transition={{ delay: 0.35, duration: 0.6 }}
              className="text-[11px] sm:text-xs font-display tracking-[0.25em] text-primary uppercase mb-8 font-semibold"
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
                  {/* Glowing Leading Head */}
                  <div className="absolute right-0 top-0 bottom-0 w-3 bg-white shadow-[0_0_12px_#00f0ff]" />
                </motion.div>
              </div>

              {/* Progress Percentage & Label */}
              <div className="flex justify-between items-center text-xs font-mono text-muted-foreground mt-2">
                <span className="text-[11px] text-primary/80 tracking-wider">SYNCING SYSTEM</span>
                <span className="text-primary font-bold">{progress}%</span>
              </div>
            </div>

            {/* Typing Boot Logs Terminal Line */}
            <div className="h-6 flex items-center justify-center font-mono text-[11px] sm:text-xs text-muted-foreground/80 tracking-wider">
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
          </div>

          {/* Bottom Footer Label */}
          <div className="absolute bottom-6 text-[10px] tracking-[0.2em] font-mono text-muted-foreground/50 uppercase">
            POWERED BY INNOVATION • MEGA AI 2026
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CinematicBootSplash;
