import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

const mockData = [
  { time: "9am", calm: 70, stress: 20, energy: 60 },
  { time: "10am", calm: 65, stress: 25, energy: 55 },
  { time: "11am", calm: 50, stress: 40, energy: 45 },
  { time: "12pm", calm: 55, stress: 35, energy: 50 },
  { time: "1pm", calm: 60, stress: 30, energy: 65 },
  { time: "2pm", calm: 45, stress: 50, energy: 40 },
  { time: "3pm", calm: 40, stress: 55, energy: 35 },
  { time: "4pm", calm: 55, stress: 35, energy: 50 },
  { time: "5pm", calm: 65, stress: 25, energy: 60 },
  { time: "6pm", calm: 75, stress: 15, energy: 70 },
];

const EmotionTimeline = () => {
  return (
    <div className="w-full h-64">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={mockData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="colorCalm" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="hsl(175 70% 45%)" stopOpacity={0.3} />
              <stop offset="95%" stopColor="hsl(175 70% 45%)" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="colorStress" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="hsl(265 90% 65%)" stopOpacity={0.3} />
              <stop offset="95%" stopColor="hsl(265 90% 65%)" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="colorEnergy" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="hsl(220 80% 55%)" stopOpacity={0.3} />
              <stop offset="95%" stopColor="hsl(220 80% 55%)" stopOpacity={0} />
            </linearGradient>
          </defs>
          <XAxis dataKey="time" tick={{ fill: "hsl(220 15% 55%)", fontSize: 11 }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: "hsl(220 15% 55%)", fontSize: 11 }} axisLine={false} tickLine={false} />
          <Tooltip
            contentStyle={{
              background: "hsl(240 15% 10% / 0.9)",
              border: "1px solid hsl(240 15% 20%)",
              borderRadius: "12px",
              backdropFilter: "blur(12px)",
              color: "hsl(220 20% 95%)",
              fontSize: "12px",
            }}
          />
          <Area type="monotone" dataKey="calm" stroke="hsl(175 70% 45%)" fill="url(#colorCalm)" strokeWidth={2} />
          <Area type="monotone" dataKey="stress" stroke="hsl(265 90% 65%)" fill="url(#colorStress)" strokeWidth={2} />
          <Area type="monotone" dataKey="energy" stroke="hsl(220 80% 55%)" fill="url(#colorEnergy)" strokeWidth={2} />
        </AreaChart>
      </ResponsiveContainer>
      <div className="flex justify-center gap-6 mt-3">
        {[
          { label: "Calm", color: "bg-accent" },
          { label: "Stress", color: "bg-primary" },
          { label: "Energy", color: "bg-secondary" },
        ].map((item) => (
          <div key={item.label} className="flex items-center gap-2 text-xs text-muted-foreground">
            <div className={`w-2.5 h-2.5 rounded-full ${item.color}`} />
            {item.label}
          </div>
        ))}
      </div>
    </div>
  );
};

export default EmotionTimeline;
