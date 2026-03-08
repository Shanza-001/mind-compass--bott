import { motion } from "framer-motion";

const HeroOrb = () => {
  return (
    <motion.div
      className="relative w-72 h-72 md:w-[26rem] md:h-[26rem] [transform-style:preserve-3d]"
      animate={{ rotateY: [0, 8, -8, 0], rotateX: [0, -5, 4, 0] }}
      transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
    >
      {/* Aurora outer ring */}
      <motion.div
        className="absolute inset-0 rounded-full"
        style={{
          background: "conic-gradient(from 0deg, hsl(280 100% 65% / 0.12), hsl(200 100% 50% / 0.08), hsl(160 80% 45% / 0.12), hsl(320 90% 60% / 0.08), hsl(280 100% 65% / 0.12))",
        }}
        animate={{ rotate: [0, 360] }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
      />

      <motion.div
        className="absolute inset-8 rounded-full"
        style={{
          border: "1px solid hsl(200 100% 50% / 0.18)",
          transform: "translateZ(40px)",
          boxShadow: "0 0 40px hsl(200 100% 50% / 0.12), inset 0 0 40px hsl(280 100% 65% / 0.05)",
        }}
        animate={{ rotate: [0, -360] }}
        transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
      />

      {/* Glow rings */}
      <motion.div
        className="absolute inset-4 rounded-full"
        style={{
          background: "radial-gradient(circle, hsl(280 100% 65% / 0.15) 0%, transparent 70%)",
        }}
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.7, 0.3] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute inset-10 rounded-full"
        style={{
          background: "radial-gradient(circle, hsl(200 100% 50% / 0.2) 0%, transparent 70%)",
        }}
        animate={{ scale: [1.1, 1, 1.1], opacity: [0.4, 0.7, 0.4] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
      />
      <motion.div
        className="absolute inset-16 rounded-full"
        style={{
          background: "radial-gradient(circle, hsl(160 80% 45% / 0.25) 0%, transparent 70%)",
        }}
        animate={{ scale: [1, 1.15, 1], opacity: [0.5, 0.8, 0.5] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      />
      {/* Core orb with richer gradient */}
      <motion.div
        className="absolute inset-24 rounded-full"
        style={{
          background: "radial-gradient(circle at 30% 30%, hsl(280 100% 75% / 0.9), hsl(320 90% 60% / 0.5), hsl(200 100% 55% / 0.6), hsl(160 80% 50% / 0.4))",
          boxShadow: "0 0 80px hsl(280 100% 65% / 0.55), 0 0 140px hsl(200 100% 50% / 0.3), 0 0 220px hsl(320 90% 60% / 0.12)",
          transform: "translateZ(60px)",
        }}
        animate={{
          scale: [1, 1.08, 1],
          rotate: [0, 360],
        }}
        transition={{
          scale: { duration: 2, repeat: Infinity, ease: "easeInOut" },
          rotate: { duration: 20, repeat: Infinity, ease: "linear" },
        }}
      />
      {/* Inner shimmer ring */}
      <motion.div
        className="absolute inset-20 rounded-full border"
        style={{
          borderColor: "hsl(280 100% 65% / 0.2)",
          boxShadow: "inset 0 0 30px hsl(280 100% 65% / 0.1)",
        }}
        animate={{ rotate: [0, -360] }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
      />
      {/* Floating particles */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            width: 2 + Math.random() * 4,
            height: 2 + Math.random() * 4,
            background: i % 4 === 0
              ? "hsl(280 100% 65%)"
              : i % 4 === 1
                ? "hsl(200 100% 55%)"
                : i % 4 === 2
                  ? "hsl(160 80% 50%)"
                  : "hsl(320 90% 60%)",
            left: `${30 + Math.cos((i * Math.PI * 2) / 8) * 42}%`,
            top: `${30 + Math.sin((i * Math.PI * 2) / 8) * 42}%`,
            boxShadow: `0 0 8px currentColor`,
          }}
          animate={{
            y: [0, -18, 0],
            x: [0, 10, 0],
            opacity: [0.3, 1, 0.3],
            scale: [0.6, 1.4, 0.6],
          }}
          transition={{
            duration: 3 + i * 0.5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.3,
          }}
        />
      ))}
    </motion.div>
  );
};

export default HeroOrb;
