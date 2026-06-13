import { NextRequest, NextResponse } from "next/server";
import { callGemini, parseJSON, isApiAvailable } from "@/lib/gemini";
import {
  marketAgentPrompt, competitorAgentPrompt, financialAgentPrompt,
  pmfAgentPrompt, riskAgentPrompt, skepticAgentPrompt, vcAgentPrompt,
  stressTestPrompt, competitorAttackPrompt, yearSimulationPrompt,
  investorPersonaPrompt,
} from "@/agents/prompts";
import {
  mockMarket, mockCompetitor, mockFinancial, mockPMF,
  mockRisk, mockSkeptic, mockVC, mockStressTest,
  mockCompetitorAttack, mockYearSimulation, mockPersonas,
} from "@/data/mockData";
import { StartupInput } from "@/types";
import { INVESTOR_PERSONAS } from "@/lib/constants";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { startup, agentId, scenario, attacker, personaId } = body as {
      startup: StartupInput;
      agentId?: string;
      scenario?: string;
      attacker?: string;
      personaId?: string;
    };

    if (!isApiAvailable()) {
      // Return mock data
      const mockMap: Record<string, unknown> = {
        market: mockMarket,
        competitor: mockCompetitor,
        financial: mockFinancial,
        pmf: mockPMF,
        risk: mockRisk,
        skeptic: mockSkeptic,
        vc: mockVC,
        stressTest: mockStressTest,
        competitorAttack: mockCompetitorAttack,
        yearSimulation: mockYearSimulation,
        personas: mockPersonas,
      };

      if (personaId) {
        const persona = mockPersonas.find(p => p.persona === personaId);
        return NextResponse.json({ result: persona || mockPersonas[0], mock: true });
      }

      const key = agentId || "market";
      // Simulate delay
      await new Promise(r => setTimeout(r, 1500 + Math.random() * 2000));
      return NextResponse.json({ result: mockMap[key], mock: true });
    }

    // Real Gemini API calls
    let prompt: string;
    switch (agentId) {
      case "market": prompt = marketAgentPrompt(startup); break;
      case "competitor": prompt = competitorAgentPrompt(startup); break;
      case "financial": prompt = financialAgentPrompt(startup); break;
      case "pmf": prompt = pmfAgentPrompt(startup); break;
      case "risk": prompt = riskAgentPrompt(startup); break;
      case "skeptic": prompt = skepticAgentPrompt(startup); break;
      case "vc": prompt = vcAgentPrompt(startup); break;
      case "stressTest": prompt = stressTestPrompt(startup, scenario || "Google launches a similar product"); break;
      case "competitorAttack": prompt = competitorAttackPrompt(startup, attacker || "Microsoft"); break;
      case "yearSimulation": prompt = yearSimulationPrompt(startup); break;
      case "persona": {
        const p = INVESTOR_PERSONAS.find(ip => ip.id === personaId);
        prompt = investorPersonaPrompt(startup, p?.name || "VC", p?.description || "investor");
        break;
      }
      default: prompt = marketAgentPrompt(startup);
    }

    const response = await callGemini(prompt);
    if (!response) {
      // Fallback to mock
      const mockMap: Record<string, unknown> = {
        market: mockMarket, competitor: mockCompetitor, financial: mockFinancial,
        pmf: mockPMF, risk: mockRisk, skeptic: mockSkeptic, vc: mockVC,
        stressTest: mockStressTest, competitorAttack: mockCompetitorAttack,
        yearSimulation: mockYearSimulation, persona: mockPersonas[0],
      };
      return NextResponse.json({ result: mockMap[agentId || "market"], mock: true });
    }

    const parsed = parseJSON(response);
    if (!parsed) {
      return NextResponse.json({ error: "Failed to parse AI response" }, { status: 500 });
    }

    return NextResponse.json({ result: parsed, mock: false });
  } catch (error) {
    console.error("Analyze API error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
