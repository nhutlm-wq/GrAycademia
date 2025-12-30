
import React from 'react';

interface Props {
  onAcknowledge: () => void;
}

const Manifesto: React.FC<Props> = ({ onAcknowledge }) => {
  return (
    <div className="fixed inset-0 z-[150] bg-black flex flex-col items-center justify-center p-8 overflow-y-auto">
      <div className="max-w-4xl w-full space-y-16 animate-in fade-in zoom-in duration-1000 py-20 text-center">
        <header className="space-y-4">
          <span className="text-[10px] tracking-[0.8em] text-zinc-700 uppercase font-mono block">Document: Manifesto</span>
          <h2 className="text-5xl md:text-8xl font-playfair font-bold text-white uppercase italic tracking-tighter">The gray Frame</h2>
        </header>
        
        <div className="space-y-12 text-xl md:text-2xl font-playfair text-zinc-300 leading-relaxed italic border-y border-zinc-900 py-20 px-4">
          <p>
            "We refuse the aesthetic of perfection. We choose the grain, the static, the ungraded reel that trembles between clarity and collapse. Academia, stripped of its mythic light, becomes a rehearsal room for vulnerability — a theatre of unfinished gestures."
          </p>
          <p className="text-white font-bold not-italic uppercase tracking-widest text-sm py-4">
            We work not toward tenure but toward tenderness; not toward metrics but toward meaning.
          </p>
          <p>
            "Our scholarship is not content, but resistance: to invisibility, to exhaustion, to the erasure of care. We are the footnotes walking out of the text, the flicker between theory and breath. In our grayness, we find spectrum; in our silence, we build resonance."
          </p>
          <p>
            "Let this archive of haunted stories be a projector — not of despair, but of continuity. Together, we author the impossible persistence of learning, one trembling frame at a time."
          </p>
        </div>

        <button 
          onClick={onAcknowledge} 
          className="group relative px-20 py-8 overflow-hidden bg-white text-black font-bold uppercase tracking-[0.6em] text-[10px]"
        >
          <span className="relative z-10">Enter The Archive</span>
          <div className="absolute inset-0 bg-zinc-200 translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
        </button>
      </div>
    </div>
  );
};

export default Manifesto;
