import {
  MarketAnalysis, CompetitorAnalysis, FinancialAnalysis,
  PMFAnalysis, RiskAnalysis, SkepticAnalysis, VCAnalysis,
  DebateMessage, CommitteeReport, StressTestResult,
  CompetitorAttackResult, YearSimulation, PersonaVerdict,
} from "@/types";

export const mockMarket: MarketAnalysis = {
  marketScore: 78,
  tam: "$340 Billion globally by 2028",
  sam: "$45 Billion in target regions",
  som: "$2.5 Billion achievable in 5 years",
  growthRate: "24.5% CAGR",
  trends: [
    "AI-first enterprise solutions gaining traction",
    "Remote work driving demand for productivity tools",
    "Consolidation of fragmented markets",
    "Shift from on-premise to cloud-native solutions",
  ],
  opportunities: [
    "Underserved mid-market segment with high willingness to pay",
    "Strategic partnerships with established enterprise players",
    "International expansion into emerging markets",
  ],
  threats: [
    "Big tech companies expanding into adjacent markets",
    "Economic downturn reducing enterprise software budgets",
    "Regulatory changes in data privacy and AI governance",
  ],
  summary: "The target market shows strong fundamentals with a $340B TAM growing at 24.5% CAGR. The mid-market segment presents a particularly compelling opportunity with limited competition and high switching costs.",
};

export const mockCompetitor: CompetitorAnalysis = {
  competitionScore: 62,
  directCompetitors: [
    { name: "CompetitorAlpha", description: "Market leader with 35% share", strengths: ["Brand recognition", "Large sales team"], weaknesses: ["Legacy technology", "Slow innovation"], marketShare: "35%" },
    { name: "BetaTech", description: "Well-funded Series C startup", strengths: ["Modern UX", "Strong engineering"], weaknesses: ["Limited market presence", "High burn rate"], marketShare: "12%" },
    { name: "GammaAI", description: "AI-native challenger", strengths: ["Cutting-edge AI", "Developer community"], weaknesses: ["Enterprise readiness", "Limited integrations"], marketShare: "8%" },
  ],
  indirectCompetitors: [
    { name: "Generic SaaS Tools", description: "Horizontal platforms offering partial solutions", strengths: ["Large user base"], weaknesses: ["Not purpose-built"] },
    { name: "In-house Solutions", description: "Custom-built by enterprise teams", strengths: ["Tailored to needs"], weaknesses: ["Expensive to maintain"] },
  ],
  differentiationAnalysis: "The startup differentiates through AI-native architecture and vertical specialization, offering 10x faster time-to-value compared to horizontal competitors.",
  competitiveMoat: "Network effects from data flywheel, vertical integration, and switching costs create a moderate but growing competitive moat.",
  summary: "The competitive landscape is moderately intense with one dominant player and several well-funded challengers. The startup's AI-first approach and vertical focus provide meaningful differentiation.",
};

export const mockFinancial: FinancialAnalysis = {
  financialScore: 71,
  revenueModel: "SaaS subscription with tiered pricing. Enterprise tier at $500/seat/month, Growth tier at $150/seat/month, Starter at $49/seat/month.",
  pricingStrategy: "Value-based pricing anchored to competitor alternatives with a 30% discount at entry. Land-and-expand strategy with usage-based upsells.",
  unitEconomics: "Estimated gross margin of 78%. Target LTV:CAC ratio of 4:1 within 18 months of optimization.",
  cacEstimate: "$2,800 blended CAC with $1,200 for SMB and $8,500 for Enterprise through direct sales.",
  ltvEstimate: "$18,000 estimated LTV based on 28-month average lifetime and $640 average MRR per account.",
  profitabilityTimeline: "Expected to reach cash-flow positive in 24-30 months with current growth trajectory and unit economics.",
  summary: "Financial model shows promising unit economics with a viable path to profitability within 24-30 months. The LTV:CAC ratio of 4:1 is strong for the industry segment.",
};

