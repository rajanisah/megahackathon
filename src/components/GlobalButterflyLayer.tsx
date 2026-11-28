import React, { useEffect, useRef } from "react";

/**
 * Neon Butterfly Particle Trails & Butterfly Physics Model
 * Colors: Neon Cyan (#00f0ff), Electric Blue (#0080ff), Violet (#a855f7), Neon Magenta (#ff007f)
 */
interface Butterfly {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  baseSpeed: number;
  size: number;
  angle: number;
  wingPhase: number;
  wingSpeed: number;
  colorScheme: {
    primary: string;
    secondary: string;
    glow: string;
    wingVein: string;
  };
  opacity: number;
  targetX: number;
  targetY: number;
  wanderAngle: number;
  depth: number; // 0.6 (far/blurred) to 1.3 (near/sharp)
  trailCooldown: number;
  isClickBurst?: boolean;
  lifespan?: number;
  maxLife?: number;
}

interface TrailParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  glowColor: string;
  alpha: number;
  decay: number;
}

const COLOR_SCHEMES = [
  {
    primary: "#00f0ff", // Neon Cyan
    secondary: "#0077ff", // Electric Blue
    glow: "rgba(0, 240, 255, 0.6)",
    wingVein: "rgba(255, 255, 255, 0.8)",
  },
  {
    primary: "#ff00a0", // Neon Magenta / Pink
    secondary: "#9333ea", // Violet
    glow: "rgba(255, 0, 160, 0.6)",
    wingVein: "rgba(255, 200, 240, 0.85)",
  },
  {
    primary: "#00ffff", // Cyan-Violet Dual
    secondary: "#d946ef", // Fuchsia
    glow: "rgba(0, 255, 255, 0.55)",
    wingVein: "rgba(255, 255, 255, 0.9)",
  },
  {
    primary: "#38bdf8", // Sky Glow
    secondary: "#818cf8", // Indigo Neon
    glow: "rgba(56, 189, 248, 0.5)",
    wingVein: "rgba(224, 242, 254, 0.8)",
  },
];

