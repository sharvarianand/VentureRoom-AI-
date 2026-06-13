"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PersonaVerdict } from "@/types";
import { INVESTOR_PERSONAS } from "@/lib/constants";

interface Props {
  personas: PersonaVerdict[];
}

export default function Personas({ personas }: Props) {
  const [activeId, setActiveId] = useState(INVESTOR_PERSONAS[0].id);
  const activePersona = personas.find(p => p.persona === activeId) || personas[0];
  const activeMeta = INVESTOR_PERSONAS.find(p => p.id === activeId);

  return (
    <div className="glass-card overflow-hidden">
      <div className="p-6 border-b border-border">
        <h3 className="text-lg font-semibold text-white">Investor Personas</h3>
        <p className="text-xs text-muted">See how different types of investors would react to your startup</p>
      </div>

      <div className="flex flex-col md:flex-row">
        {/* Persona Selector */}
        <div className="md:w-1/3 border-b md:border-b-0 md:border-r border-border">
          {INVESTOR_PERSONAS.map(p => {
            const isActive = activeId === p.id;
            return (
              <button
                key={p.id}
                onClick={() => setActiveId(p.id)}
                className={`w-full text-left px-6 py-4 flex items-center gap-3 transition-colors ${
                  isActive ? "bg-surface/50 border-l-2 border-l-accent" : "hover:bg-surface/20 border-l-2 border-l-transparent"
                }`}
              >
                <span className="text-2xl">{p.icon}</span>
                <div>
                  <div className={`font-medium ${isActive ? "text-white" : "text-gray-300"}`}>{p.name}</div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Verdict Display */}
        <div className="md:w-2/3 p-6 min-h-[300px] relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeId}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
            >
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h4 className="text-xl font-bold text-white flex items-center gap-2">
                    <span>{activeMeta?.icon}</span> {activeMeta?.name}
                  </h4>
                  <p className="text-sm text-muted mt-1">{activeMeta?.description}</p>
                </div>
                <div
                  className="px-4 py-1.5 rounded-full text-sm font-bold tracking-wider"
                  style={{
                    backgroundColor: activePersona.verdict === "INVEST" ? "rgba(0,229,168,0.15)" : activePersona.verdict === "MAYBE" ? "rgba(245,158,11,0.15)" : "rgba(239,68,68,0.15)",
                    color: activePersona.verdict === "INVEST" ? "#00E5A8" : activePersona.verdict === "MAYBE" ? "#F59E0B" : "#EF4444"
                  }}
                >
                  {activePersona.verdict}
                </div>
              </div>

              <div className="space-y-6">
                <div className="bg-surface/30 rounded-xl p-4 border border-border/50 relative">
                  <span className="absolute -top-3 -left-2 text-4xl text-accent/20">"</span>
                  <p className="text-gray-300 italic relative z-10 leading-relaxed">
                    {activePersona.reasoning}
                  </p>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <div className="text-xs font-semibold text-muted uppercase tracking-wider mb-2 flex items-center gap-1">
                      <span className="text-secondary">❓</span> Key Question
                    </div>
                    <p className="text-sm text-white font-medium bg-secondary/10 p-3 rounded-lg border border-secondary/20">
                      {activePersona.keyQuestion}
                    </p>
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-muted uppercase tracking-wider mb-2 flex items-center gap-1">
                      <span className="text-accent">🤝</span> Offer / Terms
                    </div>
                    <p className="text-sm text-gray-300 bg-surface/50 p-3 rounded-lg border border-border/50">
                      {activePersona.offerTerms}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
