"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useAnalysis } from "@/hooks/useAnalysis";
import StartupForm from "@/components/form/StartupForm";
import CommandCenter from "@/components/agents/CommandCenter";
import ExecutiveSummary from "@/components/dashboard/ExecutiveSummary";
import StartupRadarChart from "@/components/dashboard/RadarChart";
import AgentReports from "@/components/dashboard/AgentReports";
import DebateRoom from "@/components/debate/DebateRoom";
import StressTest from "@/components/dashboard/StressTest";
import CompetitorAttack from "@/components/dashboard/CompetitorAttack";
import YearSimulationDisplay from "@/components/dashboard/YearSimulation";
import Personas from "@/components/dashboard/Personas";
import SharkTankArena from "@/components/dashboard/arena/SharkTankArena";
import Navbar from "@/components/landing/Navbar";

export default function AnalyzePage() {
  const { state, runAnalysis } = useAnalysis();
  const [arenaFinished, setArenaFinished] = useState(false);

  return (
    <div className="min-h-screen pb-24">
      <Navbar />

      <main className="max-w-7xl mx-auto px-6 pt-24">
        <AnimatePresence mode="wait">
          {state.currentPhase === "input" && (
            <motion.div key="input" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, y: -20 }} className="pt-10">
              <div className="text-center mb-10">
                <h1 className="text-4xl font-bold text-white mb-4">Start Due Diligence</h1>
                <p className="text-muted mb-8">Enter your startup details to launch the AI investment committee.</p>
                
                <button 
                  onClick={() => {
                    // Trigger Auto Demo Mode
                    runAnalysis({
                      name: "GateMind AI",
                      description: "AI-powered personalized GATE preparation platform with adaptive learning, mock interviews, AI mentors, placement guidance, and performance analytics.",
                      targetAudience: "Engineering students",
                      industry: "EdTech",
                      businessModel: "B2C Subscription",
                      country: "India",
                      fundingStage: "Seed",
                      investmentAsked: "₹2,000,000",
                      equityOffered: "10%"
                    });
                    // We'll pass an isDemo flag later if needed
                  }}
                  className="mb-10 w-full max-w-2xl mx-auto py-5 bg-gradient-to-r from-accent to-secondary rounded-xl font-bold text-black text-xl hover:scale-105 transition-all shadow-[0_0_40px_rgba(0,229,168,0.3)] flex items-center justify-center gap-3"
                >
                  <span className="relative flex h-4 w-4">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-black opacity-40"></span>
                    <span className="relative inline-flex rounded-full h-4 w-4 bg-black"></span>
                  </span>
                  WATCH FULL SHARK TANK SIMULATION
                </button>

              </div>
              <StartupForm onSubmit={runAnalysis} isLoading={state.isAnalyzing} />
            </motion.div>
          )}

          {state.currentPhase !== "input" && (
            <motion.div key="dashboard" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-12">
              {/* Header */}
              <div className="flex items-center justify-between border-b border-border pb-6">
                <div>
                  <h1 className="text-3xl font-bold text-white">{state.startup.name}</h1>
                  <div className="flex items-center gap-3 mt-2 text-sm text-muted">
                    <span className="px-2 py-0.5 rounded-md bg-surface border border-border">{state.startup.industry}</span>
                    <span className="px-2 py-0.5 rounded-md bg-surface border border-border">{state.startup.fundingStage}</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-muted uppercase font-semibold">Status</div>
                  <div className="text-accent font-medium mt-1 flex items-center gap-2">
                    {state.isAnalyzing ? (
                      <><span className="w-2 h-2 rounded-full bg-accent animate-pulse" /> Analysis in Progress</>
                    ) : (
                      <><span className="w-2 h-2 rounded-full bg-accent" /> Analysis Complete</>
                    )}
                  </div>
                </div>
              </div>

              {/* Command Center (always visible during analysis) */}
              <CommandCenter statuses={state.agentStatuses} currentPhase={state.currentPhase} />

              {/* Full Dashboard (visible when complete) */}
              {state.currentPhase === "complete" && state.committee && state.investorPersonas && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="space-y-12">
                  
                  {!arenaFinished ? (
                    <SharkTankArena 
                      startup={state.startup} 
                      personas={state.investorPersonas} 
                      committee={state.committee}
                      onComplete={() => setArenaFinished(true)} 
                    />
                  ) : (
                    <>
                      <ExecutiveSummary report={state.committee} />

                  <div className="grid lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-1">
                      <StartupRadarChart scores={state.committee.scores} />
                    </div>
                    <div className="lg:col-span-2">
                      {state.debate && <DebateRoom messages={state.debate} />}
                    </div>
                  </div>

                  <AgentReports results={state.agentResults} />

                  <div className="grid lg:grid-cols-2 gap-6">
                    {state.stressTest && <StressTest result={state.stressTest} />}
                    {state.competitorAttack && <CompetitorAttack result={state.competitorAttack} />}
                  </div>

                  {state.yearSimulation && <YearSimulationDisplay result={state.yearSimulation} />}

                    </>
                  )}
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