const GlobalButterflyLayer: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Check prefers-reduced-motion
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches) {
      return;
    }

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    let isTabVisible = true;
    const handleVisibilityChange = () => {
      isTabVisible = !document.hidden;
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);

    // Mouse state
    const mouse = {
      x: -2000,
      y: -2000,
      radius: 140, // Repulsion boundary
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    const handleMouseLeave = () => {
      mouse.x = -2000;
      mouse.y = -2000;
    };

    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);

    // Responsive butterfly counts
    const isMobile = width < 768;
    const maxButterflies = isMobile ? 4 : 8;

    const butterflies: Butterfly[] = [];
    const trailParticles: TrailParticle[] = [];

    // Helper: generate edge-biased coordinates to avoid covering dense central content
    const getEdgeBiasedCoord = () => {
      const margin = 70;
      const pickSide = Math.random();
      if (pickSide < 0.35) {
        // Left zone
        return {
          x: Math.random() * (width * 0.28) + margin,
          y: Math.random() * (height - 140) + margin,
        };
      } else if (pickSide < 0.7) {
        // Right zone
        return {
          x: width - Math.random() * (width * 0.28) - margin,
          y: Math.random() * (height - 140) + margin,
        };
      } else if (pickSide < 0.85) {
        // Top zone
        return {
          x: Math.random() * (width - 140) + margin,
          y: Math.random() * (height * 0.22) + margin,
        };
      } else {
        // Bottom zone
        return {
          x: Math.random() * (width - 140) + margin,
          y: height - Math.random() * (height * 0.2) - margin,
        };
      }
    };

    // Create initial butterflies
    for (let i = 0; i < maxButterflies; i++) {
      const pos = getEdgeBiasedCoord();
      const depth = 0.65 + Math.random() * 0.65; // depth scale
      butterflies.push({
        id: i,
        x: pos.x,
        y: pos.y,
        vx: (Math.random() - 0.5) * 1.5,
        vy: (Math.random() - 0.5) * 1.5,
        baseSpeed: 1.1 + Math.random() * 1.2,
        size: (16 + Math.random() * 14) * depth,
        angle: Math.random() * Math.PI * 2,
        wingPhase: Math.random() * Math.PI * 2,
        wingSpeed: 0.16 + Math.random() * 0.08,
        colorScheme: COLOR_SCHEMES[i % COLOR_SCHEMES.length],
        opacity: Math.min(1, 0.4 + depth * 0.5),
        targetX: pos.x,
        targetY: pos.y,
        wanderAngle: Math.random() * Math.PI * 2,
        depth,
        trailCooldown: 0,
      });
    }

    // Interactive Click Handler: releases glowing butterfly burst on background click
    const handleGlobalClick = (e: MouseEvent) => {
      // Don't trigger when clicking buttons, links, inputs, forms, cards, etc.
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.closest("button") ||
          target.closest("a") ||
          target.closest("input") ||
          target.closest("textarea") ||
          target.closest("select") ||
          target.closest("[role='button']") ||
          target.closest(".glow-card") ||
          target.closest("form"))
      ) {
        return;
      }

      const clickX = e.clientX;
      const clickY = e.clientY;

      // 1. Particle burst
      const burstCount = isMobile ? 12 : 22;
      for (let i = 0; i < burstCount; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 4.5 + 1.5;
        const color = Math.random() > 0.5 ? "#00f0ff" : "#ff00a0";
        trailParticles.push({
          x: clickX,
          y: clickY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: Math.random() * 2.8 + 1.2,
          color,
          glowColor: color,
          alpha: 1,
          decay: Math.random() * 0.025 + 0.015,
        });
      }

      // 2. Spawn 1-2 small fleeting butterflies that flutter outward & fade away
      const spawnCount = isMobile ? 1 : 2;
      for (let j = 0; j < spawnCount; j++) {
        const outAngle = Math.random() * Math.PI * 2;
        const depth = 0.75 + Math.random() * 0.45;
        butterflies.push({
          id: Date.now() + j,
          x: clickX,
          y: clickY,
          vx: Math.cos(outAngle) * (2.4 + Math.random() * 1.5),
          vy: Math.sin(outAngle) * (2.4 + Math.random() * 1.5),
          baseSpeed: 2.2,
          size: (12 + Math.random() * 8) * depth,
          angle: outAngle,
          wingPhase: Math.random() * Math.PI * 2,
          wingSpeed: 0.28,
          colorScheme: COLOR_SCHEMES[Math.floor(Math.random() * COLOR_SCHEMES.length)],
          opacity: 0.9,
          targetX: clickX + Math.cos(outAngle) * 200,
          targetY: clickY + Math.sin(outAngle) * 200,
          wanderAngle: outAngle,
          depth,
          trailCooldown: 0,
          isClickBurst: true,
          lifespan: 140,
          maxLife: 140,
        });
      }
    };

    window.addEventListener("click", handleGlobalClick);

    // Resize listener
    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    // DRAW CYBER HOLOGRAPHIC BUTTERFLY
    const drawHoloButterfly = (
      b: Butterfly,
      flappingFactor: number // -1 to 1 (cosine wave)
    ) => {
      ctx.save();
      ctx.translate(b.x, b.y);
      ctx.rotate(b.angle + Math.PI / 2); // align forward orientation
      ctx.globalAlpha = b.opacity;

      const size = b.size;
      const wingSpanX = Math.abs(flappingFactor); // 0 (closed) to 1 (open flat)

      // Glow Bloom
      ctx.shadowColor = b.colorScheme.glow;
      ctx.shadowBlur = b.depth > 0.9 ? 12 : 6;

      // Wing Gradients
      const wingGrad = ctx.createLinearGradient(0, -size * 0.5, size * wingSpanX, size * 0.8);
      wingGrad.addColorStop(0, b.colorScheme.primary);
      wingGrad.addColorStop(0.65, b.colorScheme.secondary);
      wingGrad.addColorStop(1, "rgba(255, 255, 255, 0.15)");

      // Helper function to draw symmetric wings
      const renderWingSide = (side: 1 | -1) => {
        ctx.save();
        ctx.scale(side * wingSpanX, 1);

        // Forewing (Upper large holographic wing)
        ctx.beginPath();
        ctx.moveTo(size * 0.08, -size * 0.1);
        ctx.bezierCurveTo(
          size * 0.6,
          -size * 0.9,
          size * 1.35,
          -size * 0.6,
          size * 1.15,
          size * 0.15
        );
        ctx.bezierCurveTo(
          size * 0.85,
          size * 0.45,
          size * 0.35,
          size * 0.25,
          size * 0.08,
          size * 0.15
        );
        ctx.closePath();

        ctx.fillStyle = wingGrad;
        ctx.fill();

        // Neon cyber edge stroke
        ctx.strokeStyle = b.colorScheme.primary;
        ctx.lineWidth = 1.2;
        ctx.stroke();

        // Delicate digital wing circuit veins
        ctx.beginPath();
        ctx.moveTo(size * 0.12, 0);
        ctx.quadraticCurveTo(size * 0.5, -size * 0.35, size * 1.05, -size * 0.45);
        ctx.moveTo(size * 0.12, 0);
        ctx.quadraticCurveTo(size * 0.6, -size * 0.1, size * 1.0, size * 0.1);
        ctx.strokeStyle = b.colorScheme.wingVein;
        ctx.lineWidth = 0.6;
        ctx.stroke();

        // Hindwing (Lower smaller curved wing)
        ctx.beginPath();
        ctx.moveTo(size * 0.08, size * 0.12);
        ctx.bezierCurveTo(
          size * 0.75,
          size * 0.25,
          size * 0.95,
          size * 0.75,
          size * 0.55,
          size * 0.95
        );
        ctx.bezierCurveTo(
          size * 0.25,
          size * 1.05,
          size * 0.15,
          size * 0.65,
          size * 0.06,
          size * 0.35
        );
        ctx.closePath();

        ctx.fillStyle = wingGrad;
        ctx.fill();

        ctx.strokeStyle = b.colorScheme.secondary;
        ctx.lineWidth = 1;
        ctx.stroke();

        // Inner lower wing circuitry
        ctx.beginPath();
        ctx.moveTo(size * 0.1, size * 0.2);
        ctx.quadraticCurveTo(size * 0.45, size * 0.5, size * 0.55, size * 0.8);
        ctx.strokeStyle = b.colorScheme.wingVein;
        ctx.lineWidth = 0.5;
        ctx.stroke();

        ctx.restore();
      };

      // Draw left & right wings
      renderWingSide(1);
      renderWingSide(-1);

      // Central Body (Slender cyber abdomen)
      ctx.beginPath();
      ctx.ellipse(0, size * 0.1, size * 0.06, size * 0.38, 0, 0, Math.PI * 2);
      ctx.fillStyle = "#ffffff";
      ctx.shadowColor = b.colorScheme.primary;
      ctx.shadowBlur = 8;
      ctx.fill();

      // Cyber Antennae
      ctx.beginPath();
      ctx.moveTo(-size * 0.04, -size * 0.25);
      ctx.quadraticCurveTo(-size * 0.15, -size * 0.55, -size * 0.22, -size * 0.65);
      ctx.moveTo(size * 0.04, -size * 0.25);
      ctx.quadraticCurveTo(size * 0.15, -size * 0.55, size * 0.22, -size * 0.65);
      ctx.strokeStyle = b.colorScheme.primary;
      ctx.lineWidth = 0.8;
      ctx.stroke();

      ctx.restore();
    };

    // ANIMATION LOOP
    let animationId: number;

    const loop = () => {
      animationId = requestAnimationFrame(loop);

      if (!isTabVisible) return;

      ctx.clearRect(0, 0, width, height);

      // 1. Update and Render Trail Particles
      for (let i = trailParticles.length - 1; i >= 0; i--) {
        const p = trailParticles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= p.decay;

        if (p.alpha <= 0) {
          trailParticles.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.shadowColor = p.glowColor;
        ctx.shadowBlur = 6;
        ctx.fill();
        ctx.restore();
      }

      // Limit particle array size
      if (trailParticles.length > 300) {
        trailParticles.splice(0, trailParticles.length - 300);
      }

      // 2. Update and Render Butterflies
      for (let i = butterflies.length - 1; i >= 0; i--) {
        const b = butterflies[i];

        // Lifespan check for click bursts
        if (b.isClickBurst && b.lifespan !== undefined && b.maxLife !== undefined) {
          b.lifespan--;
          b.opacity = (b.lifespan / b.maxLife) * 0.85;
          if (b.lifespan <= 0) {
            butterflies.splice(i, 1);
            continue;
          }
        }

        // Flapping kinematics
        b.wingPhase += b.wingSpeed;
        const flappingFactor = Math.cos(b.wingPhase);

        // Smooth wander target generation
        b.wanderAngle += (Math.random() - 0.5) * 0.15;
        const wanderDistance = 120;
        b.targetX += Math.cos(b.wanderAngle) * 1.5;
        b.targetY += Math.sin(b.wanderAngle) * 1.5;

        // Keep target inside comfortable padding
        const pad = 60;
        if (b.targetX < pad) b.targetX = pad + Math.random() * 80;
        if (b.targetX > width - pad) b.targetX = width - pad - Math.random() * 80;
        if (b.targetY < pad) b.targetY = pad + Math.random() * 80;
        if (b.targetY > height - pad) b.targetY = height - pad - Math.random() * 80;

        // Steering force towards target
        let desiredVx = (b.targetX - b.x) * 0.015;
        let desiredVy = (b.targetY - b.y) * 0.015;

        // Intelligent avoid dense center content
        // Center rectangle: ~30% - 70% width, ~25% - 75% height
        const inCenterRect =
          b.x > width * 0.28 &&
          b.x < width * 0.72 &&
          b.y > height * 0.22 &&
          b.y < height * 0.78;

        if (inCenterRect && !b.isClickBurst) {
          // Push gently toward the nearest screen edge
          const pushDirX = b.x < width * 0.5 ? -1 : 1;
          const pushDirY = b.y < height * 0.5 ? -1 : 1;
          desiredVx += pushDirX * 0.8;
          desiredVy += pushDirY * 0.8;
        }

        // MOUSE REACTIVE BEHAVIOR
        const dx = b.x - mouse.x;
        const dy = b.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < mouse.radius && dist > 0.01) {
          // Gentle fluid repulsion with tangential curve
          const repelForce = (1 - dist / mouse.radius) * 3.5;
          const nx = dx / dist;
          const ny = dy / dist;

          // Tangential curve swirl
          const swirlX = -ny * 1.2;
          const swirlY = nx * 1.2;

          desiredVx += (nx + swirlX) * repelForce;
          desiredVy += (ny + swirlY) * repelForce;

          // Flutter faster when surprised by cursor
          b.wingPhase += 0.12;
        }

        // Apply velocity with inertia easing
        b.vx += (desiredVx - b.vx) * 0.05;
        b.vy += (desiredVy - b.vy) * 0.05;

        // Limit maximum flight speed
        const currentSpeed = Math.sqrt(b.vx * b.vx + b.vy * b.vy);
        const maxSpeed = b.isClickBurst ? 4.2 : b.baseSpeed * 2.2;
        if (currentSpeed > maxSpeed) {
          b.vx = (b.vx / currentSpeed) * maxSpeed;
          b.vy = (b.vy / currentSpeed) * maxSpeed;
        }

        // Update position
        b.x += b.vx;
        b.y += b.vy;

        // Smooth orientation turn
        const targetAngle = Math.atan2(b.vy, b.vx);
        let angleDiff = targetAngle - b.angle;
        while (angleDiff < -Math.PI) angleDiff += Math.PI * 2;
        while (angleDiff > Math.PI) angleDiff -= Math.PI * 2;
        b.angle += angleDiff * 0.12;

        // Screen boundary wraparound
        if (b.x < -60) b.x = width + 50;
        if (b.x > width + 60) b.x = -50;
        if (b.y < -60) b.y = height + 50;
        if (b.y > height + 60) b.y = -50;

        // Emit delicate glowing trail particles
        b.trailCooldown++;
        if (b.trailCooldown >= 3 && Math.random() > 0.35) {
          b.trailCooldown = 0;
          trailParticles.push({
            x: b.x - Math.cos(b.angle) * (b.size * 0.6) + (Math.random() - 0.5) * 4,
            y: b.y - Math.sin(b.angle) * (b.size * 0.6) + (Math.random() - 0.5) * 4,
            vx: -b.vx * 0.2 + (Math.random() - 0.5) * 0.4,
            vy: -b.vy * 0.2 + (Math.random() - 0.5) * 0.4,
            size: (Math.random() * 2 + 1) * b.depth,
            color: b.colorScheme.primary,
            glowColor: b.colorScheme.glow,
            alpha: 0.75 * b.opacity,
            decay: 0.016 + Math.random() * 0.012,
          });
        }

        // Draw butterfly
        drawHoloButterfly(b, flappingFactor);
      }
    };

    loop();

    return () => {
      cancelAnimationFrame(animationId);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("click", handleGlobalClick);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-20 w-full h-full overflow-hidden"
      style={{
        mixBlendMode: "screen",
      }}
    />
  );
};

export default GlobalButterflyLayer;
