"use client";

import { motion } from "framer-motion";

interface GiftStarsProps {
  giftOpen: boolean;
  points?: { left: number; top: number }[];
}

const defaultPoints = Array.from({ length: 10 }, (_, index) => ({
  left: 25 + index * 5,
  top: 50,
}));

export default function GiftStars({ giftOpen, points = defaultPoints }: GiftStarsProps) {
  const starColors = ["#fbbf24", "#fcd34d", "#fef08a"];

  if (!giftOpen) return null;

  return (
    <>
      {points.map((point, idx) => (
        <motion.div
          key={`gift-star-${idx}`}
          initial={{ opacity: 1, scale: 1, y: 0 }}
          animate={{
            opacity: [0, 1, 0],
            scale: [0.6, 1, 0.4],
            y: [0, -70, -130],
            rotate: 360,
          }}
          transition={{
            duration: 1.5,
            delay: idx * 0.06,
            ease: "easeOut",
            repeat: Infinity,
            repeatDelay: 1.2,
          }}
          className="pointer-events-none absolute"
          style={{
            left: `${point.left}%`,
            top: `${point.top}%`,
            width: "12px",
            height: "12px",
            backgroundColor: starColors[idx % starColors.length],
            clipPath: "polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)",
            filter: "drop-shadow(0 0 6px currentColor)",
          }}
        />
      ))}
    </>
  );
}
