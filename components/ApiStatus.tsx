'use client';

import { useState, useEffect } from 'react';
import { Zap, Database, TrendingUp } from 'lucide-react';

export default function ApiStatus() {
  const [apiInUse, setApiInUse] = useState<'api-football' | 'sportsdb' | 'unknown'>('unknown');
  const [cacheHitRate, setCacheHitRate] = useState(0);

  useEffect(() => {
    // Check which API is configured
    const hasApiFootballKey = process.env.NEXT_PUBLIC_API_FOOTBALL_KEY;
    setApiInUse(hasApiFootballKey ? 'api-football' : 'sportsdb');

    // Monitor console logs for cache hits (simple implementation)
    // In production, you'd use proper analytics
    const logs: string[] = [];
    const originalLog = console.log;
    console.log = (...args) => {
      logs.push(args.join(' '));
      if (logs.length > 100) logs.shift();
      
      const cacheHits = logs.filter(l => l.includes('Cache hit')).length;
      const total = logs.filter(l => l.includes('Cache hit') || l.includes('Fetched')).length;
      setCacheHitRate(total > 0 ? Math.round((cacheHits / total) * 100) : 0);
      
      originalLog.apply(console, args);
    };

    return () => {
      console.log = originalLog;
    };
  }, []);

  return (
    <div className="fixed bottom-4 right-4 bg-slate-800/90 backdrop-blur-sm border border-slate-700 rounded-lg p-4 shadow-xl max-w-xs z-50">
      <div className="flex items-center gap-2 mb-3">
        <Database className="h-5 w-5 text-emerald-400" />
        <h3 className="font-bold text-white text-sm">API Status</h3>
      </div>

      {/* Current API */}
      <div className="space-y-2 text-sm">
        <div className="flex justify-between items-center">
          <span className="text-slate-400">Data Source:</span>
          <span className="text-white font-semibold">
            {apiInUse === 'api-football' ? 'API-Football' : apiInUse === 'sportsdb' ? 'TheSportsDB' : 'Loading...'}
          </span>
        </div>

        {/* Cost Status */}
        <div className="flex justify-between items-center">
          <span className="text-slate-400">Cost:</span>
          <span className="text-emerald-400 font-bold flex items-center gap-1">
            <Zap className="h-3 w-3" />
            FREE
          </span>
        </div>

        {/* Cache Hit Rate */}
        {cacheHitRate > 0 && (
          <div className="flex justify-between items-center">
            <span className="text-slate-400">Cache Efficiency:</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <TrendingUp className="h-3 w-3" />
              {cacheHitRate}%
            </span>
          </div>
        )}

        {/* Limit Info */}
        {apiInUse === 'api-football' && (
          <div className="mt-3 pt-3 border-t border-slate-700 text-xs text-slate-500">
            Free Tier: 100 requests/day
          </div>
        )}
        {apiInUse === 'sportsdb' && (
          <div className="mt-3 pt-3 border-t border-slate-700 text-xs text-slate-500">
            Unlimited requests ✨
          </div>
        )}
      </div>
    </div>
  );
}
