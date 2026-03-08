import { motion } from "framer-motion";

interface EmotionRadarProps {
  emotionLevel: "calm" | "stressed" | "distressed" | "critical";
  emotions: { label: string; value: number }[];
}

const levelColors = {
  calm: "hsl(175 70% 45%)",
  stressed: "hsl(45 90% 55%)",
  distressed: "hsl(25 90% 55%)",
  critical: "hsl(0 75% 55%)",
};

const levelLabels = {
  calm: "Calm",
  stressed: "Stressed",
  distressed: "Distressed",
  critical: "Critical",
};

const EmotionRadar = ({ emotionLevel, emotions }: EmotionRadarProps) => {
  const color = levelColors[emotionLevel];
  const size = 240;
  const center = size / 2;
  const maxRadius = 90;

  const points = emotions.map((e, i) => {
    const angle = (i * 2 * Math.PI) / emotions.length - Math.PI / 2;
    const r = (e.value / 100) * maxRadius;
    return {
      x: center + r * Math.cos(angle),
      y: center + r * Math.sin(angle),
      labelX: center + (maxRadius + 20) * Math.cos(angle),
      labelY: center + (maxRadius + 20) * Math.sin(angle),
      label: e.label,
      value: e.value,
    };
  });

  const pathData = points.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ") + " Z";

  return (
    <div className="flex flex-col items-center gap-4">
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        {/* Grid circles */}
        {[0.25, 0.5, 0.75, 1].map((scale) => (
          <circle
            key={scale}
            cx={center}
            cy={center}
            r={maxRadius * scale}
            fill="none"
            stroke="hsl(240 15% 20%)"
            strokeWidth="0.5"
          />
        ))}
        {/* Grid lines */}
        {emotions.map((_, i) => {
          const angle = (i * 2 * Math.PI) / emotions.length - Math.PI / 2;
          return (
            <line
              key={i}
              x1={center}
              y1={center}
              x2={center + maxRadius * Math.cos(angle)}
              y2={center + maxRadius * Math.sin(angle)}
              stroke="hsl(240 15% 20%)"
              strokeWidth="0.5"
            />
          );
        })}
        {/* Data polygon */}
        <motion.path
          d={pathData}
          fill={color.replace(")", " / 0.15)")}
          stroke={color}
          strokeWidth="2"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          style={{ transformOrigin: `${center}px ${center}px` }}
        />
        {/* Data points */}
        {points.map((p, i) => (
          <motion.circle
            key={i}
            cx={p.x}
            cy={p.y}
            r="4"
            fill={color}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: i * 0.1, duration: 0.3 }}
          />
        ))}
        {/* Labels */}
        {points.map((p, i) => (
          <text
            key={i}
            x={p.labelX}
            y={p.labelY}
            textAnchor="middle"
            dominantBaseline="middle"
            className="fill-muted-foreground text-[10px]"
          >
            {p.label}
          </text>
        ))}
      </svg>
      {/* Status badge */}
      <motion.div
        className="glass rounded-full px-6 py-2 flex items-center gap-2"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="w-3 h-3 rounded-full animate-pulse" style={{ backgroundColor: color }} />
        <span className="font-display text-sm font-medium" style={{ color }}>
          {levelLabels[emotionLevel]}
        </span>
      </motion.div>
    </div>
  );
};

export default EmotionRadar;
