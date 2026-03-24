import React from 'react';

export default function TsaView({ mrz, isValid }) {
  return (
    <div className={`p-4 rounded-xl border transition-all ${isValid ? 'bg-green-500/10 border-green-500/30' : 'bg-black/20 border-white/10'}`}>
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="text-lg">🛡️</span>
          <label className="text-[10px] font-extrabold uppercase tracking-widest text-white/70">TSA Checkpoint View</label>
        </div>
        <div className={`px-2 py-0.5 rounded text-[9px] font-bold ${isValid ? 'bg-green-500 text-white' : 'bg-gray-700 text-gray-400'}`}>
          {isValid ? 'SYSTEM VERIFIED' : 'WAITING...'}
        </div>
      </div>

      <div className="font-mono bg-black/40 p-3 rounded border border-white/5 space-y-3">
        <div>
          <p className="text-[9px] text-blue-400/60 mb-1 uppercase tracking-tighter">Raw MRZ Stream</p>
          <p className="text-[11px] text-white break-all tracking-[0.2em]">{mrz || "--------------------------------------------"}</p>
        </div>
        
        <div className="grid grid-cols-2 gap-y-2 pt-2 border-t border-white/5 text-[9px]">
          <p className="text-blue-300/50">PARSE_STATUS: <span className={isValid ? "text-green-400" : "text-gray-500"}>{isValid ? "SUCCESS" : "NULL"}</span></p>
          <p className="text-blue-300/50">ICAO_COMPLIANCE: <span className="text-white">9303_L1</span></p>
          <p className="text-blue-300/50">AUTO_GATE: <span className="text-white">READY</span></p>
        </div>
      </div>
    </div>
  );
}