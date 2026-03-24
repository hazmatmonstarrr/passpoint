import { useState, useEffect } from 'react';
import CountrySelect from './CountrySelect';
import TsaView from './TsaView';
import './App.css';

export default function MrzGenerator({ database }) {
  const [copied, setCopied] = useState(false);

  // --- 1. PERSISTENT STATE (Loads from Browser Memory) ---
  const [firstName, setFirstName] = useState(localStorage.getItem('pp_firstName') || '');
  const [middleName, setMiddleName] = useState(localStorage.getItem('pp_middleName') || '');
  const [lastName, setLastName] = useState(localStorage.getItem('pp_lastName') || '');
  const [nationality, setNationality] = useState(localStorage.getItem('pp_nationality') || '');
  const [mrzInput, setMrzInput] = useState('');

  // --- 2. THE STORAGE SYNC (Saves as you type) ---
  useEffect(() => {
    localStorage.setItem('pp_firstName', firstName);
    localStorage.setItem('pp_middleName', middleName);
    localStorage.setItem('pp_lastName', lastName);
    localStorage.setItem('pp_nationality', nationality);
  }, [firstName, middleName, lastName, nationality]);

  // --- 3. THE GENERATOR LOGIC ---
  useEffect(() => {
    if (firstName || lastName) {
      // Use the database passed from App.jsx
      const isoCode = Object.keys(database).find(key => database[key] === nationality) || "XXX";
      
      const cleanLast = lastName.toUpperCase().trim().replace(/\s/g, '<');
      const cleanFirst = firstName.toUpperCase().trim().replace(/\s/g, '<');
      const cleanMiddle = middleName.toUpperCase().trim().replace(/\s/g, '<');
      
      let mrz = `P<${isoCode}${cleanLast}<<${cleanFirst}`;
      if (cleanMiddle) mrz += `<${cleanMiddle}`;
      
      // ICAO Standard: Pad to exactly 44 characters
      setMrzInput(mrz.padEnd(44, '<').substring(0, 44));
    } else {
      setMrzInput('');
    }
  }, [firstName, middleName, lastName, nationality, database]);

  const copyToClipboard = () => {
    if (!mrzInput) return;
    navigator.clipboard.writeText(mrzInput);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex flex-col gap-6 animate-in slide-in-from-bottom-4 duration-500">
      
      {/* PANEL: GENERATED MRZ */}
      <div className="panel bg-blue-900/10 border-blue-500/30 relative">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <span className="text-lg">📝</span>
            <label className="text-xs font-extrabold uppercase tracking-widest text-blue-400">Generated MRZ</label>
          </div>
          
          <button 
            onClick={copyToClipboard}
            disabled={!mrzInput}
            className={`text-[10px] font-bold px-3 py-1 rounded-full border transition-all flex items-center gap-1.5 ${
              copied 
              ? 'bg-green-500/20 border-green-500 text-green-400' 
              : 'bg-blue-500/10 border-blue-500/40 text-blue-300 hover:bg-blue-500 hover:text-white'
            }`}
          >
            {copied ? '✅ COPIED' : '📋 COPY'}
          </button>
        </div>
        
        <p className="font-mono text-xs bg-black/40 p-4 rounded border border-blue-500/20 text-white break-all tracking-[0.2em]">
          {mrzInput || "AWAITING DATA INPUT..."}
        </p>
      </div>

      {/* INPUT: NATIONALITY */}
      <div className="panel">
        <div className="flex items-center gap-2 mb-3">
          <span className="text-[#60a5fa] font-bold text-lg">🛂</span>
          <label className="text-sm font-bold text-white uppercase tracking-wider">Nationality</label>
        </div>
        <CountrySelect 
          database={database} 
          selected={nationality} 
          onSelect={(val) => setNationality(val)} 
        />
      </div>

      {/* INPUT: IDENTITY DETAILS */}
      <div className="panel">
        <div className="flex items-center gap-2 mb-4">
          <span className="text-[#60a5fa] font-bold text-lg">🪪</span>
          <label className="text-sm font-bold text-white uppercase tracking-wider">Identity Details</label>
        </div>
        <div className="flex flex-col gap-4">
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-blue-300/70 uppercase">First Name</label>
            <input type="text" value={firstName} onChange={(e) => setFirstName(e.target.value)} className="input-box" placeholder="e.g. JANE" />
          </div>
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-blue-300/70 uppercase">Middle Name (Optional)</label>
            <input type="text" value={middleName} onChange={(e) => setMiddleName(e.target.value)} className="input-box" placeholder="e.g. MARY" />
          </div>
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-blue-300/70 uppercase">Last Name / Surname</label>
            <input type="text" value={lastName} onChange={(e) => setLastName(e.target.value)} className="input-box" placeholder="e.g. SMITH" />
          </div>
        </div>
      </div>

      {/* OUTPUT: TSA VIEW */}
      <TsaView mrz={mrzInput} isValid={mrzInput.length >= 44} />

      <div className="pb-6">
        <button className="w-full bg-blue-600 py-4 rounded-xl font-bold text-white shadow-xl hover:bg-blue-500 transition-all active:scale-95">
          Validate for Boarding Pass
        </button>
      </div>
    </div>
  );
}