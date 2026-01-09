// Multi-API service with fallback support
// Primary: API-Football (RapidAPI) - 100 free requests/day
// Fallback: TheSportsDB - Free unlimited for non-commercial use

const API_FOOTBALL_KEY = process.env.NEXT_PUBLIC_API_FOOTBALL_KEY || '';
const API_FOOTBALL_HOST = 'api-football-v1.p.rapidapi.com';

// League ID mapping for API-Football
const LEAGUE_ID_MAP: Record<string, number> = {
  'PL': 39,      // Premier League
  'PD': 140,     // La Liga
  'BL1': 78,     // Bundesliga
  'SA': 135,     // Serie A
  'FL1': 61,     // Ligue 1
  'DED': 88,     // Eredivisie
  'ELC': 40,     // Championship
  'PPL': 94,     // Primeira Liga
  'SPL': 179,    // Scottish Premiership
  'JPL': 144,    // Belgian Pro League
};

// In-memory cache to reduce API calls
const cache = new Map<string, { data: any; expiry: number }>();

function getCached(key: string): any | null {
  const cached = cache.get(key);
  if (cached && cached.expiry > Date.now()) {
    console.log('✅ Cache hit:', key);
    return cached.data;
  }
  cache.delete(key);
  return null;
}

function setCache(key: string, data: any, ttlSeconds: number) {
  cache.set(key, {
    data,
    expiry: Date.now() + ttlSeconds * 1000,
  });
}

// API-Football service (Primary)
const apiFootballService = {
  async getMatches(leagueCode: string, season: number = 2024) {
    const leagueId = LEAGUE_ID_MAP[leagueCode];
    if (!leagueId) throw new Error(`League code ${leagueCode} not supported`);

    const cacheKey = `api-football:matches:${leagueId}:${season}`;
    const cached = getCached(cacheKey);
    if (cached) return cached;

    try {
      const response = await fetch(
        `https://api-football-v1.p.rapidapi.com/v3/fixtures?league=${leagueId}&season=${season}&next=10`,
        {
          headers: {
            'X-RapidAPI-Key': API_FOOTBALL_KEY,
            'X-RapidAPI-Host': API_FOOTBALL_HOST,
          },
        }
      );

      if (!response.ok) {
        throw new Error(`API-Football error: ${response.statusText}`);
      }

      const data = await response.json();
      const normalized = normalizeApiFootballMatches(data);
      setCache(cacheKey, normalized, 3600); // Cache for 1 hour
      console.log('✅ API-Football: Fetched matches for', leagueCode);
      return normalized;
    } catch (error) {
      console.error('❌ API-Football error:', error);
      throw error;
    }
  },

  async getStandings(leagueCode: string, season: number = 2024) {
    const leagueId = LEAGUE_ID_MAP[leagueCode];
    if (!leagueId) throw new Error(`League code ${leagueCode} not supported`);

    const cacheKey = `api-football:standings:${leagueId}:${season}`;
    const cached = getCached(cacheKey);
    if (cached) return cached;

    try {
      const response = await fetch(
        `https://api-football-v1.p.rapidapi.com/v3/standings?league=${leagueId}&season=${season}`,
        {
          headers: {
            'X-RapidAPI-Key': API_FOOTBALL_KEY,
            'X-RapidAPI-Host': API_FOOTBALL_HOST,
          },
        }
      );

      if (!response.ok) {
        throw new Error(`API-Football error: ${response.statusText}`);
      }

      const data = await response.json();
      setCache(cacheKey, data, 7200); // Cache for 2 hours
      console.log('✅ API-Football: Fetched standings for', leagueCode);
      return data;
    } catch (error) {
      console.error('❌ API-Football error:', error);
      throw error;
    }
  },
};

