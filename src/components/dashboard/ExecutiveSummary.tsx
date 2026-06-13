"use client";
import { motion } from "framer-motion";
import { CommitteeReport } from "@/types";
import ScoreRing from "./ScoreRing";

interface Props {
  report: CommitteeReport;
}

const decisionConfig: Record<string, { color: string; bg: string; label: string }> = {
  STRONG_INVEST: { color: "#00E5A8", bg: "rgba(0,229,168,0.15)", label: "STRONG INVEST" },
  INVEST: { color: "#00E5A8", bg: "rgba(0,229,168,0.1)", label: "INVEST" },
  MAYBE: { color: "#F59E0B", bg: "rgba(245,158,11,0.1)", label: "CONDITIONAL" },
  PASS: { color: "#EF4444", bg: "rgba(239,68,68,0.1)", label: "PASS" },
  STRONG_PASS: { color: "#EF4444", bg: "rgba(239,68,68,0.15)", label: "STRONG PASS" },
};

export default function ExecutiveSummary({ report }: Props) {
  const decision = decisionConfig[report.investmentDecision] || decisionConfig.MAYBE;

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      {/* Decision Banner */}
      <div className="glass-card p-6 text-center" style={{ borderColor: decision.color + "40" }}>
        <div className="text-sm text-muted mb-2 uppercase tracking-wider">Investment Committee Decision</div>
        <div
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-2xl font-bold mb-4"
          style={{ backgroundColor: decision.bg, color: decision.color }}
        >
          {report.investmentDecision === "STRONG_INVEST" || report.investmentDecision === "INVEST" ? "✅" : report.investmentDecision === "MAYBE" ? "⚠️" : "❌"}
          {decision.label}
        </div>
        <p className="text-gray-300 max-w-2xl mx-auto leading-relaxed">{report.executiveSummary}</p>
      </div>

      {/* Overall Score + Category Scores */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="glass-card p-6 flex flex-col items-center justify-center">
          <h3 className="text-lg font-semibold text-white mb-4">Overall Score</h3>
          <ScoreRing score={report.overallScore} label="Startup Health" size={160} />
        </div>

        <div className="glass-card p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Category Scores</h3>
          <div className="grid grid-cols-3 gap-4">
            <ScoreRing score={report.scores.market} label="Market" size={90} />
            <ScoreRing score={report.scores.competition} label="Competition" size={90} />
            <ScoreRing score={report.scores.financials} label="Financials" size={90} />
            <ScoreRing score={report.scores.execution} label="Execution" size={90} />
            <ScoreRing score={report.scores.risk} label="Risk" size={90} />
            <ScoreRing score={report.scores.pmf} label="PMF" size={90} />
          </div>
        </div>
      </div>

      {/* Strengths & Weaknesses */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="glass-card p-6">
          <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
            <span className="text-accent">●</span> Key Strengths
          </h3>
          <ul className="space-y-2">
            {report.keyStrengths.map((s, i) => (
              <motion.li key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }} className="flex items-start gap-2 text-sm text-gray-300">
                <span className="text-accent mt-0.5">✓</span>{s}
              </motion.li>
            ))}
          </ul>
        </div>

        <div className="glass-card p-6">
          <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
            <span className="text-danger">●</span> Key Weaknesses
          </h3>
          <ul className="space-y-2">
            {report.keyWeaknesses.map((w, i) => (
              <motion.li key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }} className="flex items-start gap-2 text-sm text-gray-300">
                <span className="text-danger mt-0.5">✗</span>{w}
              </motion.li>
            ))}
          </ul>
        </div>
      </div>

      {/* Funding & Next Steps */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="glass-card p-6">
          <h3 className="text-lg font-semibold text-white mb-3">💰 Funding Recommendation</h3>
          <p className="text-sm text-gray-300 leading-relaxed">{report.fundingRecommendation}</p>
        </div>

        <div className="glass-card p-6">
          <h3 className="text-lg font-semibold text-white mb-3">📋 Next Steps</h3>
          <ol className="space-y-2">
            {report.nextSteps.map((step, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-gray-300">
                <span className="text-secondary font-bold">{i + 1}.</span>{step}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </motion.div>
  );
}
