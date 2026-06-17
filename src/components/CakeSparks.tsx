"use client";

import { motion } from "framer-motion";

interface CakeSparksProps {
  isCakeLit: boolean;
  points?: { left: number; top: number }[];
}

const defaultPoints = Array.from({ length: 14 }, (_, index) => ({
  left: 28 + index * 3.5,
  top: 46 + (index % 4) * 5,
}));

export default function CakeSparks({ isCakeLit, points = defaultPoints }: CakeSparksProps) {
  const colors = ["#fda4af", "#fcd34d", "#f9a8d4"];

  if (!isCakeLit) return null;

  return (
    <>
      {points.map((point, idx) => (
        <motion.div
          key={`cake-spark-${idx}`}
          initial={{ opacity: 1, y: 0, scale: 1 }}
          animate={{ opacity: [0, 1, 0], y: [0, -48, -96], scale: [0.7, 1, 0.2] }}
          transition={{ duration: 1.4, delay: idx * 0.05, ease: "easeOut", repeat: Infinity, repeatDelay: 1.8 }}
          className="pointer-events-none absolute"
          style={{
            left: `${point.left}%`,
            top: `${point.top}%`,
            width: "8px",
            height: "8px",
            backgroundColor: colors[idx % colors.length],
            borderRadius: "50%",
            filter: "drop-shadow(0 0 4px currentColor)",
          }}
        />
      ))}
    </>
  );
}
