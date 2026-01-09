'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import { Match, Prediction } from '@/types/football';
import { calculateAccumulatorOdds, calculateReturn, formatOdds, getPredictionLabel } from '@/lib/utils';
import { Trash2, Plus, TrendingUp, DollarSign, ArrowRight } from 'lucide-react';

interface AccumulatorBet {
  match: Match;
  prediction: Prediction;
  selectedOdds: number;
}

export default function AccumulatorPage() {
  const [bets, setBets] = useState<AccumulatorBet[]>([]);
  const [stake, setStake] = useState<number>(10);

  const totalOdds = calculateAccumulatorOdds(bets.map(b => b.selectedOdds));
  const potentialReturn = calculateReturn(stake, totalOdds);
  const potentialProfit = potentialReturn - stake;

  function removeBet(index: number) {
    setBets(bets.filter((_, i) => i !== index));
  }

  function clearAll() {
    setBets([]);
  }

  // Mock function - in real app, this would come from the predictions page
  function addMockBet() {
    const mockMatch: Match = {
      id: Math.random(),
      utcDate: new Date().toISOString(),
      status: 'SCHEDULED',
      homeTeam: {
        id: 1,
        name: 'Manchester United',
        shortName: 'Man Utd',
        tla: 'MUN',
        crest: '',
      },
      awayTeam: {
        id: 2,
        name: 'Liverpool',
        shortName: 'Liverpool',
        tla: 'LIV',
        crest: '',
      },
      score: { fullTime: { home: null, away: null } },
      competition: {
        id: 1,
        name: 'Premier League',
        emblem: '',
      },
    };

    const mockPrediction: Prediction = {
      matchId: mockMatch.id,
      prediction: 'HOME_WIN',
      confidence: 85,
      reasoning: ['Strong home form', 'Key players available'],
    };

    setBets([...bets, {
      match: mockMatch,
      prediction: mockPrediction,
      selectedOdds: parseFloat((Math.random() * 2 + 1.5).toFixed(2)),
    }]);
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <Navbar />

      <main className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">Accumulator Builder</h1>
          <p className="text-slate-400">
            Build your perfect accumulator with data-driven predictions
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Bet Slip */}
          <div className="lg:col-span-2">
            <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                  <TrendingUp className="h-6 w-6 text-emerald-400" />
                  Your Accumulator
                </h2>
                {bets.length > 0 && (
                  <button
                    onClick={clearAll}
                    className="text-red-400 hover:text-red-300 text-sm font-semibold transition"
                  >
                    Clear All
                  </button>
                )}
              </div>

              {bets.length === 0 ? (
                <div className="text-center py-12">
                  <div className="mb-4 text-slate-500">
                    <Plus className="h-16 w-16 mx-auto mb-4" />
                  </div>
                  <p className="text-slate-400 mb-6">
                    Your accumulator is empty. Add predictions from the predictions page.
                  </p>
                  <button
                    onClick={addMockBet}
                    className="px-6 py-3 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg font-semibold transition"
                  >
                    Add Demo Bet
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {bets.map((bet, index) => (
                    <div
                      key={index}
                      className="bg-slate-900/50 border border-slate-600 rounded-lg p-4"
                    >
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <div className="text-xs text-slate-400 mb-1">
                            {bet.match.competition.name}
                          </div>
                          <div className="text-white font-semibold">
                            {bet.match.homeTeam.shortName} vs {bet.match.awayTeam.shortName}
                          </div>
                        </div>
                        <button
                          onClick={() => removeBet(index)}
                          className="text-red-400 hover:text-red-300 transition"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="flex justify-between items-center pt-3 border-t border-slate-700">
                        <div className="flex items-center gap-2">
                          <span className="text-emerald-400 font-semibold text-sm">
                            {getPredictionLabel(bet.prediction.prediction)}
                          </span>
                          <span className="text-xs text-slate-500">
                            ({bet.prediction.confidence}%)
                          </span>
                        </div>
                        <div className="text-white font-bold text-lg">
                          {formatOdds(bet.selectedOdds)}
                        </div>
                      </div>
                    </div>
                  ))}

                  <button
                    onClick={addMockBet}
                    className="w-full py-3 border-2 border-dashed border-slate-600 rounded-lg text-slate-400 hover:border-emerald-400 hover:text-emerald-400 transition flex items-center justify-center gap-2"
                  >
                    <Plus className="h-5 w-5" />
                    Add Another Selection
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Bet Calculator */}
          <div className="lg:col-span-1">
            <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6 sticky top-24">
              <h3 className="text-xl font-bold text-white mb-6">Bet Calculator</h3>

              {/* Stake Input */}
              <div className="mb-6">
                <label className="block text-sm text-slate-400 mb-2">Stake Amount</label>
                <div className="relative">
                  <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-500" />
                  <input
                    type="number"
                    value={stake}
                    onChange={(e) => setStake(parseFloat(e.target.value) || 0)}
                    className="w-full pl-10 pr-4 py-3 bg-slate-900 border border-slate-600 rounded-lg text-white focus:border-emerald-400 focus:outline-none"
                    min="0"
                    step="1"
                  />
                </div>
              </div>

              {/* Quick Stakes */}
              <div className="grid grid-cols-4 gap-2 mb-6">
                {[5, 10, 20, 50].map((amount) => (
                  <button
                    key={amount}
                    onClick={() => setStake(amount)}
                    className="py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg text-sm transition"
                  >
                    ${amount}
                  </button>
                ))}
              </div>

              {/* Stats */}
              <div className="space-y-4 mb-6">
                <div className="flex justify-between items-center py-3 border-b border-slate-700">
                  <span className="text-slate-400">Selections</span>
                  <span className="text-white font-bold">{bets.length}</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-slate-700">
                  <span className="text-slate-400">Total Odds</span>
                  <span className="text-white font-bold">{formatOdds(totalOdds)}</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-slate-700">
                  <span className="text-slate-400">Stake</span>
                  <span className="text-white font-bold">${stake.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-slate-700">
                  <span className="text-slate-400">Potential Profit</span>
                  <span className="text-emerald-400 font-bold">${potentialProfit.toFixed(2)}</span>
                </div>
              </div>

              {/* Total Return */}
              <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-lg p-4 mb-6">
                <div className="text-sm text-emerald-400 mb-1">Potential Return</div>
                <div className="text-3xl font-bold text-white">${potentialReturn.toFixed(2)}</div>
              </div>

              {/* Place Bet Button */}
              <button
                disabled={bets.length === 0}
                className="w-full py-4 bg-emerald-500 hover:bg-emerald-600 disabled:bg-slate-700 disabled:text-slate-500 text-white rounded-lg font-bold transition flex items-center justify-center gap-2"
              >
                Place Bet
                <ArrowRight className="h-5 w-5" />
              </button>

              {/* Disclaimer */}
              <p className="text-xs text-slate-500 mt-4 text-center">
                ⚠️ Gambling can be addictive. Please play responsibly.
              </p>
            </div>
          </div>
        </div>

        {/* Tips Section */}
        <div className="mt-12 bg-slate-800/50 border border-slate-700 rounded-xl p-6">
          <h3 className="text-xl font-bold text-white mb-4">Accumulator Tips</h3>
          <div className="grid md:grid-cols-3 gap-6 text-slate-300">
            <div>
              <h4 className="font-semibold text-emerald-400 mb-2">Don't Overload</h4>
              <p className="text-sm">
                Keep your accumulator to 3-5 selections for better chances of winning.
                More selections = higher risk.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-emerald-400 mb-2">High Confidence Picks</h4>
              <p className="text-sm">
                Focus on predictions with 75%+ confidence scores for more reliable accumulators.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-emerald-400 mb-2">Stake Responsibly</h4>
              <p className="text-sm">
                Only bet what you can afford to lose. Set limits and stick to them.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
