"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { StartupInput, PersonaVerdict, CommitteeReport } from "@/types";
import EvolutionEngine from "./EvolutionEngine";
import SharkProfiles from "./SharkProfiles";
import PitchDeck from "./PitchDeck";
import VoiceInterrogationMode from "./VoiceInterrogationMode";
import DecisionReveal from "./DecisionReveal";
import { generateMockSharks } from "./arenaData";

export type ArenaPhase = 
  | 'EVOLUTION' 
  | 'TRANSITION' 
  | 'PROFILES' 
  | 'PITCH_DECK' 
  | 'INTERROGATION' 
  | 'WAR_ROOM' 
  | 'REVEAL' 
  | 'REPORT';

interface Props {
  startup: StartupInput;
  personas: PersonaVerdict[];
  committee: CommitteeReport;
  onComplete: () => void;
}

export default function SharkTankArena({ startup, personas, committee, onComplete }: Props) {
  const [phase, setPhase] = useState<ArenaPhase>('EVOLUTION');
  const isDemo = startup.name === "GateMind AI";
  
  // Enhance existing personas with detailed "Shark" profiles
  const sharks = generateMockSharks(personas);

  useEffect(() => {
    if (isDemo) {
      if (phase === 'TRANSITION') {
        const timer = setTimeout(() => setPhase('PROFILES'), 3000);
        return () => clearTimeout(timer);
      }
      if (phase === 'WAR_ROOM') {
        const timer = setTimeout(() => setPhase('REVEAL'), 4000);
        return () => clearTimeout(timer);
      }
    }
  }, [phase, isDemo]);

  const renderPhase = () => {
    switch (phase) {
      case 'EVOLUTION':
        return <EvolutionEngine startup={startup} onNext={() => setPhase('TRANSITION')} isDemo={isDemo} />;
      case 'TRANSITION':
        return (
          <motion.div 
            className="fixed inset-0 z-50 bg-black flex flex-col items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,229,168,0.1)_0%,transparent_60%)]" />
            <motion.h1 
              className="text-5xl md:text-7xl font-black text-white tracking-widest text-center"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1.5, ease: "easeOut" }}
            >
              THE INVESTORS <br/><span className="text-accent glow-accent">ARE READY.</span>
            </motion.h1>
            <motion.button
              className="mt-12 px-8 py-4 bg-accent text-black font-bold text-xl rounded-full hover:scale-105 transition-transform"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.5 }}
              onClick={() => setPhase('PROFILES')}
            >
              ENTER THE TANK
            </motion.button>
          </motion.div>
        );
      case 'PROFILES':
        return <SharkProfiles sharks={sharks} onNext={() => setPhase('PITCH_DECK')} isDemo={isDemo} />;
      case 'PITCH_DECK':
        return <PitchDeck startup={startup} onNext={() => setPhase('INTERROGATION')} isDemo={isDemo} />;
      case 'INTERROGATION':
        return <VoiceInterrogationMode sharks={sharks} startup={startup} onNext={() => setPhase('WAR_ROOM')} isDemo={startup.name === "GateMind AI"} />;
      case 'WAR_ROOM':
        return (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="py-20 text-center">
            <h2 className="text-4xl font-bold text-white mb-6">INVESTMENT WAR ROOM</h2>
            <div className="w-24 h-24 mx-auto border-4 border-accent border-t-transparent rounded-full animate-spin mb-8" />
            <p className="text-xl text-muted">The Sharks are debating your valuation...</p>
            <button className="mt-8 px-6 py-2 bg-surface text-white rounded" onClick={() => setPhase('REVEAL')}>Skip to Reveal</button>
          </motion.div>
        );
      case 'REVEAL':
        return <DecisionReveal sharks={sharks} startup={startup} onNext={onComplete} isDemo={isDemo} />;
      case 'REPORT':
        return null;
    }
  };

  return (
    <div className="w-full relative min-h-[600px] overflow-hidden rounded-2xl bg-black border border-white/10 shadow-2xl">
      <AnimatePresence mode="wait">
        {renderPhase()}
      </AnimatePresence>
    </div>
  );
}
