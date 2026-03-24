import React, { useState, useEffect } from 'react';

export default function CountrySelect({ database, selected, onSelect }) {
  const [query, setQuery] = useState(selected || '');
  const [isOpen, setIsOpen] = useState(false);

  // Syncs the text box if the MRZ detector finds a country
  useEffect(() => {
    setQuery(selected);
  }, [selected]);

  // Filters the top 5 matches
  const results = Object.entries(database).filter(([code, name]) => 
    name.toLowerCase().includes(query.toLowerCase()) || 
    code.toLowerCase().includes(query.toLowerCase())
  ).slice(0, 5);

  // NEW: The Keyboard Handler
  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && results.length > 0) {
      const [code, name] = results[0]; // Grab the very first result
      onSelect(name);
      setQuery(name);
      setIsOpen(false);
      e.target.blur(); // Removes focus from the box after selecting
    }
  };

  return (
    <div className="relative w-full">
      <div className="flex items-center gap-3 bg-black/20 border border-blue-300/30 rounded-lg p-3">
        <span className="text-xl">🌍</span>
        <input 
          type="text"
          placeholder="Search Country or Code..."
          value={query}
          onFocus={() => setIsOpen(true)}
          onKeyDown={handleKeyDown} // Trigger the Enter key logic
          onChange={(e) => { 
            setQuery(e.target.value); 
            setIsOpen(true);
            if (e.target.value === '') onSelect('');
          }}
          className="bg-transparent border-none text-white font-semibold text-sm w-full focus:outline-none"
        />
      </div>

      {isOpen && query && results.length > 0 && (
        <div 
          className="absolute top-[calc(100%+8px)] left-0 w-full bg-[#1e293b] border border-blue-500/50 rounded-xl z-[999] shadow-2xl overflow-hidden backdrop-blur-md"
          style={{ cursor: 'default' }} 
        >
          {results.map(([code, name]) => (
            <div 
              key={code}
              onClick={() => {
                onSelect(name);
                setQuery(name);
                setIsOpen(false);
              }}
              /* - flex justify-between: FORCES Name to left and Code to right
                 - pl-8: Aligns text under the input field's "m" or "a"
                 - cursor-pointer: Changes cursor to the selection hand
              */
              className="p-4 hover:bg-blue-600/40 cursor-pointer flex justify-between items-center border-b border-white/5 last:border-none transition-all"
              style={{ cursor: 'pointer' }}
            >
              <span className="text-sm font-bold text-white pl-8">
                {name}
              </span>

              <span className="text-[10px] font-mono text-blue-400 bg-blue-400/10 px-2 py-1 rounded uppercase min-w-[45px] text-center ml-4">
                {code}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}