import {
  MarketAnalysis, CompetitorAnalysis, FinancialAnalysis,
  PMFAnalysis, RiskAnalysis, SkepticAnalysis, VCAnalysis,
  DebateMessage, CommitteeReport, StressTestResult,
  CompetitorAttackResult, YearSimulation, PersonaVerdict,
} from "@/types";

export const mockMarket: MarketAnalysis = {
  marketScore: 92,
  tam: "$120 Billion globally by 2030 in emergency medical logistics",
  sam: "$18 Billion in developing regions with poor road infrastructure",
  som: "$1.2 Billion achievable in 5 years",
  growthRate: "35% CAGR",
  trends: [
    "Rapid adoption of autonomous UAVs for critical logistics",
    "Government subsidies for rural healthcare improvement",
    "Advancements in cold-chain drone payload technologies",
    "Regulatory easing for beyond visual line of sight (BVLOS) flights",
  ],
  opportunities: [
    "Saving lives by delivering anti-venom and blood within 15 minutes",
    "B2B contracts with national health ministries",
    "Expansion into disaster-relief operations",
  ],
  threats: [
    "Complex aviation regulatory approvals in some regions",
    "Weather dependency for drone operations",
    "Battery technology limitations on maximum range",
  ],
  summary: "AeroHeal addresses a highly emotional, deeply impactful market. Delivering life-saving medical supplies via drone in under 15 minutes represents a $120B TAM growing at 35% CAGR. This is a rare combination of massive financial upside and immense social good.",
};

export const mockCompetitor: CompetitorAnalysis = {
  competitionScore: 85,
  directCompetitors: [
    { name: "Zipline", description: "Market leader in drone delivery", strengths: ["Proven track record", "Strong government ties"], weaknesses: ["Fixed-wing requires complex catapults", "Expensive infrastructure"], marketShare: "40%" },
    { name: "Wing", description: "Alphabet subsidiary", strengths: ["Deep pockets", "Advanced software"], weaknesses: ["Focused mostly on consumer retail", "Not medical-specific"], marketShare: "10%" },
  ],
  indirectCompetitors: [
    { name: "Traditional Ambulances", description: "Ground-based emergency transport", strengths: ["Established infrastructure"], weaknesses: ["Slow in traffic", "Cannot reach remote areas"] },
    { name: "Helicopter EMS", description: "Air ambulance services", strengths: ["High payload, carries patients"], weaknesses: ["Exorbitantly expensive", "Requires helipads"] },
  ],
  differentiationAnalysis: "AeroHeal differentiates through its proprietary VTOL (Vertical Take-Off and Landing) technology that requires zero ground infrastructure, making it 80% cheaper to deploy than Zipline.",
  competitiveMoat: "Deep regulatory approvals, patented cold-chain payloads, and exclusive government contracts create an incredibly strong moat.",
  summary: "While Zipline is a formidable incumbent, AeroHeal's infrastructure-free VTOL approach fundamentally changes the unit economics of medical delivery, giving it a massive edge in developing nations.",
};

export const mockFinancial: FinancialAnalysis = {
  financialScore: 88,
  revenueModel: "B2B/B2G Hardware-as-a-Service (HaaS). Governments and hospital networks pay a $15,000 monthly subscription per hub, plus $10 per critical delivery.",
  pricingStrategy: "Value-based pricing. A single helicopter flight costs $5,000; AeroHeal costs $10. The ROI for healthcare systems is instant.",
  unitEconomics: "Drone manufacturing cost: $3,500. Expected lifespan: 3 years. Gross margin on delivery operations: 85%.",
  cacEstimate: "$45,000 blended B2G CAC, but average contract value is $1.2M annually.",
  ltvEstimate: "$4.5M estimated LTV based on 5-year government contract renewals.",
  profitabilityTimeline: "Expected to reach cash-flow positive in 18 months once the first 3 national networks are operational.",
  summary: "The unit economics are phenomenal. Once the R&D and regulatory hurdles are cleared, this operates as a high-margin logistics network with massive B2G lock-in.",
};

