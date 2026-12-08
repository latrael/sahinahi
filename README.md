# SahiNahi

Sahi or Nahi? Critic and audience scores for Indian films and OTT series. Sahi means fresh, Nahi means rotten, and a title's score is the share of Sahi verdicts.

**Live:** https://sahinahi-app.vercel.app

## What's in it

- **26 real titles** across Hindi, Tamil, Telugu, Malayalam, Kannada, Bengali and Marathi, including four OTT series (Scam 1992, Paatal Lok, Kota Factory, Heeramandi).
- **Home:** #1 trending, a ranked Trending row, Latest releases, Certified Sahi, Series, Browse by language, and Critics said Nahi.
- **Title pages:** poster, release date, language, director, cast, genres, platform for series, critic and audience Sahi %, critic reviews you can filter by Sahi or Nahi, and audience reviews.
- **Accounts:** sign up, rate any title Sahi or Nahi with an optional review of up to 280 characters, then change or remove it later. The audience score updates right away. Your ratings are listed at `/me`.
- **Search and filters:** search by title, cast or director. Filter by type, language and genre, show only Certified Sahi titles, and sort by trending, newest, critics score or audience score.
- **Certified Sahi:** 80%+ from at least 10 critics *and* 70%+ from the audience. A badge can come or go as audience ratings change. With the seed data, 13 of 26 titles qualify. Aparajito (89%) and Baipan Bhari Deva (78%) miss out on the review minimum or the score.
- **Trending** combines editorial buzz with audience ratings from the last 7 days.
- Responsive from 360px phones up to wide desktops.

## Data

Titles, cast, directors and release dates were checked against Wikipedia, and posters come from Wikipedia. Critic reviews come from a fictional critics panel and are sample data. Audience ratings are seeded from 40 sample accounts. Every real sign-up rating counts toward the same scores.

## Run locally

```bash
npm install
# DATABASE_URL must point to a Postgres database
node --env-file=.env.local scripts/setup.mjs   # creates tables and seeds ratings (add --reset to start over)
npm run dev
```

Code layout: `lib/titles.ts` has the catalogue and critic reviews, `lib/scores.ts` the scoring and Certified Sahi rule, `app/actions.ts` sign-up, sign-in and rating, and `scripts/setup.mjs` the schema and seed.
