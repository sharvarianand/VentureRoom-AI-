import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SharkProfile } from "./arenaData";
import { StartupInput } from "@/types";
import { MessageSquare, Send } from "lucide-react";

interface Props {
  sharks: SharkProfile[];
  startup: StartupInput;
  onNext: () => void;
}

export default function InterrogationMode({ sharks, startup, onNext }: Props) {
  const [activeSharkIndex, setActiveSharkIndex] = useState(0);
  const [response, setResponse] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [thoughts, setThoughts] = useState<string[]>([]);
  
  const activeShark = sharks[activeSharkIndex];

  // Auto-generate some thought bubbles while typing
  useEffect(() => {
    if (isTyping && response.length > 10) {
      const timer = setInterval(() => {
        const randomShark = sharks[Math.floor(Math.random() * sharks.length)];
        const possibleThoughts = [
          "Interesting pivot...",
          "But what about CAC?",
          "I like this confidence.",
          "Scalability might be an issue.",
          "This founder knows the numbers.",
          "I need more equity."
        ];
        const newThought = `${randomShark.name}: ${possibleThoughts[Math.floor(Math.random() * possibleThoughts.length)]}`;
        setThoughts(prev => [...prev.slice(-4), newThought]); // Keep last 5 thoughts
      }, 3000);
      return () => clearInterval(timer);
    }
  }, [isTyping, response, sharks]);

  const handleSubmit = () => {
    if (!response.trim()) return;
    
    if (activeSharkIndex < sharks.length - 1) {
      setActiveSharkIndex(prev => prev + 1);
      setResponse("");
      setThoughts([]);
    } else {
      onNext();
    }
  };

  return (
    <div className="w-full min-h-[600px] flex bg-[#0A0A0A] relative overflow-hidden">
      {/* Left Side: The active questioning Shark */}
      <div className="w-1/2 p-12 flex flex-col justify-center border-r border-white/5 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-accent/5 to-transparent pointer-events-none" />
        
        <AnimatePresence mode="wait">
          <motion.div
            key={activeShark.id}
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 50 }}
            className="relative z-10"
          >
            <div className="flex items-center gap-6 mb-8">
              <img src={activeShark.avatarUrl} alt={activeShark.name} className="w-24 h-24 rounded-full border-4 border-accent/50 shadow-[0_0_30px_rgba(0,229,168,0.2)]" />
              <div>
                <h3 className="text-3xl font-black text-white">{activeShark.name}</h3>
                <p className="text-accent tracking-widest text-sm uppercase">{activeShark.type}</p>
              </div>
            </div>

            <div className="bg-surface border border-white/10 rounded-2xl p-8 relative">
              <div className="absolute -left-4 top-8 w-4 h-4 bg-surface border-l border-t border-white/10 rotate-[-45deg]" />
              <p className="text-xl text-gray-200 leading-relaxed italic">
                "{activeShark.keyQuestion}"
              </p>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Thought Bubbles overlay */}
        <div className="absolute top-8 right-8 w-64 space-y-3 pointer-events-none">
          <AnimatePresence>
            {thoughts.map((thought, i) => (
              <motion.div
                key={i + thought}
                initial={{ opacity: 0, y: 20, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="bg-white/10 backdrop-blur-md border border-white/20 rounded-lg p-3 text-xs text-white shadow-xl"
              >
                {thought}
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Right Side: Founder Response */}
      <div className="w-1/2 p-12 flex flex-col justify-center">
        <div className="mb-6">
          <h4 className="text-lg font-bold text-white flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-accent" />
            Your Response
          </h4>
          <p className="text-sm text-muted mt-1">Defend your position. The other sharks are listening.</p>
        </div>

        <textarea
          className="w-full h-64 bg-surface border border-border rounded-2xl p-6 text-white text-lg placeholder-muted focus:outline-none focus:border-accent/50 focus:ring-2 focus:ring-accent/20 transition-all resize-none shadow-inner"
          placeholder="Type your compelling answer here..."
          value={response}
          onChange={(e) => {
            setResponse(e.target.value);
            setIsTyping(true);
          }}
          onBlur={() => setIsTyping(false)}
        />

        <div className="mt-8 flex items-center justify-between">
          <div className="flex gap-2">
            {sharks.map((_, i) => (
              <div key={i} className={`w-2.5 h-2.5 rounded-full ${i === activeSharkIndex ? 'bg-accent shadow-[0_0_10px_rgba(0,229,168,0.5)]' : i < activeSharkIndex ? 'bg-accent/40' : 'bg-white/10'}`} />
            ))}
          </div>
          <button
            onClick={handleSubmit}
            disabled={!response.trim()}
            className="flex items-center gap-2 px-8 py-4 bg-accent text-black font-bold rounded-full hover:scale-105 transition-transform disabled:opacity-50 disabled:scale-100"
          >
            Submit Answer <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
