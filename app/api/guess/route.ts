type Entry = string | [string, ...string[]]

const bank: Array<[string, Entry[], Entry[], Entry[], Entry[], [Entry]]> = [
 [
  'Name a building on campus',
  [['MSC', 'Memorial Student Center'], 'Kyle Field', 'Academic Building', 'Rudder Tower', 'Reed Arena'],
  [['Zachry Engineering Complex', 'zach', 'zachry', 'zeec', 'zachry engineering'], ['Student Recreation Center', 'rec', 'rec center'], 'Wehner Building', 'Bright Football Complex', 'The Commons', 'Hullabaloo Hall', ['Sbisa Dining Hall', 'sbisa']],
  [['Evans Library', 'evans', 'sterling c evans'], 'Harrington Tower', ['Chemistry Building', 'chem'], ['Mays Business School', 'mays'], ['Blue Bell Park', 'olsen', 'olsen field'], 'Koldus Building', 'The Pavilion', 'Bizzell Hall', 'Coke Building'],
  ['Blocker Building', 'Kleberg Center', 'Langford Architecture Center', 'Heldenfels Hall', ['Emerging Technologies Building', 'etb'], ['Interdisciplinary Life Sciences Building', 'ilsb'], 'All Faiths Chapel', ['Oceanography & Meteorology Building', 'oceanography', 'om', 'eller'], 'Mosher Hall', 'Dunn Hall', 'Aston Hall', 'Krueger Hall', 'Walton Hall', 'Hart Hall', 'Moses Hall', 'Beutel Health Center', 'Heep Center', ['Agriculture & Life Sciences Building', 'agls'], 'Fermier Hall', 'Bolton Hall', 'Cushing Memorial Library', 'Animal Industries Building', 'Doherty Building', 'Richardson Petroleum Engineering', 'Jack K. Williams Administration', 'Mitchell Physics Building', 'Albritton Bell Tower', 'Aggie Park Pavilion'],
  [['Scoates Hall', 'scoates']]
 ],
 [
  'Name an Aggie tradition',
  ['Midnight Yell', ["Gig 'em", 'gigem'], '12th Man', 'Aggie Ring', 'Ring Day', 'Howdy'],
  [['Campus Muster', 'muster', 'aggie muster'], 'Silver Taps', ['Aggie Bonfire', 'bonfire'], 'Ring Dunk', 'Yell Practice', 'Yell Leaders'],
  ['Century Tree', 'Fish Camp', 'Maroon Out', 'Good Bull', 'Reveille', ['Aggie War Hymn', 'war hymn'], ["Fightin' Texas Aggie Band", 'aggie band', 'texas aggie band'], ['Pennies on Sully', 'sully', 'sul ross pennies']],
  ['Elephant Walk', 'The Big Event', 'Final Review', 'Pull Out Day', 'Ring Dance', 'T-Camp', 'Boot Dance', 'Spirit of Aggieland', 'Brass Finale', 'Fish Drill Team', 'Aggie Brass', 'Senior Boots', ["Saw Varsity's Horns Off", 'saw varsitys horns off'], 'Hump It', ['Aggie Wildcat', 'wildcat'], 'Whoop', 'Step Off'],
  [['Bonfire Remembrance', 'bonfire memorial']]
 ],
 [
  'Name a residence hall',
  ['Hullabaloo Hall', 'The Commons', 'White Creek Apartments'],
  ['Mosher Hall', 'Dunn Hall', 'Aston Hall', 'Krueger Hall'],
  ['Moses Hall', 'Walton Hall', 'Hart Hall', 'Davis-Gary Hall', 'Schuhmacher Hall', 'Appelt Hall', 'Haas Hall'],
  ['Legett Hall', 'Neeley Hall', 'Clements Hall', 'Hobby Hall', 'Lechner Hall', 'Wells Hall', 'Underwood Hall', 'Rudder Hall', 'Fowler Hall', 'Hughes Hall', 'McFadden Hall', 'Eppright Hall', 'Leonard Hall', 'Briggs Hall', 'Harrell Hall', 'Harrington Hall', 'Lamar Hall', 'Lucas Hall', 'Plank Hall', 'Sanders Hall', 'Spence Hall', 'Whiteley Hall', 'Utay Hall', 'Gainer Hall', 'Bizzell Hall', 'Parker Hall', 'Crocker Hall'],
  [['Keathley Hall', 'keathley']]
 ],
 [
  'Name a former Aggie football player',
  [['Johnny Manziel', 'manziel', 'johnny football'], 'Mike Evans'],
  ['Von Miller', 'Myles Garrett', 'Ryan Tannehill'],
  [["De'Von Achane", 'devon achane', 'achane'], 'Christian Kirk', 'Kellen Mond', 'Kyler Murray', 'Kyle Allen', 'Josh Reynolds', 'Tyreek Chappell', 'Justin Madubuike', 'Erik McCoy'],
  ['Jake Matthews', 'Trayveon Williams', 'Isaiah Spiller', 'Javorski Lane', 'Braden Mann', 'Ryan Swope', 'Zach Calzada', 'Haynes King', 'Randy Bullock', 'Trevor Knight', 'Speedy Noil', 'Demani Richardson', 'John Kimbrough', 'John David Crow', 'Dat Nguyen', 'Bucky Richardson', 'Aaron Glenn', 'Ray Childress', 'Yale Lary', 'Lester Hayes', 'Dante Hall', 'Bethel Johnson', 'Quinton Coryatt', 'Shane Lechler', 'Jason Glenn', 'Richmond Webb', 'Jacob Green'],
  [['E. King Gill', 'e king gill', 'king gill']]
 ],
 [
  'Name an engineering discipline at A&M',
  [['Mechanical Engineering', 'meen', 'mech e', 'mechanical'], ['Computer Science', 'cs', 'cpsc']],
  [['Electrical Engineering', 'ee', 'elen', 'electrical'], ['Computer Engineering', 'ce', 'cpen', 'computer'], ['Aerospace Engineering', 'aero', 'aerospace']],
  [['Civil Engineering', 'cven', 'civil'], ['Chemical Engineering', 'chen', 'chemical'], ['Biomedical Engineering', 'bmen', 'biomedical'], ['Industrial & Systems Engineering', 'isen', 'industrial', 'industrial and systems'], ['Space Engineering', 'space'], ['Data Engineering', 'data']],
  [['Petroleum Engineering', 'pete', 'petroleum'], ['Nuclear Engineering', 'nuen', 'nuclear'], ['Ocean Engineering', 'ocen', 'ocean'], ['Materials Science & Engineering', 'msen', 'materials science'], ['Environmental Engineering', 'even', 'environmental'], ['Architectural Engineering', 'aren', 'architectural'], ['Interdisciplinary Engineering', 'ited', 'interdisciplinary'], ['Electronic Systems Engineering Technology', 'eset'], ['Manufacturing & Mechanical Engineering Technology', 'mmet'], ['Industrial Distribution', 'id', 'idis'], ['Multidisciplinary Engineering Technology', 'mxet']],
  [['Biological & Agricultural Engineering', 'baen', 'biological and agricultural', 'agricultural engineering']]
 ],
 [
  'Name a restaurant in Century Square',
  ['CAVA', ['Hopdoddy Burger Bar', 'hopdoddy'], ['Blaze Pizza', 'blaze'], ['PORTERS Dining + Bar', 'porters']],
  [['Sweet Paris Crêperie', 'sweet paris', 'sweet paris creperie'], ['Lick Honest Ice Creams', 'lick'], "Tiff's Treats", 'Harvest Coffee'],
  ['Houston Hot Chicken', 'Sharetea', ["Juanita's Tex Mex Cantina", 'juanitas', 'juanita'], 'CoCo Shrimp'],
  [["Red's Ice House", 'reds', 'reds ice house'], ['4 Brothers NY Bagels', '4 brothers', 'four brothers'], 'Hey Sugar', ['The Canteen', 'canteen', 'the canteen restaurant and bar']],
  [['1791 Whiskey Bar', '1791']]
 ],
 [
  'Name a place to study on campus',
  [['Evans Library', 'evans', 'sterling c evans'], ['MSC', 'Memorial Student Center']],
  [['Zachry Engineering Complex', 'zach', 'zachry'], 'The Commons', ['Dorm', 'my dorm'], 'Starbucks'],
  [['West Campus Library', 'wcl'], ['Business Library', 'blcc'], 'Wehner Building', 'Academic Building', 'Blocker Building', 'The Quad', 'Aggie Park', 'Rudder Tower'],
  [['Evans Annex', 'annex', 'library annex'], 'The Gardens', ['MSC Flag Room', 'flag room'], 'Langford Architecture Center', 'Hullabaloo Hall', ['Emerging Technologies Building', 'etb'], ['Innovative Learning Classroom Building', 'ilcb'], ['Student Computing Center', 'scc'], ['Open Access Lab', 'oal'], ['Medical Sciences Library', 'msl'], 'Architecture Library', ['Policy Sciences & Economics Library', 'psel'], 'All Faiths Chapel', 'Horticulture Gardens', 'Century Tree', 'Fish Pond', 'Kelsey Reading Room'],
  [['Cushing Memorial Library', 'cushing']]
 ]
]

