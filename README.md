# Aggiellion

[Play Aggiellion](https://aggiellion.com/) — a free Texas A&M daily guessing game for Aggies. See the [game overview](https://aggiellion.com/about/) and [rules](https://aggiellion.com/how-to-play/).

Seven Texas A&M trivia rounds, 25 seconds each. Rarer answers lift Reveille higher. All seven rounds contribute to your total, up to 700 feet. Each foot adds one point. Fish, Sophomore, Junior, Senior and Reveille award 10, 30, 60, 85 and 100 respectively.

Use Node.js 24 or newer. Run `npm install`, `npm test`, `npm run build`, then `npm start`. Open http://localhost:3000 or set PORT on your Node host. Deploy the whole project because the answer route needs the server. Rebuild after UI changes.

The game stores the best height and sky preference in the browser. The seven sample questions are fixed. Edit app/api/guess/route.ts to change questions and aliases. This repository is public, so keep future unreleased answers in private storage.

Close misspellings show a “Did you mean?” message above the answer field on submission. Press Enter again to confirm, or type to edit the guess. Exact answers and aliases are accepted immediately. The round timer continues while the suggestion is visible.

## Admin analytics

The standalone Aggiellion dashboard is at `/admin` (also `/api/admin/` redirects there). Cloudflare stores anonymous events and answer attempts in the separate `aggiellion-analytics` D1 database, bound as `ANALYTICS_DB`. The schema is initialized automatically. Configure a Google OAuth web client with the redirect URI `https://aggiellion.com/admin/google/callback`. Set the Cloudflare Worker secrets `AGGIELLION_GOOGLE_CLIENT_ID`, `AGGIELLION_GOOGLE_CLIENT_SECRET`, and `AGGIELLION_ADMIN_EMAIL` to the OAuth credentials and sole allowed Google email. Never commit credentials. The admin accepts only a verified Google email matching the allowlist and rejects legacy password login. The OAuth client secret signs short-lived state and session cookies; rotating it invalidates sessions. The Node standalone game server does not provide analytics storage.

Unique visitors and players are browser-based estimates; no IP addresses or account names are recorded. Game starts, completed runs, and scores are client-reported, while answer outcomes come from the server. Analytics begins when the updated Worker is deployed. No data is shared with Swillion. All dashboard dates use America/Chicago. The test suite covers database writes, duplicate events, guess classification, login, HTML escaping and filtering.