export const mockPMF: PMFAnalysis = {
  pmfScore: 74,
  painSeverity: 8,
  urgency: 7,
  willingnessToPay: 7,
  targetSegmentFit: "Strong fit with mid-market companies (100-1000 employees) experiencing rapid growth and digital transformation. These organizations have the budget but lack the internal expertise.",
  adoptionBarriers: [
    "Integration complexity with existing enterprise systems",
    "Change management resistance from established workflows",
    "Security and compliance concerns in regulated industries",
  ],
  summary: "Strong product-market fit signals with high pain severity (8/10) and solid willingness to pay (7/10). The mid-market segment shows the strongest alignment with the solution's value proposition.",
};

export const mockRisk: RiskAnalysis = {
  riskScore: 58,
  technicalRisks: [
    { risk: "AI model accuracy and reliability at scale", severity: "MEDIUM", mitigation: "Implement rigorous testing, human-in-the-loop validation, and continuous model monitoring" },
    { risk: "Data pipeline complexity and latency", severity: "HIGH", mitigation: "Invest in robust data infrastructure and employ experienced data engineers" },
  ],
  regulatoryRisks: [
    { risk: "Evolving AI governance regulations (EU AI Act)", severity: "MEDIUM", mitigation: "Proactive compliance program and legal advisory board" },
    { risk: "Data privacy requirements across jurisdictions", severity: "HIGH", mitigation: "Privacy-by-design architecture and regional data residency" },
  ],
  marketRisks: [
    { risk: "Market timing - enterprise AI adoption curve uncertainty", severity: "MEDIUM", mitigation: "Hybrid approach supporting both AI and traditional workflows" },
    { risk: "Dependency on third-party AI infrastructure", severity: "LOW", mitigation: "Multi-provider strategy and on-premise deployment option" },
  ],
  operationalRisks: [
    { risk: "Talent acquisition in competitive AI job market", severity: "HIGH", mitigation: "Competitive compensation, equity incentives, and remote-first culture" },
    { risk: "Scaling customer support with growth", severity: "MEDIUM", mitigation: "Self-serve resources, community-led support, and automated troubleshooting" },
  ],
  overallRiskLevel: "MEDIUM",
  summary: "The startup faces moderate overall risk, with the highest concerns around data pipeline complexity and talent acquisition. Regulatory risk from AI governance is manageable with proactive compliance.",
};

export const mockSkeptic: SkepticAnalysis = {
  topFailureReasons: [
    { reason: "Inability to achieve enterprise sales velocity needed for unit economics", probability: "HIGH", impact: "Revenue growth stalls, requiring additional funding rounds at lower valuations" },
    { reason: "AI accuracy failures leading to customer churn in critical workflows", probability: "MEDIUM", impact: "Brand damage and negative word-of-mouth in tight-knit industry communities" },
    { reason: "Big tech player launches competing product with distribution advantage", probability: "MEDIUM", impact: "Market share compression and forced pivot to niche segments" },
    { reason: "Regulatory changes requiring fundamental architecture redesign", probability: "LOW", impact: "6-12 month development setback and compliance costs" },
    { reason: "Key talent attrition to well-funded competitors", probability: "HIGH", impact: "Product development velocity drops, creating competitive vulnerability" },
  ],
  criticalAssumptions: [
    "Enterprises will adopt AI-first workflows within the projected timeline",
    "Unit economics will improve with scale rather than deteriorate",
    "The founding team can transition from product-led to enterprise sales motion",
  ],
  blindSpots: [
    "Underestimating the complexity of enterprise procurement cycles",
    "Overreliance on AI capabilities without adequate fallback mechanisms",
  ],
  worstCaseScenario: "A major tech company launches a competing product with a free tier, regulatory changes force an expensive architecture redesign, and key engineers leave for competitors — leading to a death spiral of declining competitiveness, rising costs, and investor fatigue within 18 months.",
  summary: "The biggest risks center on enterprise sales execution and talent retention. The startup's success hinges on assumptions about AI adoption timelines that may prove overly optimistic.",
};

export const mockVC: VCAnalysis = {
  investmentRecommendation: "MAYBE",
  investabilityScore: 68,
  founderStoryAssessment: "The founding team has relevant domain expertise and prior startup experience. However, the team lacks a seasoned enterprise sales leader, which is critical for the go-to-market strategy.",
  defensibility: "Moderate defensibility through data network effects and vertical specialization. The competitive moat is still forming and needs 12-18 months of execution to become significant.",
  scalability: "Strong scalability potential if enterprise sales motion is validated. The SaaS model inherently supports expansion, and the AI-native architecture enables efficient scaling.",
  exitPotential: "Multiple exit pathways including strategic acquisition by enterprise software incumbents or public market IPO at $1B+ valuation if execution meets projections.",
  dealTermsSuggestion: "Series A: $8-12M at $40-50M pre-money valuation. Milestone-based funding with emphasis on proving enterprise PMF within 12 months.",
  summary: "Conditionally investable. The market opportunity is compelling and the product approach is differentiated, but the team needs to demonstrate enterprise sales traction before a full commitment.",
};