// TheSportsDB service (Free Fallback)
const sportDbService = {
  async getMatches(leagueCode: string) {
    const cacheKey = `sportsdb:matches:${leagueCode}`;
    const cached = getCached(cacheKey);
    if (cached) return cached;

    try {
      // TheSportsDB uses league names, not codes
      const leagueName = getLeagueNameForSportsDB(leagueCode);
      const response = await fetch(
        `https://www.thesportsdb.com/api/v1/json/3/eventsnextleague.php?id=${leagueName}`
      );

      if (!response.ok) {
        throw new Error(`TheSportsDB error: ${response.statusText}`);
      }

      const data = await response.json();
      const normalized = normalizeSportsDbMatches(data, leagueCode);
      setCache(cacheKey, normalized, 3600); // Cache for 1 hour
      console.log('✅ TheSportsDB: Fetched matches for', leagueCode);
      return normalized;
    } catch (error) {
      console.error('❌ TheSportsDB error:', error);
      throw error;
    }
  },

  async getStandings(leagueCode: string) {
    const cacheKey = `sportsdb:standings:${leagueCode}`;
    const cached = getCached(cacheKey);
    if (cached) return cached;

    try {
      const leagueId = getSportsDbLeagueId(leagueCode);
      const response = await fetch(
        `https://www.thesportsdb.com/api/v1/json/3/lookuptable.php?l=${leagueId}&s=2024-2025`
      );

      if (!response.ok) {
        throw new Error(`TheSportsDB error: ${response.statusText}`);
      }

      const data = await response.json();
      setCache(cacheKey, data, 7200); // Cache for 2 hours
      console.log('✅ TheSportsDB: Fetched standings for', leagueCode);
      return data;
    } catch (error) {
      console.error('❌ TheSportsDB error:', error);
      throw error;
    }
  },
};

// Main API with automatic fallback
export const footballApi = {
  async getMatches(leagueCode: string, dateFrom?: string, dateTo?: string) {
    try {
      // Try API-Football first
      if (API_FOOTBALL_KEY) {
        return await apiFootballService.getMatches(leagueCode);
      }
    } catch (error) {
      console.log('⚠️ API-Football failed, trying TheSportsDB fallback...');
    }

    // Fallback to TheSportsDB (free)
    try {
      return await sportDbService.getMatches(leagueCode);
    } catch (error) {
      console.error('❌ All APIs failed');
      return null;
    }
  },

  async getStandings(leagueCode: string) {
    try {
      // Try API-Football first
      if (API_FOOTBALL_KEY) {
        return await apiFootballService.getStandings(leagueCode);
      }
    } catch (error) {
      console.log('⚠️ API-Football failed, trying TheSportsDB fallback...');
    }

    // Fallback to TheSportsDB (free)
    try {
      return await sportDbService.getStandings(leagueCode);
    } catch (error) {
      console.error('❌ All APIs failed');
      return null;
    }
  },

  async getCompetitions() {
    // Mock data for now - both APIs have different structures
    return {
      competitions: Object.keys(LEAGUE_ID_MAP).map(code => ({
        id: LEAGUE_ID_MAP[code],
        name: code,
        code: code,
      }))
    };
  },

  async getTeam(teamId: number) {
    const cacheKey = `team:${teamId}`;
    const cached = getCached(cacheKey);
    if (cached) return cached;

    try {
      if (API_FOOTBALL_KEY) {
        const response = await fetch(
          `https://api-football-v1.p.rapidapi.com/v3/teams?id=${teamId}`,
          {
            headers: {
              'X-RapidAPI-Key': API_FOOTBALL_KEY,
              'X-RapidAPI-Host': API_FOOTBALL_HOST,
            },
          }
        );
        const data = await response.json();
        setCache(cacheKey, data, 86400); // Cache for 24 hours
        return data;
      }
    } catch (error) {
      console.error('Error fetching team:', error);
    }
    return null;
  },
};

// Helper functions for API-Football normalization
function normalizeApiFootballMatches(data: any) {
  if (!data.response) return { matches: [] };

  const matches = data.response.map((fixture: any) => ({
    id: fixture.fixture.id,
    utcDate: fixture.fixture.date,
    status: fixture.fixture.status.short === 'NS' ? 'SCHEDULED' : fixture.fixture.status.short,
    homeTeam: {
      id: fixture.teams.home.id,
      name: fixture.teams.home.name,
      shortName: fixture.teams.home.name,
      tla: fixture.teams.home.name.substring(0, 3).toUpperCase(),
      crest: fixture.teams.home.logo,
    },
    awayTeam: {
      id: fixture.teams.away.id,
      name: fixture.teams.away.name,
      shortName: fixture.teams.away.name,
      tla: fixture.teams.away.name.substring(0, 3).toUpperCase(),
      crest: fixture.teams.away.logo,
    },
    score: {
      fullTime: {
        home: fixture.goals.home,
        away: fixture.goals.away,
      },
    },
    competition: {
      id: fixture.league.id,
      name: fixture.league.name,
      emblem: fixture.league.logo,
    },
  }));

  return { matches };
}