export const mockPMF: PMFAnalysis = {
  pmfScore: 95,
  painSeverity: 10,
  urgency: 10,
  willingnessToPay: 9,
  targetSegmentFit: "Perfect fit for Ministries of Health in developing nations and rural hospital networks. They face a literal life-or-death problem with zero existing affordable solutions.",
  adoptionBarriers: [
    "Aviation regulatory approvals",
    "Local community acceptance and education",
    "Integration with existing hospital dispatch systems",
  ],
  summary: "Unprecedented product-market fit. When the problem is 'people are dying because blood takes 4 hours by road', and your solution is 'we fly it there in 10 minutes', the urgency is 10/10.",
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
  investmentRecommendation: "INVEST",
  investabilityScore: 94,
  founderStoryAssessment: "The founding team combines ex-SpaceX aerospace engineers with seasoned global health experts. This is the exact DNA required to solve this massive logistical and regulatory challenge.",
  defensibility: "Incredibly high. The regulatory approvals, VTOL hardware patents, and multi-year government contracts create a moat that is almost impossible for software-only startups to breach.",
  scalability: "Highly scalable. Once a regional hub is established, adding more drones immediately multiplies revenue with near-zero marginal infrastructure cost.",
  exitPotential: "Decacorn ($10B+) potential. Exit pathways include IPO, or strategic acquisition by major logistics giants (Amazon, FedEx) or defense contractors.",
  dealTermsSuggestion: "Series A: $15M at $75M pre-money valuation. Give them the capital they need to secure the first 3 national contracts.",
  summary: "This is a category-defining startup. It combines exceptional financial upside with profound social impact. The team is stellar. This is a must-win deal for any top-tier VC.",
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
  { persona: "silicon_valley_vc", personaName: "Silicon Valley VC", verdict: "INVEST", reasoning: "This is a moonshot that's actually landing. The deep tech VTOL moat combined with B2G SaaS revenue is exactly the kind of category-defining play we look for. The hardware is hard, but your team has the pedigree.", offerTerms: "$10M at $60M pre-money, for 14.2% equity. Improvement Tip: Hire a dedicated regulatory lobbyist immediately to fast-track FAA/EASA approvals.", keyQuestion: "How do you defend against Amazon scaling their Prime Air fleet into healthcare?" },
  { persona: "indian_vc", personaName: "Indian VC", verdict: "INVEST", reasoning: "The unit economics for developing infrastructure are brilliant. India alone has thousands of rural clinics that are disconnected by bad roads. The social impact is undeniable and the math works perfectly.", offerTerms: "$4M at $40M pre-money, for 9% equity. Improvement Tip: Partner with local state governments first rather than fighting for national level approvals.", keyQuestion: "How does the VTOL hardware perform in extreme monsoon conditions?" },
  { persona: "angel_investor", personaName: "Angel Investor", verdict: "INVEST", reasoning: "This is why I invest in startups. You are literally saving lives. The mission is inspiring, and the fact that it makes great business sense is the cherry on top. I'm completely in.", offerTerms: "$500K convertible note with a $50M cap. Improvement Tip: Keep telling the stories of the patients you save, that's your strongest marketing asset.", keyQuestion: "What is the biggest bottleneck preventing you from launching your first 10 hubs today?" },
  { persona: "shark_tank", personaName: "Shark Tank Investor", verdict: "INVEST", reasoning: "I usually hate hardware, but your margins on the delivery subscription are software-level. You've solved the infrastructure problem that Zipline struggles with. This is a brilliant, scalable business that does good in the world.", offerTerms: "$2M for 5% equity, plus my connections in global logistics. Improvement Tip: License the VTOL technology to commercial delivery companies for a massive secondary revenue stream.", keyQuestion: "What happens if a drone crashes in a populated area?" },
];
