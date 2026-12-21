# Aggiellion

Seven Texas A&M trivia rounds, 25 seconds each. Rarer answers lift Reveille higher. All seven rounds contribute to your total, up to 700 feet. Each foot adds one point. Fish, Sophomore, Junior, Senior and Reveille award 10, 30, 60, 85 and 100 respectively.

Use Node.js 24 or newer. Run `npm install`, `npm test`, `npm run build`, then `npm start`. Open http://localhost:3000 or set PORT on your Node host. Deploy the whole project because the answer route needs the server. Rebuild after UI changes.

The game stores the best height and sky preference in the browser. The seven sample questions are fixed. Edit app/api/guess/route.ts to change questions and aliases. This repository is public, so keep future unreleased answers in private storage.

Close misspellings show a “Did you mean?” message above the answer field on submission. Press Enter again to confirm, or type to edit the guess. Exact answers and aliases are accepted immediately. The round timer continues while the suggestion is visible.

## Admin analytics

The standalone Aggiellion dashboard is at `/admin` (also `/api/admin/` redirects there). Cloudflare stores anonymous events and answer attempts in the separate `aggiellion-analytics` D1 database, bound as `ANALYTICS_DB`. The schema is initialized automatically. Configure `AGGIELLION_ADMIN_PASSWORD` as a Worker secret (at least 16 characters), never commit it, and rotate it to invalidate existing sessions. Use `npx cf dev` for Worker-backed local testing, with a local secret in `.dev.vars`. The Node standalone game server does not provide analytics storage.

Unique visitors and players are browser-based estimates; no IP addresses or account names are recorded. Game starts, completed runs, and scores are client-reported, while answer outcomes come from the server. Analytics begins when the updated Worker is deployed. No data is shared with Swillion. All dashboard dates use America/Chicago. The test suite covers database writes, duplicate events, guess classification, login, HTML escaping and filtering.

