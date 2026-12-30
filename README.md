# RO Local Trades

Practical marketplace solving Romania's acute shortage of skilled trades (electricians, solar/heat pump installers, plumbers, handymen).

**Demand >> Supply**: ANOFM and industry data show thousands of open positions for electricians/installers. Renewables alone need 5k+ new workers this year and 50k+ by 2030. Homeowners and SMEs wait weeks for basic work while providers are overbooked.

## Why this works
- High willingness to pay (electricians already command ~1500 EUR net/month).
- Local, trust-based matching beats general job boards.
- Commission or lead-fee model is simple and profitable.

## Profit model
- 10-15% commission on completed jobs, or fixed lead fee (50-150 RON per qualified lead).
- Premium listings for providers.
- Target: small towns + Bucharest suburbs first.

## Action plan (practical, 30 days)
1. **Week 1**: Validate in one city (Cluj, Timisoara or Iasi). Post 20 real requests on Facebook groups / OLX. Manually match 5 jobs and take commission.
2. **Week 2**: Deploy this app. Onboard 30 providers (offer free premium for first month). Collect WhatsApp numbers.
3. **Week 3**: Add simple SMS/WhatsApp notifications. Run small Meta ads targeting "electrician Cluj" etc.
4. **Week 4**: Measure close rate. If >30% of leads convert, expand to second city and raise prices.

## Tech (KISS, enterprise-grade structure)
- Next.js App Router + Tailwind
- Server components + simple API routes
- File-based or Supabase for production (swap in 1 hour)
- Docker ready

## Deploy
```bash
npm install
npm run dev
# or
docker build -t ro-trades . && docker run -p 3000:3000 ro-trades
```

Vercel: connect repo, zero config.

## Architecture
```
app/
  page.tsx          # Browse requests + providers
  requests/new/     # Post a job
  providers/        # Provider dashboard
lib/
  data.ts           # Mock layer (replace with DB)
components/
  JobCard.tsx
  ProviderCard.tsx
```
Clean separation, easy to extend with auth, payments (Stripe/Netopia), reviews.
