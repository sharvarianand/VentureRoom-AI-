import Navbar from "@/components/landing/Navbar";
import HeroSection from "@/components/landing/HeroSection";
import FeaturesSection from "@/components/landing/FeaturesSection";
import AgentsShowcase from "@/components/landing/AgentsShowcase";

export default function LandingPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <HeroSection />
      <FeaturesSection />
      <AgentsShowcase />
      
      {/* Footer */}
      <footer className="border-t border-white/5 py-12 mt-12 bg-black">
        <div className="max-w-7xl mx-auto px-6 text-center text-muted text-sm flex flex-col items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-accent flex items-center justify-center">
              <span className="text-black font-bold text-[10px]">VR</span>
            </div>
            <span className="text-white font-bold">VentureRoom<span className="text-accent">.ai</span></span>
          </div>
          <p>© 2024 VentureRoom AI. An AI-powered startup due diligence platform.</p>
        </div>
      </footer>
    </main>
  );
}
