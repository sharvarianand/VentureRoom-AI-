"use client";
import { motion } from "framer-motion";
import AgentCard from "./AgentCard";
import { AGENTS } from "@/lib/constants";
import { AgentId, AgentStatus } from "@/types";

interface Props {
  statuses: Record<AgentId, AgentStatus>;
  currentPhase: string;
}

export default function CommandCenter({ statuses, currentPhase }: Props) {
  const completedCount = Object.values(statuses).filter(s => s === "complete").length;
  const totalAgents = AGENTS.length;

  return (
    <div className="max-w-5xl mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-8"
      >
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 mb-4">
          <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
          <span className="text-sm text-accent font-medium">
            {currentPhase === "analyzing" && "AGENTS ANALYZING"}
            {currentPhase === "debating" && "DEBATE IN PROGRESS"}
            {currentPhase === "committee" && "COMMITTEE DELIBERATING"}
            {currentPhase === "complete" && "ANALYSIS COMPLETE"}
          </span>
        </div>
        <h2 className="text-2xl font-bold text-white mb-2">Command Center</h2>
        <p className="text-muted text-sm">
          {completedCount}/{totalAgents} agents completed
        </p>

        {/* Progress bar */}
        <div className="mt-4 max-w-md mx-auto h-2 bg-surface rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-accent to-secondary rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${(completedCount / totalAgents) * 100}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>
      </motion.div>

      {/* Agent Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {AGENTS.map((agent, i) => (
          <AgentCard key={agent.id} agent={agent} status={statuses[agent.id]} index={i} />
        ))}
      </div>

      {/* Phase indicators */}
      {(currentPhase === "debating" || currentPhase === "committee") && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-8 glass-card p-6 text-center"
        >
          <div className="flex items-center justify-center gap-3 mb-3">
            <div className="flex gap-1">
              <span className="typing-dot w-2 h-2 rounded-full bg-secondary" />
              <span className="typing-dot w-2 h-2 rounded-full bg-secondary" />
              <span className="typing-dot w-2 h-2 rounded-full bg-secondary" />
            </div>
            <span className="text-white font-medium">
              {currentPhase === "debating" ? "Agents are debating..." : "Committee generating final report..."}
            </span>
          </div>
          <p className="text-muted text-sm">
            {currentPhase === "debating"
              ? "AI agents are challenging each other's findings and reaching consensus."
              : "The investment committee is synthesizing all analyses into a final verdict."}
          </p>
        </motion.div>
      )}
    </div>
  );
}
