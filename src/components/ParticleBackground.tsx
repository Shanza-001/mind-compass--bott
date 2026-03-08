import { useMemo } from "react";
import { motion } from "framer-motion";

const ParticleBackground = () => {
  const particles = useMemo(
    () =>
      Array.from({ length: 30 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        size: 1 + Math.random() * 3,
        duration: 10 + Math.random() * 20,
        delay: Math.random() * 10,
        color:
          i % 4 === 0
            ? "var(--glow-purple)"
            : i % 4 === 1
            ? "var(--glow-blue)"
            : i % 4 === 2
            ? "var(--glow-teal)"
            : "var(--glow-pink)",
      })),
    []
  );

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: `${p.x}%`,
            bottom: "-10px",
            width: p.size,
            height: p.size,
            background: `hsl(${p.color})`,
            boxShadow: `0 0 ${p.size * 3}px hsl(${p.color} / 0.4)`,
          }}
          animate={{
            y: [0, -(window.innerHeight + 100)],
            x: [0, (Math.random() - 0.5) * 60],
            opacity: [0, 0.6, 0.6, 0],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: "linear",
          }}
        />
      ))}
    </div>
  );
};

export default ParticleBackground;
