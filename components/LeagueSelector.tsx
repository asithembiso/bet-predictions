'use client';

import { useState } from 'react';
import { SUPPORTED_LEAGUES } from '@/lib/utils';
import { ChevronDown } from 'lucide-react';

interface LeagueSelectorProps {
  selectedLeague: string;
  onLeagueChange: (leagueCode: string) => void;
}

export default function LeagueSelector({ 
  selectedLeague, 
  onLeagueChange 
}: LeagueSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);

  const selectedLeagueData = SUPPORTED_LEAGUES.find(l => l.code === selectedLeague);

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full md:w-64 flex items-center justify-between gap-2 px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white hover:border-emerald-400 transition"
      >
        <span className="flex items-center gap-2">
          <span className="text-xl">{selectedLeagueData?.flag}</span>
          <span className="font-semibold">{selectedLeagueData?.name}</span>
        </span>
        <ChevronDown className={`h-4 w-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <>
          <div 
            className="fixed inset-0 z-10" 
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute top-full mt-2 w-full md:w-64 bg-slate-800 border border-slate-700 rounded-lg shadow-xl z-20 max-h-96 overflow-y-auto">
            {SUPPORTED_LEAGUES.map((league) => (
              <button
                key={league.code}
                onClick={() => {
                  onLeagueChange(league.code);
                  setIsOpen(false);
                }}
                className={`w-full flex items-center gap-2 px-4 py-3 hover:bg-slate-700 transition text-left ${
                  league.code === selectedLeague ? 'bg-slate-700 text-emerald-400' : 'text-white'
                }`}
              >
                <span className="text-xl">{league.flag}</span>
                <div>
                  <div className="font-semibold">{league.name}</div>
                  <div className="text-xs text-slate-400">{league.country}</div>
                </div>
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
