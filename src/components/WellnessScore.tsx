import { motion } from "framer-motion";

interface WellnessScoreProps {
  score?: number;
}

const WellnessScore = ({ score = 72 }: WellnessScoreProps) => {
  const circumference = 2 * Math.PI * 58;
  const offset = circumference - (score / 100) * circumference;
  const color =
    score >= 70
      ? "hsl(160 80% 45%)"
      : score >= 45
      ? "hsl(45 90% 55%)"
      : score >= 25
      ? "hsl(25 100% 55%)"
      : "hsl(0 80% 55%)";

  const factors = [
    { label: "Sleep Quality", value: 78, icon: "🌙" },
    { label: "Stress Level", value: 35, icon: "⚡" },
    { label: "Social Connection", value: 65, icon: "🤝" },
    { label: "Physical Activity", value: 80, icon: "🏃" },
    { label: "Mindfulness", value: 55, icon: "🧘" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col items-center gap-4">
        <div className="relative w-36 h-36">
          <svg className="w-full h-full -rotate-90" viewBox="0 0 128 128">
            <circle cx="64" cy="64" r="58" fill="none" stroke="hsl(250 20% 12%)" strokeWidth="6" />
            <motion.circle
              cx="64"
              cy="64"
              r="58"
              fill="none"
              stroke={color}
              strokeWidth="6"
              strokeLinecap="round"
              strokeDasharray={circumference}
              initial={{ strokeDashoffset: circumference }}
              animate={{ strokeDashoffset: offset }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              style={{
                filter: `drop-shadow(0 0 8px ${color}66)`,
              }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <motion.span
              className="text-3xl font-display font-bold"
              style={{ color }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              {score}
            </motion.span>
            <span className="text-[10px] text-muted-foreground">Wellness</span>
          </div>
        </div>
        <p className="text-xs text-muted-foreground text-center max-w-xs">
          Your wellness score is based on emotional patterns, activity, and mindfulness
        </p>
      </div>

      <div className="space-y-2">
        {factors.map((factor, i) => (
          <motion.div
            key={factor.label}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 + i * 0.1 }}
            className="glass rounded-xl p-3 flex items-center gap-3"
          >
            <span className="text-lg">{factor.icon}</span>
            <div className="flex-1">
              <div className="flex justify-between items-center mb-1">
                <span className="text-xs font-medium text-foreground">{factor.label}</span>
                <span className="text-xs text-muted-foreground">{factor.value}%</span>
              </div>
              <div className="h-1 rounded-full bg-muted/50 overflow-hidden">
                <motion.div
                  className="h-full rounded-full"
                  style={{
                    background: `linear-gradient(90deg, hsl(280 100% 65%), hsl(200 100% 50%))`,
                  }}
                  initial={{ width: 0 }}
                  animate={{ width: `${factor.value}%` }}
                  transition={{ duration: 0.8, delay: 0.5 + i * 0.1 }}
                />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default WellnessScore;
