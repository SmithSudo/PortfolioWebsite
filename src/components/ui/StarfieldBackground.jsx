import React, { useEffect, useRef } from 'react';

const STAR_COUNT_DIVISOR = 9000;
const MIN_STARS = 90;
const MAX_STARS = 220;

const createStars = (width, height) => {
  const count = Math.min(MAX_STARS, Math.max(MIN_STARS, Math.floor((width * height) / STAR_COUNT_DIVISOR)));
  const stars = [];

  for (let i = 0; i < count; i += 1) {
    const sizeRoll = Math.random();
    const size = sizeRoll > 0.9 ? 3 : sizeRoll > 0.65 ? 2 : 1;
    const isCrosshair = size === 3 && Math.random() > 0.45;
    const tintRoll = Math.random();
    const color =
      tintRoll > 0.85 ? '59, 130, 246' : tintRoll > 0.7 ? '161, 161, 170' : '255, 255, 255';

    stars.push({
      x: Math.random() * width,
      y: Math.random() * height,
      size,
      isCrosshair,
      depth: size / 3,
      driftX: (Math.random() - 0.5) * 2.5,
      driftY: -1.5 - Math.random() * 2.5,
      baseAlpha: 0.45 + Math.random() * 0.55,
      twinkleSpeed: 0.4 + Math.random() * 0.9,
      twinkleOffset: Math.random() * Math.PI * 2,
      color,
    });
  }

  return stars;
};

