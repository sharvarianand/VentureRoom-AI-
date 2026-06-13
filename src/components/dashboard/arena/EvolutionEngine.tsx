import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { StartupInput } from "@/types";
import { Zap, TrendingUp, Shield, Rocket } from "lucide-react";

interface Props {
  startup: StartupInput;
  onNext: () => void;
  isDemo?: boolean;
}

export default function EvolutionEngine({ startup, onNext, isDemo }: Props) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const timer1 = setTimeout(() => setStep(1), 2000); // Show AI Processing
    const timer2 = setTimeout(() => setStep(2), 5000); // Show V2
    const timer3 = setTimeout(() => {
      setStep(3);
      if (isDemo) setTimeout(onNext, 2000); // Auto proceed in demo
    }, 8000); // Show Button
    return () => { clearTimeout(timer1); clearTimeout(timer2); clearTimeout(timer3); };
  }, [isDemo, onNext]);

  return (
    <div className="w-full h-full min-h-[600px] flex flex-col items-center justify-center p-8 bg-[url('/grid.svg')] bg-center relative">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
      
      <div className="relative z-10 w-full max-w-5xl">
        <div className="text-center mb-12">
          <motion.h2 
            className="text-accent text-sm font-bold tracking-[0.2em] mb-2"
            initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}
          >
            STARTUP EVOLUTION ENGINE
          </motion.h2>
          <motion.h3 
            className="text-3xl text-white font-bold"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
          >
            Synthesizing Version 2.0
          </motion.h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          {/* V1 Startup */}
          <motion.div 
            className="glass-card p-6 border-white/10 opacity-50"
            initial={{ opacity: 0, x: -50 }} animate={{ opacity: 0.5, x: 0 }}
          >
            <div className="text-xs text-muted mb-2 font-mono">VERSION 1.0</div>
            <h3 className="text-xl font-bold text-white mb-2">{startup.name}</h3>
            <p className="text-sm text-gray-400 mb-4 line-clamp-3">{startup.description}</p>
            <div className="space-y-2">
              <div className="flex justify-between text-xs"><span className="text-muted">Market</span><span className="text-white">Moderate</span></div>
              <div className="flex justify-between text-xs"><span className="text-muted">Defensibility</span><span className="text-white">Weak</span></div>
            </div>
          </motion.div>

          {/* Evolution Pipeline */}
          <div className="flex flex-col items-center justify-center h-full space-y-4">
            <motion.div 
              className="w-16 h-16 rounded-full bg-surface border border-accent/30 flex items-center justify-center relative"
              animate={step >= 1 ? { boxShadow: ["0 0 0 0 rgba(0,229,168,0)", "0 0 0 20px rgba(0,229,168,0)"] } : {}}
              transition={{ repeat: Infinity, duration: 1.5 }}
            >
              <Zap className={`w-8 h-8 ${step >= 1 ? "text-accent" : "text-muted"}`} />
            </motion.div>
            {step >= 1 && step < 2 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-accent text-sm font-mono text-center">
                Injecting AI Moat...<br/>
                Optimizing CAC...
              </motion.div>
            )}
          </div>

          {/* V2 Startup */}
          {step >= 2 ? (
            <motion.div 
              className="glass-card p-6 border-accent/50 glow-accent relative overflow-hidden"
              initial={{ opacity: 0, x: 50, scale: 0.9 }} animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ type: "spring", bounce: 0.4 }}
            >
              <div className="absolute top-0 right-0 w-20 h-20 bg-accent/20 blur-[30px]" />
              <div className="text-xs text-accent font-bold mb-2 flex items-center gap-2">
                <Rocket className="w-3 h-3" /> VERSION 2.0 UPGRADE
              </div>
              <h3 className="text-2xl font-black text-white mb-2">{startup.name} <span className="text-accent">+</span></h3>
              <p className="text-sm text-gray-200 mb-6">
                {startup.description.split('.')[0]}. + AI-driven predictive modeling and a proprietary data network effect to lock in enterprise clients.
              </p>
              
              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-2 text-sm">
                  <TrendingUp className="w-4 h-4 text-accent" />
                  <span className="text-white">Market Expansion</span>
                  <span className="ml-auto text-accent font-bold">+23 pts</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Shield className="w-4 h-4 text-accent" />
                  <span className="text-white">Defensibility</span>
                  <span className="ml-auto text-accent font-bold">+18 pts</span>
                </div>
              </div>
            </motion.div>
          ) : (
            <div className="h-full w-full border border-dashed border-white/10 rounded-xl" />
          )}
        </div>

        {step >= 3 && (
          <motion.div 
            className="mt-12 flex justify-center"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          >
            <button 
              onClick={onNext}
              className="px-8 py-3 bg-white text-black font-bold rounded-lg hover:bg-accent transition-colors flex items-center gap-2"
            >
              Continue to the Tank <Zap className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
}
