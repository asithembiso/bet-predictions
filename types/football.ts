// Types for Football Data
export interface Team {
  id: number;
  name: string;
  shortName: string;
  tla: string;
  crest: string;
}

export interface Match {
  id: number;
  utcDate: string;
  status: string;
  homeTeam: Team;
  awayTeam: Team;
  score: {
    fullTime: {
      home: number | null;
      away: number | null;
    };
  };
  competition: {
    id: number;
    name: string;
    emblem: string;
  };
}

export interface Prediction {
  matchId: number;
  prediction: 'HOME_WIN' | 'DRAW' | 'AWAY_WIN' | 'BTTS' | 'OVER_2.5' | 'UNDER_2.5';
  confidence: number;
  reasoning: string[];
}

export interface Odds {
  matchId: number;
  bookmakers: Bookmaker[];
}

export interface Bookmaker {
  name: string;
  homeWin: number;
  draw: number;
  awayWin: number;
  lastUpdate: string;
}

export interface League {
  id: number;
  name: string;
  country: string;
  emblem: string;
  code: string;
}

export interface AccumulatorBet {
  id: string;
  matches: {
    match: Match;
    prediction: Prediction;
    selectedOdds: number;
  }[];
  totalOdds: number;
  potentialReturn: number;
  stake: number;
}

export interface TeamStats {
  teamId: number;
  teamName: string;
  played: number;
  won: number;
  drawn: number;
  lost: number;
  goalsFor: number;
  goalsAgainst: number;
  goalDifference: number;
  points: number;
  form: string[];
}
