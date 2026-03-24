import { useState, useEffect } from 'react';
import Home from './Home';
import MrzGenerator from './MrzGenerator';
import PassportExpiry from './PassportExpiry';
import MrzVerifier from './MrzVerifier';
import './App.css';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [countryDatabase, setCountryDatabase] = useState({});
  const [isLoading, setIsLoading] = useState(true);

  // Pull Live Global Registry (Needed for Generator and Verifier)
  useEffect(() => {
    fetch('https://raw.githubusercontent.com/lukes/ISO-3166-Countries-with-Regional-Codes/master/slim-3/slim-3.json')
      .then(res => res.json())
      .then(data => {
        const lookup = {};
        data.forEach(item => { lookup[item["alpha-3"]] = item.name; });
        setCountryDatabase(lookup);
        setIsLoading(false);
      })
      .catch(err => console.error("Database sync failed:", err));
  }, []);

  return (
    <div className="app-container theme-dark">
      
      {/* PERSISTENT HEADER - Centered */}
      <div className="flex flex-col items-center text-center mb-8">
        <h1 className="brand-title">Passpoint</h1>
        <div className="flex items-center gap-2 justify-center mb-4">
          <div className={`w-2 h-2 rounded-full animate-pulse ${isLoading ? 'bg-yellow-500' : 'bg-green-500'}`}></div>
          <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest">
            {isLoading ? 'Syncing Registry...' : 'System Online'}
          </span>
        </div>

        {/* Close Button - Centered under the title */}
        {currentPage !== 'home' && (
          <button 
            onClick={() => setCurrentPage('home')}
            className="text-[10px] font-bold text-blue-400 hover:text-white border border-blue-400/30 px-4 py-1.5 rounded-full transition-all bg-blue-500/5 hover:bg-blue-500/20"
          >
            ✕ CLOSE TOOL
          </button>
        )}
      </div>

      {/* PAGE SWITCHER */}
      <div className="flex-grow">
        {currentPage === 'home' && (
          <Home onNavigate={(page) => setCurrentPage(page)} />
        )}

        {currentPage === 'generator' && (
          <MrzGenerator database={countryDatabase} />
        )}

        {currentPage === 'verifier' && (
          <MrzVerifier database={countryDatabase} />
        )}

        {currentPage === 'expiry' && (
          <PassportExpiry />
        )}
      </div>

      {/* PERSISTENT FOOTER */}
      <div className="mt-auto pt-8 pb-2 text-center text-[10px] font-bold text-white/20 uppercase tracking-[0.3em]">
        Verified Travel Protocol v1.0
      </div>
    </div>
  );
}

export default App;