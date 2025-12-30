
import React from 'react';

interface Props {
  children: React.ReactNode;
  activeTab: string;
  onTabChange: (tab: any) => void;
}

const Layout: React.FC<Props> = ({ children, activeTab, onTabChange }) => {
  return (
    <div className="min-h-screen flex flex-col bg-black selection:bg-zinc-700 selection:text-white">
      {/* Magnified Floating Navigation Dock - High Z-index for visibility */}
      <nav className="fixed bottom-10 left-1/2 -translate-x-1/2 z-[300] px-4">
        <div className="bg-zinc-950/90 backdrop-blur-2xl border border-white/5 p-2 rounded-2xl flex items-center space-x-1 shadow-[0_30px_60px_rgba(0,0,0,0.8)]">
          <NavItem 
            isActive={activeTab === 'intro'} 
            onClick={() => onTabChange('intro')} 
            label="The Overview" 
            icon={
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
            } 
          />
          <div className="w-[1px] h-6 bg-zinc-800 mx-1"></div>
          <NavItem 
            isActive={activeTab === 'input' || activeTab === 'letter' || activeTab === 'synopses'} 
            onClick={() => onTabChange('input')} 
            label="The Confessional" 
            icon={<span className="font-bold text-xs font-mono">S</span>} 
          />
          <div className="w-[1px] h-6 bg-zinc-800 mx-1"></div>
          <NavItem 
            isActive={activeTab === 'library' || activeTab === 'manifesto'} 
            onClick={() => onTabChange('library')} 
            label="The Archive" 
            icon={<span className="font-bold text-xs font-mono">A</span>} 
          />
        </div>
      </nav>

      <main className="flex-grow flex flex-col overflow-x-hidden relative z-0">
        {children}
      </main>

      <footer className="p-16 border-t border-zinc-950 bg-black text-zinc-800 text-[8px] tracking-[0.6em] uppercase text-center pb-40">
        © 2025 GrAycademia • A Collective Script in Progress • Persistence as Radical Act
      </footer>
    </div>
  );
};

const NavItem = ({ isActive, onClick, label, icon }: { isActive: boolean, onClick: () => void, label: string, icon: React.ReactNode }) => (
  <button 
    onClick={onClick}
    className={`group relative flex items-center justify-center w-14 h-14 rounded-xl transition-all duration-500 ${
      isActive ? 'bg-white text-black scale-110 shadow-2xl' : 'text-zinc-600 hover:bg-zinc-900 hover:text-zinc-200 hover:scale-125'
    }`}
  >
    {icon}
    <span className="absolute -top-14 left-1/2 -translate-x-1/2 px-4 py-2 bg-zinc-900 text-white text-[8px] uppercase tracking-[0.3em] rounded border border-zinc-800 opacity-0 group-hover:opacity-100 transition-all duration-300 whitespace-nowrap pointer-events-none transform translate-y-2 group-hover:translate-y-0 shadow-2xl">
      {label}
    </span>
    {isActive && (
       <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-black rounded-full"></div>
    )}
  </button>
);

export default Layout;
