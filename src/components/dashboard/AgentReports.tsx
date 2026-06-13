"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AnalysisState } from "@/types";
import { AGENTS } from "@/lib/constants";

interface Props {
  results: AnalysisState["agentResults"];
}

export default function AgentReports({ results }: Props) {
  const [activeTab, setActiveTab] = useState(AGENTS[0].id);

  const activeAgent = AGENTS.find(a => a.id === activeTab);
  const data = results[activeTab];

  if (!data || !activeAgent) return null;

  return (
    <div className="glass-card overflow-hidden">
      {/* Tabs */}
      <div className="flex overflow-x-auto border-b border-border hide-scrollbar">
        {AGENTS.map((agent) => {
          const isActive = activeTab === agent.id;
          return (
            <button
              key={agent.id}
              onClick={() => setActiveTab(agent.id)}
              className={`flex-shrink-0 px-6 py-4 text-sm font-medium transition-all relative ${
                isActive ? "text-white" : "text-muted hover:text-gray-300"
              }`}
            >
              <div className="flex items-center gap-2">
                <span>{agent.icon}</span>
                <span>{agent.title}</span>
              </div>
              {isActive && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute bottom-0 left-0 right-0 h-0.5"
                  style={{ backgroundColor: agent.color }}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Content */}
      <div className="p-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="space-y-6"
          >
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-xl font-bold text-white mb-2" style={{ color: activeAgent.color }}>
                  {activeAgent.name} Report
                </h3>
                <p className="text-gray-300">{(data as any).summary}</p>
              </div>
              <div className="text-right">
                <div className="text-3xl font-bold text-white">
                  {(data as any)[`${activeTab}Score`] || (data as any).riskScore || (data as any).competitionScore || (data as any).investabilityScore}
                </div>
                <div className="text-xs text-muted uppercase">Score</div>
              </div>
            </div>

            {/* Dynamic Content based on Agent */}
            <div className="grid md:grid-cols-2 gap-6">
              {Object.entries(data).map(([key, value]) => {
                if (key === "summary" || key.endsWith("Score")) return null;

                return (
                  <div key={key} className="bg-surface/50 rounded-xl p-4 border border-border/50">
                    <h4 className="text-xs font-semibold text-muted uppercase tracking-wider mb-2">
                      {key.replace(/([A-Z])/g, " $1").trim()}
                    </h4>
                    {Array.isArray(value) ? (
                      <ul className="space-y-2">
                        {value.map((item: any, i: number) => (
                          <li key={i} className="text-sm text-gray-300 flex items-start gap-2">
                            <span style={{ color: activeAgent.color }}>•</span>
                            {typeof item === "object" ? (
                              <span>
                                {item.name && <strong className="text-white">{item.name}: </strong>}
                                {item.risk && <strong className="text-white">{item.risk}: </strong>}
                                {item.reason && <strong className="text-white">{item.reason}: </strong>}
                                {item.description || item.mitigation || item.impact || JSON.stringify(item)}
                              </span>
                            ) : (
                              <span>{item}</span>
                            )}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-sm text-gray-300 leading-relaxed">{String(value)}</p>
                    )}
                  </div>
                );
              })}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