const prefixes = /^(the|texas a ?m|texas a and m|tamu|aggie)\s+/
const suffixes = /\s+(hall|building|center|complex|library|memorial|tower|field|arena|stadium|pavilion|chapel|engineering|science|sciences|department|diner|restaurant|bar|cantina|ice house|ice creams|burger bar|pizza|coffee|bagels|ny bagels|creperie|whiskey bar|commons|apartments|dorm|practice)$/

function norm(s: string): string {
 let v = s
  .normalize('NFKD')
  .replace(/[\u0300-\u036f]/g, '')
  .toLowerCase()
  .replace(/&/g, ' and ')
  .replace(/['’`]/g, '')
  .replace(/[^a-z0-9]+/g, ' ')
  .trim()
 v = v.replace(prefixes, '')
 while (suffixes.test(v)) v = v.replace(suffixes, '').trim()
 return v.replace(/[^a-z0-9]/g, '')
}

function editDist(a: string, b: string): number {
 const m = a.length, n = b.length
 if (Math.abs(m - n) > 2) return 3
 const dp = Array.from({ length: m + 1 }, () => new Array<number>(n + 1).fill(0))
 for (let i = 0; i <= m; i++) dp[i][0] = i
 for (let j = 0; j <= n; j++) dp[0][j] = j
 for (let i = 1; i <= m; i++) {
  for (let j = 1; j <= n; j++) {
   const cost = a[i - 1] === b[j - 1] ? 0 : 1
   dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost)
   if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
    dp[i][j] = Math.min(dp[i][j], dp[i - 2][j - 2] + 1)
   }
  }
 }
 return dp[m][n]
}

function matchesEntry(inputNorm: string, entry: Entry): boolean {
 const forms = Array.isArray(entry) ? entry : [entry]
 return forms.some((f) => {
  const target = norm(f)
  if (!target) return false
  if (inputNorm === target) return true
  const maxDist = target.length <= 4 ? 0 : target.length <= 7 ? 1 : 2
  return maxDist > 0 && editDist(inputNorm, target) <= maxDist
 })
}

function canonical(entry: Entry): string {
 return Array.isArray(entry) ? entry[0] : entry
}

export async function GET() {
 return Response.json({
  bank: bank.map((row) => ({
   q: row[0],
   tiers: row.slice(1).map((group) => (group as Entry[]).map(canonical))
  }))
 })
}

export async function POST(req: Request) {
 const { i, a } = (await req.json()) as { i: number; a?: string }
 const row = bank[i]
 if (!Number.isInteger(i) || !row) return Response.json({}, { status: 400 })
 const inputNorm = typeof a === 'string' ? norm(a) : ''
 const r = inputNorm
  ? (row.slice(1) as Entry[][]).findIndex((group) => group.some((entry) => matchesEntry(inputNorm, entry)))
  : -1
 return Response.json({ q: row[0], r })
}
