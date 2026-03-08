import { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Brain, MessageCircle, BarChart3, Heart, Users, Camera, Hand, Activity, Sparkles, Music } from "lucide-react";
import AIChatPanel from "@/components/AIChatPanel";
import EmotionRadar from "@/components/EmotionRadar";
import EmotionTimeline from "@/components/EmotionTimeline";
import MentalHealthToolkit from "@/components/MentalHealthToolkit";
import CameraEmotionDetector from "@/components/CameraEmotionDetector";
import MoodCheckIn from "@/components/MoodCheckIn";
import WellnessScore from "@/components/WellnessScore";
import DailyInsights from "@/components/DailyInsights";
import SoundTherapy from "@/components/SoundTherapy";

type Tab = "chat" | "radar" | "timeline" | "toolkit" | "contacts" | "camera" | "checkin" | "wellness" | "insights" | "sounds";

const tabs = [
  { id: "chat" as Tab, label: "Companion Chat", icon: MessageCircle },
  { id: "camera" as Tab, label: "Mood Camera", icon: Camera },
  { id: "radar" as Tab, label: "Emotion Radar", icon: Brain },
  { id: "timeline" as Tab, label: "Timeline", icon: BarChart3 },
  { id: "checkin" as Tab, label: "Mood Check-in", icon: Sparkles },
  { id: "wellness" as Tab, label: "Wellness Score", icon: Activity },
  { id: "insights" as Tab, label: "Daily Insights", icon: BarChart3 },
  { id: "toolkit" as Tab, label: "Toolkit", icon: Heart },
  { id: "sounds" as Tab, label: "Sound Therapy", icon: Music },
  { id: "contacts" as Tab, label: "Contacts", icon: Users },
];

const Dashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<Tab>("chat");
  const [emotionLevel] = useState<"calm" | "stressed" | "distressed" | "critical">("stressed");
  const [emotions] = useState([
    { label: "Joy", value: 35 },
    { label: "Sadness", value: 55 },
    { label: "Anxiety", value: 65 },
    { label: "Anger", value: 20 },
    { label: "Calm", value: 40 },
    { label: "Energy", value: 45 },
  ]);
  const [contacts, setContacts] = useState([
    { name: "Sarah M.", relation: "Friend", phone: "+1 555-0123" },
  ]);
  const [newContact, setNewContact] = useState({ name: "", relation: "", phone: "" });

  const addContact = () => {
    if (newContact.name && newContact.phone) {
      setContacts([...contacts, newContact]);
      setNewContact({ name: "", relation: "", phone: "" });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="aurora-bg" />

      {/* Header */}
      <header className="relative z-10 flex items-center justify-between px-6 py-4 border-b border-border/30 glass-strong">
        <button onClick={() => navigate("/")} className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center btn-glow">
            <Brain className="w-4 h-4 text-primary-foreground relative z-10" />
          </div>
          <span className="font-display font-bold text-lg gradient-text">Signal</span>
        </button>

        <div className="flex items-center gap-2">
          <div className="hidden md:flex items-center gap-2 glass rounded-full px-3 py-1.5">
            <span className="text-xs text-muted-foreground">Emotion + Sign Intelligence</span>
          </div>
          <div className="glass rounded-full px-3 py-1.5 flex items-center gap-2">
            <motion.div
              className="w-2 h-2 rounded-full bg-accent"
              animate={{ opacity: [1, 0.4, 1], scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <span className="text-xs text-muted-foreground">Active</span>
          </div>
        </div>
      </header>

      <div className="relative z-10 flex flex-col lg:flex-row h-[calc(100vh-65px)]">
        {/* Sidebar tabs */}
        <nav className="flex lg:flex-col gap-1 p-3 lg:w-60 border-b lg:border-b-0 lg:border-r border-border/30 overflow-x-auto lg:overflow-x-visible glass-strong lg:bg-transparent">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-sm whitespace-nowrap transition-all ${
                activeTab === tab.id
                  ? "bg-primary/15 text-primary shadow-lg shadow-primary/5"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted/20"
              }`}
            >
              <tab.icon className="w-4 h-4 flex-shrink-0" />
              <span className="font-medium">{tab.label}</span>
              {activeTab === tab.id && (
                <motion.div
                  layoutId="tab-indicator"
                  className="ml-auto w-1.5 h-1.5 rounded-full bg-primary"
                  transition={{ type: "spring", duration: 0.5 }}
                />
              )}
            </button>
          ))}
        </nav>

        {/* Content */}
        <main className="flex-1 min-h-0 overflow-y-auto">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="h-full"
          >
            {activeTab === "chat" && <AIChatPanel />}
            {activeTab === "camera" && <CameraEmotionDetector />}

            {activeTab === "radar" && (
              <div className="flex flex-col items-center justify-center p-8 gap-6">
                <h2 className="font-display text-xl font-semibold text-foreground">Emotional State Analysis</h2>
                <p className="text-sm text-muted-foreground max-w-md text-center">
                  This radar shows your current emotional profile based on your conversations and interactions.
                </p>
                <EmotionRadar emotionLevel={emotionLevel} emotions={emotions} />
              </div>
            )}

            {activeTab === "timeline" && (
              <div className="p-8 space-y-6">
                <div>
                  <h2 className="font-display text-xl font-semibold text-foreground">Emotion Timeline</h2>
                  <p className="text-sm text-muted-foreground mt-1">Track your emotional patterns throughout the day</p>
                </div>
                <div className="glass rounded-2xl p-6">
                  <EmotionTimeline />
                </div>
              </div>
            )}

            {activeTab === "checkin" && (
              <div className="p-8 max-w-lg mx-auto">
                <MoodCheckIn />
              </div>
            )}

            {activeTab === "wellness" && (
              <div className="p-8 max-w-lg mx-auto space-y-6">
                <div>
                  <h2 className="font-display text-xl font-semibold text-foreground">Wellness Score</h2>
                  <p className="text-sm text-muted-foreground mt-1">Your overall emotional health dashboard</p>
                </div>
                <WellnessScore />
              </div>
            )}

            {activeTab === "insights" && (
              <div className="p-8 max-w-lg mx-auto space-y-6">
                <div>
                  <h2 className="font-display text-xl font-semibold text-foreground">Daily Insights</h2>
                  <p className="text-sm text-muted-foreground mt-1">AI-powered analysis of your emotional patterns</p>
                </div>
                <DailyInsights />
              </div>
            )}

            {activeTab === "toolkit" && (
              <div className="p-8 space-y-6 max-w-lg mx-auto">
                <div>
                  <h2 className="font-display text-xl font-semibold text-foreground">Mental Health Toolkit</h2>
                  <p className="text-sm text-muted-foreground mt-1">Interactive tools for emotional well-being</p>
                </div>
                <MentalHealthToolkit />
              </div>
            )}

            {activeTab === "sounds" && (
              <div className="p-8 max-w-lg mx-auto">
                <SoundTherapy />
              </div>
            )}

            {activeTab === "contacts" && (
              <div className="p-8 space-y-6 max-w-lg mx-auto">
                <div>
                  <h2 className="font-display text-xl font-semibold text-foreground">Trusted Contacts</h2>
                  <p className="text-sm text-muted-foreground mt-1">
                    People who can be notified when emotional distress reaches critical levels
                  </p>
                </div>
                <div className="space-y-3">
                  {contacts.map((c, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="glass rounded-xl p-4 flex items-center justify-between card-hover"
                    >
                      <div>
                        <p className="text-sm font-medium text-foreground">{c.name}</p>
                        <p className="text-xs text-muted-foreground">{c.relation} · {c.phone}</p>
                      </div>
                      <button
                        onClick={() => setContacts(contacts.filter((_, idx) => idx !== i))}
                        className="text-xs text-destructive/70 hover:text-destructive transition-colors"
                      >
                        Remove
                      </button>
                    </motion.div>
                  ))}
                </div>
                <div className="glass rounded-2xl p-5 space-y-3">
                  <h4 className="font-display text-sm font-medium text-foreground">Add Contact</h4>
                  {["name", "relation", "phone"].map((field) => (
                    <input
                      key={field}
                      value={newContact[field as keyof typeof newContact]}
                      onChange={(e) => setNewContact({ ...newContact, [field]: e.target.value })}
                      placeholder={field === "phone" ? "Phone number" : field === "relation" ? "Relationship" : "Name"}
                      className="w-full bg-muted/20 rounded-xl px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground outline-none border border-border/50 focus:border-primary/30 transition-colors"
                    />
                  ))}
                  <button
                    onClick={addContact}
                    disabled={!newContact.name || !newContact.phone}
                    className="w-full py-2.5 rounded-xl text-sm font-medium btn-glow text-primary-foreground disabled:opacity-30"
                  >
                    <span className="relative z-10">Add Trusted Contact</span>
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
