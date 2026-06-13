// ============================================================
// VentureRoom AI - Core Types
// ============================================================

export interface StartupInput {
  name: string;
  description: string;
  targetAudience: string;
  industry: string;
  businessModel: string;
  country: string;
  fundingStage: string;
  investmentAsked: string;
  equityOffered: string;
  websiteUrl?: string;
}

export type AgentId =
  | 'market'
  | 'competitor'
  | 'financial'
  | 'pmf'
  | 'risk'
  | 'skeptic'
  | 'vc';

export type AgentStatus = 'idle' | 'thinking' | 'analyzing' | 'complete' | 'error';

export interface AgentMeta {
  id: AgentId;
  name: string;
  title: string;
  icon: string;
  color: string;
  avatar?: string;
  description: string;
}

// Agent Output Types

export interface MarketAnalysis {
  marketScore: number;
  tam: string;
  sam: string;
  som: string;
  growthRate: string;
  trends: string[];
  opportunities: string[];
  threats: string[];
  summary: string;
}

export interface CompetitorAnalysis {
  competitionScore: number;
  directCompetitors: Competitor[];
  indirectCompetitors: Competitor[];
  differentiationAnalysis: string;
  competitiveMoat: string;
  summary: string;
}

export interface Competitor {
  name: string;
  description: string;
  strengths: string[];
  weaknesses: string[];
  marketShare?: string;
}

export interface FinancialAnalysis {
  financialScore: number;
  revenueModel: string;
  pricingStrategy: string;
  unitEconomics: string;
  cacEstimate: string;
  ltvEstimate: string;
  profitabilityTimeline: string;
  summary: string;
}

export interface PMFAnalysis {
  pmfScore: number;
  painSeverity: number;
  urgency: number;
  willingnessToPay: number;
  targetSegmentFit: string;
  adoptionBarriers: string[];
  summary: string;
}

export interface RiskAnalysis {
  riskScore: number;
  technicalRisks: RiskItem[];
  regulatoryRisks: RiskItem[];
  marketRisks: RiskItem[];
  operationalRisks: RiskItem[];
  overallRiskLevel: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  summary: string;
}

export interface RiskItem {
  risk: string;
  severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  mitigation: string;
}

export interface SkepticAnalysis {
  topFailureReasons: FailureReason[];
  criticalAssumptions: string[];
  blindSpots: string[];
  worstCaseScenario: string;
  summary: string;
}

export interface FailureReason {
  reason: string;
  probability: string;
  impact: string;
}

export interface VCAnalysis {
  investmentRecommendation: 'INVEST' | 'MAYBE' | 'REJECT';
  investabilityScore: number;
  founderStoryAssessment: string;
  defensibility: string;
  scalability: string;
  exitPotential: string;
  dealTermsSuggestion: string;
  summary: string;
}

// Debate Types

export interface DebateMessage {
  agentId: AgentId;
  agentName: string;
  message: string;
  timestamp: number;
}

// Committee Types

export interface CommitteeReport {
  executiveSummary: string;
  overallScore: number;
  scores: {
    market: number;
    competition: number;
    financials: number;
    execution: number;
    risk: number;
    pmf: number;
  };
  investmentDecision: 'STRONG_INVEST' | 'INVEST' | 'MAYBE' | 'PASS' | 'STRONG_PASS';
  keyStrengths: string[];
  keyWeaknesses: string[];
  fundingRecommendation: string;
  nextSteps: string[];
}

// Stress Test Types

export interface StressTestResult {
  scenario: string;
  survivalProbability: number;
  recoveryPlan: string[];
  impact: string;
  timeToRecover: string;
}

// Competitor Attack Types

export interface CompetitorAttackResult {
  attacker: string;
  expectedImpact: string;
  marketShareLoss: string;
  counterStrategies: string[];
  survivalLikelihood: number;
}

// Simulation Types

export interface SimulationMonth {
  month: number;
  users: string;
  revenue: string;
  funding: string;
  challenges: string[];
  milestones: string[];
}

export interface YearSimulation {
  months: SimulationMonth[];
  summary: string;
}

// Investor Persona Types

export type InvestorPersona =
  | 'silicon_valley_vc'
  | 'indian_vc'
  | 'angel_investor'
  | 'shark_tank';

export interface PersonaVerdict {
  persona: InvestorPersona;
  personaName: string;
  verdict: 'INVEST' | 'MAYBE' | 'REJECT';
  reasoning: string;
  offerTerms?: string;
  keyQuestion: string;
}

export interface SharkResponse {
  persona: string;
  personaName: string;
  verdict: 'OUT' | 'OFFER';
  reasoning: string;
  offer?: {
    amount: string;
    equity: string;
    conditions?: string;
  };
}

// Full Analysis State

export interface AnalysisState {
  startup: StartupInput;
  agentStatuses: Record<AgentId, AgentStatus>;
  agentResults: {
    market?: MarketAnalysis;
    competitor?: CompetitorAnalysis;
    financial?: FinancialAnalysis;
    pmf?: PMFAnalysis;
    risk?: RiskAnalysis;
    skeptic?: SkepticAnalysis;
    vc?: VCAnalysis;
  };
  debate?: DebateMessage[];
  committee?: CommitteeReport;
  stressTest?: StressTestResult;
  competitorAttack?: CompetitorAttackResult;
  yearSimulation?: YearSimulation;
  investorPersonas?: PersonaVerdict[];
  isAnalyzing: boolean;
  currentPhase: 'input' | 'analyzing' | 'debating' | 'committee' | 'complete';
}
