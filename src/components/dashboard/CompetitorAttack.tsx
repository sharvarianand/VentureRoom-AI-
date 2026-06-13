"use client";
import { motion } from "framer-motion";
import { CompetitorAttackResult } from "@/types";

interface Props {
  result: CompetitorAttackResult;
}

export default function CompetitorAttack({ result }: Props) {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass-card p-6 border-l-4 border-l-warning">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-lg bg-warning/20 flex items-center justify-center text-xl">⚔️</div>
        <div>
          <h3 className="text-lg font-semibold text-white">Competitor Attack Simulation</h3>
          <p className="text-xs text-muted">Analyzing defense against market giants</p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <div className="bg-surface/50 rounded-xl p-4 border border-border/50">
          <h4 className="text-xs font-semibold text-muted uppercase tracking-wider mb-2">Attacker</h4>
          <p className="text-lg text-white font-medium">{result.attacker}</p>
        </div>
        <div className="bg-surface/50 rounded-xl p-4 border border-border/50 flex flex-col items-center justify-center text-center">
          <h4 className="text-xs font-semibold text-muted uppercase tracking-wider mb-2">Survival Likelihood</h4>
          <div className="text-3xl font-bold" style={{ color: result.survivalLikelihood > 50 ? "#00E5A8" : "#F59E0B" }}>
            {result.survivalLikelihood}%
          </div>
        </div>
      </div>

      <div className="space-y-4 mb-6">
        <div>
          <h4 className="text-xs font-semibold text-muted uppercase tracking-wider mb-2">Expected Impact</h4>
          <p className="text-sm text-gray-300 leading-relaxed bg-surface/30 p-3 rounded-lg border border-border/30">
            {result.expectedImpact}
          </p>
        </div>
        <div>
          <h4 className="text-xs font-semibold text-muted uppercase tracking-wider mb-2">Est. Market Share Loss</h4>
          <p className="text-sm text-gray-300 leading-relaxed bg-surface/30 p-3 rounded-lg border border-border/30">
            {result.marketShareLoss}
          </p>
        </div>
      </div>

      <div>
        <h4 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
          <span className="text-warning">🛡️</span> Counter Strategies
        </h4>
        <ul className="space-y-2">
          {result.counterStrategies.map((strategy, i) => (
            <li key={i} className="flex items-start gap-3 bg-surface/30 p-3 rounded-lg border border-border/30">
              <span className="text-warning mt-0.5">✦</span>
              <span className="text-sm text-gray-300">{strategy}</span>
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}
