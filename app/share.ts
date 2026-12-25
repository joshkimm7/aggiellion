import type { Database } from './admin/analytics.ts'
import { initialize } from './admin/analytics.ts'

const gain = [10, 30, 60, 85, 100]
const tiers = ['Fish', 'Sophomore', 'Junior', 'Senior', 'Reveille']
const colors = ['#f3f0ea', '#7cf2af', '#78caff', '#df93ff', '#ffc955']
const maxHeight = 700
const launchUtc = Date.UTC(2026, 11, 21, 12, 0, 0)
const dayLabelFmt = new Intl.DateTimeFormat('en-US', {
  timeZone: 'America/Chicago',
  weekday: 'short',
  month: 'short',
  day: 'numeric'
})

export function encodeShare(day: number, runs: number[]): string {
  const digits = runs.slice(0, 7).map((r) => (r >= 0 && r <= 4 ? String(r) : 'x')).join('')
  return `${Math.max(1, Math.trunc(day))}-${digits}`
}

export function decodeShare(code: string): { day: number; runs: number[]; score: number } | null {
  const m = /^(\d{1,5})-([0-4x]{7})$/.exec(code)
  if (!m) return null
  const day = Number(m[1])
  if (!Number.isInteger(day) || day < 1) return null
  const runs = [...m[2]].map((ch) => (ch === 'x' ? -1 : Number(ch)))
  const score = runs.reduce((s, r) => s + (r >= 0 ? gain[r] : 0), 0)
  return { day, runs, score }
}

export function formatShareDate(day: number): string {
  return dayLabelFmt.format(new Date(launchUtc + (day - 1) * 86400000)).toUpperCase()
}

function esc(s: string): string {
  return s.replace(/[&<>"']/g, (ch) =>
    ch === '&' ? '&amp;' : ch === '<' ? '&lt;' : ch === '>' ? '&gt;' : ch === '"' ? '&quot;' : '&#39;'
  )
}

export async function renderSharePage(code: string, url: string, db?: Database): Promise<Response> {
  const parsed = decodeShare(code)
  if (!parsed) {
    return new Response('Share link not found', { status: 404, headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
  }
  const { day, runs, score } = parsed
  const dateLabel = formatShareDate(day)
  const bestTier = Math.max(-1, ...runs)
  let banner = score === maxHeight ? 'Perfect 700 ft flight!' : bestTier >= 0 ? `${tiers[bestTier]}-tier flight up the tower` : 'Flight complete — your turn!'

  if (db) {
    try {
      await initialize(db)
      const res = await db
        .prepare("SELECT COUNT(*) AS total, SUM(CASE WHEN score < ? THEN 1 ELSE 0 END) AS below FROM activity WHERE event = 'complete' AND game = ? AND score IS NOT NULL")
        .bind(score, day)
        .all<{ total: number; below: number | null }>()
      const row = res.results[0]
      if (row && Number(row.total) > 0) {
        const pct = Math.round((Number(row.below || 0) / Number(row.total)) * 100)
        banner = `Better than ${pct}% of today's players`
      }
    } catch {
      // Keep fallback banner when analytics query is unavailable.
    }
  }

  const title = `AGGIELLION #${day} — ${score} pts (${score}/${maxHeight} ft)`
  const desc = `${banner} · 7 prompts · 25 seconds each · new every Central midnight`
  const dots = runs
    .map((r) => {
      const bg = r < 0 ? '#d8d2cb' : colors[r]
      const label = r < 0 ? 'No lift' : tiers[r]
      return `<i title="${esc(label)}" style="background:${bg}"></i>`
    })
    .join('')

  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:type" content="website">
<meta property="og:url" content="${esc(url)}">
<meta name="twitter:card" content="summary">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(desc)}">
<style>
*{box-sizing:border-box}
body{
 margin:0;min-height:100dvh;display:grid;place-items:center;padding:24px;
 background-color:#f6f4ef;
 background-image:radial-gradient(#d8d2c7 1px,transparent 1px);
 background-size:18px 18px;
 color:#1a1115;
 font:600 16px system-ui,-apple-system,Segoe UI,Roboto,sans-serif;
}
.wrap{width:min(100%,390px);display:grid;gap:16px;justify-items:center;text-align:center}
.wordmark{
 margin:0;
 font:1000 italic 42px/1 system-ui,-apple-system,sans-serif;
 letter-spacing:-.04em;
 color:#ffc955;
 -webkit-text-stroke:2px #500018;
 text-shadow:0 3px 0 #500018;
}
.card{
 width:100%;background:#fff;border:2.5px solid #1a1115;border-radius:12px;
 overflow:hidden;box-shadow:0 5px 0 #1a1115;text-align:left;
}
.banner{
 background:#ffc955;border-bottom:2.5px solid #1a1115;padding:14px 18px;
 font:800 20px/1.2 system-ui,-apple-system,sans-serif;color:#1a1115;
}
.body{padding:14px 18px 18px}
.meta{
 font:700 11px/1.2 ui-monospace,SFMono-Regular,Menlo,monospace;
 letter-spacing:.08em;color:#6c6569;margin-bottom:10px;
}
.scoreRow{display:flex;justify-content:space-between;align-items:baseline;gap:12px}
.score{font:900 44px/1 Georgia,serif;letter-spacing:-.03em;color:#1a1115}
.score span{font:700 15px/1 ui-monospace,SFMono-Regular,Menlo,monospace;color:#6c6569;margin-left:5px}
.height{font:700 15px/1 ui-monospace,SFMono-Regular,Menlo,monospace;color:#4a4347}
.dots{display:flex;gap:6px;margin-top:14px}
.dots i{display:block;width:16px;height:16px;border-radius:4px;border:1.5px solid #1a1115}
.cta{
 display:block;width:100%;padding:14px 18px;text-decoration:none;text-align:center;
 background:#ffc955;color:#1a1115;border:2.5px solid #1a1115;border-radius:10px;
 box-shadow:0 4px 0 #1a1115;font:800 16px/1.2 system-ui,-apple-system,sans-serif;
 transition:transform .12s;
}
.cta:hover{transform:translateY(-1px)}
.cta:active{transform:translateY(2px);box-shadow:0 2px 0 #1a1115}
.foot{font-size:12px;color:#7c7478;font-weight:500}
</style>
</head>
<body>
<main class="wrap">
 <h1 class="wordmark">AGGIELLION</h1>
 <section class="card" aria-label="Shared score">
  <div class="banner">${esc(banner)}</div>
  <div class="body">
   <div class="meta">ANONYMOUS AGGIE &middot; #${day} &middot; ${esc(dateLabel)}</div>
   <div class="scoreRow">
    <div class="score">${score}<span>pts</span></div>
    <div class="height">${score} / ${maxHeight} ft</div>
   </div>
   <div class="dots" aria-label="Round results">${dots}</div>
  </div>
 </section>
 <a class="cta" href="/">Play today&rsquo;s AGGIELLION</a>
 <div class="foot">7 prompts &middot; 25 seconds each &middot; new every Central midnight</div>
</main>
</body>
</html>`

  return new Response(html, {
    status: 200,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'public, max-age=60'
    }
  })
}
