"use client";
import { motion } from "framer-motion";
import { AGENTS } from "@/lib/constants";

export default function AgentsShowcase() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 radial-overlay opacity-50" />
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Meet Your <span className="gradient-text">AI Investment Committee</span>
          </h2>
          <p className="text-muted text-lg max-w-2xl mx-auto">
            7 specialized agents, each with unique expertise, work in parallel to dissect your startup from every angle.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {AGENTS.map((agent, i) => (
            <motion.div
              key={agent.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ y: -4, scale: 1.02 }}
              className="glass-card p-5 group cursor-default"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent rounded-full blur-sm" style={{ backgroundColor: agent.color + "40" }} />
                  {agent.avatar ? (
                    <img src={agent.avatar} alt={agent.name} className="w-14 h-14 rounded-full border-2 border-white/10 relative z-10 object-cover" />
                  ) : (
                    <div
                      className="w-14 h-14 rounded-full flex items-center justify-center text-2xl relative z-10 border-2 border-white/10"
                      style={{ backgroundColor: agent.color + "20" }}
                    >
                      {agent.icon}
                    </div>
                  )}
                  <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full flex items-center justify-center text-[10px] z-20 border border-black shadow-lg" style={{ backgroundColor: agent.color }}>
                    {agent.icon}
                  </div>
                </div>
                <div>
                  <div className="text-sm font-bold text-white">{agent.title}</div>
                  <div className="text-xs text-accent">{agent.name}</div>
                </div>
              </div>
              <p className="text-sm text-gray-400 leading-relaxed font-medium">{agent.description}</p>
              <div className="mt-3 h-1 rounded-full bg-surface-light overflow-hidden">
                <motion.div
                  className="h-full rounded-full"
                  style={{ backgroundColor: agent.color }}
                  initial={{ width: 0 }}
                  whileInView={{ width: "100%" }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.5, delay: i * 0.1 }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
