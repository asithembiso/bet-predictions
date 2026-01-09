import Navbar from '@/components/Navbar';
import { SUPPORTED_LEAGUES } from '@/lib/utils';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function LeaguesPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <Navbar />

      <main className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">Supported Leagues</h1>
          <p className="text-slate-400">
            Browse predictions and statistics from top European football leagues
          </p>
        </div>

        {/* Leagues Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SUPPORTED_LEAGUES.map((league) => (
            <Link
              key={league.code}
              href={`/predictions?league=${league.code}`}
              className="group bg-slate-800/50 border border-slate-700 rounded-xl p-6 hover:border-emerald-400 transition"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <span className="text-4xl">{league.flag}</span>
                  <div>
                    <h3 className="text-xl font-bold text-white group-hover:text-emerald-400 transition">
                      {league.name}
                    </h3>
                    <p className="text-sm text-slate-400">{league.country}</p>
                  </div>
                </div>
                <ArrowRight className="h-5 w-5 text-slate-600 group-hover:text-emerald-400 transition" />
              </div>

              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-700">
                <div>
                  <p className="text-xs text-slate-500 mb-1">Teams</p>
                  <p className="text-white font-bold">18-20</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 mb-1">Matches/Week</p>
                  <p className="text-white font-bold">9-10</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 mb-1">Status</p>
                  <p className="text-emerald-400 font-bold text-xs">Active</p>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Coming Soon */}
        <div className="mt-12 bg-slate-800/50 border border-slate-700 rounded-xl p-8 text-center">
          <h3 className="text-2xl font-bold text-white mb-4">More Leagues Coming Soon</h3>
          <p className="text-slate-400 mb-6">
            We're constantly expanding our coverage to include more leagues from around the world.
            Stay tuned for updates!
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {['🇧🇷 Brasileirão', '🇦🇷 Liga Argentina', '🇲🇽 Liga MX', '🇯🇵 J-League', '🇺🇸 MLS'].map((league) => (
              <span
                key={league}
                className="px-4 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-slate-400 text-sm"
              >
                {league}
              </span>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
