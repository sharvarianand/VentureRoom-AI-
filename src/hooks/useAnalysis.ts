"use client";
import { useState, useCallback } from "react";
import {
  AnalysisState, StartupInput, AgentId, AgentStatus,
  MarketAnalysis, CompetitorAnalysis, FinancialAnalysis,
  PMFAnalysis, RiskAnalysis, SkepticAnalysis, VCAnalysis,
  DebateMessage, CommitteeReport, StressTestResult,
  CompetitorAttackResult, YearSimulation, PersonaVerdict,
} from "@/types";
import { AGENTS, INVESTOR_PERSONAS } from "@/lib/constants";

const initialStatuses: Record<AgentId, AgentStatus> = {
  market: "idle", competitor: "idle", financial: "idle",
  pmf: "idle", risk: "idle", skeptic: "idle", vc: "idle",
};

export function useAnalysis() {
  const [state, setState] = useState<AnalysisState>({
    startup: { name: "", description: "", targetAudience: "", industry: "", businessModel: "", country: "", fundingStage: "", investmentAsked: "", equityOffered: "" },
    agentStatuses: { ...initialStatuses },
    agentResults: {},
    isAnalyzing: false,
    currentPhase: "input",
  });

  const updateAgentStatus = useCallback((id: AgentId, status: AgentStatus) => {
    setState(prev => ({
      ...prev,
      agentStatuses: { ...prev.agentStatuses, [id]: status },
    }));
  }, []);

  const callAgent = useCallback(async (startup: StartupInput, agentId: AgentId) => {
    updateAgentStatus(agentId, "thinking");
    await new Promise(r => setTimeout(r, 500 + Math.random() * 1000));
    updateAgentStatus(agentId, "analyzing");

    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ startup, agentId }),
      });
      const data = await res.json();
      if (data.result) {
        setState(prev => ({
          ...prev,
          agentResults: { ...prev.agentResults, [agentId]: data.result },
          agentStatuses: { ...prev.agentStatuses, [agentId]: "complete" },
        }));
        return data.result;
      }
    } catch {
      updateAgentStatus(agentId, "error");
    }
    return null;
  }, [updateAgentStatus]);

  const runAnalysis = useCallback(async (startup: StartupInput) => {
    setState(prev => ({
      ...prev,
      startup,
      isAnalyzing: true,
      currentPhase: "analyzing",
      agentStatuses: { ...initialStatuses },
      agentResults: {},
      debate: undefined,
      committee: undefined,
      stressTest: undefined,
      competitorAttack: undefined,
      yearSimulation: undefined,
      investorPersonas: undefined,
    }));

    // Phase 1: Run all agents in parallel
    const agentIds: AgentId[] = ["market", "competitor", "financial", "pmf", "risk", "skeptic", "vc"];
    const results = await Promise.all(agentIds.map(id => callAgent(startup, id)));

    const resultMap: Record<string, unknown> = {};
    agentIds.forEach((id, i) => { if (results[i]) resultMap[id] = results[i]; });

    // Phase 2: Debate
    setState(prev => ({ ...prev, currentPhase: "debating" }));

    try {
      const debateRes = await fetch("/api/debate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ startup, agentResults: JSON.stringify(resultMap) }),
      });
      const debateData = await debateRes.json();
      if (debateData.result?.messages) {
        setState(prev => ({ ...prev, debate: debateData.result.messages }));
      }
    } catch (e) { console.error("Debate error:", e); }

    // Phase 3: Committee
    setState(prev => ({ ...prev, currentPhase: "committee" }));

    try {
      const committeeRes = await fetch("/api/committee", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          startup,
          agentResults: JSON.stringify(resultMap),
          debateTranscript: JSON.stringify(state.debate || []),
        }),
      });
      const committeeData = await committeeRes.json();
      if (committeeData.result) {
        setState(prev => ({ ...prev, committee: committeeData.result }));
      }
    } catch (e) { console.error("Committee error:", e); }

    // Phase 4: Run additional analyses in parallel
    try {
      const [stressRes, attackRes, simRes] = await Promise.all([
        fetch("/api/analyze", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ startup, agentId: "stressTest", scenario: "Google launches a similar product tomorrow" }),
        }),
        fetch("/api/analyze", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ startup, agentId: "competitorAttack", attacker: "Microsoft" }),
        }),
        fetch("/api/analyze", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ startup, agentId: "yearSimulation" }),
        }),
      ]);

      const [stressData, attackData, simData] = await Promise.all([
        stressRes.json(), attackRes.json(), simRes.json(),
      ]);

      setState(prev => ({
        ...prev,
        stressTest: stressData.result as StressTestResult,
        competitorAttack: attackData.result as CompetitorAttackResult,
        yearSimulation: simData.result as YearSimulation,
      }));
    } catch (e) { console.error("Additional analysis error:", e); }

    // Phase 5: Investor personas
    try {
      const personaResults = await Promise.all(
        INVESTOR_PERSONAS.map(async (p) => {
          const res = await fetch("/api/analyze", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ startup, agentId: "persona", personaId: p.id }),
          });
          const data = await res.json();
          return data.result as PersonaVerdict;
        })
      );
      setState(prev => ({ ...prev, investorPersonas: personaResults }));
    } catch (e) { console.error("Persona error:", e); }

    setState(prev => ({ ...prev, isAnalyzing: false, currentPhase: "complete" }));
  }, [callAgent, state.debate]);

  return { state, runAnalysis };
}
