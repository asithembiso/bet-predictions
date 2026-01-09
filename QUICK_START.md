# ⚡ Quick Reference Card

## 🚀 Get Started (30 Seconds)

```bash
cd c:\workspace\side-projects\betway-odds-tracker
npm install
npm run dev
```

**That's it!** App runs at http://localhost:3000 using FREE APIs 🎉

## 🔑 Optional: Better Data Quality

1. Go to: https://rapidapi.com/api-sports/api/api-football
2. Sign up + Subscribe to FREE plan (100/day)
3. Copy your RapidAPI key
4. Create `.env.local`:
   ```env
   NEXT_PUBLIC_API_FOOTBALL_KEY=paste_key_here
   ```
5. Restart: `npm run dev`

## 💰 Cost Cheat Sheet

| Option | Cost/Month | Requests | Setup Time |
|--------|-----------|----------|------------|
| TheSportsDB | **R0** | ∞ | 0 min |
| API-Football Free | **R0** | 100/day | 2 min |
| API-Football Pro | R185 | 3000/day | 2 min |

**Recommended:** Start with TheSportsDB (automatic), upgrade to API-Football Free if you want better data.

## 📊 API Status

Check console (F12) for:
- ✅ = Using cache (no API call)
- 🔄 = API call made
- ⚠️ = Switched to fallback

## 🎯 League Codes

| Code | League | Country |
|------|--------|---------|
| PL | Premier League | England |
| PD | La Liga | Spain |
| BL1 | Bundesliga | Germany |
| SA | Serie A | Italy |
| FL1 | Ligue 1 | France |

## 🆘 Troubleshooting

**No matches showing?**
→ Check console. If both APIs fail, check internet.

**Hit rate limit?**
→ Wait until tomorrow, or app auto-switches to TheSportsDB.

**Wrong data?**
→ Clear cache: Restart `npm run dev`

## 📱 Features

- ✅ Match predictions with confidence scores
- ✅ Bookmaker odds comparison
- ✅ Accumulator builder
- ✅ 18+ European leagues
- ✅ Mobile responsive
- ✅ Free forever

## 🇿🇦 SA-Specific Tips

1. **Leagues:** Focus on PL, La Liga, Bundesliga (most popular in SA)
2. **Bookmakers:** Betway, Hollywoodbets, Supabets supported
3. **Data:** Works great on mobile data (caching!)
4. **Cost:** Save R210/month vs paid APIs

## 🔗 Quick Links

- **API-Football:** https://rapidapi.com/api-sports/api/api-football
- **TheSportsDB:** https://www.thesportsdb.com/ (no key needed)
- **Documentation:** See SETUP_ZA.md for detailed SA guide
- **Cost Analysis:** See COST_ANALYSIS.md

## 💡 Pro Tips

1. Check predictions in the morning
2. Build accumulator throughout the day
3. Place bets before matches start
4. Always bet responsibly!

---

**Save this card for quick reference!** 📌
