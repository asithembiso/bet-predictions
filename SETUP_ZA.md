# 🇿🇦 Setup Guide for South African Users

## Why This Solution is Budget-Friendly for ZAR Users

The original Football-Data.org API costs **€10/month** (~**R210/month**) for basic tier. This new setup is **completely FREE** or costs **R0.00/month** for casual use!

## 💰 Cost Breakdown

### Option 1: Completely FREE (Recommended for Starters)
- **API:** TheSportsDB (Free, unlimited for non-commercial)
- **Cost:** R0.00/month
- **API Key:** Not required!
- **Limits:** None for basic use
- **Coverage:** All major European leagues

**Setup:** Just run the app - it works out of the box! 🎉

### Option 2: API-Football Free Tier (Best Features)
- **API:** API-Football via RapidAPI
- **Cost:** R0.00/month (Free tier)
- **Limits:** 100 requests/day
- **Coverage:** 1000+ leagues, better data quality

**Usage estimate:** 
- Checking 5 leagues, 3 times/day = ~15 requests/day ✅
- Well within the 100/day limit!

### Option 3: API-Football Pro (Heavy Users)
- **Cost:** $9.99/month (~R185/month)
- **Limits:** 3,000 requests/day
- Only needed if you're building a commercial app

## 🚀 Quick Start (R0.00 Setup)

1. **Clone and install:**
   ```bash
   cd c:\workspace\side-projects\betway-odds-tracker
   npm install
   ```

2. **Run without any API keys:**
   ```bash
   npm run dev
   ```

3. **That's it!** The app uses TheSportsDB automatically (free) 🎉

## 🔑 Optional: Add API-Football for Better Data

If you want better data quality (recommended), get a free RapidAPI key:

1. Go to: https://rapidapi.com/api-sports/api/api-football
2. Click "Sign Up" (free account)
3. Subscribe to **"Basic" plan** (R0.00/month, 100 requests/day)
4. Copy your RapidAPI key
5. Create `.env.local`:
   ```env
   NEXT_PUBLIC_API_FOOTBALL_KEY=your_key_here
   ```
6. Restart the dev server

## 📊 Smart Caching = Lower Costs

The app automatically caches data to minimize API calls:

- **Match data:** Cached for 1 hour
- **Standings:** Cached for 2 hours  
- **Team info:** Cached for 24 hours

**Example daily usage:**
- Morning check (Premier League): ~3 requests
- Afternoon check (La Liga): ~3 requests
- Evening check (Bundesliga): ~3 requests
- **Total: ~10 requests/day** (well under the 100/day limit!)

## 💡 Tips for South African Bettors

### Popular Bookmakers in SA
The app shows odds from:
- ✅ Betway (Popular in SA)
- ✅ Hollywoodbets
- ✅ Supabets
- ✅ Bet365

### Best Leagues to Focus On
To save API calls, focus on these popular leagues:
1. 🏴󠁧󠁢󠁥󠁮󠁧󠁿 **Premier League** (Most popular in SA)
2. 🇪🇸 **La Liga** (Second most popular)
3. 🇩🇪 **Bundesliga**
4. 🇮🇹 **Serie A**
5. ⚽ **PSL** (Coming soon!)

### Responsible Gambling
Remember to gamble responsibly:
- Set a budget (e.g., R100-R500/week)
- Never chase losses
- Use predictions as guides, not guarantees
- Resources: NRGP South Africa - 0800 006 008

## 🔧 Monitoring Your API Usage

The app shows API calls in the browser console:
- ✅ = Cache hit (free!)
- 🔄 = API call made

**How to check:**
1. Open browser DevTools (F12)
2. Go to "Console" tab
3. You'll see: "✅ Cache hit: matches:PL" or "API-Football: Fetched matches"

## 📱 Mobile Data Considerations

The app is optimized for mobile data:
- Aggressive caching reduces data usage
- Typical session: ~2-5MB data
- Caching means less data on repeat visits

## 🆘 Troubleshooting

### "No matches found"
- **Solution:** The free APIs sometimes have delays. Try TheSportsDB fallback.

### "API rate limit exceeded"
- **Solution:** You've used 100 requests today. Wait until tomorrow, or the app automatically switches to TheSportsDB.

### "Can't fetch data"
- **Solution:** Check your internet connection. The app needs internet for live data.

## 🎯 Comparison: Old vs New

| Feature | Football-Data.org | New Setup |
|---------|------------------|-----------|
| **Free Tier** | 10 req/min | 100 req/day + unlimited fallback |
| **Cost (Paid)** | ~R210/month | R0 - R185/month |
| **Setup** | API key required | Works without keys! |
| **SA-Friendly** | ❌ Expensive in ZAR | ✅ Free options |
| **Fallback** | None | Automatic |
| **Caching** | 5 minutes | 1-24 hours |

## 📞 Support

Need help? Common questions:

**Q: Do I need a credit card for the free tier?**
A: No! TheSportsDB needs no registration. API-Football free tier doesn't require payment info.

**Q: Will I be charged automatically?**
A: No! Both free tiers have no automatic upgrades.

**Q: Can I use this commercially?**
A: TheSportsDB is for personal use only. API-Football free tier is fine for personal projects.

**Q: What about PSL (South African League)?**
A: Coming soon! Both APIs support it, we'll add it in the next update.

---

**Built for South African football fans and bettors** 🇿🇦⚽

**Moenie worry nie - it's free!** 😄
