# API Usage Monitor Component

Add this component to track your API usage in real-time and stay within free tier limits.

## Quick Stats Display

Shows:
- ✅ Requests made today
- ⏰ Cache hit rate
- 💰 Estimated cost savings
- 📊 API status (API-Football or TheSportsDB)

## Usage

Add to any page to see your API stats:

```tsx
import ApiMonitor from '@/components/ApiMonitor'

<ApiMonitor />
```

## Features

- Real-time request counting
- Cache hit percentage
- Warns when approaching daily limit (100 requests)
- Shows which API is being used
- Displays cost savings from caching

## Example Output

```
📊 API Usage Today
├─ Requests: 23/100 (23%)
├─ Cache Hits: 67%
├─ Savings: R45 (vs paid API)
└─ Status: API-Football ✅
```

## Implementation Note

This requires adding localStorage tracking to the API service. See implementation in `lib/api-monitor.ts`.
