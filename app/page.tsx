import Link from 'next/link'
import { TrendingUp, Trophy, Target, BarChart3 } from 'lucide-react'

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <header className="border-b border-slate-700 bg-slate-900/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Trophy className="h-8 w-8 text-emerald-400" />
              <h1 className="text-2xl font-bold text-white">Prediction Stats</h1>
            </div>
            <nav className="hidden md:flex gap-6">
              <Link href="/" className="text-slate-300 hover:text-white transition">
                Home
              </Link>
              <Link href="/predictions" className="text-slate-300 hover:text-white transition">
                Predictions
              </Link>
              <Link href="/leagues" className="text-slate-300 hover:text-white transition">
                Leagues
              </Link>
              <Link href="/accumulator" className="text-slate-300 hover:text-white transition">
                Accumulator Builder
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center max-w-4xl mx-auto">
          <h2 className="text-5xl font-bold text-white mb-6">
            Make Smarter Football Bets with{' '}
            <span className="text-emerald-400">Data-Driven Predictions</span>
          </h2>
          <p className="text-xl text-slate-300 mb-8">
            Stop picking teams blindly. Use advanced AI and machine learning predictions 
            across 18 European leagues to build winning accumulators.
          </p>
          <div className="flex gap-4 justify-center">
            <Link 
              href="/predictions" 
              className="px-8 py-3 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg font-semibold transition"
            >
              View Predictions
            </Link>
            <Link 
              href="/accumulator" 
              className="px-8 py-3 bg-slate-700 hover:bg-slate-600 text-white rounded-lg font-semibold transition"
            >
              Build Accumulator
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-3 gap-8">
          <FeatureCard 
            icon={<TrendingUp className="h-12 w-12 text-emerald-400" />}
            title="AI Predictions"
            description="Advanced machine learning models analyze team performance, form, and historical data to provide accurate predictions."
          />
          <FeatureCard 
            icon={<Target className="h-12 w-12 text-emerald-400" />}
            title="Bookmaker Odds"
            description="Compare odds from multiple bookmakers and get direct links to place your bets with the best available odds."
          />
          <FeatureCard 
            icon={<BarChart3 className="h-12 w-12 text-emerald-400" />}
            title="Data Analysis"
            description="Detailed statistics, head-to-head records, and form analysis to help you make informed betting decisions."
          />
        </div>
      </section>

      {/* Quick Stats */}
      <section className="container mx-auto px-4 py-16">
        <div className="bg-slate-800/50 rounded-2xl p-8 backdrop-blur-sm border border-slate-700">
          <h3 className="text-3xl font-bold text-white mb-8 text-center">
            Today's Top Predictions
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <MatchCard 
              league="Premier League"
              homeTeam="Manchester United"
              awayTeam="Liverpool"
              prediction="Away Win"
              confidence={87}
              odds="2.10"
            />
            <MatchCard 
              league="La Liga"
              homeTeam="Real Madrid"
              awayTeam="Barcelona"
              prediction="Home Win"
              confidence={78}
              odds="1.85"
            />
            <MatchCard 
              league="Bundesliga"
              homeTeam="Bayern Munich"
              awayTeam="Borussia Dortmund"
              prediction="Both Teams to Score"
              confidence={92}
              odds="1.65"
            />
          </div>
          <div className="mt-8 text-center">
            <Link 
              href="/predictions" 
              className="inline-block px-6 py-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg transition"
            >
              View All Predictions →
            </Link>
          </div>
        </div>
      </section>

      {/* Supported Leagues */}
      <section className="container mx-auto px-4 py-16">
        <h3 className="text-3xl font-bold text-white mb-8 text-center">
          18 European Leagues Supported
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {[
            'Premier League',
            'La Liga',
            'Bundesliga',
            'Serie A',
            'Ligue 1',
            'Eredivisie',
            'Championship',
            'Primeira Liga',
            'Scottish Premiership',
            'Belgian Pro League',
            'Austrian Bundesliga',
            'Swiss Super League',
            'Danish Superliga',
            'Norwegian Eliteserien',
            'Swedish Allsvenskan',
            'Turkish Süper Lig',
            'Russian Premier League',
            'Ukrainian Premier League'
          ].map((league) => (
            <div 
              key={league}
              className="bg-slate-800/50 border border-slate-700 rounded-lg p-4 text-center hover:border-emerald-400 transition cursor-pointer"
            >
              <p className="text-sm text-slate-300">{league}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-700 bg-slate-900/50 mt-16">
        <div className="container mx-auto px-4 py-8 text-center text-slate-400">
          <p className="mb-2">Football Predictions & Odds Tracker - Beta Version</p>
          <p className="text-sm">
            Built with Next.js | Data-driven insights for smarter betting decisions
          </p>
          <p className="text-xs mt-4 text-slate-500">
            ⚠️ Please gamble responsibly. This is for informational purposes only.
          </p>
        </div>
      </footer>
    </main>
  )
}

function FeatureCard({ icon, title, description }: { 
  icon: React.ReactNode; 
  title: string; 
  description: string 
}) {
  return (
    <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6 hover:border-emerald-400 transition">
      <div className="mb-4">{icon}</div>
      <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
      <p className="text-slate-300">{description}</p>
    </div>
  )
}

function MatchCard({ 
  league, 
  homeTeam, 
  awayTeam, 
  prediction, 
  confidence, 
  odds 
}: {
  league: string;
  homeTeam: string;
  awayTeam: string;
  prediction: string;
  confidence: number;
  odds: string;
}) {
  return (
    <div className="bg-slate-900/50 border border-slate-600 rounded-lg p-4 hover:border-emerald-400 transition">
      <div className="text-xs text-slate-400 mb-2">{league}</div>
      <div className="text-sm mb-2">
        <div className="text-white font-semibold">{homeTeam}</div>
        <div className="text-slate-400">vs</div>
        <div className="text-white font-semibold">{awayTeam}</div>
      </div>
      <div className="border-t border-slate-700 pt-2 mt-2">
        <div className="flex justify-between items-center mb-2">
          <span className="text-emerald-400 font-semibold text-sm">{prediction}</span>
          <span className="text-xs bg-emerald-500/20 text-emerald-300 px-2 py-1 rounded">
            {confidence}% confidence
          </span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-slate-400 text-xs">Best Odds:</span>
          <span className="text-white font-bold">{odds}</span>
        </div>
      </div>
    </div>
  )
}
