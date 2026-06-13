import { StartupInput } from "@/types";

function ctx(s: StartupInput): string {
  return `Startup: ${s.name}\nDescription: ${s.description}\nAudience: ${s.targetAudience}\nIndustry: ${s.industry}\nModel: ${s.businessModel}\nCountry: ${s.country}\nStage: ${s.fundingStage}${s.websiteUrl ? `\nURL: ${s.websiteUrl}` : ""}`;
}

export function marketAgentPrompt(s: StartupInput): string {
  return `You are a senior market research analyst at a top VC firm. Analyze this startup:\n\n${ctx(s)}\n\nReturn ONLY valid JSON:\n{"marketScore":<0-100>,"tam":"<TAM $>","sam":"<SAM $>","som":"<SOM $>","growthRate":"<% annual>","trends":["t1","t2","t3","t4"],"opportunities":["o1","o2","o3"],"threats":["t1","t2","t3"],"summary":"<2-3 sentences>"}`;
}

export function competitorAgentPrompt(s: StartupInput): string {
  return `You are a competitive intelligence analyst. Map the competitive landscape:\n\n${ctx(s)}\n\nReturn ONLY valid JSON:\n{"competitionScore":<0-100>,"directCompetitors":[{"name":"<>","description":"<>","strengths":["s1","s2"],"weaknesses":["w1","w2"],"marketShare":"<>"}],"indirectCompetitors":[{"name":"<>","description":"<>","strengths":["s1"],"weaknesses":["w1"]}],"differentiationAnalysis":"<>","competitiveMoat":"<>","summary":"<2-3 sentences>"}`;
}

export function financialAgentPrompt(s: StartupInput): string {
  return `You are a senior financial analyst at a VC firm. Evaluate financial viability:\n\n${ctx(s)}\n\nReturn ONLY valid JSON:\n{"financialScore":<0-100>,"revenueModel":"<>","pricingStrategy":"<>","unitEconomics":"<>","cacEstimate":"<>","ltvEstimate":"<>","profitabilityTimeline":"<>","summary":"<2-3 sentences>"}`;
}

export function pmfAgentPrompt(s: StartupInput): string {
  return `You are a product-market fit expert. Assess PMF potential:\n\n${ctx(s)}\n\nReturn ONLY valid JSON:\n{"pmfScore":<0-100>,"painSeverity":<1-10>,"urgency":<1-10>,"willingnessToPay":<1-10>,"targetSegmentFit":"<>","adoptionBarriers":["b1","b2","b3"],"summary":"<2-3 sentences>"}`;
}

export function riskAgentPrompt(s: StartupInput): string {
  return `You are a risk assessment specialist. Identify all risks:\n\n${ctx(s)}\n\nReturn ONLY valid JSON:\n{"riskScore":<0-100 higher=lower risk>,"technicalRisks":[{"risk":"<>","severity":"LOW|MEDIUM|HIGH|CRITICAL","mitigation":"<>"}],"regulatoryRisks":[{"risk":"<>","severity":"LOW|MEDIUM|HIGH|CRITICAL","mitigation":"<>"}],"marketRisks":[{"risk":"<>","severity":"LOW|MEDIUM|HIGH|CRITICAL","mitigation":"<>"}],"operationalRisks":[{"risk":"<>","severity":"LOW|MEDIUM|HIGH|CRITICAL","mitigation":"<>"}],"overallRiskLevel":"LOW|MEDIUM|HIGH|CRITICAL","summary":"<2-3 sentences>"}`;
}

export function skepticAgentPrompt(s: StartupInput): string {
  return `You are a ruthless devil's advocate investor. ATTACK this startup, find every flaw:\n\n${ctx(s)}\n\nReturn ONLY valid JSON:\n{"topFailureReasons":[{"reason":"<>","probability":"HIGH|MEDIUM|LOW","impact":"<>"}],"criticalAssumptions":["a1","a2","a3"],"blindSpots":["b1","b2"],"worstCaseScenario":"<>","summary":"<2-3 sentences>"}`;
}

