import { AgentMeta } from "@/types";

export const AGENTS: AgentMeta[] = [
  {
    id: "market",
    name: "Market Research Agent",
    title: "Market Analyst",
    icon: "📊",
    color: "#00E5A8",
    avatar: "https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?q=80&w=256&h=256&auto=format&fit=crop",
    description: "Analyzes market size, TAM/SAM/SOM, growth trends, and expansion opportunities.",
  },
  {
    id: "competitor",
    name: "Competitor Intelligence Agent",
    title: "Competitive Analyst",
    icon: "🎯",
    color: "#4F46E5",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=256&h=256&auto=format&fit=crop",
    description: "Maps competitive landscape, identifies moats, and evaluates differentiation.",
  },
  {
    id: "financial",
    name: "Financial Analyst Agent",
    title: "Financial Analyst",
    icon: "💰",
    color: "#F59E0B",
    avatar: "https://images.unsplash.com/photo-1556157382-97eda2d62296?q=80&w=256&h=256&auto=format&fit=crop",
    description: "Evaluates revenue models, unit economics, pricing, and profitability paths.",
  },
  {
    id: "pmf",
    name: "Product-Market Fit Agent",
    title: "PMF Analyst",
    icon: "🧲",
    color: "#EC4899",
    avatar: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?q=80&w=256&h=256&auto=format&fit=crop",
    description: "Assesses pain severity, urgency, willingness to pay, and target segment fit.",
  },
  {
    id: "risk",
    name: "Risk Assessment Agent",
    title: "Risk Analyst",
    icon: "⚠️",
    color: "#EF4444",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=256&h=256&auto=format&fit=crop",
    description: "Identifies technical, regulatory, market, and operational risks.",
  },
  {
    id: "skeptic",
    name: "Skeptic Agent",
    title: "Devil's Advocate",
    icon: "😈",
    color: "#8B5CF6",
    avatar: "https://images.unsplash.com/photo-1542909168-82c3e7fdca5c?q=80&w=256&h=256&auto=format&fit=crop",
    description: "Attacks assumptions, finds flaws, and predicts failure scenarios.",
  },
  {
    id: "vc",
    name: "VC Investor Agent",
    title: "VC Partner",
    icon: "🏦",
    color: "#06B6D4",
    avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=256&h=256&auto=format&fit=crop",
    description: "Evaluates investability, defensibility, scalability, and exit potential.",
  },
];

export const INDUSTRIES = [
  "AI / Machine Learning",
  "SaaS / Cloud",
  "Fintech",
  "Healthcare / Biotech",
  "E-commerce",
  "EdTech",
  "CleanTech / Climate",
  "Web3 / Blockchain",
  "Consumer Apps",
  "Enterprise Software",
  "Cybersecurity",
  "Gaming",
  "Real Estate Tech",
  "Food & Beverage",
  "Transportation / Logistics",
  "Media & Entertainment",
  "Other",
];

export const FUNDING_STAGES = [
  "Pre-Seed",
  "Seed",
  "Series A",
  "Series B",
  "Series C+",
  "Bootstrapped",
];

export const BUSINESS_MODELS = [
  "SaaS Subscription",
  "Marketplace",
  "Freemium",
  "Transaction Fee",
  "Advertising",
  "Hardware + Software",
  "API / Platform",
  "Consulting / Services",
  "Direct-to-Consumer",
  "B2B Enterprise",
  "Licensing",
  "Other",
];

export const INVESTOR_PERSONAS = [
  { id: "silicon_valley_vc" as const, name: "Silicon Valley VC", icon: "🌉", description: "Thinks big, wants 100x returns" },
  { id: "indian_vc" as const, name: "Indian VC", icon: "🇮🇳", description: "Values unit economics and capital efficiency" },
  { id: "angel_investor" as const, name: "Angel Investor", icon: "👼", description: "Backs founders, takes early bets" },
  { id: "shark_tank" as const, name: "Shark Tank Investor", icon: "🦈", description: "Wants equity, values traction" },
];
