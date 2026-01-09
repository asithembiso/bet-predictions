// API service for fetching football data
const FOOTBALL_API_BASE = 'https://api.football-data.org/v4';
const API_KEY = process.env.NEXT_PUBLIC_FOOTBALL_API_KEY || '';

export const footballApi = {
  // Fetch matches for a specific league
  async getMatches(leagueCode: string, dateFrom?: string, dateTo?: string) {
    try {
      const params = new URLSearchParams();
      if (dateFrom) params.append('dateFrom', dateFrom);
      if (dateTo) params.append('dateTo', dateTo);
      
      const response = await fetch(
        `${FOOTBALL_API_BASE}/competitions/${leagueCode}/matches?${params}`,
        {
          headers: {
            'X-Auth-Token': API_KEY,
          },
          next: { revalidate: 300 }, // Cache for 5 minutes
        }
      );

      if (!response.ok) {
        throw new Error(`Failed to fetch matches: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error fetching matches:', error);
      return null;
    }
  },

  // Fetch all available competitions
  async getCompetitions() {
    try {
      const response = await fetch(`${FOOTBALL_API_BASE}/competitions`, {
        headers: {
          'X-Auth-Token': API_KEY,
        },
        next: { revalidate: 86400 }, // Cache for 24 hours
      });

      if (!response.ok) {
        throw new Error(`Failed to fetch competitions: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error fetching competitions:', error);
      return null;
    }
  },

  // Fetch team details
  async getTeam(teamId: number) {
    try {
      const response = await fetch(`${FOOTBALL_API_BASE}/teams/${teamId}`, {
        headers: {
          'X-Auth-Token': API_KEY,
        },
        next: { revalidate: 3600 }, // Cache for 1 hour
      });

      if (!response.ok) {
        throw new Error(`Failed to fetch team: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error fetching team:', error);
      return null;
    }
  },

  // Fetch standings for a league
  async getStandings(leagueCode: string) {
    try {
      const response = await fetch(
        `${FOOTBALL_API_BASE}/competitions/${leagueCode}/standings`,
        {
          headers: {
            'X-Auth-Token': API_KEY,
          },
          next: { revalidate: 600 }, // Cache for 10 minutes
        }
      );

      if (!response.ok) {
        throw new Error(`Failed to fetch standings: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error fetching standings:', error);
      return null;
    }
  },
};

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