// Helper functions for TheSportsDB
function normalizeSportsDbMatches(data: any, leagueCode: string) {
  if (!data.events) return { matches: [] };

  const matches = data.events.map((event: any) => ({
    id: parseInt(event.idEvent),
    utcDate: `${event.dateEvent}T${event.strTime}:00Z`,
    status: 'SCHEDULED',
    homeTeam: {
      id: parseInt(event.idHomeTeam),
      name: event.strHomeTeam,
      shortName: event.strHomeTeam,
      tla: event.strHomeTeam.substring(0, 3).toUpperCase(),
      crest: event.strHomeTeamBadge,
    },
    awayTeam: {
      id: parseInt(event.idAwayTeam),
      name: event.strAwayTeam,
      shortName: event.strAwayTeam,
      tla: event.strAwayTeam.substring(0, 3).toUpperCase(),
      crest: event.strAwayTeamBadge,
    },
    score: {
      fullTime: {
        home: event.intHomeScore ? parseInt(event.intHomeScore) : null,
        away: event.intAwayScore ? parseInt(event.intAwayScore) : null,
      },
    },
    competition: {
      id: parseInt(event.idLeague),
      name: event.strLeague,
      emblem: event.strLeagueBadge,
    },
  }));

  return { matches };
}

function getLeagueNameForSportsDB(code: string): string {
  const map: Record<string, string> = {
    'PL': '4328',      // Premier League
    'PD': '4335',      // La Liga
    'BL1': '4331',     // Bundesliga
    'SA': '4332',      // Serie A
    'FL1': '4334',     // Ligue 1
  };
  return map[code] || '4328';
}

function getSportsDbLeagueId(code: string): string {
  return getLeagueNameForSportsDB(code);
}

// Mock prediction service (replace with actual ML API)
export const predictionService = {
  async getPredictions(matches: any[]) {
    // This is a mock implementation
    // In a real app, this would call your ML/AI prediction service
    return matches.map((match) => {
      const confidence = Math.floor(Math.random() * 30) + 65; // 65-95%
      const predictions = ['HOME_WIN', 'DRAW', 'AWAY_WIN', 'BTTS', 'OVER_2.5'];
      const prediction = predictions[Math.floor(Math.random() * predictions.length)];

      return {
        matchId: match.id,
        prediction,
        confidence,
        reasoning: [
          'Strong home form in last 5 games',
          'Head-to-head advantage',
          'Better goal difference',
          'Key players available',
        ],
      };
    });
  },
};

// Mock odds service (replace with actual odds API)
export const oddsService = {
  async getOdds(matchId: number) {
    // Mock odds data
    // In production, integrate with odds API like The Odds API
    return {
      matchId,
      bookmakers: [
        {
          name: 'Bet365',
          homeWin: (Math.random() * 2 + 1).toFixed(2),
          draw: (Math.random() * 1.5 + 2.5).toFixed(2),
          awayWin: (Math.random() * 3 + 1.5).toFixed(2),
          lastUpdate: new Date().toISOString(),
        },
        {
          name: 'Betway',
          homeWin: (Math.random() * 2 + 1).toFixed(2),
          draw: (Math.random() * 1.5 + 2.5).toFixed(2),
          awayWin: (Math.random() * 3 + 1.5).toFixed(2),
          lastUpdate: new Date().toISOString(),
        },
        {
          name: 'William Hill',
          homeWin: (Math.random() * 2 + 1).toFixed(2),
          draw: (Math.random() * 1.5 + 2.5).toFixed(2),
          awayWin: (Math.random() * 3 + 1.5).toFixed(2),
          lastUpdate: new Date().toISOString(),
        },
      ],
    };
  },

  getBestOdds(odds: any) {
    const bookmakers = odds.bookmakers;
    return {
      homeWin: Math.max(...bookmakers.map((b: any) => parseFloat(b.homeWin))).toFixed(2),
      draw: Math.max(...bookmakers.map((b: any) => parseFloat(b.draw))).toFixed(2),
      awayWin: Math.max(...bookmakers.map((b: any) => parseFloat(b.awayWin))).toFixed(2),
    };
  },
};
