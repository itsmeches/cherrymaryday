"use client";

import { useEffect, useRef } from "react";

interface Star {
  x: number;
  y: number;
  r: number;
  a: number;
  speed: number;
}

export default function StarCanvas() {
  const ref = useRef<HTMLCanvasElement | null>(null);
  const starsRef = useRef<Star[]>([]);
  const animRef = useRef<number | null>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const c = canvas as HTMLCanvasElement;
    const ctx = canvas.getContext("2d") as CanvasRenderingContext2D;
    if (!ctx) return;

    function resize() {
      if (!ref.current) return;
      const endingSection = ref.current.parentElement;
      if (endingSection) {
        ref.current.width = endingSection.offsetWidth || window.innerWidth;
        ref.current.height = endingSection.offsetHeight || 600;
      }
    }

    function initStars() {
      starsRef.current = [];
      for (let i = 0; i < 120; i++) {
        starsRef.current.push({
          x: Math.random() * c.width,
          y: Math.random() * c.height,
          r: 0.3 + Math.random() * 1.2,
          a: Math.random(),
          speed: 0.003 + Math.random() * 0.007,
        });
      }
    }

    function animate() {
      ctx.clearRect(0, 0, c.width, c.height);
      for (const star of starsRef.current) {
        star.a += star.speed;
        const alpha = ((Math.sin(star.a) + 1) * 0.5) * 0.6;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,220,240,${alpha})`;
        ctx.fill();
      }
      animRef.current = requestAnimationFrame(animate);
    }

    resize();
    initStars();
    animate();

    window.addEventListener("resize", resize);

    return () => {
      window.removeEventListener("resize", resize);
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, []);

  return <canvas id="star-canvas" ref={ref} className="absolute inset-0 pointer-events-none" aria-hidden="true" />;
}
