"use client";
import { motion } from "framer-motion";
import { DebateMessage } from "@/types";
import { AGENTS } from "@/lib/constants";

interface Props {
  messages: DebateMessage[];
}

export default function DebateRoom({ messages }: Props) {
  const getAgent = (id: string) => AGENTS.find(a => a.id === id);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="glass-card p-6"
    >
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-lg bg-secondary/20 flex items-center justify-center text-xl">💬</div>
        <div>
          <h3 className="text-lg font-semibold text-white">Agent Debate Room</h3>
          <p className="text-xs text-muted">AI agents challenge and discuss their findings</p>
        </div>
      </div>

      <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2">
        {messages.map((msg, i) => {
          const agent = getAgent(msg.agentId);
          const isRight = i % 2 === 1;

          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: isRight ? 20 : -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className={`flex ${isRight ? "justify-end" : "justify-start"}`}
            >
              <div className={`max-w-[80%] ${isRight ? "items-end" : "items-start"}`}>
                <div className="flex items-center gap-2 mb-1">
                  {!isRight && (
                    <span
                      className="w-6 h-6 rounded-md flex items-center justify-center text-xs"
                      style={{ backgroundColor: (agent?.color || "#6B7280") + "20" }}
                    >
                      {agent?.icon || "🤖"}
                    </span>
                  )}
                  <span className="text-xs font-medium" style={{ color: agent?.color || "#9CA3AF" }}>
                    {msg.agentName}
                  </span>
                  {isRight && (
                    <span
                      className="w-6 h-6 rounded-md flex items-center justify-center text-xs"
                      style={{ backgroundColor: (agent?.color || "#6B7280") + "20" }}
                    >
                      {agent?.icon || "🤖"}
                    </span>
                  )}
                </div>
                <div
                  className="px-4 py-3 rounded-2xl text-sm leading-relaxed"
                  style={{
                    backgroundColor: (agent?.color || "#6B7280") + "10",
                    borderLeft: isRight ? "none" : `3px solid ${agent?.color || "#6B7280"}`,
                    borderRight: isRight ? `3px solid ${agent?.color || "#6B7280"}` : "none",
                  }}
                >
                  <span className="text-gray-200">&ldquo;{msg.message}&rdquo;</span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
