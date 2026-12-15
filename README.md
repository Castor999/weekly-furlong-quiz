# The Weekly Furlong Quiz

A starter Next.js website for a free British horse-racing quiz.

## What's included
- British racing green, gold and cream visual theme
- 10-question multiple-choice quiz with explanations
- Player nickname (no player profiles)
- Score out of 100
- Daily leaderboard interface
- Local-device score fallback
- Optional Supabase connection for a shared online leaderboard

## Important status
This is a starter project, not yet a live public website. Without Supabase credentials, scores are stored only in that browser/device. The sample questions are a starter set and are not a live current-racing feed. Review and expand the question bank before launch.

## Run locally
1. Install Node.js on a computer.
2. In this folder, run `npm install`.
3. Copy `.env.example` to `.env.local` and fill in your Supabase project URL and anon key (optional for local-only testing).
4. Run `npm run dev`.
5. Open the local address shown in the terminal.

## Enable the shared leaderboard
1. Create a Supabase project.
2. Open its SQL Editor and run `supabase/schema.sql`.
3. Copy the Project URL and anon/public key into `.env.local`.
4. Restart the development server.

For a public launch, add server-side validation/rate limiting, nickname moderation, privacy information, and stronger abuse protection. Do not put a Supabase service-role key in browser code.

## Publish
1. Push this project to a GitHub repository.
2. Import the repository into Vercel.
3. Add the two `NEXT_PUBLIC_SUPABASE_...` environment variables in Vercel if using Supabase.
4. Deploy.

Vercel Hobby is intended for personal, non-commercial use. Check the current plan terms before deployment.
