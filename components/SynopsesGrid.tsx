
import React from 'react';

const SYNOPSES = [
  { id: 1, title: "The Ethics Committee Never Meets", content: "A mid-career lecturer is asked to chair a non-existent ethics committee that only convenes as email chains in her inbox at 3am." },
  { id: 2, title: "The Supervisors Who Vanish", content: "A first-generation PhD student watches supervisors disappear one by one into better-funded city jobs, leaving only unread drafts." },
  { id: 3, title: "The 50,000-Dollar Ruin", content: "Students wander through studios closed by a policy that priced their degrees beyond reach. A mausoleum of 'future-ready' slogans." },
  { id: 4, title: "The Light Academia Filter Cracks", content: "An influencer's Dark Academia footage keeps corrupting into gray static whenever she approaches casualised staff offices." },
  { id: 5, title: "After the Party, Before the Report", content: "A single allegation after a wine-soaked party turns the campus into a maze of competing narratives and secret HR folders." },
  { id: 6, title: "The Full Credits Roll First", content: "A film-studies tutor screens a movie that opens with a long credit list naming every invisible worker—sessionals, cleaners, admin." },
  { id: 7, title: "Tenure as Hollow Victory", content: "Two professors finally secure tenure, only to find reward is endless committee work managing 'reputational risk'." },
  { id: 8, title: "The Dark Pedagogy Seminar", content: "A clandestine seminar meets at dusk to discuss extinction and collapse, marked down for being 'insufficiently resilient'." },
  { id: 9, title: "Archive of Unfinished Dissertations", content: "In a locked basement, an archive holds chapters abandoned when funding ended or care responsibilities took over." },
  { id: 10, title: "The gray Campus That Films Itself", content: "Security cameras double as an auto-curating film project, capturing late-night breakdowns as a gripping series." }
];

interface Props {
  onSelect: (content: string) => void;
  onCustom: () => void;
}

const SynopsesGrid: React.FC<Props> = ({ onSelect, onCustom }) => {
  return (
    <div className="min-h-screen bg-black py-24 px-8 pb-40">
      <div className="max-w-6xl mx-auto space-y-16">
        <header className="text-center space-y-4">
          <h2 className="text-4xl md:text-6xl font-playfair italic text-white">Choose Your Frame</h2>
          <p className="text-zinc-500 text-[10px] tracking-[0.5em] uppercase">10 Archetypes of the gray Zone</p>
        </header>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SYNOPSES.map((s) => (
            <button key={s.id} onClick={() => onSelect(s.content)} className="group text-left p-8 border border-zinc-900 bg-zinc-950 hover:border-zinc-600 transition-all space-y-4 relative overflow-hidden">
              <div className="flex justify-between items-start">
                <span className="text-[9px] font-mono text-zinc-800 group-hover:text-zinc-500">SCENE_{s.id.toString().padStart(2, '0')}</span>
                <svg className="text-zinc-800 group-hover:text-white transition-colors" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
              </div>
              <h3 className="text-xl font-playfair italic text-zinc-100 group-hover:text-white">{s.title}</h3>
              <p className="text-sm text-zinc-500 leading-relaxed line-clamp-3">{s.content}</p>
            </button>
          ))}
          <button onClick={onCustom} className="group p-8 border border-dashed border-zinc-800 flex flex-col items-center justify-center text-center space-y-4 hover:border-zinc-500 transition-all bg-zinc-900/10">
            <h3 className="text-xl font-playfair italic text-zinc-400">A New Confession</h3>
            <p className="text-xs text-zinc-700 uppercase tracking-widest">Compose an original scene</p>
            <svg className="text-zinc-600" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14M5 12h14"/></svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default SynopsesGrid;