export const mockDebate: DebateMessage[] = [
  { agentId: "market", agentName: "Market Research Agent", message: "The TAM of $340 billion with 24.5% CAGR makes this one of the most attractive market opportunities we've seen this quarter. The timing aligns perfectly with enterprise AI adoption trends.", timestamp: 1 },
  { agentId: "skeptic", agentName: "Skeptic Agent", message: "Let's pump the brakes. TAM numbers mean nothing if they can't capture even 0.1% of it. The real question is: can this team actually sell to enterprises?", timestamp: 2 },
  { agentId: "financial", agentName: "Financial Analyst Agent", message: "The unit economics are actually quite promising. A 4:1 LTV:CAC ratio is above industry median. If they hit their pricing targets, the path to profitability is credible.", timestamp: 3 },
  { agentId: "risk", agentName: "Risk Assessment Agent", message: "I'm concerned about regulatory headwinds. The EU AI Act could fundamentally change their compliance costs, and they haven't factored this into their financial projections.", timestamp: 4 },
  { agentId: "pmf", agentName: "Product-Market Fit Agent", message: "The pain severity score of 8/10 is significant. When customers feel this level of pain, they actively seek solutions. The willingness to pay at 7/10 confirms this isn't a vitamin — it's a painkiller.", timestamp: 5 },
  { agentId: "competitor", agentName: "Competitor Intelligence Agent", message: "CompetitorAlpha controls 35% of the market but is sitting on legacy tech. There's a classic disruption window here. The question is whether this startup can move fast enough before CompetitorAlpha modernizes.", timestamp: 6 },
  { agentId: "skeptic", agentName: "Skeptic Agent", message: "You're all ignoring the elephant in the room — what happens when Google or Microsoft enters this space? They have unlimited distribution and can offer this for free.", timestamp: 7 },
  { agentId: "vc", agentName: "VC Investor Agent", message: "Valid concern, but big tech rarely succeeds in vertical markets. They optimize for breadth, not depth. If this team executes on vertical specialization, they'll have a defensible wedge.", timestamp: 8 },
  { agentId: "financial", agentName: "Financial Analyst Agent", message: "I want to flag that the $2,800 blended CAC assumes efficient marketing channels. In enterprise, CAC often increases before it decreases. They need a realistic ramp model.", timestamp: 9 },
  { agentId: "vc", agentName: "VC Investor Agent", message: "My recommendation: conditional investment. Fund them to prove enterprise PMF with 3-5 lighthouse customers. If they hit that milestone, we double down at Series A.", timestamp: 10 },
];

export const mockCommittee: CommitteeReport = {
  executiveSummary: "VentureRoom AI presents a compelling market opportunity in a rapidly growing sector with strong TAM and favorable trends. The team demonstrates solid domain expertise, though enterprise sales execution remains the critical risk. Unit economics are promising but unproven at scale. The committee recommends a conditional investment with clear milestones.",
  overallScore: 72,
  scores: { market: 78, competition: 62, financials: 71, execution: 65, risk: 58, pmf: 74 },
  investmentDecision: "MAYBE",
  keyStrengths: ["Large and growing addressable market", "Strong product-market fit signals", "Promising unit economics framework"],
  keyWeaknesses: ["Unproven enterprise sales capability", "Moderate competitive moat", "Regulatory uncertainty in AI governance"],
  fundingRecommendation: "Seed+ round of $3-5M to prove enterprise PMF with 5 lighthouse customers within 12 months. Follow-on Series A of $10-15M upon achieving milestones.",
  nextSteps: ["Validate enterprise sales motion with 3-5 design partners", "Hire VP of Sales with enterprise SaaS experience", "Establish compliance framework for EU AI Act readiness"],
};

