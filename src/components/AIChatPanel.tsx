import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Mic, MicOff, Volume2, Bot, User, Sparkles } from "lucide-react";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

const empathyResponses: Record<string, string[]> = {
  sad: [
    "I hear you, and it's completely okay to feel this way. Your emotions are valid. Would you like to try a breathing exercise together, or would you prefer to talk more about what's on your mind? 💜",
    "Thank you for sharing that with me. Sadness can be heavy, but you don't have to carry it alone. What would feel most supportive right now?",
  ],
  stressed: [
    "Stress can feel overwhelming, but you're taking a great step by acknowledging it. Would a grounding exercise or a guided breathing session help? 🌿",
    "I can sense you're carrying a lot right now. Remember, it's okay to pause. Would you like me to guide you through a calming technique?",
  ],
  anxious: [
    "Anxiety can make everything feel urgent, but right now, you're safe here with me. Would you like to try the 5-4-3-2-1 grounding technique? 🌊",
    "I understand that feeling of unease. A deep breathing exercise can help — would you like to try one together?",
  ],
  happy: [
    "That's wonderful to hear! 🌟 Your positive energy is infectious. What's been bringing you joy today?",
    "I love hearing that! Savoring these happy moments is so important. Tell me more about what's making you feel good! ✨",
  ],
  default: [
    "Thank you for sharing with me. I'm here to support you in whatever way feels right. 💙",
    "I appreciate you opening up. Your emotional well-being matters. How can I best support you right now?",
    "I'm listening, and I'm here for you. Sometimes just expressing how we feel is a powerful first step. 🌱",
  ],
};

function getResponse(text: string): string {
  const lower = text.toLowerCase();
  let category = "default";
  if (/sad|down|depress|cry|hurt|lonely|lost|grief/.test(lower)) category = "sad";
  else if (/stress|overwhelm|pressure|busy|exhaust|tired|burnout/.test(lower)) category = "stressed";
  else if (/anxi|worry|nervous|panic|scare|fear|afraid/.test(lower)) category = "anxious";
  else if (/happy|great|good|amazing|wonderful|excited|joy/.test(lower)) category = "happy";

  const responses = empathyResponses[category];
  return responses[Math.floor(Math.random() * responses.length)];
}

const AIChatPanel = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "assistant",
      content: "Hello, I'm Signal — your emotional wellness companion. How are you feeling right now? You can type, speak, or simply share what's on your mind. 💜",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [isListening, setIsListening] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const quickPrompts = [
    "I feel anxious right now",
    "I need a quick breathing reset",
    "I feel low and unmotivated",
    "Help me calm down before sleep",
  ];
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<SpeechRecognition | null>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async (text: string) => {
    if (!text.trim()) return;
    const userMsg: Message = { id: Date.now().toString(), role: "user", content: text, timestamp: new Date() };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    await new Promise((r) => setTimeout(r, 1000 + Math.random() * 1500));

    const response = getResponse(text);
    setMessages((prev) => [...prev, { id: (Date.now() + 1).toString(), role: "assistant", content: response, timestamp: new Date() }]);
    setIsTyping(false);
  };

  const toggleVoice = () => {
    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
      return;
    }
    const browserWindow = window as Window & {
      SpeechRecognition?: new () => SpeechRecognition;
      webkitSpeechRecognition?: new () => SpeechRecognition;
    };
    const SR = browserWindow.SpeechRecognition || browserWindow.webkitSpeechRecognition;
    if (!SR) return;
    const recognition = new SR();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.onresult = (e: SpeechRecognitionEvent) => {
      const transcript = e.results[0][0].transcript;
      setInput(transcript);
      sendMessage(transcript);
    };
    recognition.onend = () => setIsListening(false);
    recognitionRef.current = recognition;
    recognition.start();
    setIsListening(true);
  };

  const speak = (text: string) => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.9;
    utterance.pitch = 1;
    speechSynthesis.speak(utterance);
  };

  return (
    <div className="flex flex-col h-full p-4 md:p-6 gap-4">
      <div className="glass-strong rounded-3xl p-4 md:p-5 flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Live Companion</p>
          <h2 className="font-display text-lg md:text-xl font-semibold text-foreground">Signal Conversation Space</h2>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full glass">
          <motion.div
            className="w-2 h-2 rounded-full bg-accent"
            animate={{ opacity: [1, 0.4, 1], scale: [1, 1.2, 1] }}
            transition={{ duration: 1.8, repeat: Infinity }}
          />
          <span className="text-xs text-muted-foreground">Empathy Mode</span>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {quickPrompts.map((prompt) => (
          <button
            key={prompt}
            onClick={() => sendMessage(prompt)}
            className="px-3 py-1.5 rounded-full text-xs md:text-sm glass hover:bg-primary/10 text-muted-foreground hover:text-foreground transition-colors"
          >
            {prompt}
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto p-1 space-y-4 min-h-0">
        <AnimatePresence>
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              className={`flex gap-3 ${msg.role === "user" ? "flex-row-reverse" : ""}`}
            >
              <div
                className={`w-9 h-9 rounded-2xl flex items-center justify-center flex-shrink-0 ${
                  msg.role === "user"
                    ? "bg-primary/20 border border-primary/30"
                    : "btn-glow"
                }`}
              >
                {msg.role === "user" ? (
                  <User className="w-4 h-4 text-primary" />
                ) : (
                  <Bot className="w-4 h-4 text-primary-foreground relative z-10" />
                )}
              </div>
              <div
                className={`max-w-[80%] rounded-3xl px-4 py-3.5 text-sm leading-relaxed shadow-lg ${
                  msg.role === "user"
                    ? "bg-primary/15 border border-primary/25 text-foreground"
                    : "glass-vibrant text-foreground"
                }`}
              >
                {msg.content}
                {msg.role === "assistant" && msg.id !== "welcome" && (
                  <button
                    onClick={() => speak(msg.content)}
                    className="ml-2 inline-flex text-muted-foreground hover:text-accent transition-colors"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                  </button>
                )}
                <p className="text-[10px] text-muted-foreground mt-1">
                  {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        {isTyping && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-2xl btn-glow flex items-center justify-center">
              <Bot className="w-4 h-4 text-primary-foreground relative z-10" />
            </div>
            <div className="glass-vibrant rounded-2xl px-4 py-3 flex gap-1">
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={i}
                  className="w-2 h-2 rounded-full bg-primary/60"
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15 }}
                />
              ))}
            </div>
          </motion.div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="glass-strong rounded-3xl p-3 md:p-4 border border-border/40">
        <div className="flex items-center gap-2 rounded-2xl px-2 py-1 bg-background/30">
          <div className="hidden md:flex items-center gap-1.5 px-2">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-xs text-muted-foreground">Mindful reply</span>
          </div>
          <button
            onClick={toggleVoice}
            className={`p-2 rounded-xl transition-all ${
              isListening
                ? "bg-destructive/20 text-destructive glow-purple"
                : "text-muted-foreground hover:text-foreground hover:bg-muted/20"
            }`}
          >
            {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
          </button>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage(input)}
            placeholder="Share what you're feeling..."
            className="flex-1 bg-transparent outline-none text-sm text-foreground placeholder:text-muted-foreground"
          />
          <motion.button
            onClick={() => sendMessage(input)}
            disabled={!input.trim()}
            className="p-2 rounded-xl text-primary hover:bg-primary/10 transition-all disabled:opacity-30"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Send className="w-4 h-4" />
          </motion.button>
        </div>
      </div>
    </div>
  );
};

export default AIChatPanel;
