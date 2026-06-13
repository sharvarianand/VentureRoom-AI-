"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PersonaVerdict, StartupInput, SharkResponse } from "@/types";
import { User, MessageSquare, DollarSign, Target, XCircle, CheckCircle, TrendingUp } from "lucide-react";

interface Props {
  personas: PersonaVerdict[];
  startup: StartupInput;
}

export default function VirtualSharkTank({ personas, startup }: Props) {
  const [phase, setPhase] = useState<'PITCH' | 'LOADING' | 'OFFERS' | 'DEAL'>('PITCH');
  const [founderResponse, setFounderResponse] = useState('');
  const [sharkResponses, setSharkResponses] = useState<SharkResponse[]>([]);
  const [acceptedOffer, setAcceptedOffer] = useState<SharkResponse | null>(null);

  const handleSubmitPitch = async () => {
    if (!founderResponse.trim()) return;
    setPhase('LOADING');
    
    try {
      const res = await fetch('/api/shark-tank', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ startup, personas, founderResponse })
      });
      const data = await res.json();
      setSharkResponses(data);
      setPhase('OFFERS');
    } catch (error) {
      console.error(error);
      setPhase('PITCH');
    }
  };

  const handleAccept = (offer: SharkResponse) => {
    setAcceptedOffer(offer);
    setPhase('DEAL');
  };

  const handleDeclineAll = () => {
    setAcceptedOffer(null);
    setPhase('DEAL');
  };

  return (
    <div className="glass-card p-8 border border-accent/20">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-10 h-10 rounded-xl bg-accent/20 flex items-center justify-center text-accent">
          <DollarSign className="w-5 h-5" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-white">Virtual Shark Tank</h2>
          <p className="text-sm text-muted">Negotiate with the AI Investor Panel</p>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {phase === 'PITCH' && (
          <motion.div key="pitch" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              {personas.map((p, idx) => (
                <div key={idx} className="bg-surface border border-border rounded-xl p-5 relative overflow-hidden">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-8 h-8 rounded-full bg-secondary/20 flex items-center justify-center text-secondary">
                      <User className="w-4 h-4" />
                    </div>
                    <span className="font-semibold text-white">{p.personaName}</span>
                  </div>
                  <div className="bg-background rounded-lg p-4 text-sm text-gray-300 italic border-l-2 border-accent">
                    "{p.keyQuestion}"
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-4">
              <label className="block text-sm font-medium text-white">Your Response to the Panel</label>
              <textarea 
                className="w-full bg-surface border border-border rounded-xl px-4 py-3 text-white placeholder-muted focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/20 transition-all text-sm min-h-[120px] resize-none"
                placeholder="Address their concerns, defend your valuation, and pitch why they should invest..."
                value={founderResponse}
                onChange={e => setFounderResponse(e.target.value)}
              />
              <div className="flex justify-between items-center">
                <div className="text-sm text-muted">
                  Asked: <span className="text-white font-semibold">{startup.investmentAsked}</span> for <span className="text-white font-semibold">{startup.equityOffered}</span>
                </div>
                <button 
                  onClick={handleSubmitPitch}
                  disabled={!founderResponse.trim()}
                  className="px-6 py-3 bg-accent text-black font-semibold rounded-xl hover:shadow-[0_0_20px_rgba(0,229,168,0.3)] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Deliver Pitch
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {phase === 'LOADING' && (
          <motion.div key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="py-20 text-center">
            <div className="w-16 h-16 mx-auto mb-6 rounded-full border-4 border-surface-light border-t-accent animate-spin" />
            <h3 className="text-xl font-semibold text-white mb-2">The Panel is Deliberating...</h3>
            <p className="text-muted">Evaluating your responses and preparing offers.</p>
          </motion.div>
        )}

        {phase === 'OFFERS' && (
          <motion.div key="offers" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-6">
            <div className="text-center mb-8">
              <h3 className="text-xl font-bold text-white">The Verdicts are In</h3>
              <p className="text-muted">Review the offers and make your decision.</p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {sharkResponses.map((res, idx) => (
                <div key={idx} className={`border rounded-xl p-6 ${res.verdict === 'OFFER' ? 'bg-accent/5 border-accent/30' : 'bg-surface border-border'}`}>
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-surface-light flex items-center justify-center text-white">
                        <User className="w-4 h-4" />
                      </div>
                      <span className="font-semibold text-white">{res.personaName}</span>
                    </div>
                    {res.verdict === 'OFFER' ? (
                      <span className="px-3 py-1 rounded-full bg-accent/20 text-accent text-xs font-bold border border-accent/30">OFFER MADE</span>
                    ) : (
                      <span className="px-3 py-1 rounded-full bg-red-500/10 text-red-400 text-xs font-bold border border-red-500/20">I'M OUT</span>
                    )}
                  </div>
                  
                  <p className="text-sm text-gray-300 mb-6 italic">"{res.reasoning}"</p>
                  
                  {res.verdict === 'OFFER' && res.offer && (
                    <div className="bg-background rounded-lg p-4 mb-6 border border-white/5">
                      <div className="grid grid-cols-2 gap-4 mb-3">
                        <div>
                          <div className="text-xs text-muted mb-1">Amount</div>
                          <div className="text-lg font-bold text-accent">{res.offer.amount}</div>
                        </div>
                        <div>
                          <div className="text-xs text-muted mb-1">Equity</div>
                          <div className="text-lg font-bold text-accent">{res.offer.equity}</div>
                        </div>
                      </div>
                      {res.offer.conditions && (
                        <div className="text-xs text-muted border-t border-white/5 pt-3">
                          <span className="font-semibold text-gray-300">Conditions:</span> {res.offer.conditions}
                        </div>
                      )}
                    </div>
                  )}

                  {res.verdict === 'OFFER' && (
                    <button 
                      onClick={() => handleAccept(res)}
                      className="w-full py-2.5 bg-accent/10 hover:bg-accent text-accent hover:text-black font-semibold rounded-lg transition-all border border-accent/30"
                    >
                      Accept Offer
                    </button>
                  )}
                </div>
              ))}
            </div>

            <div className="pt-6 border-t border-border text-center">
              <button 
                onClick={handleDeclineAll}
                className="px-6 py-2.5 text-sm text-muted hover:text-white transition-colors"
              >
                Decline All Offers & Walk Away
              </button>
            </div>
          </motion.div>
        )}

        {phase === 'DEAL' && (
          <motion.div key="deal" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-12">
            {acceptedOffer ? (
              <div className="max-w-md mx-auto">
                <div className="w-20 h-20 rounded-full bg-accent/20 flex items-center justify-center text-accent mx-auto mb-6">
                  <CheckCircle className="w-10 h-10" />
                </div>
                <h3 className="text-3xl font-bold text-white mb-2">Deal Closed!</h3>
                <p className="text-gray-300 mb-8">You've successfully partnered with {acceptedOffer.personaName}.</p>
                
                <div className="bg-surface border border-border rounded-xl p-6 text-left">
                  <div className="text-sm font-semibold text-accent mb-4 uppercase tracking-wide">Deal Terms</div>
                  <div className="space-y-3 text-sm text-gray-300">
                    <div className="flex justify-between"><span className="text-muted">Investor:</span> <span className="font-medium text-white">{acceptedOffer.personaName}</span></div>
                    <div className="flex justify-between"><span className="text-muted">Investment:</span> <span className="font-medium text-white">{acceptedOffer.offer?.amount}</span></div>
                    <div className="flex justify-between"><span className="text-muted">Equity:</span> <span className="font-medium text-white">{acceptedOffer.offer?.equity}</span></div>
                    {acceptedOffer.offer?.conditions && (
                      <div className="flex justify-between mt-2 pt-2 border-t border-border"><span className="text-muted">Conditions:</span> <span className="font-medium text-white text-right max-w-[200px]">{acceptedOffer.offer.conditions}</span></div>
                    )}
                  </div>
                </div>
              </div>
            ) : (
              <div className="max-w-md mx-auto">
                <div className="w-20 h-20 rounded-full bg-red-500/20 flex items-center justify-center text-red-400 mx-auto mb-6">
                  <XCircle className="w-10 h-10" />
                </div>
                <h3 className="text-3xl font-bold text-white mb-2">Walked Away</h3>
                <p className="text-gray-300 mb-8">You decided to bootstrap or find other investors.</p>
              </div>
            )}

            <div className="mt-12 max-w-3xl mx-auto text-left">
              <h4 className="flex items-center gap-2 text-lg font-bold text-white mb-4">
                <TrendingUp className="w-5 h-5 text-accent" />
                Key Improvements Suggested by the Panel
              </h4>
              <div className="grid gap-4">
                {sharkResponses.map((res, i) => (
                  <div key={i} className="bg-surface border border-border rounded-lg p-4 flex gap-4">
                    <div className="w-1 h-auto bg-accent rounded-full shrink-0" />
                    <div>
                      <div className="text-xs font-semibold text-muted mb-1">{res.personaName}</div>
                      <div className="text-sm text-gray-300">{res.reasoning}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
