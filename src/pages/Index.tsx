import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Brain, MessageCircle, Heart, Shield, Camera, Sparkles, Activity, Users } from "lucide-react";
import HeroOrb from "@/components/HeroOrb";
import ParticleBackground from "@/components/ParticleBackground";

const features = [
  {
    icon: Brain,
    title: "Multimodal Detection",
    description: "Text, voice, facial expressions, and sign language — all analyzed in real time",
    gradient: "from-glow-purple to-glow-blue",
  },
  {
    icon: Camera,
    title: "Face Emotion AI",
    description: "Camera detects happiness, sadness, distress percentages from your expressions",
    gradient: "from-glow-pink to-glow-purple",
  },
  {
    icon: MessageCircle,
    title: "AI Companion",
    description: "An empathetic conversational AI that truly listens and supports you",
    gradient: "from-glow-blue to-glow-teal",
  },
  {
    icon: Heart,
    title: "Wellness Toolkit",
    description: "Breathing exercises, sound therapy, journaling, and grounding techniques",
    gradient: "from-glow-teal to-accent",
  },
  {
    icon: Activity,
    title: "Wellness Score",
    description: "Track your overall emotional health with data-driven insights",
    gradient: "from-glow-orange to-glow-pink",
  },
  {
    icon: Sparkles,
    title: "Daily Insights",
    description: "AI-powered tips and emotional trend analysis personalized for you",
    gradient: "from-glow-cyan to-glow-blue",
  },
  {
    icon: Users,
    title: "Trusted Alerts",
    description: "Notify loved ones when emotional distress reaches critical levels",
    gradient: "from-glow-purple to-glow-pink",
  },
  {
    icon: Shield,
    title: "Privacy First",
    description: "Your emotional data stays private and secure — always",
    gradient: "from-accent to-glow-teal",
  },
];

const stats = [
  { label: "Emotions Detected", value: "6+" },
  { label: "Wellness Tools", value: "12+" },
  { label: "Input Methods", value: "4" },
  { label: "On-device Privacy", value: "100%" },
];

const Index = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background overflow-hidden">
      <div className="aurora-bg" />
      <ParticleBackground />

      {/* Nav */}
      <nav className="relative z-10 flex items-center justify-between px-6 md:px-12 py-6">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-3"
        >
          <div className="w-10 h-10 rounded-xl flex items-center justify-center relative overflow-hidden btn-glow">
            <Brain className="w-5 h-5 text-primary-foreground relative z-10" />
          </div>
          <span className="font-display font-bold text-xl gradient-text">Signal</span>
        </motion.div>
        <motion.button
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => navigate("/dashboard")}
          className="glass rounded-full px-6 py-2.5 text-sm font-medium text-foreground hover:bg-primary/10 transition-all hover:shadow-lg hover:shadow-primary/10"
        >
          Open Dashboard
        </motion.button>
      </nav>

      {/* Hero */}
      <section className="relative z-10 flex flex-col items-center justify-center px-6 pt-12 pb-20 md:pt-20 md:pb-28">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="mb-8"
        >
          <HeroOrb />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass rounded-full px-4 py-1.5 mb-6 flex items-center gap-2"
        >
          <Sparkles className="w-3.5 h-3.5 text-glow-orange" />
          <span className="text-xs text-muted-foreground">Mood-aware AI • Live Face + Sign Detection</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-4xl md:text-6xl lg:text-7xl font-display font-bold text-center max-w-5xl leading-tight"
        >
          Your emotions,{" "}
          <span className="gradient-text">understood</span>
          <br />
          <span className="text-muted-foreground text-3xl md:text-5xl lg:text-5xl font-medium">
            with a calming, modern experience
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="mt-6 text-base md:text-lg text-muted-foreground text-center max-w-2xl leading-relaxed"
        >
          Signal blends 3D motion artwork, soothing micro-interactions, and real-time camera analysis to understand your mood and guide you back to balance.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-3 w-full max-w-3xl"
        >
          {[
            "Live emotional percentages",
            "Basic sign gesture recognition",
            "Empathetic AI companion chat",
          ].map((item) => (
            <div key={item} className="glass rounded-2xl px-4 py-3 text-sm text-muted-foreground text-center">
              {item}
            </div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.6 }}
          className="flex gap-4 mt-10"
        >
          <motion.button
            onClick={() => navigate("/dashboard")}
            className="btn-glow px-8 py-4 rounded-2xl font-display font-semibold text-primary-foreground"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
          >
            <span className="relative z-10">Begin Emotional Analysis</span>
          </motion.button>
          <motion.button
            onClick={() => navigate("/dashboard")}
            className="glass rounded-2xl px-8 py-4 font-display font-medium text-foreground hover:bg-muted/50 transition-all"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Explore Features
          </motion.button>
        </motion.div>
      </section>

      {/* Stats */}
      <section className="relative z-10 px-6 md:px-12 pb-20">
        <div className="flex flex-wrap justify-center gap-6 md:gap-12 max-w-4xl mx-auto">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 + i * 0.1 }}
              className="text-center"
            >
              <p className="text-3xl md:text-4xl font-display font-bold gradient-text">{stat.value}</p>
              <p className="text-xs text-muted-foreground mt-1">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="relative z-10 px-6 md:px-12 pb-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-3">
            Everything you need for{" "}
            <span className="gradient-text">emotional wellness</span>
          </h2>
          <p className="text-sm text-muted-foreground max-w-lg mx-auto">
            A stylish, up-to-date toolkit inspired by modern product design — with calm visuals and practical support.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 max-w-7xl mx-auto">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1 + i * 0.08, duration: 0.6 }}
              className="glass rounded-2xl p-6 gradient-border card-hover group"
            >
              <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-4 group-hover:shadow-lg transition-shadow`}>
                <feature.icon className="w-5 h-5 text-primary-foreground" />
              </div>
              <h3 className="font-display font-semibold text-foreground mb-2">{feature.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="relative z-10 px-6 md:px-12 pb-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-vibrant rounded-3xl p-12 text-center max-w-3xl mx-auto relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-glow-purple/10 to-glow-blue/5 pointer-events-none" />
          <h2 className="relative font-display text-2xl md:text-3xl font-bold text-foreground mb-4">
            Ready to understand your emotions?
          </h2>
          <p className="relative text-sm text-muted-foreground mb-8 max-w-md mx-auto">
            Start your journey towards better emotional wellness with Signal's AI-powered companion.
          </p>
          <motion.button
            onClick={() => navigate("/dashboard")}
            className="relative btn-glow px-10 py-4 rounded-2xl font-display font-semibold text-primary-foreground"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
          >
            <span className="relative z-10">Get Started Free</span>
          </motion.button>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-border/30 px-6 md:px-12 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 max-w-7xl mx-auto">
          <div className="flex items-center gap-2">
            <Brain className="w-4 h-4 text-primary" />
            <span className="font-display font-bold text-sm gradient-text">Signal</span>
          </div>
          <p className="text-xs text-muted-foreground">
            © 2026 Signal. AI-powered emotional intelligence platform.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
