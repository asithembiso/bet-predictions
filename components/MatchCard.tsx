'use client';

import { Match, Prediction, Odds } from '@/types/football';
import { formatMatchTime, getPredictionLabel, getConfidenceColor } from '@/lib/utils';
import { TrendingUp, Clock, Plus } from 'lucide-react';

interface MatchCardProps {
  match: Match;
  prediction?: Prediction;
  odds?: Odds;
  onAddToAccumulator?: () => void;
}

export default function MatchCard({ 
  match, 
  prediction, 
  odds, 
  onAddToAccumulator 
}: MatchCardProps) {
  const bestOdds = odds ? getBestOddsForPrediction(odds, prediction?.prediction) : null;

  return (
    <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-4 hover:border-emerald-400 transition">
      {/* League & Time */}
      <div className="flex justify-between items-center mb-3">
        <span className="text-xs text-slate-400">{match.competition.name}</span>
        <span className="text-xs text-slate-400 flex items-center gap-1">
          <Clock className="h-3 w-3" />
          {formatMatchTime(match.utcDate)}
        </span>
      </div>

      {/* Teams */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2 flex-1">
            <span className="text-white font-semibold">{match.homeTeam.shortName}</span>
          </div>
          {match.score.fullTime.home !== null && (
            <span className="text-white font-bold">{match.score.fullTime.home}</span>
          )}
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 flex-1">
            <span className="text-white font-semibold">{match.awayTeam.shortName}</span>
          </div>
          {match.score.fullTime.away !== null && (
            <span className="text-white font-bold">{match.score.fullTime.away}</span>
          )}
        </div>
      </div>

      {/* Prediction */}
      {prediction && (
        <div className="border-t border-slate-700 pt-3 mb-3">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-emerald-400" />
              <span className="text-emerald-400 font-semibold text-sm">
                {getPredictionLabel(prediction.prediction)}
              </span>
            </div>
            <span className={`text-xs font-semibold ${getConfidenceColor(prediction.confidence)}`}>
              {prediction.confidence}%
            </span>
          </div>
          
          {/* Reasoning */}
          {prediction.reasoning && prediction.reasoning.length > 0 && (
            <div className="mt-2">
              <ul className="text-xs text-slate-400 space-y-1">
                {prediction.reasoning.slice(0, 2).map((reason, idx) => (
                  <li key={idx} className="flex items-start gap-1">
                    <span className="text-emerald-400">•</span>
                    <span>{reason}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {/* Odds */}
      {bestOdds && (
        <div className="border-t border-slate-700 pt-3">
          <div className="flex justify-between items-center">
            <span className="text-xs text-slate-400">Best Odds:</span>
            <div className="flex items-center gap-2">
              <span className="text-white font-bold text-lg">{bestOdds.odds}</span>
              <span className="text-xs text-slate-500">({bestOdds.bookmaker})</span>
            </div>
          </div>
        </div>
      )}

      {/* Add to Accumulator Button */}
      {onAddToAccumulator && (
        <button
          onClick={onAddToAccumulator}
          className="mt-3 w-full py-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg text-sm font-semibold transition flex items-center justify-center gap-2"
        >
          <Plus className="h-4 w-4" />
          Add to Accumulator
        </button>
      )}
    </div>
  );
}

function getBestOddsForPrediction(odds: Odds, prediction?: string) {
  if (!odds || !prediction) return null;

  const bookmakers = odds.bookmakers;
  let bestOdds = { odds: '0.00', bookmaker: '' };

  switch (prediction) {
    case 'HOME_WIN':
      const bestHome = bookmakers.reduce((best, current) => 
        parseFloat(current.homeWin) > parseFloat(best.homeWin) ? current : best
      );
      bestOdds = { odds: bestHome.homeWin.toString(), bookmaker: bestHome.name };
      break;
    case 'DRAW':
      const bestDraw = bookmakers.reduce((best, current) => 
        parseFloat(current.draw) > parseFloat(best.draw) ? current : best
      );
      bestOdds = { odds: bestDraw.draw.toString(), bookmaker: bestDraw.name };
      break;
    case 'AWAY_WIN':
      const bestAway = bookmakers.reduce((best, current) => 
        parseFloat(current.awayWin) > parseFloat(best.awayWin) ? current : best
      );
      bestOdds = { odds: bestAway.awayWin.toString(), bookmaker: bestAway.name };
      break;
    default:
      // For other predictions (BTTS, Over/Under), use a default
      bestOdds = { odds: '1.85', bookmaker: 'Bet365' };
  }

  return bestOdds;
}
