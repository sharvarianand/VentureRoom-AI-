"use client";
import { motion } from "framer-motion";
import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="relative min-h-[100vh] flex flex-col items-center justify-center overflow-hidden bg-[#050505] pt-20">
      {/* Cinematic Background effects */}
      <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center opacity-20" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(0,229,168,0.15)_0%,transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(79,70,229,0.1)_0%,transparent_60%)]" />

      {/* Animated orbs */}
      <motion.div
        className="absolute top-20 left-20 w-72 h-72 rounded-full bg-accent/5 blur-[100px]"
        animate={{ x: [0, 50, 0], y: [0, 30, 0], scale: [1, 1.2, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-20 right-20 w-96 h-96 rounded-full bg-secondary/5 blur-[120px]"
        animate={{ x: [0, -40, 0], y: [0, -40, 0], scale: [1, 1.1, 1] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        {/* Premium Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-md mb-10 shadow-2xl"
        >
          <div className="flex -space-x-2">
            <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=100&h=100&auto=format&fit=crop" className="w-6 h-6 rounded-full border border-black" alt="Investor" />
            <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=100&h=100&auto=format&fit=crop" className="w-6 h-6 rounded-full border border-black" alt="Investor" />
            <img src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=100&h=100&auto=format&fit=crop" className="w-6 h-6 rounded-full border border-black" alt="Investor" />
          </div>
          <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse shadow-[0_0_10px_rgba(0,229,168,1)]" />
          <span className="text-sm text-gray-300 font-medium tracking-wide">The World's First AI Investment Committee</span>
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1, ease: "easeOut" }}
          className="text-6xl md:text-8xl font-black tracking-tighter mb-8 leading-[1.1]"
        >
          <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-400">Pitch The</span>
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent via-emerald-400 to-secondary glow-accent drop-shadow-2xl">Virtual Shark Tank</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease: "easeOut" }}
          className="text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto mb-12 leading-relaxed font-light"
        >
          Stop relying on static spreadsheets. Experience real-time due diligence with <span className="text-white font-medium">multi-agent investors</span> that analyze, debate, and negotiate live.
        </motion.p>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.3, ease: "easeOut" }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          <Link href="/analyze">
            <button className="group relative px-10 py-5 bg-white text-black font-black rounded-full text-lg overflow-hidden transition-all hover:scale-105 hover:shadow-[0_0_50px_rgba(255,255,255,0.3)] flex items-center gap-3">
              ENTER THE ARENA
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="transition-transform group-hover:translate-x-2"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
            </button>
          </Link>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
          className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto"
        >
          {[
            { value: "5", label: "AI Investors" },
            { value: "Live", label: "Voice Debate" },
            { value: "Real-Time", label: "Deal Negotiation" },
            { value: "360°", label: "Due Diligence" },
          ].map((stat, i) => (
            <div key={i} className="glass-card p-6 border-white/5 bg-white/5 hover:bg-white/10 transition-colors rounded-2xl backdrop-blur-xl">
              <div className="text-3xl font-black text-white mb-1">{stat.value}</div>
              <div className="text-sm text-accent uppercase tracking-widest font-bold">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
