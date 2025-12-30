
import React from 'react';

interface Props {
  onContinue: () => void;
}

const OpenLetter: React.FC<Props> = ({ onContinue }) => {
  return (
    <div className="min-h-screen bg-[#020202] flex items-center justify-center p-8 overflow-y-auto pb-48">
      <div className="max-w-4xl w-full bg-[#080808] border border-zinc-900 p-12 md:p-24 shadow-[0_0_150px_rgba(0,0,0,1)] relative overflow-hidden">
        {/* Aesthetic Gradients */}
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-zinc-800 to-transparent"></div>
        <div className="absolute inset-0 opacity-5 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/old-wall.png')]"></div>
        
        <div className="relative space-y-12 font-playfair text-zinc-400 leading-relaxed italic">
          <header className="border-b border-zinc-900 pb-12 space-y-6">
            <span className="text-[9px] tracking-[0.8em] text-zinc-700 uppercase font-mono block">Inquiry: gray-INVITE-2025</span>
            <h1 className="text-4xl md:text-6xl text-white not-italic font-bold tracking-tighter">Open Letter to the Wandering Scholars of gray Academia</h1>
          </header>

          <div className="space-y-8 text-lg md:text-xl">
            <p>Imagine this:</p>
            <p>A long corridor filmed in one unbroken shot. The fluorescent lights hum above you—too bright, too cold—and stretch the shadows like thoughts you’ve tried to forget. The camera follows, not your body, but your hesitation. You are the protagonist and the spectator, caught inside the same frame.</p>
            <p>In every corner of the university, there’s a proof of life—the half-drunk mug beside the laptop, the draft saved at 2:47 a.m., the unread feedback from a vanished supervisor. These are the artefacts of the invisible labour that shapes the academy’s architecture; their soft, persistent glow keeps the scene alive when the main story seems to fade.</p>
            <p>Academia is neither dark nor light but ethically and emotionally in-between—a monochrome palette of striving and survival. It’s the soundless reel turning in an empty cinema, calling its audience back.</p>
            <p>If the tower feels haunted by silence, open your voice. If your archive is unfinished, it’s because every cut is part of the collective script still in progress. Let us thread our scenes together—the late-night corridor walks, the collapse before a grant deadline, the moment you realised that citation metrics cannot measure imagination.</p>
            <p className="text-white font-bold not-italic border-t border-zinc-900 pt-8 uppercase tracking-widest text-[10px]">
              keep filming, keep writing, keep staying human behind the screen.
            </p>
          </div>

          <div className="pt-16 flex justify-center">
            <button 
              onClick={onContinue} 
              className="group relative px-16 py-6 overflow-hidden border border-zinc-700 text-white uppercase tracking-[0.5em] text-[9px] font-bold"
            >
              <span className="relative z-10">Lend Your Dialogue</span>
              <div className="absolute inset-0 bg-white/5 translate-y-full group-hover:translate-y-0 transition-transform duration-700"></div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OpenLetter;
