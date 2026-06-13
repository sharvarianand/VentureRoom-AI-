import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SharkProfile } from "./arenaData";
import { StartupInput } from "@/types";
import { Mic, MicOff, Activity, ShieldAlert, Zap, TrendingUp, AlertTriangle } from "lucide-react";

interface Props {
  sharks: SharkProfile[];
  startup: StartupInput;
  onNext: () => void;
  isDemo?: boolean;
}

// Ensure TypeScript knows about webkitSpeechRecognition
declare global {
  interface Window {
    SpeechRecognition: any;
    webkitSpeechRecognition: any;
  }
}

export default function VoiceInterrogationMode({ sharks, startup, onNext, isDemo = true }: Props) {
  const [activeSharkIndex, setActiveSharkIndex] = useState(0);
  const [transcript, setTranscript] = useState("");
  const [isRecording, setIsRecording] = useState(false);
  
  // Real-time metrics
  const [confidence, setConfidence] = useState(87);
  const [businessUnderstanding, setBusinessUnderstanding] = useState(73);
  const [investorTrust, setInvestorTrust] = useState(68);

  const activeShark = sharks[activeSharkIndex];
  const recognitionRef = useRef<any>(null);
  const [voicesReady, setVoicesReady] = useState(false);
  const cachedVoicesRef = useRef<SpeechSynthesisVoice[]>([]);

  // Preload voices on mount — critical for Linux/Chrome where getVoices() is async
  useEffect(() => {
    if (!window.speechSynthesis) return;

    const loadVoices = () => {
      const v = window.speechSynthesis.getVoices();
      if (v.length > 0) {
        cachedVoicesRef.current = v;
        setVoicesReady(true);
        console.log('[VentureRoom TTS] Loaded voices:', v.map(voice => `${voice.name} (${voice.lang})`));
      }
    };

    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;

    return () => {
      window.speechSynthesis.onvoiceschanged = null;
    };
  }, []);

  // Helper: pick the best voice for the current shark
  const pickVoice = (isFemale: boolean, sharkIdx: number): SpeechSynthesisVoice | null => {
    const voices = cachedVoicesRef.current;
    if (voices.length === 0) return null;

    // Step 1: English voices only
    const enVoices = voices.filter(v => v.lang.startsWith('en'));
    if (enVoices.length === 0) return voices[0];

    // Step 2: Prefer Google voices (highest quality in Chrome on any OS)
    const googleVoices = enVoices.filter(v => v.name.includes('Google'));

    // Step 3: Gender match within Google voices first, then all English
    const pickFrom = (pool: SpeechSynthesisVoice[]) => {
      return pool.filter(v => {
        const n = v.name.toLowerCase();
        if (isFemale) {
          return n.includes('female') || n.includes('zira') || n.includes('samantha')
            || n.includes('victoria') || n.includes('karen') || n.includes('tessa')
            || n.includes('fiona') || n.includes('moira');
        }
        return n.includes('male') || n.includes('david') || n.includes('mark')
          || n.includes('alex') || n.includes('daniel') || n.includes('james')
          || n.includes('thomas') || n.includes('george');
      });
    };

    // Try Google gender match
    let picked = pickFrom(googleVoices);
    if (picked.length > 0) return picked[sharkIdx % picked.length];

    // Try all English gender match
    picked = pickFrom(enVoices);
    if (picked.length > 0) return picked[sharkIdx % picked.length];

    // Fallback: any Google English voice
    if (googleVoices.length > 0) return googleVoices[sharkIdx % googleVoices.length];

    // Final fallback: any English voice
    return enVoices[sharkIdx % enVoices.length];
  };

  // Shark speaking logic — waits for voices to be ready before speaking
  const speak = (text: string, _voiceType: string) => {
    if (!window.speechSynthesis) return;

    // Stop any current speech
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    // Natural rate and default pitch — no distortion
    utterance.rate = 0.92;
    utterance.pitch = 1.0;
    utterance.volume = 1.0;

    const voice = pickVoice(activeShark.gender === 'female', activeSharkIndex);
    if (voice) {
      utterance.voice = voice;
      console.log(`[VentureRoom TTS] Speaking as ${activeShark.name} using voice: ${voice.name}`);
    }

    window.speechSynthesis.speak(utterance);
  };

  // Start Interrogation
  useEffect(() => {
    const introText = `${startup.name}... ${activeShark.keyQuestion}`;
    speak(introText, activeShark.type);

    if (isDemo) {
      // Auto demo simulation flow
      const demoTimer1 = setTimeout(() => {
        setTranscript("We have successfully delivered over 10,000 emergency medical payloads in rural areas. Our autonomous drones withstand Category 4 weather conditions.");
        setConfidence(92); setBusinessUnderstanding(85);
      }, 5000);

      const demoTimer2 = setTimeout(() => {
        speak("That is noble, but how do you plan to make this profitable? Hardware and maintenance are massive capital sinks.", "The Skeptic Shark");
      }, 10000);

      const demoTimer3 = setTimeout(() => {
        setTranscript("We have successfully delivered over 10,000 emergency medical payloads in rural areas. Our autonomous drones withstand Category 4 weather conditions. Actually, we lease the hardware directly to governments on a SaaS model, giving us a 75% gross margin while saving them millions in logistics.");
        setInvestorTrust(82);
      }, 15000);

      const demoTimer4 = setTimeout(() => {
        handleNextShark();
      }, 20000);

      return () => { clearTimeout(demoTimer1); clearTimeout(demoTimer2); clearTimeout(demoTimer3); clearTimeout(demoTimer4); window.speechSynthesis.cancel(); };
    }
  }, [activeSharkIndex]);

  const handleMicrophone = () => {
    if (isRecording) {
      recognitionRef.current?.stop();
      setIsRecording(false);
      
      // Simulate investor reaction when speaking stops
      setConfidence(Math.min(100, confidence + Math.floor(Math.random() * 10 - 2)));
      setInvestorTrust(Math.min(100, investorTrust + Math.floor(Math.random() * 10 - 2)));
      
    } else {
      setTranscript("");
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (SpeechRecognition) {
        const recognition = new SpeechRecognition();
        recognition.continuous = true;
        recognition.interimResults = true;
        
        recognition.onresult = (event: any) => {
          let currentTranscript = "";
          for (let i = event.resultIndex; i < event.results.length; i++) {
            currentTranscript += event.results[i][0].transcript;
          }
          setTranscript(currentTranscript);
          
          // Randomly fluctuate metrics while talking
          if (Math.random() > 0.5) {
            setConfidence(c => Math.min(100, Math.max(0, c + (Math.random() > 0.5 ? 2 : -2))));
          }
        };
        
        recognition.start();
        recognitionRef.current = recognition;
        setIsRecording(true);
      } else {
        alert("Speech Recognition is not supported in this browser.");
      }
    }
  };

  const handleNextShark = () => {
    if (activeSharkIndex < sharks.length - 1) {
      setActiveSharkIndex(prev => prev + 1);
      setTranscript("");
    } else {
      window.speechSynthesis.cancel();
      onNext();
    }
  };

  return (
    <div className="w-full min-h-[600px] flex flex-col bg-[#0A0A0A] relative overflow-hidden">
      {/* Top Bar: Live Metrics */}
      <div className="flex justify-between items-center p-6 border-b border-white/5 bg-black/50">
        <div className="flex items-center gap-2">
          <Activity className="w-5 h-5 text-red-500 animate-pulse" />
          <span className="text-red-500 font-bold tracking-widest text-sm">LIVE FEED</span>
        </div>
        
        <div className="flex gap-8">
          <div className="text-center">
            <div className="text-[10px] text-muted uppercase mb-1">Founder Confidence</div>
            <div className="text-xl font-bold text-white flex items-center gap-2">
              {confidence}% <div className="w-16 h-1.5 bg-surface rounded-full overflow-hidden"><div className="h-full bg-accent transition-all duration-300" style={{width: `${confidence}%`}}/></div>
            </div>
          </div>
          <div className="text-center">
            <div className="text-[10px] text-muted uppercase mb-1">Business Understanding</div>
            <div className="text-xl font-bold text-white flex items-center gap-2">
              {businessUnderstanding}% <div className="w-16 h-1.5 bg-surface rounded-full overflow-hidden"><div className="h-full bg-blue-500 transition-all duration-300" style={{width: `${businessUnderstanding}%`}}/></div>
            </div>
          </div>
          <div className="text-center">
            <div className="text-[10px] text-muted uppercase mb-1">Investor Trust</div>
            <div className="text-xl font-bold text-white flex items-center gap-2">
              {investorTrust}% <div className="w-16 h-1.5 bg-surface rounded-full overflow-hidden"><div className="h-full bg-green-500 transition-all duration-300" style={{width: `${investorTrust}%`}}/></div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-1 relative">
        {/* Left Side: The active questioning Shark */}
        <div className="w-1/2 p-12 flex flex-col justify-center border-r border-white/5 relative">
          <div className="absolute inset-0 bg-gradient-to-r from-accent/5 to-transparent pointer-events-none" />
          
          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeShark.id}-${activeSharkIndex}`}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.1 }}
              className="relative z-10 flex flex-col items-center text-center"
            >
              <div className="relative mb-8">
                <div className="absolute inset-0 rounded-full border-4 border-accent/20 animate-ping" />
                <img src={activeShark.avatarUrl} alt={activeShark.name} className="w-32 h-32 rounded-full border-4 border-accent shadow-[0_0_50px_rgba(0,229,168,0.3)] relative z-10 bg-black" />
                
                {/* Live Reaction Badge */}
                <motion.div 
                  className="absolute -bottom-2 -right-2 bg-surface border border-white/10 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 z-20 shadow-xl"
                  animate={{ y: [0, -5, 0] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                >
                  {confidence > 80 ? <><Zap className="w-3 h-3 text-yellow-400"/> Impressed</> : <><AlertTriangle className="w-3 h-3 text-red-400"/> Skeptical</>}
                </motion.div>
              </div>

              <h3 className="text-4xl font-black text-white mb-2">{activeShark.name}</h3>
              <p className="text-accent tracking-widest text-sm uppercase mb-8">{activeShark.type}</p>

              <div className="bg-surface/50 backdrop-blur-md border border-white/10 rounded-2xl p-6 relative w-full max-w-md">
                <p className="text-xl text-gray-200 leading-relaxed font-medium">
                  "{activeShark.keyQuestion}"
                </p>
                {/* Audio wave animation */}
                <div className="mt-6 flex justify-center gap-1 h-8 items-end">
                  {[...Array(20)].map((_, i) => (
                    <motion.div 
                      key={i} 
                      className="w-1 bg-accent/50 rounded-full"
                      animate={{ height: ['20%', '100%', '20%'] }}
                      transition={{ repeat: Infinity, duration: 0.5 + Math.random(), delay: Math.random() }}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Right Side: Voice Interface */}
        <div className="w-1/2 p-12 flex flex-col justify-center items-center">
          
          <div className="w-full max-w-md relative">
            <div className="text-center mb-12">
              <h4 className="text-2xl font-bold text-white mb-2">Your Turn to Speak</h4>
              <p className="text-muted">The microphones are hot. State your case.</p>
            </div>

            {/* Microhone Button */}
            <div className="flex justify-center mb-12">
              <button
                onClick={handleMicrophone}
                className={`w-32 h-32 rounded-full flex items-center justify-center transition-all ${
                  isRecording 
                    ? 'bg-red-500/20 border-2 border-red-500 shadow-[0_0_60px_rgba(239,68,68,0.4)]' 
                    : 'bg-surface border-2 border-white/10 hover:border-accent hover:shadow-[0_0_30px_rgba(0,229,168,0.2)]'
                }`}
              >
                {isRecording ? <Mic className="w-12 h-12 text-red-500 animate-pulse" /> : <MicOff className="w-12 h-12 text-muted" />}
              </button>
            </div>

            {/* Live Transcript */}
            <div className="bg-black border border-white/10 rounded-2xl p-6 min-h-[150px] shadow-inner relative overflow-hidden">
              {isRecording && <div className="absolute top-4 right-4 flex items-center gap-2 text-xs text-red-500 font-bold animate-pulse"><div className="w-2 h-2 rounded-full bg-red-500" /> REC</div>}
              {transcript ? (
                <p className="text-lg text-white font-medium leading-relaxed">
                  "{transcript}"
                  {isRecording && <motion.span animate={{ opacity: [0, 1, 0] }} transition={{ repeat: Infinity }} className="inline-block w-2 h-5 bg-accent ml-1 align-middle" />}
                </p>
              ) : (
                <p className="text-muted italic flex items-center justify-center h-full">
                  Click the microphone to start speaking...
                </p>
              )}
            </div>

            <div className="mt-8 flex justify-center">
              <button 
                onClick={handleNextShark}
                className="px-8 py-3 bg-white text-black font-bold rounded-full hover:bg-gray-200 transition-colors"
              >
                {activeSharkIndex < sharks.length - 1 ? 'Next Question' : 'Proceed to War Room'}
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
