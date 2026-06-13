"use client";
import { motion } from "framer-motion";
import { StressTestResult } from "@/types";

interface Props {
  result: StressTestResult;
}

export default function StressTest({ result }: Props) {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass-card p-6 border-l-4 border-l-danger">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-lg bg-danger/20 flex items-center justify-center text-xl">🌋</div>
        <div>
          <h3 className="text-lg font-semibold text-white">Founder Stress Test</h3>
          <p className="text-xs text-muted">Simulating existential threat scenario</p>
        </div>
      </div>

      <div className="bg-surface/50 rounded-xl p-4 border border-border/50 mb-6">
        <h4 className="text-xs font-semibold text-muted uppercase tracking-wider mb-2">Scenario</h4>
        <p className="text-lg text-white font-medium">{result.scenario}</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mb-6">
        <div className="bg-surface/50 rounded-xl p-4 border border-border/50 flex flex-col items-center justify-center text-center">
          <h4 className="text-xs font-semibold text-muted uppercase tracking-wider mb-2">Survival Prob.</h4>
          <div className="text-3xl font-bold" style={{ color: result.survivalProbability > 50 ? "#00E5A8" : "#EF4444" }}>
            {result.survivalProbability}%
          </div>
        </div>
        <div className="md:col-span-2 bg-surface/50 rounded-xl p-4 border border-border/50">
          <h4 className="text-xs font-semibold text-muted uppercase tracking-wider mb-2">Expected Impact</h4>
          <p className="text-sm text-gray-300 leading-relaxed">{result.impact}</p>
          <div className="mt-3 text-xs text-muted">
            <span className="font-semibold">Est. Recovery Time:</span> {result.timeToRecover}
          </div>
        </div>
      </div>

      <div>
        <h4 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
          <span className="text-danger">⚡</span> Recovery Plan
        </h4>
        <ul className="space-y-2">
          {result.recoveryPlan.map((step, i) => (
            <li key={i} className="flex items-start gap-3 bg-surface/30 p-3 rounded-lg border border-border/30">
              <span className="flex-shrink-0 w-6 h-6 rounded-full bg-danger/10 text-danger flex items-center justify-center text-xs font-bold">
                {i + 1}
              </span>
              <span className="text-sm text-gray-300 mt-0.5">{step}</span>
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}
