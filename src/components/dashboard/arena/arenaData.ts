import { PersonaVerdict } from "@/types";

export interface SharkProfile {
  id: string;
  name: string;
  type: string;
  avatarUrl: string;
  investmentStyle: string;
  budget: string;
  favoriteIndustries: string[];
  keyQuestion: string;
  verdict: 'INVEST' | 'MAYBE' | 'REJECT';
  reasoning: string;
  gender: 'male' | 'female';
}

const SHARK_TEMPLATES = [
  { type: "The Tech Shark", avatarUrl: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=256&h=256&auto=format&fit=crop", style: "Deep Tech & AI defensibility", budget: "₹10Cr - ₹50Cr", industries: ["AI", "SaaS", "DeepTech"], gender: "male" as const },
  { type: "The Finance Shark", avatarUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=256&h=256&auto=format&fit=crop", style: "Unit economics & profitability", budget: "₹5Cr - ₹20Cr", industries: ["FinTech", "E-commerce", "Marketplace"], gender: "female" as const },
  { type: "The Product Shark", avatarUrl: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=256&h=256&auto=format&fit=crop", style: "User experience & retention", budget: "₹2Cr - ₹10Cr", industries: ["Consumer", "EdTech", "HealthTech"], gender: "male" as const },
  { type: "The Skeptic Shark", avatarUrl: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=256&h=256&auto=format&fit=crop", style: "Risk mitigation & moats", budget: "₹1Cr - ₹5Cr", industries: ["Cybersecurity", "Web3", "Hardware"], gender: "female" as const },
  { type: "The Aggressive Shark", avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=256&h=256&auto=format&fit=crop", style: "Rapid scaling & monopoly", budget: "₹20Cr+", industries: ["Logistics", "B2B SaaS", "Mobility"], gender: "male" as const },
];

export function generateMockSharks(personas: PersonaVerdict[]): SharkProfile[] {
  // Map the generated personas to shark profiles visually
  return personas.map((p, i) => {
    const template = SHARK_TEMPLATES[i % SHARK_TEMPLATES.length];
    return {
      id: p.persona,
      name: p.personaName,
      type: template.type,
      avatarUrl: template.avatarUrl,
      investmentStyle: template.style,
      budget: template.budget,
      favoriteIndustries: template.industries,
      keyQuestion: p.keyQuestion,
      verdict: p.verdict,
      reasoning: p.reasoning,
      gender: template.gender
    };
  });
}