export function vcAgentPrompt(s: StartupInput): string {
  return `You are a senior partner at Sequoia Capital. Would you invest?\n\n${ctx(s)}\n\nReturn ONLY valid JSON:\n{"investmentRecommendation":"INVEST|MAYBE|REJECT","investabilityScore":<0-100>,"founderStoryAssessment":"<>","defensibility":"<>","scalability":"<>","exitPotential":"<>","dealTermsSuggestion":"<>","summary":"<2-3 sentences>"}`;
}

export function debatePrompt(s: StartupInput, agentResults: string): string {
  return `Moderate a debate between investment committee agents. Generate 8-10 sharp exchanges.\n\nSTARTUP:\n${ctx(s)}\n\nANALYSES:\n${agentResults}\n\nReturn ONLY JSON:\n{"messages":[{"agentId":"market|competitor|financial|pmf|risk|skeptic|vc","agentName":"<Name>","message":"<quote>"}]}`;
}

export function committeePrompt(s: StartupInput, agentResults: string, debate: string): string {
  return `You are Investment Committee Chairman. Generate final report.\n\nSTARTUP:\n${ctx(s)}\n\nANALYSES:\n${agentResults}\n\nDEBATE:\n${debate}\n\nReturn ONLY JSON:\n{"executiveSummary":"<3-4 sentences>","overallScore":<0-100>,"scores":{"market":<0-100>,"competition":<0-100>,"financials":<0-100>,"execution":<0-100>,"risk":<0-100>,"pmf":<0-100>},"investmentDecision":"STRONG_INVEST|INVEST|MAYBE|PASS|STRONG_PASS","keyStrengths":["s1","s2","s3"],"keyWeaknesses":["w1","w2","w3"],"fundingRecommendation":"<>","nextSteps":["n1","n2","n3"]}`;
}

export function stressTestPrompt(s: StartupInput, scenario: string): string {
  return `Analyze startup survival under threat.\n\nSTARTUP:\n${ctx(s)}\n\nSCENARIO: ${scenario}\n\nReturn ONLY JSON:\n{"scenario":"${scenario}","survivalProbability":<0-100>,"recoveryPlan":["s1","s2","s3","s4"],"impact":"<>","timeToRecover":"<>"}`;
}

export function competitorAttackPrompt(s: StartupInput, attacker: string): string {
  return `Analyze competitive attack impact.\n\nSTARTUP:\n${ctx(s)}\n\nATTACKER: ${attacker}\n\nReturn ONLY JSON:\n{"attacker":"${attacker}","expectedImpact":"<>","marketShareLoss":"<>","counterStrategies":["c1","c2","c3","c4"],"survivalLikelihood":<0-100>}`;
}

export function yearSimulationPrompt(s: StartupInput): string {
  return `Simulate first year of operations.\n\n${ctx(s)}\n\nReturn ONLY JSON:\n{"months":[{"month":1,"users":"<>","revenue":"<>","funding":"<>","challenges":["c1","c2"],"milestones":["m1"]},{"month":3,"users":"<>","revenue":"<>","funding":"<>","challenges":["c1"],"milestones":["m1","m2"]},{"month":6,"users":"<>","revenue":"<>","funding":"<>","challenges":["c1"],"milestones":["m1","m2"]},{"month":12,"users":"<>","revenue":"<>","funding":"<>","challenges":["c1"],"milestones":["m1","m2"]}],"summary":"<>"}`;
}

export function investorPersonaPrompt(s: StartupInput, name: string, desc: string): string {
  return `You are ${name}. ${desc}. Evaluate this startup in character.\n\n${ctx(s)}\n\nReturn ONLY JSON:\n{"persona":"${name}","personaName":"${name}","verdict":"INVEST|MAYBE|REJECT","reasoning":"<2-3 sentences in character>","offerTerms":"<terms or why passing>","keyQuestion":"<critical question for founder>"}`;
}
