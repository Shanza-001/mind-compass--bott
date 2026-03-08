import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Wind, BookOpen, Anchor, Sparkles, X } from "lucide-react";
import BreathingExercise from "./BreathingExercise";

const journalPrompts = [
  "What is one thing that brought you comfort today?",
  "Describe a moment when you felt truly at peace recently.",
  "What emotions are you carrying right now? Can you name them?",
  "Write about something you're grateful for, no matter how small.",
  "If your feelings had a color right now, what would it be and why?",
];

const groundingSteps = [
  { sense: "See", instruction: "Name 5 things you can see around you", count: 5 },
  { sense: "Touch", instruction: "Notice 4 things you can physically feel", count: 4 },
  { sense: "Hear", instruction: "Listen for 3 sounds in your environment", count: 3 },
  { sense: "Smell", instruction: "Identify 2 things you can smell", count: 2 },
  { sense: "Taste", instruction: "Focus on 1 thing you can taste", count: 1 },
];

const affirmations = [
  "You are worthy of love and kindness, especially from yourself.",
  "This feeling is temporary. You have weathered storms before.",
  "You are doing the best you can, and that is enough.",
  "Your emotions are valid. It's okay to feel what you're feeling.",
  "You are stronger than you think, and braver than you believe.",
  "Every breath is a fresh start. You can begin again right now.",
  "You deserve peace, patience, and compassion.",
];

const tools = [
  { id: "breathe", label: "Breathe", icon: Wind, color: "text-accent" },
  { id: "journal", label: "Journal", icon: BookOpen, color: "text-primary" },
  { id: "ground", label: "Ground", icon: Anchor, color: "text-secondary" },
  { id: "affirm", label: "Affirm", icon: Sparkles, color: "text-glow-pink" },
];

const MentalHealthToolkit = () => {
  const [activeTool, setActiveTool] = useState<string | null>(null);
  const [affirmation, setAffirmation] = useState(affirmations[0]);
  const [journalPrompt] = useState(journalPrompts[Math.floor(Math.random() * journalPrompts.length)]);

  return (
    <div className="space-y-4">
      {/* Tool buttons */}
      <div className="grid grid-cols-4 gap-3">
        {tools.map((tool) => (
          <motion.button
            key={tool.id}
            onClick={() => setActiveTool(activeTool === tool.id ? null : tool.id)}
            className={`glass rounded-xl p-4 flex flex-col items-center gap-2 transition-all hover:bg-muted/50 ${
              activeTool === tool.id ? "ring-1 ring-primary/50" : ""
            }`}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <tool.icon className={`w-5 h-5 ${tool.color}`} />
            <span className="text-xs text-muted-foreground">{tool.label}</span>
          </motion.button>
        ))}
      </div>

      {/* Active tool panel */}
      <AnimatePresence mode="wait">
        {activeTool && (
          <motion.div
            key={activeTool}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="glass rounded-2xl overflow-hidden"
          >
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h4 className="font-display text-sm font-medium text-foreground">
                  {tools.find((t) => t.id === activeTool)?.label}
                </h4>
                <button onClick={() => setActiveTool(null)} className="text-muted-foreground hover:text-foreground">
                  <X className="w-4 h-4" />
                </button>
              </div>

              {activeTool === "breathe" && <BreathingExercise />}

              {activeTool === "journal" && (
                <div className="space-y-4">
                  <p className="text-sm text-primary italic">"{journalPrompt}"</p>
                  <textarea
                    className="w-full h-32 bg-muted/30 rounded-xl p-4 text-sm text-foreground placeholder:text-muted-foreground outline-none resize-none border border-border/50 focus:border-primary/30 transition-colors"
                    placeholder="Write your thoughts here..."
                  />
                </div>
              )}

              {activeTool === "ground" && (
                <div className="space-y-3">
                  <p className="text-xs text-muted-foreground mb-4">5-4-3-2-1 Grounding Technique</p>
                  {groundingSteps.map((step, i) => (
                    <motion.div
                      key={step.sense}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="flex items-center gap-3 glass rounded-xl p-3"
                    >
                      <div className="w-8 h-8 rounded-full bg-secondary/20 flex items-center justify-center text-secondary text-sm font-display font-bold">
                        {step.count}
                      </div>
                      <div>
                        <p className="text-xs font-medium text-foreground">{step.sense}</p>
                        <p className="text-xs text-muted-foreground">{step.instruction}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}

              {activeTool === "affirm" && (
                <div className="flex flex-col items-center gap-4 py-4">
                  <AnimatePresence mode="wait">
                    <motion.p
                      key={affirmation}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="text-center text-sm text-foreground leading-relaxed max-w-xs"
                    >
                      "{affirmation}"
                    </motion.p>
                  </AnimatePresence>
                  <button
                    onClick={() => {
                      const next = affirmations[Math.floor(Math.random() * affirmations.length)];
                      setAffirmation(next);
                    }}
                    className="glass rounded-full px-4 py-2 text-xs text-primary hover:bg-primary/10 transition-colors"
                  >
                    <Sparkles className="w-3 h-3 inline mr-1" />
                    New Affirmation
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default MentalHealthToolkit;
