import { motion } from "framer-motion";
import { TrendingUp, TrendingDown, Minus, Lightbulb } from "lucide-react";

const insights = [
  {
    title: "Emotional Trend",
    value: "+12%",
    label: "improvement this week",
    trend: "up" as const,
    icon: "📈",
  },
  {
    title: "Most Calm Period",
    value: "6-8 PM",
    label: "your peaceful window",
    trend: "neutral" as const,
    icon: "🌅",
  },
  {
    title: "Stress Peak",
    value: "2-3 PM",
    label: "consider a break here",
    trend: "down" as const,
    icon: "⚡",
  },
];

const tips = [
  "Try a 5-minute breathing exercise during your stress peak hours",
  "Your evening calm suggests good wind-down habits — keep it up!",
  "Journaling in the morning can help set a positive tone for the day",
  "Physical movement before 2 PM may help reduce afternoon stress",
];

const DailyInsights = () => {
  const tip = tips[Math.floor(Math.random() * tips.length)];

  return (
    <div className="space-y-4">
      <div className="grid gap-3">
        {insights.map((insight, i) => (
          <motion.div
            key={insight.title}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass rounded-xl p-4 flex items-center gap-4"
          >
            <span className="text-2xl">{insight.icon}</span>
            <div className="flex-1">
              <p className="text-xs text-muted-foreground">{insight.title}</p>
              <p className="text-lg font-display font-bold gradient-text">{insight.value}</p>
              <p className="text-[10px] text-muted-foreground">{insight.label}</p>
            </div>
            {insight.trend === "up" && <TrendingUp className="w-5 h-5 text-accent" />}
            {insight.trend === "down" && <TrendingDown className="w-5 h-5 text-glow-orange" />}
            {insight.trend === "neutral" && <Minus className="w-5 h-5 text-muted-foreground" />}
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="glass-vibrant rounded-xl p-4 flex gap-3"
      >
        <Lightbulb className="w-5 h-5 text-glow-orange flex-shrink-0 mt-0.5" />
        <div>
          <p className="text-xs font-medium text-foreground mb-1">AI Tip</p>
          <p className="text-xs text-muted-foreground leading-relaxed">{tip}</p>
        </div>
      </motion.div>
    </div>
  );
};

export default DailyInsights;
