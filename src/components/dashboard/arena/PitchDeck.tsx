import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { StartupInput } from "@/types";
import { ChevronRight, Play } from "lucide-react";

interface Props {
  startup: StartupInput;
  onNext: () => void;
  isDemo?: boolean;
}

export default function PitchDeck({ startup, onNext, isDemo }: Props) {
  const [slideIndex, setSlideIndex] = useState(0);

  const slides = [
    { title: "THE PROBLEM", content: `The market for ${startup.targetAudience} is broken. Existing solutions are slow, expensive, and lack modern capabilities.` },
    { title: "THE SOLUTION", content: `${startup.name} is a revolutionary platform in the ${startup.industry} space. ${startup.description}` },
    { title: "BUSINESS MODEL", content: `We operate on a ${startup.businessModel} model, ensuring scalable recurring revenue and high customer lifetime value.` },
    { title: "THE ASK", content: `We are raising ${startup.investmentAsked} for ${startup.equityOffered} equity to accelerate growth and dominate the market.` },
  ];

  const nextSlide = () => {
    if (slideIndex < slides.length - 1) {
      setSlideIndex(prev => prev + 1);
    } else {
      onNext();
    }
  };

  useEffect(() => {
    if (isDemo) {
      const timer = setTimeout(() => {
        nextSlide();
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [slideIndex, isDemo]);

  return (
    <div className="w-full min-h-[600px] bg-black relative flex flex-col items-center justify-center p-8">
      {/* Background Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(79,70,229,0.1)_0%,transparent_70%)] pointer-events-none" />
      
      <div className="w-full max-w-4xl glass-card aspect-video relative flex flex-col items-center justify-center p-12 overflow-hidden shadow-2xl shadow-secondary/10">
        <AnimatePresence mode="wait">
          <motion.div
            key={slideIndex}
            initial={{ opacity: 0, x: 50, filter: "blur(10px)" }}
            animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, x: -50, filter: "blur(10px)" }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="text-center w-full"
          >
            <div className="text-sm font-mono text-secondary mb-6 tracking-widest">{slides[slideIndex].title}</div>
            <h2 className="text-3xl md:text-5xl font-black text-white leading-tight">
              {slides[slideIndex].content}
            </h2>
          </motion.div>
        </AnimatePresence>

        <div className="absolute bottom-6 left-0 right-0 flex justify-between px-12 items-center">
          <div className="flex gap-2">
            {slides.map((_, i) => (
              <div key={i} className={`h-1.5 rounded-full transition-all duration-300 ${i === slideIndex ? 'w-8 bg-secondary' : 'w-4 bg-white/20'}`} />
            ))}
          </div>
          
          <button 
            onClick={nextSlide}
            className="flex items-center gap-2 px-6 py-2.5 bg-white text-black font-bold rounded-full hover:bg-gray-200 transition-colors"
          >
            {slideIndex === slides.length - 1 ? (
               <>Face The Sharks <Play className="w-4 h-4" /></>
            ) : (
               <>Next <ChevronRight className="w-4 h-4" /></>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
