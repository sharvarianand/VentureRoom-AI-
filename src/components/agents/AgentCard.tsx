"use client";
import { motion } from "framer-motion";
import { AgentMeta, AgentStatus } from "@/types";

interface Props {
  agent: AgentMeta;
  status: AgentStatus;
  index: number;
}

const statusConfig: Record<AgentStatus, { text: string; color: string; pulse: boolean }> = {
  idle: { text: "Standby", color: "#6B7280", pulse: false },
  thinking: { text: "Initializing...", color: "#F59E0B", pulse: true },
  analyzing: { text: "Analyzing...", color: "#00E5A8", pulse: true },
  complete: { text: "Complete", color: "#00E5A8", pulse: false },
  error: { text: "Error", color: "#EF4444", pulse: false },
};

export default function AgentCard({ agent, status, index }: Props) {
  const config = statusConfig[status];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: index * 0.1, type: "spring", stiffness: 100 }}
      className={`glass-card p-5 relative overflow-hidden ${
        status === "analyzing" || status === "thinking" ? "agent-thinking" : ""
      }`}
    >
      {/* Progress bar at top */}
      {(status === "thinking" || status === "analyzing") && (
        <motion.div
          className="absolute top-0 left-0 h-0.5 rounded-full"
          style={{ backgroundColor: agent.color }}
          initial={{ width: "0%" }}
          animate={{ width: status === "analyzing" ? "80%" : "30%" }}
          transition={{ duration: 3, ease: "easeInOut" }}
        />
      )}
      {status === "complete" && (
        <div className="absolute top-0 left-0 w-full h-0.5 rounded-full" style={{ backgroundColor: agent.color }} />
      )}

      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-lg flex items-center justify-center text-xl"
            style={{ backgroundColor: agent.color + "20" }}
          >
            {agent.icon}
          </div>
          <div>
            <div className="text-sm font-semibold text-white">{agent.title}</div>
            <div className="text-xs text-muted">{agent.name}</div>
          </div>
        </div>

        {/* Status indicator */}
        <div className="flex items-center gap-1.5">
          <span
            className={`w-2 h-2 rounded-full ${config.pulse ? "animate-pulse" : ""}`}
            style={{ backgroundColor: config.color }}
          />
          <span className="text-xs font-medium" style={{ color: config.color }}>
            {config.text}
          </span>
        </div>
      </div>

      {/* Status-specific content */}
      {(status === "thinking" || status === "analyzing") && (
        <div className="mt-3">
          <div className="flex items-center gap-2 text-xs text-muted">
            <div className="flex gap-1">
              <span className="typing-dot w-1.5 h-1.5 rounded-full bg-muted" />
              <span className="typing-dot w-1.5 h-1.5 rounded-full bg-muted" />
              <span className="typing-dot w-1.5 h-1.5 rounded-full bg-muted" />
            </div>
            <span>{status === "thinking" ? "Gathering data..." : "Processing analysis..."}</span>
          </div>
          <div className="mt-2 space-y-1">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="h-2 rounded-full shimmer" style={{ width: `${60 + Math.random() * 40}%` }} />
            ))}
          </div>
        </div>
      )}

      {status === "complete" && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-2 flex items-center gap-1 text-xs"
          style={{ color: agent.color }}
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
          Analysis delivered
        </motion.div>
      )}
    </motion.div>
  );
}
