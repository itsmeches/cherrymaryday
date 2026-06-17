"use client";

import { useEffect, useRef } from "react";

type PetalParticle = {
  update: () => void;
  draw: () => void;
};

export default function PetalCanvas() {
  const ref = useRef<HTMLCanvasElement | null>(null);
  const petalsRef = useRef<PetalParticle[]>([]);
  const animRef = useRef<number | null>(null);
  const burstTimeout = useRef<number | null>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const c = canvas as HTMLCanvasElement;
    const ctx = c.getContext("2d") as CanvasRenderingContext2D;
    if (!ctx) return;

    function resize() {
      if (!ref.current) return;
      ref.current.width = window.innerWidth;
      ref.current.height = window.innerHeight;
    }

    class Petal implements PetalParticle {
      x!: number;
      y!: number;
      size!: number;
      opacity!: number;
      speedY!: number;
      speedX!: number;
      rot!: number;
      rotSpeed!: number;
      wobble!: number;
      wobbleSpeed!: number;
      hue!: number;
      constructor(init = false) {
        this.reset(init);
      }
      reset(init = false) {
        this.x = Math.random() * c.width;
        this.y = init ? Math.random() * c.height : -20;
        this.size = 4 + Math.random() * 8;
        this.opacity = 0.15 + Math.random() * 0.55;
        this.speedY = 0.4 + Math.random() * 0.9;
        this.speedX = (Math.random() - 0.5) * 0.5;
        this.rot = Math.random() * Math.PI * 2;
        this.rotSpeed = (Math.random() - 0.5) * 0.025;
        this.wobble = Math.random() * Math.PI * 2;
        this.wobbleSpeed = 0.015 + Math.random() * 0.02;
        this.hue = 340 + Math.random() * 20;
      }
      update() {
        this.y += this.speedY;
        this.wobble += this.wobbleSpeed;
        this.x += this.speedX + Math.sin(this.wobble) * 0.6;
        this.rot += this.rotSpeed;
        if (this.y > c.height + 20) this.reset(false);
      }
      draw() {
        ctx.save();
          ctx.translate(this.x, this.y);
        ctx.rotate(this.rot);
        ctx.globalAlpha = this.opacity;
        const light = document.body.classList.contains("dark") ? 70 : 78;
        ctx.fillStyle = `hsl(${this.hue},90%,${light}%)`;
        ctx.beginPath();
        ctx.ellipse(0, 0, this.size * 0.55, this.size, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = this.opacity * 0.3;
        ctx.fillStyle = "#fff";
        ctx.beginPath();
        ctx.ellipse(-this.size * 0.1, -this.size * 0.2, this.size * 0.15, this.size * 0.4, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    function initPetals() {
      petalsRef.current.length = 0;
      for (let i = 0; i < 38; i++) petalsRef.current.push(new Petal(true));
    }

    function burst() {
      for (let i = 0; i < 8; i++) {
        const p = new Petal();
        p.y = c.height * 0.3 + Math.random() * c.height * 0.4;
        p.opacity = 0.8;
        p.speedY = 1.5 + Math.random();
        petalsRef.current.push(p);
      }
      if (burstTimeout.current) window.clearTimeout(burstTimeout.current);
      burstTimeout.current = window.setTimeout(() => {
        while (petalsRef.current.length > 38) petalsRef.current.pop();
      }, 4000);
    }

    function animate() {
      ctx.clearRect(0, 0, c.width, c.height);
      for (const p of petalsRef.current) {
        p.update();
        p.draw();
      }
      animRef.current = requestAnimationFrame(animate);
    }

    resize();
    initPetals();
    animate();

    window.addEventListener("resize", resize);
    // expose burst for manual triggers from other components
    window.burstPetals = burst;

    return () => {
      window.removeEventListener("resize", resize);
      if (animRef.current) cancelAnimationFrame(animRef.current);
      if (burstTimeout.current) clearTimeout(burstTimeout.current);
      window.burstPetals = undefined;
    };
  }, []);

  return <canvas id="petal-canvas" ref={ref} aria-hidden="true" />;
}
