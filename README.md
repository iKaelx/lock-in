# Lock-in

Lock-in

Turn every study hour into progress. Lock-in is a responsive study planner that helps students build realistic weekly plans and stay ahead of deadlines.

# Features : 
- 🧠 Smart weekly planning: prioritizes subjects by difficulty, priority, understanding level, task deadlines and upcoming exams 
- 🔁 Revision sessions: labels sessions as revision when an exam is within 14 days 
- 📋 Subjects, tasks and exams: keeps your workload in one place 
- 📅 Calendar and notes: personal events and private study notes 
- ⏱️ Study timer for focused sessions 
- 📊 Analytics to see your progress 
- 🔐 User accounts: sign up, sign in and password reset through Supabase Auth 
- 🌙 Light and dark mode, with layouts for desktop and mobile

# Tech stack

React 19 · TypeScript · Vite · Tailwind CSS · Supabase · TanStack Query · React Router · Recharts · date-fns · Vitest

## Local setup

1. Install dependencies:
   ```sh
   npm install
   ```
2. Copy the environment template:
   ```sh
   copy .env.example .env
   ```
3. Create a Supabase project and set `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY`.
   Use only the publishable browser key. Never expose a service-role key in Vite environment variables.
4. Apply the SQL files in `supabase/migrations` in filename order in the Supabase SQL editor. The latest migration adds personal calendar events and private study notes.
5. Configure the app URL and local redirect URLs in Supabase Auth URL Configuration.
6. Start the app:
   ```sh
   npm run dev
   ```

## Verification

```sh
npm test
npm run build
npm run lint
```

## Monetization

Core features are free. Ads and payment behavior are disabled by default in `src/config/index.ts`. The entitlement module is at `src/lib/entitlements.ts`.
