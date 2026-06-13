"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { StartupInput } from "@/types";
import { INDUSTRIES, FUNDING_STAGES, BUSINESS_MODELS } from "@/lib/constants";

interface Props {
  onSubmit: (data: StartupInput) => void;
  isLoading: boolean;
}

export default function StartupForm({ onSubmit, isLoading }: Props) {
  const [form, setForm] = useState<StartupInput>({
    name: "",
    description: "",
    targetAudience: "",
    industry: "",
    businessModel: "",
    country: "",
    fundingStage: "",
    investmentAsked: "",
    equityOffered: "",
    websiteUrl: "",
  });

  const handleFillDemoData = () => {
    setForm({
      name: "AeroHeal",
      description: "An autonomous medical drone network that delivers life-saving plasma, antivenom, and AI-powered diagnostic kits to remote global regions. Our patented drone technology operates in extreme weather and reduces rural emergency response times by 80%.",
      targetAudience: "Governments, NGOs, and remote healthcare networks",
      industry: "Healthcare / Biotech",
      businessModel: "B2B Enterprise",
      country: "Global (HQ: Singapore)",
      fundingStage: "Series A",
      investmentAsked: "$5,000,000",
      equityOffered: "12%",
      websiteUrl: "https://aeroheal.bio",
    });
  };

  const update = (field: keyof StartupInput, value: string) => {
    setForm(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.description || !form.targetAudience || !form.industry || !form.businessModel || !form.country || !form.fundingStage || !form.investmentAsked || !form.equityOffered) return;
    onSubmit(form);
  };

  const inputClass = "w-full bg-surface border border-border rounded-xl px-4 py-3 text-white placeholder-muted focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/20 transition-all text-sm";
  const selectClass = "w-full bg-surface border border-border rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/20 transition-all text-sm appearance-none cursor-pointer";
  const labelClass = "block text-sm font-medium text-gray-300 mb-1.5";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-2xl mx-auto"
    >
      <div className="glass-card p-8">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent text-xs font-medium mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-accent" />
            STARTUP SUBMISSION
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">Enter Startup Details</h2>
          <p className="text-muted text-sm">Our AI committee will analyze every aspect of your startup.</p>
          <button 
            type="button" 
            onClick={handleFillDemoData}
            className="mt-4 px-4 py-2 bg-surface-light border border-border rounded-lg text-sm text-accent hover:bg-surface transition-colors"
          >
            Fill Demo Data
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Name */}
          <div>
            <label className={labelClass}>Startup Name *</label>
            <input type="text" className={inputClass} placeholder="e.g., VentureRoom AI" value={form.name} onChange={e => update("name", e.target.value)} required />
          </div>

          {/* Description */}
          <div>
            <label className={labelClass}>What is your company going to make? (YC Question) *</label>
            <textarea className={`${inputClass} min-h-[100px] resize-none`} placeholder="Describe what you're building, the problem it solves, and how it works..." value={form.description} onChange={e => update("description", e.target.value)} required />
          </div>

          {/* Target Audience */}
          <div>
            <label className={labelClass}>Who needs what you're making? (YC Question) *</label>
            <input type="text" className={inputClass} placeholder="Who exactly is your customer and how do you know they desperately need this?" value={form.targetAudience} onChange={e => update("targetAudience", e.target.value)} required />
          </div>

          {/* Grid: Industry + Business Model */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>Industry *</label>
              <select className={selectClass} value={form.industry} onChange={e => update("industry", e.target.value)} required>
                <option value="">Select Industry</option>
                {INDUSTRIES.map(i => <option key={i} value={i}>{i}</option>)}
              </select>
            </div>
            <div>
              <label className={labelClass}>Business Model *</label>
              <select className={selectClass} value={form.businessModel} onChange={e => update("businessModel", e.target.value)} required>
                <option value="">Select Model</option>
                {BUSINESS_MODELS.map(m => <option key={m} value={m}>{m}</option>)}
              </select>
            </div>
          </div>

          {/* Grid: Country + Funding Stage */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>Country / Geography *</label>
              <input type="text" className={inputClass} placeholder="e.g., United States" value={form.country} onChange={e => update("country", e.target.value)} required />
            </div>
            <div>
              <label className={labelClass}>Funding Stage *</label>
              <select className={selectClass} value={form.fundingStage} onChange={e => update("fundingStage", e.target.value)} required>
                <option value="">Select Stage</option>
                {FUNDING_STAGES.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
          </div>

          {/* Grid: Investment & Equity */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>Investment Asked *</label>
              <input type="text" className={inputClass} placeholder="e.g., $500,000" value={form.investmentAsked} onChange={e => update("investmentAsked", e.target.value)} required />
            </div>
            <div>
              <label className={labelClass}>Equity Offered *</label>
              <input type="text" className={inputClass} placeholder="e.g., 10%" value={form.equityOffered} onChange={e => update("equityOffered", e.target.value)} required />
            </div>
          </div>

          {/* Website URL */}
          <div>
            <label className={labelClass}>Website URL <span className="text-muted">(Optional)</span></label>
            <input type="url" className={inputClass} placeholder="https://example.com" value={form.websiteUrl} onChange={e => update("websiteUrl", e.target.value)} />
          </div>

          {/* Submit */}
          <motion.button
            type="submit"
            disabled={isLoading}
            whileHover={{ scale: isLoading ? 1 : 1.01 }}
            whileTap={{ scale: isLoading ? 1 : 0.99 }}
            className={`w-full py-4 rounded-xl font-semibold text-lg transition-all flex items-center justify-center gap-2 ${
              isLoading
                ? "bg-accent/30 text-accent/60 cursor-not-allowed"
                : "bg-accent text-black hover:shadow-[0_0_40px_rgba(234,179,8,0.3)]"
            }`}
          >
            {isLoading ? (
              <>
                <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>
                Analyzing...
              </>
            ) : (
              <>🚀 Launch Due Diligence</>
            )}
          </motion.button>
        </form>
      </div>
    </motion.div>
  );
}