export const StarfieldBackground = ({ transitionDirection = null }) => {
  const canvasRef = useRef(null);
  const transitionDirRef = useRef(transitionDirection);

  useEffect(() => {
    transitionDirRef.current = transitionDirection;
  }, [transitionDirection]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let prefersReducedMotion = mediaQuery.matches;
    let animationFrameId = null;
    let lastTime = 0;
    let stars = [];
    const pointer = { targetX: 0, targetY: 0, currentX: 0, currentY: 0 };
    const scrollParallax = { targetY: 0, currentY: 0 };
    const MAX_PARALLAX = 16;
    const SCROLL_PARALLAX_FACTOR = 0.28;
    const MAX_WARP_SPEED = 520;
    const MAX_WARP_DURATION_MS = 600;
    let warpVelocity = 0;
    let lastTransitionDir = null;
    let warpStartTime = 0;

    const wrap = (value, max) => ((value % max) + max) % max;

    const drawFrame = (time = 0) => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      const dt = lastTime ? Math.min((time - lastTime) * 0.001, 0.1) : 0;
      lastTime = time;

      if (!prefersReducedMotion) {
        const ease = 1 - Math.exp(-dt * 4);
        pointer.currentX += (pointer.targetX - pointer.currentX) * ease;
        pointer.currentY += (pointer.targetY - pointer.currentY) * ease;
        scrollParallax.currentY += (scrollParallax.targetY - scrollParallax.currentY) * (1 - Math.exp(-dt * 8));

        const dir = transitionDirRef.current;
        if (dir !== lastTransitionDir) {
          lastTransitionDir = dir;
          warpStartTime = dir ? time : 0;
        }

        const warpExpired = dir !== null && time - warpStartTime >= MAX_WARP_DURATION_MS;
        const activeDir = warpExpired ? null : dir;
        const targetWarp =
          activeDir === 'forward' ? -MAX_WARP_SPEED : activeDir === 'backward' ? MAX_WARP_SPEED : 0;
        const warpRate = targetWarp !== 0 ? 14 : 6;
        warpVelocity += (targetWarp - warpVelocity) * (1 - Math.exp(-dt * warpRate));
        warpVelocity = Math.max(-MAX_WARP_SPEED, Math.min(MAX_WARP_SPEED, warpVelocity));
        if (Math.abs(warpVelocity) < 0.5 && targetWarp === 0) warpVelocity = 0;
      } else {
        lastTransitionDir = transitionDirRef.current;
        warpStartTime = 0;
        warpVelocity = 0;
        scrollParallax.targetY = 0;
        scrollParallax.currentY = 0;
      }

      ctx.clearRect(0, 0, width, height);

      const seconds = time * 0.001;
      const absWarp = Math.abs(warpVelocity);

      for (let i = 0; i < stars.length; i += 1) {
        const star = stars[i];
        if (!prefersReducedMotion) {
          star.x = wrap(star.x + (star.driftX + warpVelocity) * star.depth * dt, width);
          star.y = wrap(star.y + star.driftY * star.depth * dt, height);
        }

        const drawX = Math.round(
          prefersReducedMotion ? star.x : wrap(star.x + pointer.currentX * star.depth, width)
        );
        const drawY = Math.round(
          prefersReducedMotion
            ? star.y
            : wrap(star.y + (pointer.currentY + scrollParallax.currentY) * star.depth, height)
        );

        let alpha = star.baseAlpha;
        if (!prefersReducedMotion) {
          const wave = Math.sin(seconds * star.twinkleSpeed + star.twinkleOffset);
          alpha = wave > 0.82 ? Math.min(1, star.baseAlpha + 0.25) : wave < -0.82 ? star.baseAlpha * 0.45 : star.baseAlpha;
          if (absWarp > 8) {
            alpha = Math.min(1, alpha + (absWarp / MAX_WARP_SPEED) * 0.35);
          }
        }

        ctx.fillStyle = `rgba(${star.color}, ${alpha.toFixed(2)})`;
        if (!prefersReducedMotion && absWarp > 12) {
          // Crisp 1px-2px horizontal warp streaks in the direction of travel
          const streakLength = Math.max(2, Math.round((absWarp / MAX_WARP_SPEED) * 34 * star.depth));
          const streakThickness = star.size >= 3 ? 2 : 1;
          const startX = warpVelocity < 0 ? drawX : drawX - streakLength;
          ctx.fillRect(startX, drawY, streakLength, streakThickness);
        } else if (star.isCrosshair) {
          // Crisp 5px geometric crosshair
          ctx.fillRect(drawX - 2, drawY, 5, 1);
          ctx.fillRect(drawX, drawY - 2, 1, 5);
        } else {
          ctx.fillRect(drawX, drawY, star.size, star.size);
        }
      }
    };

    const startLoop = () => {
      if (animationFrameId !== null) {
        window.cancelAnimationFrame(animationFrameId);
        animationFrameId = null;
      }

      lastTime = 0;
      if (prefersReducedMotion) {
        pointer.targetX = 0;
        pointer.targetY = 0;
        pointer.currentX = 0;
        pointer.currentY = 0;
        scrollParallax.targetY = 0;
        scrollParallax.currentY = 0;
        drawFrame(0);
        return;
      }

      const render = (time) => {
        drawFrame(time);
        animationFrameId = window.requestAnimationFrame(render);
      };

      animationFrameId = window.requestAnimationFrame(render);
    };

    const handleMouseMove = (event) => {
      if (prefersReducedMotion) return;
      const nx = (event.clientX / window.innerWidth) * 2 - 1;
      const ny = (event.clientY / window.innerHeight) * 2 - 1;
      pointer.targetX = -nx * MAX_PARALLAX;
      pointer.targetY = -ny * MAX_PARALLAX;
    };

    const handleScroll = () => {
      if (prefersReducedMotion) {
        scrollParallax.targetY = 0;
        return;
      }
      scrollParallax.targetY = -window.scrollY * SCROLL_PARALLAX_FACTOR;
    };

    const handleMouseLeave = () => {
      pointer.targetX = 0;
      pointer.targetY = 0;
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = window.innerWidth;
      const height = window.innerHeight;

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      stars = createStars(width, height);
      drawFrame(0);
    };

    const handleMotionChange = (event) => {
      prefersReducedMotion = event.matches;
      startLoop();
    };

    handleScroll();
    resize();
    startLoop();

    window.addEventListener('resize', resize);
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    mediaQuery.addEventListener('change', handleMotionChange);

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      mediaQuery.removeEventListener('change', handleMotionChange);
      if (animationFrameId !== null) {
        window.cancelAnimationFrame(animationFrameId);
      }
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-10 pointer-events-none overflow-hidden bg-light-surface dark:bg-gradient-to-b dark:from-dark-surface dark:via-dark-surface-container dark:to-dark-surface"
    >
      {/* Light Mode subtle ambient mesh & soft orb */}
      <div className="ambient-mesh-bg absolute inset-0 dark:hidden">
        <div className="ambient-mesh-orb absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[56rem] h-[56rem] blur-3xl pointer-events-none" />
      </div>
      {/* Dark Mode starfield canvas */}
      <canvas ref={canvasRef} className="hidden dark:block w-full h-full" />
    </div>
  );
};
