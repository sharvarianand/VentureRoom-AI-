"use client";
import { motion } from "framer-motion";

const features = [
  {
    icon: "🤖",
    title: "Multi-Agent Analysis",
    description: "7 specialized AI agents independently analyze every aspect of your startup, from market dynamics to financial viability.",
    color: "#00E5A8",
    image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=600&auto=format&fit=crop"
  },
  {
    icon: "📊",
    title: "Market Intelligence",
    description: "Deep TAM/SAM/SOM analysis, industry trend mapping, and growth opportunity identification powered by real-time data.",
    color: "#4F46E5",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=600&auto=format&fit=crop"
  },
  {
    icon: "🎯",
    title: "Competitive Landscape",
    description: "Comprehensive competitor mapping with differentiation analysis, moat assessment, and strategic positioning insights.",
    color: "#EC4899",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=600&auto=format&fit=crop"
  },
  {
    icon: "⚠️",
    title: "Risk Assessment",
    description: "Multi-dimensional risk evaluation covering technical, regulatory, market, and operational vulnerabilities.",
    color: "#EF4444",
    image: "https://images.unsplash.com/photo-1614064641913-a538a2e1d030?q=80&w=600&auto=format&fit=crop"
  },
  {
    icon: "🏦",
    title: "VC Decision Engine",
    description: "AI agents debate, challenge, and ultimately deliver an investment committee verdict — just like a real VC firm.",
    color: "#F59E0B",
    image: "https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?q=80&w=600&auto=format&fit=crop"
  },
];

export default function FeaturesSection() {
  return (
    <section className="py-24 relative">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Your Complete <span className="gradient-text">Investment Intelligence</span> Suite
          </h2>
          <p className="text-muted text-lg max-w-2xl mx-auto">
            Powered by specialized AI agents that work together to deliver comprehensive, investor-grade startup analysis.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card group cursor-default relative overflow-hidden rounded-3xl border-white/5 bg-gradient-to-b from-white/5 to-transparent hover:border-accent/30 transition-all duration-500 min-h-[320px] flex flex-col"
            >
              <div className="absolute inset-0 bg-cover bg-center opacity-10 group-hover:opacity-20 transition-opacity duration-500 grayscale group-hover:grayscale-0" style={{ backgroundImage: `url(${feature.image})` }} />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/80 to-transparent" />
              
              <div className="relative z-10 p-8 flex-1 flex flex-col justify-end">
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl mb-6 shadow-2xl backdrop-blur-md border border-white/10"
                  style={{ backgroundColor: feature.color + "20" }}
                >
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-accent transition-colors">
                  {feature.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
