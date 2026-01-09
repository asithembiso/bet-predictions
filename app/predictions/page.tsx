'use client';

import { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import MatchCard from '@/components/MatchCard';
import LeagueSelector from '@/components/LeagueSelector';
import ApiStatus from '@/components/ApiStatus';
import { footballApi, predictionService, oddsService } from '@/lib/api';
import { getUpcomingDateRange } from '@/lib/utils';
import { Match, Prediction, Odds } from '@/types/football';
import { Loader2, Calendar, Filter } from 'lucide-react';

export default function PredictionsPage() {
  const [selectedLeague, setSelectedLeague] = useState('PL');
  const [matches, setMatches] = useState<Match[]>([]);
  const [predictions, setPredictions] = useState<Prediction[]>([]);
  const [oddsData, setOddsData] = useState<Map<number, Odds>>(new Map());
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | 'high-confidence'>('all');

  useEffect(() => {
    loadData();
  }, [selectedLeague]);

  async function loadData() {
    setLoading(true);
    try {
      const dateRange = getUpcomingDateRange();
      const matchesData = await footballApi.getMatches(
        selectedLeague,
        dateRange.from,
        dateRange.to
      );

      if (matchesData && matchesData.matches) {
        const upcomingMatches = matchesData.matches.filter(
          (m: Match) => m.status === 'SCHEDULED' || m.status === 'TIMED'
        );
        
        setMatches(upcomingMatches);

        // Get predictions
        const preds = await predictionService.getPredictions(upcomingMatches);
        setPredictions(preds);

        // Get odds for each match
        const oddsMap = new Map<number, Odds>();
        for (const match of upcomingMatches.slice(0, 10)) { // Limit to avoid rate limits
          const odds = await oddsService.getOdds(match.id);
          if (odds) {
            oddsMap.set(match.id, odds);
          }
        }
        setOddsData(oddsMap);
      }
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  }

  const filteredMatches = filter === 'high-confidence'
    ? matches.filter(match => {
        const pred = predictions.find(p => p.matchId === match.id);
        return pred && pred.confidence >= 80;
      })
    : matches;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <Navbar />

      <main className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">Match Predictions</h1>
          <p className="text-slate-400">
            AI-powered predictions based on advanced data analysis and machine learning
          </p>
        </div>

        {/* Controls */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <LeagueSelector 
            selectedLeague={selectedLeague}
            onLeagueChange={setSelectedLeague}
          />

          <div className="flex gap-2">
            <button
              onClick={() => setFilter('all')}
              className={`px-4 py-2 rounded-lg font-semibold transition flex items-center gap-2 ${
                filter === 'all'
                  ? 'bg-emerald-500 text-white'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              <Filter className="h-4 w-4" />
              All Predictions
            </button>
            <button
              onClick={() => setFilter('high-confidence')}
              className={`px-4 py-2 rounded-lg font-semibold transition flex items-center gap-2 ${
                filter === 'high-confidence'
                  ? 'bg-emerald-500 text-white'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              <Calendar className="h-4 w-4" />
              High Confidence (80%+)
            </button>
          </div>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="h-8 w-8 text-emerald-400 animate-spin" />
          </div>
        )}

        {/* Matches Grid */}
        {!loading && filteredMatches.length > 0 && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredMatches.map((match) => {
              const prediction = predictions.find(p => p.matchId === match.id);
              const odds = oddsData.get(match.id);
              
              return (
                <MatchCard
                  key={match.id}
                  match={match}
                  prediction={prediction}
                  odds={odds}
                />
              );
            })}
          </div>
        )}

        {/* No Matches State */}
        {!loading && filteredMatches.length === 0 && (
          <div className="text-center py-20">
            <p className="text-slate-400 text-lg">
              No upcoming matches found for this league
            </p>
            <button
              onClick={loadData}
              className="mt-4 px-6 py-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg transition"
            >
              Refresh
            </button>
          </div>
        )}

        {/* Info Card */}
        <div className="mt-12 bg-slate-800/50 border border-slate-700 rounded-xl p-6">
          <h3 className="text-xl font-bold text-white mb-4">How Our Predictions Work</h3>
          <div className="grid md:grid-cols-3 gap-6 text-slate-300">
            <div>
              <h4 className="font-semibold text-emerald-400 mb-2">Data Analysis</h4>
              <p className="text-sm">
                We analyze team form, head-to-head records, player availability, 
                home/away performance, and historical data.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-emerald-400 mb-2">Machine Learning</h4>
              <p className="text-sm">
                Our AI models are trained on thousands of matches to identify 
                patterns and predict outcomes with high accuracy.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-emerald-400 mb-2">Confidence Scores</h4>
              <p className="text-sm">
                Each prediction includes a confidence score. Higher scores (80%+) 
                indicate stronger predictions based on the data.
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* API Status Indicator */}
      <ApiStatus />
    </div>
  );
}
