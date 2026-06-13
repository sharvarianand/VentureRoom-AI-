"use client";
import { motion } from "framer-motion";
import Link from "next/link";

export default function Navbar() {
  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed top-0 left-0 right-0 z-50 border-b border-white/5"
      style={{ background: "rgba(11, 15, 25, 0.8)", backdropFilter: "blur(20px)" }}
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center">
            <span className="text-black font-bold text-sm">VR</span>
          </div>
          <span className="text-white font-bold text-lg">VentureRoom<span className="text-accent">.ai</span></span>
        </Link>
        <div className="flex items-center gap-4">
          <Link href="/analyze" className="px-5 py-2 bg-accent text-black font-medium rounded-lg text-sm hover:shadow-[0_0_20px_rgba(234,179,8,0.3)] transition-all">
            Launch Analysis
          </Link>
        </div>
      </div>
    </motion.nav>
  );
}
