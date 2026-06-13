import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { SharkProfile } from "./arenaData";
import { Target, TrendingUp, Briefcase } from "lucide-react";

interface Props {
  sharks: SharkProfile[];
  onNext: () => void;
  isDemo?: boolean;
}

export default function SharkProfiles({ sharks, onNext, isDemo }: Props) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (index < sharks.length) {
      const timer = setTimeout(() => setIndex(index + 1), 1500); // Reveal one by one
      return () => clearTimeout(timer);
    } else if (isDemo) {
      const timer = setTimeout(onNext, 2000);
      return () => clearTimeout(timer);
    }
  }, [index, sharks.length, isDemo, onNext]);

  return (
    <div className="w-full min-h-[600px] p-8 bg-[#050505] relative flex flex-col">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-white tracking-widest mb-2">MEET THE SHARKS</h2>
        <p className="text-muted">The AI Investment Panel</p>
      </div>

      <div className="flex-1 grid grid-cols-1 md:grid-cols-5 gap-4">
        {sharks.map((shark, i) => (
          <motion.div
            key={`${shark.id}-${i}`}
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={i < index ? { opacity: 1, y: 0, scale: 1 } : {}}
            transition={{ type: "spring", bounce: 0.4 }}
            className={`glass-card relative overflow-hidden flex flex-col ${i < index ? 'border-accent/30 shadow-[0_0_20px_rgba(0,229,168,0.05)]' : 'border-white/5'}`}
          >
            {i < index && (
              <>
                <div className="h-32 bg-gradient-to-br from-surface-light to-surface flex items-center justify-center p-4 border-b border-white/5 relative">
                  <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-20" />
                  <img src={shark.avatarUrl} alt={shark.name} className="w-20 h-20 rounded-full border-2 border-accent bg-black relative z-10" />
                </div>
                
                <div className="p-5 flex-1 flex flex-col">
                  <div className="text-xs font-bold text-accent mb-1 uppercase tracking-wider">{shark.type}</div>
                  <h3 className="text-lg font-bold text-white mb-4">{shark.name}</h3>
                  
                  <div className="space-y-3 mt-auto">
                    <div>
                      <div className="text-[10px] text-muted uppercase flex items-center gap-1 mb-1"><Target className="w-3 h-3"/> Focus</div>
                      <div className="text-xs text-gray-300 font-medium">{shark.investmentStyle}</div>
                    </div>
                    <div>
                      <div className="text-[10px] text-muted uppercase flex items-center gap-1 mb-1"><TrendingUp className="w-3 h-3"/> Budget</div>
                      <div className="text-xs text-accent font-bold">{shark.budget}</div>
                    </div>
                    <div>
                      <div className="text-[10px] text-muted uppercase flex items-center gap-1 mb-1"><Briefcase className="w-3 h-3"/> Sectors</div>
                      <div className="flex flex-wrap gap-1">
                        {shark.favoriteIndustries.map(ind => <span key={ind} className="text-[9px] px-1.5 py-0.5 bg-white/10 rounded">{ind}</span>)}
                      </div>
                    </div>
                  </div>
                </div>
              </>
            )}
          </motion.div>
        ))}
      </div>

      <motion.div 
        className="mt-12 flex justify-center h-12"
        initial={{ opacity: 0 }}
        animate={index >= sharks.length ? { opacity: 1 } : { opacity: 0 }}
      >
        <button 
          onClick={onNext}
          className="px-8 py-3 bg-white text-black font-bold rounded-lg hover:bg-gray-200 transition-colors"
        >
          Begin The Pitch
        </button>
      </motion.div>
    </div>
  );
}
