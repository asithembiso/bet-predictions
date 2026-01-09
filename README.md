# Football Predictions & Odds Tracker

A comprehensive football predictions website built with Next.js that helps casual bettors make data-driven decisions when building accumulators. Features AI-powered predictions, bookmaker odds comparison, and support for 18+ European leagues.

## ✨ Features

- 🤖 **AI-Powered Predictions** - Advanced machine learning models analyze team performance and historical data
- 📊 **Match Analysis** - Detailed statistics, form analysis, and confidence scores
- 💰 **Odds Comparison** - Compare odds from multiple bookmakers (Bet365, Betway, William Hill, etc.)
- 🎯 **Accumulator Builder** - Easy-to-use bet slip with real-time odds calculation
- ⚽ **Multi-League Support** - 18 European leagues including Premier League, La Liga, Bundesliga, Serie A
- 📱 **Responsive Design** - Optimized for both desktop and mobile devices
- 🎨 **Modern UI** - Clean, dark-themed interface with smooth animations

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- Football Data API key (free tier available)
- Optional: Odds API key for live odds data

### Installation

1. **Clone or navigate to the project directory:**
   ```bash
   cd c:\workspace\side-projects\betway-odds-tracker
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   
   Copy `.env.example` to `.env.local`:
   ```bash
   copy .env.example .env.local
   ```

   Edit `.env.local` and add your API keys:
   ```env
   NEXT_PUBLIC_FOOTBALL_API_KEY=your_football_data_api_key
   NEXT_PUBLIC_ODDS_API_KEY=your_odds_api_key
   ```

4. **Run the development server:**
   ```bash
   npm run dev
   ```

5. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🔑 Getting API Keys

### Football Data API (Required)
1. Visit [https://www.football-data.org/](https://www.football-data.org/)
2. Sign up for a free account
3. Generate your API key from the dashboard
4. Free tier includes 10 requests/minute, perfect for development

### The Odds API (Optional)
1. Visit [https://the-odds-api.com/](https://the-odds-api.com/)
2. Sign up for a free account
3. Get your API key
4. Free tier includes 500 requests/month

## 📁 Project Structure

```
betway-odds-tracker/
├── app/                      # Next.js 14 App Router
│   ├── page.tsx             # Home page
│   ├── predictions/         # Predictions page
│   ├── leagues/             # Leagues overview
│   ├── accumulator/         # Accumulator builder
│   ├── layout.tsx           # Root layout
│   └── globals.css          # Global styles
├── components/              # Reusable components
│   ├── Navbar.tsx           # Navigation bar
│   ├── MatchCard.tsx        # Match display card
│   └── LeagueSelector.tsx   # League dropdown
├── lib/                     # Utilities and services
│   ├── api.ts               # API integration
│   └── utils.ts             # Helper functions
├── types/                   # TypeScript types
│   └── football.ts          # Football data types
└── public/                  # Static assets
```

## 🎯 Key Features Explained

### 1. Match Predictions
- View upcoming matches with AI predictions
- Filter by confidence level (80%+ for high-confidence picks)
- See detailed reasoning behind each prediction
- Compare odds from multiple bookmakers

### 2. Accumulator Builder
- Add multiple selections to your bet slip
- Real-time odds calculation
- Potential return calculator
- Quick stake buttons ($5, $10, $20, $50)
- Visual bet slip with easy selection management

### 3. League Support
Currently supporting:
- 🏴󠁧󠁢󠁥󠁮󠁧󠁿 Premier League, Championship
- 🇪🇸 La Liga
- 🇩🇪 Bundesliga
- 🇮🇹 Serie A
- 🇫🇷 Ligue 1
- 🇳🇱 Eredivisie
- 🇵🇹 Primeira Liga
- 🏴󠁧󠁢󠁳󠁣󠁴󠁿 Scottish Premiership
- 🇧🇪 Belgian Pro League
- And more...

## 🛠️ Technology Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Icons:** Lucide React
- **API:** Football Data API, The Odds API (optional)

## 📝 Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

## 🎨 Customization

### Adding More Leagues
Edit `lib/utils.ts` and add to `SUPPORTED_LEAGUES`:
```typescript
{ 
  code: 'LEAGUE_CODE', 
  name: 'League Name', 
  country: 'Country', 
  flag: '🏳️' 
}
```

### Integrating Real Prediction API
Replace the mock implementation in `lib/api.ts` `predictionService` with your actual ML/AI API:
```typescript
async getPredictions(matches: any[]) {
  const response = await fetch('YOUR_PREDICTION_API_URL', {
    method: 'POST',
    body: JSON.stringify({ matches }),
  });
  return await response.json();
}
```

### Adding More Bookmakers
Update the `oddsService` in `lib/api.ts` to include additional bookmakers in the odds comparison.

## ⚠️ Important Notes

- **Responsible Gambling:** This is for informational purposes only. Always gamble responsibly.
- **API Limits:** Be mindful of API rate limits on free tiers
- **Mock Data:** Currently uses mock prediction data. Integrate with a real ML service for production
- **Beta Version:** This is a beta release. Some features may still be in development

## 🚧 Roadmap

- [ ] Integrate real ML prediction service
- [ ] Add user accounts and saved accumulators
- [ ] Live match updates and notifications
- [ ] Historical performance tracking
- [ ] Mobile app (React Native)
- [ ] Social features (share accumulators)
- [ ] More statistical analysis tools

## 📄 License

This project is for educational purposes. Please gamble responsibly and be aware of your local gambling regulations.

## 🤝 Contributing

This is a side project, but suggestions and contributions are welcome! Feel free to open issues or submit pull requests.

## 📞 Support

For questions or support, please open an issue in the repository.

---

**Remember:** Gambling should be fun, not a way to make money. Only bet what you can afford to lose. 🎲
