# Aggiellion

Seven Texas A&M trivia rounds, 25 seconds each. Rarer answers lift Reveille higher. All seven rounds contribute to your total, up to 700 feet. Each foot adds one point. Fish, Sophomore, Junior, Senior and Reveille award 10, 30, 60, 85 and 100 respectively.

Use Node.js 24 or newer. Run `npm install`, `npm test`, `npm run build`, then `npm start`. Open http://localhost:3000 or set PORT on your Node host. Deploy the whole project because the answer route needs the server. Rebuild after UI changes.

The game stores the best height and sky preference in the browser. The seven sample questions are fixed. Edit app/api/guess/route.ts to change questions and aliases. This repository is public, so keep future unreleased answers in private storage.

Close misspellings show a “Did you mean?” message above the answer field on submission. Press Enter again to confirm, or type to edit the guess. Exact answers and aliases are accepted immediately. The round timer continues while the suggestion is visible.
