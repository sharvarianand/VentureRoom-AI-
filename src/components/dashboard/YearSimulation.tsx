"use client";
import { motion } from "framer-motion";
import { YearSimulation } from "@/types";

interface Props {
  result: YearSimulation;
}

export default function YearSimulationDisplay({ result }: Props) {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass-card p-6 border-l-4 border-l-accent">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-lg bg-accent/20 flex items-center justify-center text-xl">📈</div>
        <div>
          <h3 className="text-lg font-semibold text-white">One-Year Startup Simulator</h3>
          <p className="text-xs text-muted">Projected timeline for the first 12 months</p>
        </div>
      </div>

      <div className="bg-surface/50 rounded-xl p-4 border border-border/50 mb-8">
        <h4 className="text-xs font-semibold text-muted uppercase tracking-wider mb-2">Summary</h4>
        <p className="text-sm text-gray-300 leading-relaxed">{result.summary}</p>
      </div>

      <div className="relative border-l-2 border-border ml-4 space-y-8">
        {result.months.map((month, i) => (
          <div key={i} className="relative pl-8">
            <div className="absolute -left-[11px] top-1 w-5 h-5 rounded-full bg-surface border-2 border-accent flex items-center justify-center">
              <div className="w-2 h-2 rounded-full bg-accent" />
            </div>
            
            <div className="bg-surface/30 rounded-xl p-5 border border-border/50">
              <h4 className="text-lg font-bold text-white mb-4">Month {month.month}</h4>
              
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-4">
                <div>
                  <div className="text-xs text-muted uppercase">Users</div>
                  <div className="text-sm font-medium text-white">{month.users}</div>
                </div>
                <div>
                  <div className="text-xs text-muted uppercase">Revenue</div>
                  <div className="text-sm font-medium text-accent">{month.revenue}</div>
                </div>
                <div>
                  <div className="text-xs text-muted uppercase">Funding</div>
                  <div className="text-sm font-medium text-secondary">{month.funding}</div>
                </div>
              </div>

              <div className="space-y-3">
                {month.milestones.length > 0 && (
                  <div>
                    <div className="text-xs font-semibold text-accent mb-1 flex items-center gap-1"><span className="text-sm">🎯</span> Milestones</div>
                    <ul className="list-disc list-inside text-sm text-gray-300">
                      {month.milestones.map((m, idx) => <li key={idx}>{m}</li>)}
                    </ul>
                  </div>
                )}
                {month.challenges.length > 0 && (
                  <div>
                    <div className="text-xs font-semibold text-danger mb-1 flex items-center gap-1"><span className="text-sm">⚠️</span> Challenges</div>
                    <ul className="list-disc list-inside text-sm text-gray-300">
                      {month.challenges.map((c, idx) => <li key={idx}>{c}</li>)}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
