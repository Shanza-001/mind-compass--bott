import { useState } from "react";
import { motion } from "framer-motion";
import { Volume2, VolumeX } from "lucide-react";

const sounds = [
  { id: "rain", label: "Rain", emoji: "🌧️", description: "Gentle rain sounds" },
  { id: "ocean", label: "Ocean Waves", emoji: "🌊", description: "Calming wave rhythms" },
  { id: "forest", label: "Forest", emoji: "🌲", description: "Birds & rustling leaves" },
  { id: "fire", label: "Campfire", emoji: "🔥", description: "Crackling warmth" },
  { id: "wind", label: "Wind", emoji: "💨", description: "Soft breeze" },
  { id: "singing", label: "Singing Bowl", emoji: "🔔", description: "Tibetan resonance" },
];

const SoundTherapy = () => {
  const [active, setActive] = useState<string | null>(null);

  return (
    <div className="space-y-4">
      <div className="text-center space-y-1">
        <h4 className="font-display text-sm font-medium text-foreground">Sound Therapy</h4>
        <p className="text-xs text-muted-foreground">Ambient sounds for relaxation</p>
      </div>
      <div className="grid grid-cols-2 gap-3">
        {sounds.map((sound) => (
          <motion.button
            key={sound.id}
            onClick={() => setActive(active === sound.id ? null : sound.id)}
            className={`glass rounded-xl p-4 text-left card-hover ${
              active === sound.id ? "ring-1 ring-accent/50 glow-teal" : ""
            }`}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="flex items-center gap-2 mb-1">
              <span className="text-lg">{sound.emoji}</span>
              {active === sound.id && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="ml-auto"
                >
                  <Volume2 className="w-3 h-3 text-accent" />
                </motion.div>
              )}
            </div>
            <p className="text-xs font-medium text-foreground">{sound.label}</p>
            <p className="text-[10px] text-muted-foreground">{sound.description}</p>

            {active === sound.id && (
              <motion.div className="flex gap-0.5 mt-2 justify-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                {[...Array(5)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="w-1 rounded-full bg-accent"
                    animate={{ height: [4, 12 + Math.random() * 8, 4] }}
                    transition={{ duration: 0.6 + Math.random() * 0.4, repeat: Infinity, delay: i * 0.1 }}
                  />
                ))}
              </motion.div>
            )}
          </motion.button>
        ))}
      </div>
      <p className="text-[10px] text-muted-foreground text-center italic">
        Audio playback is simulated — connect to a real audio library for full experience
      </p>
    </div>
  );
};

export default SoundTherapy;
