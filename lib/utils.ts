// Supported leagues with their codes
export const SUPPORTED_LEAGUES = [
  { code: 'PL', name: 'Premier League', country: 'England', flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿' },
  { code: 'PD', name: 'La Liga', country: 'Spain', flag: '🇪🇸' },
  { code: 'BL1', name: 'Bundesliga', country: 'Germany', flag: '🇩🇪' },
  { code: 'SA', name: 'Serie A', country: 'Italy', flag: '🇮🇹' },
  { code: 'FL1', name: 'Ligue 1', country: 'France', flag: '🇫🇷' },
  { code: 'DED', name: 'Eredivisie', country: 'Netherlands', flag: '🇳🇱' },
  { code: 'ELC', name: 'Championship', country: 'England', flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿' },
  { code: 'PPL', name: 'Primeira Liga', country: 'Portugal', flag: '🇵🇹' },
  { code: 'SPL', name: 'Scottish Premiership', country: 'Scotland', flag: '🏴󠁧󠁢󠁳󠁣󠁴󠁿' },
  { code: 'JPL', name: 'Belgian Pro League', country: 'Belgium', flag: '🇧🇪' },
];

// Format date for API requests
export function formatDate(date: Date): string {
  return date.toISOString().split('T')[0];
}

// Get date range for upcoming matches
export function getUpcomingDateRange() {
  const today = new Date();
  const nextWeek = new Date();
  nextWeek.setDate(today.getDate() + 7);
  
  return {
    from: formatDate(today),
    to: formatDate(nextWeek),
  };
}

// Calculate accumulator odds
export function calculateAccumulatorOdds(odds: number[]): number {
  return odds.reduce((acc, odd) => acc * odd, 1);
}

// Calculate potential return
export function calculateReturn(stake: number, odds: number): number {
  return stake * odds;
}

// Format odds display
export function formatOdds(odds: number): string {
  return odds.toFixed(2);
}

// Get prediction label
export function getPredictionLabel(prediction: string): string {
  const labels: Record<string, string> = {
    'HOME_WIN': 'Home Win',
    'DRAW': 'Draw',
    'AWAY_WIN': 'Away Win',
    'BTTS': 'Both Teams to Score',
    'OVER_2.5': 'Over 2.5 Goals',
    'UNDER_2.5': 'Under 2.5 Goals',
  };
  return labels[prediction] || prediction;
}

// Get confidence color
export function getConfidenceColor(confidence: number): string {
  if (confidence >= 85) return 'text-emerald-400';
  if (confidence >= 70) return 'text-yellow-400';
  return 'text-orange-400';
}

// Format match time
export function formatMatchTime(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

// Check if match is live
export function isMatchLive(status: string): boolean {
  return ['IN_PLAY', 'PAUSED', 'LIVE'].includes(status);
}

// Check if match is finished
export function isMatchFinished(status: string): boolean {
  return ['FINISHED', 'AWARDED'].includes(status);
}
