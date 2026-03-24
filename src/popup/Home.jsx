import React from 'react';

export default function Home({ onNavigate }) {
  const tools = [
    { id: 'generator', title: 'MRZ Generator', icon: '📝', desc: 'Build a TSA-verified name format.' },
    { id: 'verifier', title: 'MRZ Verifier', icon: '🛡️', desc: 'Scan and validate existing MRZ lines.' },
    { id: 'expiry', title: 'Passport Expiry', icon: '📅', desc: 'Check if your travel docs are valid.' }
  ];
    
  return (
    <div className="flex flex-col gap-5 animate-in fade-in duration-500">
      {/* Centered Sub-Header */}
      <div className="mb-2 text-center">
        <h2 className="text-blue-400 font-bold text-xs uppercase tracking-[0.2em] mb-1">Travel Toolkit</h2>
        <p className="text-white/60 text-sm">Select a tool to begin your verification.</p>
      </div>

      {tools.map((tool) => (
        <button
          key={tool.id}
          onClick={() => onNavigate(tool.id)}
          // CHANGED: items-center and text-center for the vertical stack
          className="panel group flex flex-col items-center text-center gap-4 hover:border-blue-500/50 hover:bg-blue-600/10 transition-all active:scale-[0.98] w-full"
        >
          <div className="text-3xl group-hover:scale-125 transition-transform duration-300">
            {tool.icon}
          </div>
          
          <div>
            <h3 className="font-bold text-white text-xl mb-1">{tool.title}</h3>
            <p className="text-xs text-blue-200/60 leading-relaxed max-w-[200px]">
              {tool.desc}
            </p>
          </div>

          {/* Centered Arrow at the bottom */}
          <div className="text-blue-500/40 group-hover:text-blue-400 group-hover:translate-y-1 transition-all">
            <span className="text-lg">➔</span>
          </div>

          {/* PRIVACY FOOTER */}
          <div className="mt-4 p-4 bg-green-500/5 border border-green-500/20 rounded-xl">
            <div className="flex items-center gap-2 mb-1 justify-center">
              <span className="text-[10px]">🔒</span>
              <span className="text-[9px] font-black text-green-400/80 uppercase tracking-widest">Privacy Verified</span>
            </div>
            <p className="text-[9px] text-white/30 text-center leading-tight">
              All travel data is encrypted and stored locally on your device. Passpoint never transmits your personal information.
            </p>
          </div>
        </button>
      ))}
    </div>
  );

}