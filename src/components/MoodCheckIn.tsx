import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Smile, Frown, Meh, Zap, Heart, Cloud, Sun, Moon } from "lucide-react";

const moods = [
  { id: "great", label: "Great", icon: Sun, color: "hsl(45 90% 55%)", emoji: "😊" },
  { id: "good", label: "Good", icon: Smile, color: "hsl(160 80% 45%)", emoji: "🙂" },
  { id: "okay", label: "Okay", icon: Meh, color: "hsl(200 100% 50%)", emoji: "😐" },
  { id: "low", label: "Low", icon: Cloud, color: "hsl(220 60% 55%)", emoji: "😔" },
  { id: "stressed", label: "Stressed", icon: Zap, color: "hsl(25 100% 55%)", emoji: "😰" },
  { id: "sad", label: "Sad", icon: Frown, color: "hsl(280 100% 65%)", emoji: "😢" },
];

const tips: Record<string, string> = {
  great: "Wonderful! Keep nurturing what's bringing you joy today. 🌟",
  good: "That's great to hear. Take a moment to appreciate this feeling. 💚",
  okay: "It's perfectly fine to feel neutral. Try a short mindfulness pause. 🧘",
  low: "I'm sorry you're feeling low. Consider reaching out to someone you trust. 💙",
  stressed: "Stress is tough. Try the breathing exercise to find some calm. 🌊",
  sad: "Your feelings are valid. Be gentle with yourself today. 💜",
};

const MoodCheckIn = () => {
  const [selected, setSelected] = useState<string | null>(null);
  const [note, setNote] = useState("");
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    if (selected) {
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h3 className="font-display text-lg font-semibold text-foreground">How are you feeling?</h3>
        <p className="text-xs text-muted-foreground">Tap the mood that best describes your current state</p>
      </div>

      <div className="grid grid-cols-3 gap-3">
        {moods.map((mood) => (
          <motion.button
            key={mood.id}
            onClick={() => { setSelected(mood.id); setSaved(false); }}
            className={`glass rounded-xl p-4 flex flex-col items-center gap-2 card-hover ${
              selected === mood.id ? "ring-1" : ""
            }`}
            style={selected === mood.id ? { borderColor: mood.color, boxShadow: `0 0 20px ${mood.color}33` } : {}}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            <span className="text-2xl">{mood.emoji}</span>
            <span className="text-xs font-medium text-muted-foreground">{mood.label}</span>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="space-y-4 overflow-hidden"
          >
            <div className="glass-vibrant rounded-xl p-4">
              <p className="text-sm text-foreground">{tips[selected]}</p>
            </div>

            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Add a note about how you're feeling (optional)..."
              className="w-full h-20 bg-muted/20 rounded-xl p-4 text-sm text-foreground placeholder:text-muted-foreground outline-none resize-none border border-border/50 focus:border-primary/30 transition-colors"
            />

            <motion.button
              onClick={handleSave}
              className="w-full py-3 rounded-xl text-sm font-medium btn-glow text-primary-foreground"
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
            >
              <span className="relative z-10">{saved ? "✓ Check-in Saved!" : "Save Check-in"}</span>
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default MoodCheckIn;
