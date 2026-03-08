import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Pause } from "lucide-react";

const phases = [
  { label: "Breathe In", duration: 4000, scale: 1.4 },
  { label: "Hold", duration: 4000, scale: 1.4 },
  { label: "Breathe Out", duration: 6000, scale: 1 },
  { label: "Hold", duration: 2000, scale: 1 },
];

const BreathingExercise = () => {
  const [active, setActive] = useState(false);
  const [phaseIndex, setPhaseIndex] = useState(0);

  useEffect(() => {
    if (!active) return;
    const timer = setTimeout(() => {
      setPhaseIndex((prev) => (prev + 1) % phases.length);
    }, phases[phaseIndex].duration);
    return () => clearTimeout(timer);
  }, [active, phaseIndex]);

  const phase = phases[phaseIndex];

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="relative w-48 h-48 flex items-center justify-center">
        <motion.div
          className="absolute inset-0 rounded-full"
          style={{
            background: "radial-gradient(circle, hsl(175 70% 45% / 0.2) 0%, transparent 70%)",
          }}
          animate={active ? { scale: phase.scale, opacity: [0.3, 0.6, 0.3] } : {}}
          transition={{ duration: phase.duration / 1000, ease: "easeInOut" }}
        />
        <motion.div
          className="w-32 h-32 rounded-full border-2 border-accent/40 flex items-center justify-center"
          style={{
            background: "radial-gradient(circle at 30% 30%, hsl(175 70% 55% / 0.3), hsl(220 80% 55% / 0.1))",
          }}
          animate={active ? { scale: phase.scale } : { scale: 1 }}
          transition={{ duration: phase.duration / 1000, ease: "easeInOut" }}
        >
          <AnimatePresence mode="wait">
            <motion.span
              key={phaseIndex}
              className="text-sm font-display font-medium text-accent"
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
            >
              {active ? phase.label : "Ready"}
            </motion.span>
          </AnimatePresence>
        </motion.div>
      </div>

      <button
        onClick={() => { setActive(!active); setPhaseIndex(0); }}
        className="glass rounded-full p-3 hover:bg-accent/10 transition-colors"
      >
        {active ? <Pause className="w-5 h-5 text-accent" /> : <Play className="w-5 h-5 text-accent" />}
      </button>
      <p className="text-xs text-muted-foreground">4-4-6-2 breathing pattern</p>
    </div>
  );
};

export default BreathingExercise;
