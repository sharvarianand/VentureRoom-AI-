import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SharkProfile } from "./arenaData";
import { StartupInput } from "@/types";
import { CheckCircle, XCircle, TrendingUp } from "lucide-react";

interface Props {
  sharks: SharkProfile[];
  startup: StartupInput;
  onNext: () => void;
  isDemo?: boolean;
}

export default function DecisionReveal({ sharks, startup, onNext, isDemo }: Props) {
  const [countdown, setCountdown] = useState(3);
  const [revealedIndex, setRevealedIndex] = useState(-1);

  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(c => c - 1), 1000);
      return () => clearTimeout(timer);
    } else if (revealedIndex < sharks.length) {
      const timer = setTimeout(() => setRevealedIndex(r => r + 1), 2000);
      return () => clearTimeout(timer);
    } else if (isDemo && revealedIndex >= sharks.length) {
      const timer = setTimeout(onNext, 4000);
      return () => clearTimeout(timer);
    }
  }, [countdown, revealedIndex, sharks.length, isDemo, onNext]);

  return (
    <div className="w-full min-h-[600px] flex flex-col items-center justify-center p-8 bg-black relative">
      <AnimatePresence>
        {countdown > 0 ? (
          <motion.div
            key="countdown"
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 2, opacity: 0 }}
            className="absolute inset-0 flex flex-col items-center justify-center z-50"
          >
            <div className="text-9xl font-black text-accent glow-accent">{countdown}</div>
            <div className="text-2xl text-white tracking-[0.3em] mt-4">THE VERDICTS</div>
          </motion.div>
        ) : (
          <motion.div key="results" className="w-full max-w-6xl relative z-10" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-white mb-2">OFFERS ON THE TABLE</h2>
              <p className="text-muted">The AI Investors have made their final decisions.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              {sharks.map((shark, i) => (
                <motion.div
                  key={`${shark.id}-${i}`}
                  initial={{ opacity: 0, rotateY: 90 }}
                  animate={i <= revealedIndex ? { opacity: 1, rotateY: 0 } : {}}
                  transition={{ type: "spring", stiffness: 50 }}
                  className="h-full"
                >
                  {i <= revealedIndex && (
                    <div className={`h-full flex flex-col rounded-2xl border-2 overflow-hidden ${shark.verdict === 'INVEST' ? 'bg-accent/10 border-accent shadow-[0_0_30px_rgba(0,229,168,0.2)]' : 'bg-surface border-white/10'}`}>
                      <div className="p-4 text-center border-b border-white/10 bg-black/50">
                        <img src={shark.avatarUrl} alt={shark.name} className="w-16 h-16 rounded-full mx-auto mb-2 border-2 border-white/20" />
                        <h4 className="font-bold text-white text-sm">{shark.name}</h4>
                        <div className="text-[10px] text-muted uppercase">{shark.type}</div>
                      </div>
                      
                      <div className="p-4 flex-1 flex flex-col items-center justify-center text-center">
                        {shark.verdict === 'INVEST' ? (
                          <>
                            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="mb-4">
                              <CheckCircle className="w-12 h-12 text-accent mx-auto mb-2" />
                              <div className="text-2xl font-black text-accent">I'M IN</div>
                            </motion.div>
                            <div className="bg-black/50 w-full rounded-lg p-3 border border-accent/20">
                              <div className="text-xl font-bold text-white">{startup.investmentAsked}</div>
                              <div className="text-sm text-accent font-medium">FOR {startup.equityOffered}</div>
                            </div>
                          </>
                        ) : (
                          <>
                            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="mb-4">
                              <XCircle className="w-12 h-12 text-red-500 mx-auto mb-2" />
                              <div className="text-2xl font-black text-red-500">I'M OUT</div>
                            </motion.div>
                            <p className="text-xs text-gray-400 italic line-clamp-4">"{shark.reasoning}"</p>
                          </>
                        )}
                      </div>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>

            {revealedIndex >= sharks.length && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mt-16 flex justify-center">
                <button 
                  onClick={onNext}
                  className="px-8 py-4 bg-accent text-black font-bold text-lg rounded-full hover:shadow-[0_0_40px_rgba(0,229,168,0.4)] transition-all flex items-center gap-2"
                >
                  <TrendingUp className="w-5 h-5" /> View Final Report & Timeline
                </button>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
