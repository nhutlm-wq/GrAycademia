
import React, { useState, useEffect, useMemo } from 'react';
import Layout from './components/Layout';
import VignetteCarousel from './components/VignetteCarousel';
import OpenLetter from './components/OpenLetter';
import SynopsesGrid from './components/SynopsesGrid';
import Manifesto from './components/Manifesto';
import { View, Vignette } from './types';
import { generateVignette } from './services/geminiService';

const App: React.FC = () => {
  const [view, setView] = useState<View>('intro');
  const [thought, setThought] = useState('');
  const [years, setYears] = useState('');
  const [activeVignette, setActiveVignette] = useState<Vignette | null>(null);
  const [library, setLibrary] = useState<Vignette[]>([]);
  const [loadingMsg, setLoadingMsg] = useState('Entering the gray Zone...');
  const [hasSeenManifesto, setHasSeenManifesto] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('graycademia_library');
    if (saved) setLibrary(JSON.parse(saved));
    const seen = localStorage.getItem('graycademia_manifesto');
    if (seen) setHasSeenManifesto(true);
  }, []);

  const handleGenerate = async () => {
    if (!thought.trim()) return;
    
    setView('processing');
    const messages = [
      "Consulting the 'Factor-y of Mind-lessness'...",
      "Measuring the standard deviation of your soul...",
      "Recalibrating the gray Frame...",
      "Exhuming the ghosts of neoliberalism...",
      "Translating the cinematic flicker of survival..."
    ];
    
    let msgIndex = 0;
    const interval = setInterval(() => {
      msgIndex = (msgIndex + 1) % messages.length;
      setLoadingMsg(messages[msgIndex]);
    }, 2500);

    try {
      const persistenceValue = years || "unquantified eons";
      const vignette = await generateVignette(thought, persistenceValue);
      // Store the years in the vignette for display
      const personalizedVignette = { ...vignette, originalThought: `${thought} (Persistence: ${persistenceValue})` };
      setActiveVignette(personalizedVignette);
      const newLibrary = [personalizedVignette, ...library];
      setLibrary(newLibrary);
      localStorage.setItem('graycademia_library', JSON.stringify(newLibrary));
      setView('vignette');
    } catch (error) {
      console.error(error);
      setView('input');
      alert("The gray zone is currently inaccessible. Please try again.");
    } finally {
      clearInterval(interval);
    }
  };

  const deleteFromLibrary = (id: string) => {
    const newLib = library.filter(v => v.id !== id);
    setLibrary(newLib);
    localStorage.setItem('graycademia_library', JSON.stringify(newLib));
  };

  const groupedLibrary = useMemo(() => {
    return library.reduce((acc, v) => {
      const theme = v.theme || 'Unthemed Residue';
      if (!acc[theme]) acc[theme] = [];
      acc[theme].push(v);
      return acc;
    }, {} as Record<string, Vignette[]>);
  }, [library]);

  const enterLibrary = () => {
    if (!hasSeenManifesto) {
      setView('manifesto');
    } else {
      setView('library');
    }
  };

  return (
    <Layout activeTab={view} onTabChange={(v) => {
      if (v === 'library') enterLibrary();
      else if (v === 'intro') setView('intro');
      else if (v === 'input') setView('input');
      else setView(v as View);
    }}>
      {view === 'intro' && (
        <div className="relative min-h-screen bg-black overflow-y-auto overflow-x-hidden pb-40">
          <div className="hidden lg:block fixed left-6 top-1/2 -translate-y-1/2 space-y-32 z-50 mix-blend-difference opacity-40">
            <div className="text-[8px] font-mono tracking-[0.4em] uppercase -rotate-90 origin-left">Scene_01 // The Arrival</div>
            <div className="text-[8px] font-mono tracking-[0.4em] uppercase -rotate-90 origin-left">Film_Stock // 16mm gray</div>
          </div>

          <section className="relative h-screen flex flex-col items-center justify-center p-8 text-center bg-black overflow-hidden">
            <div className="absolute inset-0 z-0">
               <img src="https://lh3.googleusercontent.com/d/1tq-P4ODCEFjzlXGroF0eQtYSgbuztRCq" alt="Standard Academia Contrast" className="absolute inset-0 w-full h-full object-cover opacity-60 grayscale hover:grayscale-0 transition-all duration-[3000ms]" />
               <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/20 to-black"></div>
            </div>
            <div className="relative z-10 max-w-5xl space-y-12 animate-in fade-in duration-1000">
              <div className="space-y-4">
                <span className="text-[10px] tracking-[1.2em] text-white/80 uppercase font-bold drop-shadow-lg">Production Log // Entry 00</span>
                <h1 className="text-8xl md:text-[11rem] font-playfair font-light tracking-tighter text-white italic leading-none drop-shadow-[0_10px_30px_rgba(0,0,0,0.8)]">
                  GrAycademia
                </h1>
                <p className="text-zinc-300 font-mono text-[9px] tracking-[0.6em] uppercase drop-shadow-lg">A Directed Study in Persistence</p>
              </div>
              <div className="max-w-3xl mx-auto backdrop-blur-sm bg-black/10 p-8 rounded-lg border border-white/5">
                <p className="text-white text-lg md:text-3xl font-playfair italic leading-relaxed drop-shadow-md">
                  "Forget the light academia cinematic. Welcome to the ungraded reel of the university—where you are the protagonist and the spectator, caught inside a frame of survival."
                </p>
                <div className="pt-12 flex flex-col md:flex-row justify-center gap-6">
                  <button onClick={() => setView('manifesto')} className="group relative px-10 py-4 overflow-hidden border border-white/40 text-white font-bold uppercase tracking-[0.4em] text-[9px]">
                    <span className="relative z-10">MANIFESTO</span>
                    <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
                  </button>
                  <button onClick={() => setView('synopses')} className="px-10 py-4 bg-white text-black font-bold uppercase tracking-[0.4em] text-[9px] hover:bg-zinc-200 transition-colors">
                    Participate in the Archive
                  </button>
                </div>
              </div>
            </div>
          </section>

          <section className="py-48 px-8 bg-[#050505]">
            <div className="max-w-4xl mx-auto space-y-16">
              <div className="space-y-8 text-zinc-400 font-playfair text-xl md:text-2xl leading-relaxed italic border-l border-zinc-800 pl-12">
                <h3 className="text-white not-italic text-sm tracking-[0.5em] uppercase font-mono mb-12">An Invitation to the Invisible</h3>
                <p>Imagine this: A long corridor filmed in one unbroken shot. The fluorescent lights hum above you—too bright, too cold—and stretch the shadows like thoughts you’ve tried to forget.</p>
                <p>Academia is neither dark nor light but ethically and emotionally in-between—a monochrome palette of striving and survival. It’s the soundless reel turning in an empty cinema, calling its audience back.</p>
                <p>In every corner of the university, there’s a proof of life—the half-drunk mug beside the laptop, the draft saved at 2:47 a.m., the unread feedback from a vanished supervisor. These are the artefacts of the invisible labour that shapes the academy’s architecture; their soft, persistent glow keeps the scene alive when the main story seems to fade.</p>
              </div>
            </div>
          </section>

          <section className="py-48 px-8 bg-zinc-950">
            <div className="max-w-6xl mx-auto space-y-32">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-start">
                <div className="space-y-12">
                  <span className="text-[10px] text-zinc-700 uppercase tracking-widest font-mono font-bold">Concept Definition // The In-Between</span>
                  <h2 className="text-6xl font-playfair text-white italic leading-tight">A Palette <br/>of Striving.</h2>
                  <div className="space-y-8 text-zinc-400 font-playfair text-lg leading-relaxed italic">
                    <p>
                      Associate Professor Alex Munt described this space as gray Academia. It is defined as a space that is ethically and emotionally in-between—a monochrome palette of striving and survival. 
                    </p>
                    <p>
                      We refuse the aesthetic of perfection. We choose the grain, the static, the ungraded reel that trembles between clarity and collapse. If the tower feels haunted by silence, open your voice. If your archive is unfinished, it’s because every cut is part of the collective script still in progress.
                    </p>
                  </div>
                </div>
                <div className="space-y-12">
                   <div className="aspect-[4/3] bg-zinc-900 border border-zinc-800 overflow-hidden shadow-2xl">
                      <img src="https://lh3.googleusercontent.com/d/170EqrljBPGiO1z2qdEnO_YrrKbLTyZP-" alt="Gothic Contrast" className="w-full h-full object-cover grayscale opacity-50 hover:opacity-100 transition-opacity duration-1000" />
                   </div>
                   <div className="p-10 border border-zinc-900 bg-black/40 relative">
                      <div className="absolute -top-4 -left-4 w-8 h-8 border-t border-l border-zinc-600"></div>
                      <span className="text-[8px] font-mono text-zinc-700 uppercase block mb-6">Archive Marginalia // Munt & Howard (2025)</span>
                      <p className="text-zinc-300 text-lg italic font-playfair leading-relaxed">
                        "The Gothic arches of the library are but a facade for the haunted corridors—the flickering fluorescent lights of a basement office where your creative development goes to die."
                      </p>
                   </div>
                </div>
              </div>
            </div>
          </section>

          <section className="py-48 px-8 bg-black relative">
            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-32 items-center">
              <div className="order-2 md:order-1 relative group">
                <div className="aspect-[4/5] bg-zinc-900 border border-zinc-800 overflow-hidden relative shadow-[0_0_100px_rgba(0,0,0,1)]">
                  <img src="https://lh3.googleusercontent.com/d/1agFpvCWohExmcxgOh-3MF3I8ruBpE0DW" alt="Dark Gothic Architecture" className="w-full h-full object-cover grayscale opacity-40 group-hover:opacity-100 transition-all duration-[2000ms] scale-110 group-hover:scale-100" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
                </div>
              </div>
              <div className="space-y-12 order-1 md:order-2">
                <h2 className="text-7xl font-playfair text-white italic tracking-tighter leading-none">
                  Beauty <span className="text-zinc-700 not-italic font-light">vs.</span> <br/>Basements
                </h2>
                <div className="space-y-8 text-zinc-400 font-light leading-relaxed text-lg font-playfair italic">
                  <p>Our aesthetic isn't the romanticized campus—it's the 3 AM glow of a sessional office. It is the soundless reel turning in an empty cinema, calling its audience back.</p>
                  <blockquote className="border-l border-white/20 pl-8 text-2xl text-zinc-300 italic">
                    "We work not toward tenure but toward tenderness; not toward metrics but toward meaning."
                  </blockquote>
                  <p className="text-sm font-mono text-zinc-600 pt-6 uppercase tracking-widest leading-loose">
                    What if academia's spotlights aint on publication metrics, but now its stories spread the mobile screens as Threads, YouTube Shorts, Facebook Reels?
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section className="py-48 bg-zinc-950 relative">
            <div className="max-w-6xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-3 gap-12">
               <div className="lg:col-span-1 space-y-8">
                  <h3 className="text-4xl font-playfair text-white italic">The Cinema of <br/>The gray Zone.</h3>
                  <p className="text-zinc-500 text-sm leading-relaxed font-light">
                    The archive is inspired by cinematic studies of power, isolation, and institutional collapse. These are the lenses through which we view the "Factor-y of MIND"—a state of academic survival exhumed from the ghosts of neoliberalism.
                  </p>
                  <div className="pt-8 border-t border-zinc-900">
                    <span className="text-[10px] text-zinc-700 uppercase font-mono tracking-widest">Metadata: Cinematic Theory</span>
                  </div>
               </div>
               <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-8">
                  {[
                    { title: "After the Hunt", role: "Theoretical Lens", desc: "Exposing the hunting of truth in an ethical vacuum. How institutions preserve themselves through silence and the erasure of care." },
                    { title: "Tár", role: "The Audit culture", desc: "The standard deviation of creative power. When metrics begin to measure the soul's output and the maestro meets the audit." },
                    { title: "Sorry, Baby", role: "The ghost Story", desc: "A cinematic apology for the tenure track. Acknowledging the workforce that no longer exists in the permanent record." },
                    { title: "Whiplash", role: "Pedagogy of Pain", desc: "The fine line between excellence and destruction in the quest for survival. A necessary act of resistance." }
                  ].map((f) => (
                    <div key={f.title} className="p-10 border border-zinc-900 group hover:border-zinc-700 transition-all bg-black/40">
                      <span className="text-[8px] font-mono text-zinc-700 uppercase tracking-[0.4em] block mb-4">{f.role}</span>
                      <h4 className="text-2xl font-playfair italic text-white mb-6">{f.title}</h4>
                      <p className="text-sm text-zinc-500 leading-relaxed italic">{f.desc}</p>
                    </div>
                  ))}
               </div>
            </div>
          </section>

          <section className="py-48 px-8 bg-black">
             <div className="max-w-4xl mx-auto space-y-24">
                <div className="text-center space-y-6">
                  <h2 className="text-6xl font-playfair text-white italic">What's resonating the most to you?</h2>
                  <p className="text-zinc-500 text-[10px] tracking-[0.5em] uppercase">10 Archetypes of the gray Archive</p>
                </div>
                <div className="space-y-16">
                   <div className="grid grid-cols-1 gap-12">
                      {[
                        { text: "1. The Ethics Committee Never Meets: Chairing a non-existent committee that only convenes as email chains at 3am. Justice is a ghostly footnote in a PDF that won't load.", id: "SCENE_01" },
                        { text: "2. The Supervisors Who Vanish: Watching mentors disappear into better-funded city jobs, leaving only unread drafts, half-finished sentences, and corridor lights that never turn off.", id: "SCENE_02" },
                        { text: "3. The 50,000-Dollar Ruin: Studios closed by policy that priced degrees beyond reach. A building becomes a mausoleum of 'future-ready' slogans and empty marble hallways.", id: "SCENE_03" },
                        { text: "4. The Light Academia Filter Cracks: High-definition footage corrupts into gray static whenever an influencer approaches casualised staff offices or the basement archives.", id: "SCENE_04" },
                        { text: "5. After the Party, Before the Report: A single allegation turns a prestigious philosophy department into a maze of secret HR folders and competing narratives whispered in bars.", id: "SCENE_05" },
                        { text: "6. The Full Credits Roll First: A movie naming every invisible worker—sessionals, cleaners, admin—who begin to vanish from systems as soon as the project is funded.", id: "SCENE_06" },
                        { text: "7. Tenure as Hollow Victory: Reward is endless committee work managing 'reputational risk' in a sector permanently in crisis. The trophy is a desk in a windowless room.", id: "SCENE_07" },
                        { text: "8. The Dark Pedagogy Seminar: Discussing extinction and collapse at dusk in a room marked for demolition, while being marked down for being 'insufficiently resilient'.", id: "SCENE_08" },
                        { text: "9. Archive of Unfinished Dissertations: A locked basement holding incomplete fragments—proof that the work of the mind continues far beyond the reach of degrees.", id: "SCENE_09" },
                        { text: "10. The gray Campus That Films Itself: Security cameras capture late-night breakdowns as a gripping series for a content pipeline. We are the actors in a film we didn't cast.", id: "SCENE_10" }
                      ].map((item, idx) => (
                        <div key={idx} className="pb-12 border-b border-zinc-900 group cursor-pointer" onClick={() => { setThought(item.text); setView('input'); }}>
                           <div className="flex justify-between items-start">
                             <p className="text-zinc-500 font-playfair text-xl italic leading-relaxed group-hover:text-zinc-100 transition-colors flex-grow pr-8">
                               {item.text}
                             </p>
                             <div className="text-zinc-800 group-hover:text-white transition-all flex flex-col items-end">
                                <span className="text-[10px] font-mono mb-2">{item.id}</span>
                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4 13.5-13.5z"/></svg>
                             </div>
                           </div>
                        </div>
                      ))}
                   </div>
                </div>
             </div>
          </section>

          <section className="py-64 bg-zinc-950 relative overflow-hidden">
            <div className="absolute inset-0 opacity-40 z-0">
               <img src="https://lh3.googleusercontent.com/d/1c9J_mBu4Ay9Odgl_BiB5qs2tur_xJ8Tr" alt="The Factor-y of MIND" className="w-full h-full object-cover grayscale" />
            </div>
            <div className="absolute inset-0 bg-black/60 z-1"></div>
            <div className="max-w-5xl mx-auto text-center space-y-20 px-8 relative z-10">
              <h2 className="text-7xl md:text-10xl font-playfair factory-text uppercase tracking-tighter italic font-bold leading-none">The Factor-y <br/>of MIND</h2>
              <div className="space-y-12">
                <p className="text-zinc-200 text-2xl md:text-3xl font-playfair italic leading-relaxed max-w-3xl mx-auto">
                  "Juxtaposed against the Empire State of Mind, we author the impossible persistence of learning, one trembling frame at a time. Keep filming, keep writing, keep staying human behind the screen."
                </p>
                <div className="pt-12">
                  <button onClick={() => setView('synopses')} className="group relative px-20 py-8 overflow-hidden bg-white text-black font-bold uppercase tracking-[0.6em] text-[10px]">
                    <span className="relative z-10">Start Your Scene</span>
                    <div className="absolute inset-0 bg-zinc-200 translate-x-full group-hover:translate-x-0 transition-transform duration-700"></div>
                  </button>
                </div>
              </div>
            </div>
          </section>
        </div>
      )}

      {view === 'letter' && <OpenLetter onContinue={() => setView('synopses')} />}
      
      {view === 'synopses' && (
        <SynopsesGrid 
          onSelect={(c) => { setThought(c); setView('input'); }} 
          onCustom={() => { setThought(''); setView('input'); }} 
        />
      )}

      {view === 'manifesto' && (
        <Manifesto onAcknowledge={() => { setHasSeenManifesto(true); localStorage.setItem('graycademia_manifesto', 'true'); setView('library'); }} />
      )}

      {view === 'processing' && (
        <div className="fixed inset-0 z-[200] bg-black flex flex-col items-center justify-center space-y-12">
          <div className="relative w-24 h-24">
            <div className="absolute inset-0 border-2 border-zinc-900 rounded-full"></div>
            <div className="absolute inset-0 border-2 border-t-white rounded-full animate-spin"></div>
          </div>
          <p className="text-white font-playfair text-2xl italic animate-pulse">{loadingMsg}</p>
        </div>
      )}

      {view === 'vignette' && activeVignette && (
        <VignetteCarousel 
          vignette={activeVignette} 
          onClose={() => setView('input')} 
        />
      )}

      {view === 'input' && (
        <div className="flex-grow flex flex-col items-center justify-center p-6 md:p-12 bg-zinc-950 min-h-screen">
          <div className="max-w-4xl w-full space-y-12 animate-in fade-in slide-in-from-bottom-8 duration-1000">
            <div className="text-center space-y-4">
              <h2 className="text-5xl font-playfair text-zinc-200 italic">The Confessional.</h2>
              <p className="text-zinc-600 text-[10px] tracking-[0.4em] uppercase">Frame your narrative for the gray Archive</p>
            </div>
            
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] tracking-widest text-zinc-500 uppercase font-mono">Quantify your residence within the silent halls (Years of persistence):</label>
                <input 
                  type="text" 
                  value={years} 
                  onChange={(e) => setYears(e.target.value)} 
                  placeholder="e.g., 5 winters" 
                  className="w-full bg-zinc-900/40 border border-zinc-900 p-4 text-zinc-100 focus:outline-none focus:border-zinc-700 transition-all font-playfair italic"
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] tracking-widest text-zinc-500 uppercase font-mono">Record the span of your experiences:</label>
                <textarea
                  value={thought}
                  onChange={(e) => setThought(e.target.value)}
                  placeholder="Describe your moment of isolation... the unread feedback... the 3 AM corridor walk... or choose from our synopses."
                  className="w-full h-80 bg-zinc-900/40 backdrop-blur-sm border border-zinc-900 p-10 text-zinc-100 focus:outline-none focus:border-zinc-500 transition-all resize-none placeholder:text-zinc-800 leading-relaxed text-xl font-light font-playfair italic"
                />
              </div>
            </div>

            <div className="flex justify-center">
              <button onClick={handleGenerate} disabled={!thought.trim()} className="px-20 py-6 bg-white text-black font-bold uppercase tracking-[0.5em] text-[10px] disabled:opacity-20 transition-all">
                Generate Reel
              </button>
            </div>
          </div>
        </div>
      )}

      {view === 'library' && (
        <div className="flex-grow p-6 md:p-12 max-w-7xl mx-auto w-full bg-zinc-950 min-h-screen pt-56 pb-64 relative z-10">
          <div className="flex justify-between items-end border-b border-zinc-900 pb-8 mb-20 mt-16">
            <div className="space-y-2">
              <h2 className="text-5xl font-playfair font-light text-zinc-200 italic">The Archive Collage.</h2>
              <p className="text-zinc-600 text-[10px] tracking-widest uppercase">The collective script in progress</p>
            </div>
            <span className="text-[10px] text-zinc-700 font-mono tracking-widest">{library.length} REELS_COLLECTED</span>
          </div>
          <div className="space-y-40">
            {Object.entries(groupedLibrary).length === 0 ? (
              <div className="h-96 flex flex-col items-center justify-center space-y-8">
                <p className="text-zinc-700 italic font-playfair text-3xl">The archive is a soundless reel.</p>
                <button onClick={() => setView('synopses')} className="text-[10px] tracking-widest text-zinc-500 border-b border-zinc-800 pb-2 hover:text-white hover:border-white transition-all">Begin your first frame</button>
              </div>
            ) : (
              Object.entries(groupedLibrary).map(([theme, items]) => (
                <section key={theme} className="space-y-12">
                  <div className="flex items-center space-x-6">
                    <span className="h-[1px] w-24 bg-zinc-800"></span>
                    <h3 className="text-3xl font-playfair italic text-white/40 uppercase tracking-widest">{theme}</h3>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
                    {(items as Vignette[]).map((item) => (
                      <div key={item.id} className="group relative aspect-[3/4] border border-zinc-900 bg-zinc-900/10 hover:border-zinc-500 transition-all cursor-pointer p-10 flex flex-col justify-between overflow-hidden"
                           onClick={() => { setActiveVignette(item); setView('vignette'); }}>
                        <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        <div className="space-y-6 relative z-10">
                          <span className="text-[8px] font-mono text-zinc-700 uppercase">Scan_ID: {item.id.slice(0,8)}</span>
                          <h4 className="text-2xl font-playfair italic text-zinc-200 leading-tight">{item.title}</h4>
                          <p className="text-sm text-zinc-500 italic line-clamp-6 leading-relaxed">"{item.originalThought}"</p>
                        </div>
                        <div className="pt-8 border-t border-zinc-900 flex justify-between items-center relative z-10">
                          <button onClick={(e) => { e.stopPropagation(); deleteFromLibrary(item.id); }} className="text-zinc-800 hover:text-red-900 text-[8px] uppercase font-mono transition-colors">[DELETE]</button>
                          <span className="text-[9px] text-zinc-100 opacity-0 group-hover:opacity-100 transition-all tracking-widest uppercase">View Reel →</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              ))
            )}
          </div>
        </div>
      )}
    </Layout>
  );
};

export default App;