export const mockStressTest: StressTestResult = {
  scenario: "Google launches a similar product tomorrow",
  survivalProbability: 45,
  recoveryPlan: ["Double down on vertical specialization and industry-specific features", "Accelerate enterprise customer lock-in through deep integrations", "Pivot messaging to emphasize data privacy and on-premise deployment", "Build strategic partnerships with Google competitors (Microsoft, Amazon)"],
  impact: "Severe short-term impact on pipeline and fundraising. Expected 30-40% reduction in new customer acquisition rate for 6-12 months.",
  timeToRecover: "12-18 months to stabilize, 24 months to resume growth trajectory",
};

export const mockCompetitorAttack: CompetitorAttackResult = {
  attacker: "Microsoft",
  expectedImpact: "Significant market disruption as Microsoft bundles competing features into existing enterprise suite. SMB segment most vulnerable; enterprise segment partially protected by switching costs.",
  marketShareLoss: "Estimated 15-25% reduction in addressable market within 18 months",
  counterStrategies: ["Accelerate feature development in areas where Microsoft is weakest", "Target industries where Microsoft has low penetration", "Build migration tools to attract Microsoft-fatigued customers", "Position as the specialist alternative to generalist solutions"],
  survivalLikelihood: 55,
};

export const mockYearSimulation: YearSimulation = {
  months: [
    { month: 1, users: "50 beta users", revenue: "$0 (free beta)", funding: "Pre-seed runway", challenges: ["Product stability issues", "Onboarding friction"], milestones: ["Beta launch with 3 design partners"] },
    { month: 3, users: "200 users (30 paying)", revenue: "$12,000 MRR", funding: "Seed round closing", challenges: ["Feature requests overwhelming roadmap", "First enterprise prospect needs SOC2"], milestones: ["First paying customer", "Seed round of $2.5M closed"] },
    { month: 6, users: "800 users (150 paying)", revenue: "$65,000 MRR", funding: "18 months runway", challenges: ["Scaling infrastructure costs", "Need to hire 5 engineers"], milestones: ["SOC2 Type I completed", "Enterprise tier launched", "$50K+ MRR milestone"] },
    { month: 12, users: "2,500 users (500 paying)", revenue: "$180,000 MRR", funding: "Series A discussions", challenges: ["International expansion complexity", "Competitor response intensifying"], milestones: ["$2M ARR run rate", "Series A term sheet received", "Team grown to 25 employees"] },
  ],
  summary: "Realistic trajectory shows steady growth from beta to $2M ARR within 12 months. Key inflection points at month 3 (seed funding) and month 6 (enterprise readiness). Execution risk remains the primary variable.",
};

export const mockPersonas: PersonaVerdict[] = [
  { persona: "silicon_valley_vc", personaName: "Silicon Valley VC", verdict: "MAYBE", reasoning: "Interesting space, but I need to see 3x MoM growth before committing. The TAM is there, the team has potential, but I've seen 50 companies attack this space and most failed at enterprise sales.", offerTerms: "$5M at $30M pre-money, 20% equity with full ratchet anti-dilution", keyQuestion: "What's your unfair advantage that will let you win against the next 10 startups in this space?" },
  { persona: "indian_vc", personaName: "Indian VC", verdict: "INVEST", reasoning: "Strong unit economics and a clear path to profitability. The India market alone could sustain this business. Capital efficient approach and the team understands frugal innovation.", offerTerms: "$2M at $15M pre-money, 15% equity with standard terms", keyQuestion: "Can you achieve positive unit economics in the Indian market within 12 months?" },
  { persona: "angel_investor", personaName: "Angel Investor", verdict: "INVEST", reasoning: "I love backing passionate founders tackling real problems. The pain point is validated and the early traction is encouraging. At this stage, I'm betting on the team more than the metrics.", offerTerms: "$250K convertible note with $8M cap, 20% discount", keyQuestion: "Tell me about a time you failed and what you learned from it?" },
  { persona: "shark_tank", personaName: "Shark Tank Investor", verdict: "MAYBE", reasoning: "I like the business model but the customer acquisition costs concern me. You're spending $2,800 to acquire a customer — I need to see that come down significantly. What's your revenue right now?", offerTerms: "$500K for 8% equity, with advisory services included", keyQuestion: "What are your actual sales numbers for the last 90 days?" },
];
