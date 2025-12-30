
import React, { useState } from 'react';
import { Slide, Vignette } from '../types';

interface Props {
  vignette: Vignette;
  onClose: () => void;
}

const VignetteCarousel: React.FC<Props> = ({ vignette, onClose }) => {
  const [activeSlide, setActiveSlide] = useState(0);

  const nextSlide = () => {
    if (activeSlide < vignette.slides.length - 1) {
      setActiveSlide(activeSlide + 1);
    }
  };

  const prevSlide = () => {
    if (activeSlide > 0) {
      setActiveSlide(activeSlide - 1);
    }
  };

  const persistenceMatch = vignette.originalThought.match(/\(Persistence: (.*?)\)/);
  const persistenceYears = persistenceMatch ? persistenceMatch[1] : "Unquantified Eons";

  return (
    <div className="fixed inset-0 z-[400] bg-black flex flex-col items-center justify-center overflow-hidden">
      {/* Cinematic Bars (Letterboxing) */}
      <div className="absolute top-0 w-full h-[15vh] bg-black z-50 border-b border-zinc-900/50"></div>
      <div className="absolute bottom-0 w-full h-[15vh] bg-black z-50 border-t border-zinc-900/50"></div>
      
      {/* Header Info - Elevated Z-index to ensure it sits above everything */}
      <div className="absolute top-0 left-0 w-full h-[15vh] px-8 md:px-12 flex justify-between items-center z-[150]">
        <div className="flex flex-col space-y-1">
          <div className="flex items-center space-x-3">
            <span className="text-[10px] tracking-[0.5em] text-zinc-600 uppercase font-bold">GrAycademia // Reel_{vignette.id.slice(0,4)}</span>
            <span className="px-2 py-0.5 border border-zinc-800 text-[8px] text-zinc-500 font-mono rounded">RESTRICTED_ACCESS</span>
          </div>
          <div className="flex flex-col md:flex-row md:items-center md:space-x-4">
            <h2 className="text-lg md:text-xl font-playfair font-light tracking-widest text-white uppercase italic">{vignette.title}</h2>
            <div className="hidden md:block w-px h-4 bg-zinc-800"></div>
            <div className="flex items-center space-x-2">
              <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest">
                Tenant Persistence:
              </span>
              <span className="text-[10px] font-mono text-white uppercase tracking-widest bg-zinc-900 px-2 py-1">
                {persistenceYears}
              </span>
            </div>
          </div>
        </div>
        
        {/* Close Button - Clearly Positioned and High Z-index */}
        <button 
          onClick={(e) => { e.stopPropagation(); onClose(); }} 
          className="group relative flex items-center space-x-4 bg-zinc-900/80 hover:bg-white text-zinc-400 hover:text-black transition-all duration-500 border border-zinc-800 px-6 py-3 rounded-sm pointer-events-auto"
        >
          <span className="text-[10px] tracking-[0.4em] font-mono font-bold uppercase">Terminate Session</span>
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
        </button>
      </div>

      {/* Navigation Help Overlay (Fades out after 5s) */}
      <div className="absolute top-[18vh] left-1/2 -translate-x-1/2 z-[120] animate-out fade-out fill-mode-forwards duration-[5000ms] pointer-events-none">
        <div className="bg-white/5 backdrop-blur-md border border-white/10 px-6 py-2 rounded-full flex items-center space-x-3">
          <span className="text-[9px] text-zinc-400 uppercase tracking-[0.3em]">Navigation Guide:</span>
          <span className="text-[9px] text-white uppercase tracking-[0.3em] font-bold">Use Arrows or Tap Screen</span>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="relative w-full h-full max-w-6xl flex items-center justify-center">
        <div 
          className="h-full w-full transition-transform duration-1000 cubic-bezier(0.23, 1, 0.32, 1)" 
          style={{ transform: `translateY(-${activeSlide * 100}%)` }}
        >
          {vignette.slides.map((slide, index) => (
            <div key={index} className="h-full w-full px-8 md:px-24 flex flex-col justify-center relative bg-zinc-950/20">
              {/* Sequential Indicator */}
              <div className="absolute top-[20%] left-8 md:left-24 opacity-40">
                <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-[0.6em] block mb-2">Segment_{index + 1}</span>
                <div className="w-16 h-[1px] bg-gradient-to-r from-zinc-700 to-transparent"></div>
              </div>

              <div className="max-w-3xl mx-auto space-y-16">
                {slide.quote && (
                  <div className="space-y-8 animate-in fade-in slide-in-from-left-4 duration-1000">
                    <blockquote className="text-3xl md:text-6xl font-playfair italic text-white leading-tight border-l-2 border-white/10 pl-10">
                      "{slide.quote}"
                    </blockquote>
                    {slide.filmReference && (
                      <div className="flex items-center justify-end space-x-4 opacity-50">
                        <span className="h-[1px] w-8 bg-zinc-800"></span>
                        <div className="text-[10px] text-zinc-400 font-mono tracking-widest uppercase">
                          Ref // {slide.filmReference}
                        </div>
                      </div>
                    )}
                  </div>
                )}
                
                <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-300">
                  <div className="flex items-center space-x-3">
                    <span className="text-[9px] font-mono text-zinc-600 uppercase tracking-[0.8em] font-bold">{slide.type}</span>
                    <span className="h-[1px] flex-grow bg-zinc-900"></span>
                  </div>
                  <p className="text-xl md:text-3xl font-light text-zinc-300 leading-relaxed font-playfair italic selection:bg-white selection:text-black">
                    {slide.content}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Explicit Floating Navigation Controls - Distinct and High Z-index */}
      <div className="absolute right-8 md:right-16 bottom-[18vh] z-[200] flex flex-col space-y-4">
        <button 
          onClick={(e) => { e.stopPropagation(); prevSlide(); }} 
          disabled={activeSlide === 0}
          className={`group w-14 h-14 border transition-all duration-500 flex items-center justify-center rounded-full pointer-events-auto ${
            activeSlide === 0 
              ? 'border-zinc-900 text-zinc-800 cursor-not-allowed' 
              : 'border-white/20 text-white hover:border-white hover:bg-white hover:text-black hover:-translate-y-1'
          }`}
          aria-label="Previous Frame"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m18 15-6-6-6 6"/></svg>
        </button>
        <button 
          onClick={(e) => { e.stopPropagation(); nextSlide(); }} 
          disabled={activeSlide === vignette.slides.length - 1}
          className={`group w-14 h-14 border transition-all duration-500 flex items-center justify-center rounded-full pointer-events-auto ${
            activeSlide === vignette.slides.length - 1 
              ? 'border-zinc-900 text-zinc-800 cursor-not-allowed' 
              : 'border-white/20 text-white hover:border-white hover:bg-white hover:text-black hover:translate-y-1'
          }`}
          aria-label="Next Frame"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
        </button>
      </div>

      {/* Progress Indicators & Instructions */}
      <div className="absolute bottom-[4vh] left-0 w-full flex flex-col items-center justify-center space-y-6 z-[150] pointer-events-none">
        <div className="flex flex-col items-center space-y-3">
          <span className="text-[9px] text-zinc-500 uppercase tracking-[0.5em] font-mono">
            {activeSlide + 1} / {vignette.slides.length} Processed
          </span>
          <div className="flex space-x-3">
            {vignette.slides.map((_, i) => (
              <div 
                key={i} 
                className={`h-[2px] transition-all duration-700 ease-out rounded-full ${
                  i === activeSlide ? 'w-12 bg-white shadow-[0_0_10px_rgba(255,255,255,0.5)]' : 'w-4 bg-zinc-800'
                }`}
              ></div>
            ))}
          </div>
        </div>
      </div>

      {/* Click Targets - Adjusted to not cover header/footer navigation areas */}
      <div className="absolute inset-x-0 top-[15vh] bottom-[15vh] flex flex-col z-[80]">
        <button 
          onClick={prevSlide} 
          className="flex-1 w-full cursor-n-resize hover:bg-white/[0.02] transition-colors" 
          aria-label="Previous Slide Target" 
        />
        <button 
          onClick={nextSlide} 
          className="flex-1 w-full cursor-s-resize hover:bg-white/[0.02] transition-colors" 
          aria-label="Next Slide Target" 
        />
      </div>
    </div>
  );
};

export default VignetteCarousel;
