import React, { useState, useEffect } from 'react';

export default function PassportExpiry() {
  const [expiryDate, setExpiryDate] = useState('');
  const [status, setStatus] = useState({ label: 'Awaiting Date', color: 'text-gray-400', icon: '📅' });

  useEffect(() => {
    if (!expiryDate) return;

    const today = new Date("2026-03-23"); // Using today's date
    const expiry = new Date(expiryDate);
    
    // Calculate difference in months
    const diffTime = expiry - today;
    const diffMonths = diffTime / (1000 * 60 * 60 * 24 * 30.44);

    if (expiry < today) {
      setStatus({ label: 'EXPIRED', color: 'text-red-500', icon: '🚫', desc: 'This passport is no longer valid for travel.' });
    } else if (diffMonths < 6) {
      setStatus({ label: 'HIGH RISK', color: 'text-yellow-500', icon: '⚠️', desc: 'Many countries require 6+ months of validity. You may be denied entry.' });
    } else {
      setStatus({ label: 'TRAVEL READY', color: 'text-green-500', icon: '✅', desc: 'Your passport meets the standard 6-month validity rule.' });
    }
  }, [expiryDate]);

  return (
    <div className="flex flex-col gap-6 animate-in slide-in-from-bottom-4 duration-500">
      <div className="panel">
        <div className="flex items-center gap-2 mb-4">
          <span className="text-[#60a5fa] font-bold text-lg">📅</span>
          <label className="text-sm font-bold text-white uppercase tracking-wider">Expiry Checker</label>
        </div>
        
        <div className="space-y-4">
          <div className="flex flex-col gap-2">
            <label className="text-[10px] font-bold text-blue-300/70 uppercase">Passport Expiration Date</label>
            <input 
              type="date" 
              value={expiryDate} 
              onChange={(e) => setExpiryDate(e.target.value)} 
              className="input-box [color-scheme:dark]" 
            />
          </div>
        </div>
      </div>

      {/* DYNAMIC STATUS CARD */}
      <div className={`panel border-l-4 transition-all duration-500 ${expiryDate ? 'opacity-100 scale-100' : 'opacity-50 scale-95'}`} 
           style={{ borderColor: expiryDate ? (status.label === 'TRAVEL READY' ? '#22c55e' : (status.label === 'EXPIRED' ? '#ef4444' : '#eab308')) : 'transparent' }}>
        <div className="flex items-start gap-4">
          <div className="text-3xl">{status.icon}</div>
          <div>
            <h3 className={`font-black text-xl tracking-tighter ${status.color}`}>{status.label}</h3>
            <p className="text-xs text-blue-100/60 leading-relaxed mt-1">
              {status.desc || "Select your passport's expiration date to check global travel eligibility."}
            </p>
          </div>
        </div>
      </div>

      <div className="bg-blue-900/10 p-4 rounded-xl border border-blue-500/10">
        <p className="text-[10px] text-blue-300/80 leading-relaxed">
          <b>The 6-Month Rule:</b> Most international destinations (including the EU and SE Asia) require your passport to be valid for at least 6 months beyond your date of stay.
        </p>
      </div>
    </div>
  );
}