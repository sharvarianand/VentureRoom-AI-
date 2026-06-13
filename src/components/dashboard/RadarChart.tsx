"use client";
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from "recharts";
import { motion } from "framer-motion";

interface Props {
  scores: {
    market: number;
    competition: number;
    financials: number;
    execution: number;
    risk: number;
    pmf: number;
  };
}

export default function StartupRadarChart({ scores }: Props) {
  const data = [
    { subject: "Market", value: scores.market },
    { subject: "Competition", value: scores.competition },
    { subject: "Financials", value: scores.financials },
    { subject: "Execution", value: scores.execution },
    { subject: "Risk Mgmt", value: scores.risk },
    { subject: "PMF", value: scores.pmf },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="glass-card p-6"
    >
      <h3 className="text-lg font-semibold text-white mb-4">Startup Health Radar</h3>
      <div className="h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart data={data}>
            <PolarGrid stroke="rgba(255,255,255,0.1)" />
            <PolarAngleAxis dataKey="subject" tick={{ fill: "#9CA3AF", fontSize: 12 }} />
            <PolarRadiusAxis
              angle={30}
              domain={[0, 100]}
              tick={{ fill: "#6B7280", fontSize: 10 }}
              axisLine={false}
            />
            <Radar
              name="Score"
              dataKey="value"
              stroke="#00E5A8"
              fill="#00E5A8"
              fillOpacity={0.15}
              strokeWidth={2}
            />
          </RadarChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
}
