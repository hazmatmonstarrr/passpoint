import React, { useState, useEffect } from 'react';
import TsaView from './TsaView';

export default function MrzVerifier({ database }) {
  const [input, setInput] = useState('');
  const [parsedData, setParsedData] = useState({
    firstName: '-',
    middleName: '-',
    lastName: '-',
    country: '-'
  });

  useEffect(() => {
    if (input.length >= 5) {
      // 1. Extract Country
      const code = input.substring(2, 5).toUpperCase();
      const countryName = database[code] || `Unknown (${code})`;

      // 2. Extract Names (Standard ICAO 9303 logic)
      if (input.length >= 44) {
        const nameSection = input.substring(5).replace(/<+$/g, '');
        const [last, given] = nameSection.split('<<');
        
        if (last && given) {
          const givenParts = given.split('<');
          setParsedData({
            country: countryName,
            lastName: last.replace(/</g, ' '),
            firstName: givenParts[0] || '-',
            middleName: givenParts.slice(1).join(' ') || '-'
          });
        }
      } else {
        setParsedData(prev => ({ ...prev, country: countryName }));
      }
    } else {
      setParsedData({ firstName: '-', middleName: '-', lastName: '-', country: '-' });
    }
  }, [input, database]);

  return (
    <div className="flex flex-col gap-6 animate-in slide-in-from-bottom-4 duration-500">
      {/* INPUT PANEL */}
      <div className="panel">
        <div className="flex items-center gap-2 mb-3">
          <span className="text-[#60a5fa] font-bold text-lg">🛡️</span>
          <label className="text-sm font-bold text-white uppercase tracking-wider">MRZ String Verifier</label>
        </div>
        <textarea 
          rows="2"
          value={input} 
          onChange={(e) => setInput(e.target.value)} 
          placeholder="Paste the 44-character MRZ line here..."
          className="input-box w-full font-mono tracking-widest resize-none border-blue-500/30"
        />
        <p className="text-[10px] text-blue-300/60 mt-3 italic">
          Tip: Paste the bottom line of your passport to see if a computer can read your names correctly.
        </p>
      </div>

      {/* SYSTEM INTERPRETATION PANEL */}
      <div className="panel bg-blue-900/10">
        <div className="flex items-center gap-2 mb-4">
          <span className="text-xs font-bold text-blue-400 uppercase tracking-widest">Human Readable Results</span>
        </div>
        
        <div className="grid grid-cols-1 gap-3">
          <div className="flex justify-between items-center p-2 border-b border-white/5">
            <span className="text-[10px] text-white/40 uppercase">Nationality</span>
            <span className="text-sm font-bold text-white">{parsedData.country}</span>
          </div>
          <div className="flex justify-between items-center p-2 border-b border-white/5">
            <span className="text-[10px] text-white/40 uppercase">Surname</span>
            <span className="text-sm font-bold text-blue-100">{parsedData.lastName}</span>
          </div>
          <div className="flex justify-between items-center p-2 border-b border-white/5">
            <span className="text-[10px] text-white/40 uppercase">Given Names</span>
            <span className="text-sm font-bold text-blue-100">{parsedData.firstName} {parsedData.middleName !== '-' ? parsedData.middleName : ''}</span>
          </div>
        </div>
      </div>

      {/* SHARED COMPONENT: TSA VISUALIZER */}
      <TsaView mrz={input} isValid={input.length === 44} />
    </div>
  );
}