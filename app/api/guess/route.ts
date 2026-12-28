import {day8Bank} from './day8.ts'
import {day7Bank} from './day7.ts'
import {day6Bank} from './day6.ts'
import {day5Bank} from './day5.ts'
import { day4Bank } from './day4.ts'
import { day2Bank } from './day2.ts'
import { day3Bank } from './day3.ts'
type Entry = string | [string, ...string[]]

const bank: Array<[string, Entry[], Entry[], Entry[], Entry[], [Entry]]> = [
 [
  'Name a building on campus',
  // Fish (+10) — iconic landmarks everyone knows
  [
   ['MSC', 'Memorial Student Center', 'Student Center'],
   'Kyle Field',
   ['Academic Building', 'ACAD', 'Academic Plaza'],
   ['Rudder Tower', 'Rudder', 'Rudder Auditorium', 'RDER'],
   ['Reed Arena', 'Reed', 'REED']
  ],
  // Sophomore (+30) — major everyday student hubs
  [
   ['Zachry Engineering Education Complex', 'Zach', 'Zachry', 'ZEEC', 'ZACH', 'Zachry Engineering'],
   ['Student Recreation Center', 'Rec Center', 'Rec', 'Aggie Rec', 'REC'],
   ['Wehner Building', 'Wehner', 'Mays Business School', 'Mays', 'WCBA'],
   ['The Commons', 'Commons', 'COMM'],
   ['Hullabaloo Hall', 'Hullabaloo', 'HULL'],
   ['Sbisa Dining Hall', 'Sbisa', 'SBIS'],
   ['Bright Football Complex', 'Bright', 'BFCM', 'Bright Building'],
   ['Heldenfels Hall', 'Heldenfels', 'HELD'],
   ['Chemistry Building', 'Chem', 'CHEM'],
   ['Koldus Building', 'Koldus', 'KOLD'],
   ['Albritton Bell Tower', 'Albritton', 'Bell Tower', 'ALBT'],
   ['Blue Bell Park', 'Olsen Field', 'Olsen', 'Blue Bell']
  ],
  // Junior (+60) — well-known academic & campus buildings
  [
   ['Evans Library', 'Evans', 'Sterling C Evans', 'Sterling C Evans Library', 'EVAN'],
   ['Harrington Tower', 'Harrington', 'Harrington Education Center', 'HRRN'],
   ['Mitchell Physics Building', 'Mitchell Physics', 'MPHY', 'George P Mitchell Physics Building'],
   ['Peterson Building', 'LF Peterson', 'PETR'],
   ['Emerging Technologies Building', 'ETB'],
   ['Interdisciplinary Life Sciences Building', 'ILSB'],
   ['Innovative Learning Classroom Building', 'ILCB'],
   ['Liberal Arts and Arts & Humanities Building', 'LAAH', 'Liberal Arts and Humanities'],
   ['Langford Architecture Center', 'Langford', 'LANG'],
   ['Wisenbaker Engineering Building', 'Wisenbaker', 'WERC', 'Royce E Wisenbaker'],
   ['West Campus Library', 'WCL'],
   ['Cushing Memorial Library','Cushing','CUSH','Cushing Library','Cushing Lib','Cushing Memorial Library and Archives','Cushing Library and Archives','Cushing Archives'],
   ['Medical Sciences Library', 'MSL'],
   ['Evans Annex', 'Annex', 'Library Annex'],
   ['All Faiths Chapel', 'CHPL'],
   ['Oceanography & Meteorology Building', 'Oceanography', 'O&M', 'OM', 'Eller', 'David G Eller'],
   ['Beutel Health Center', 'Beutel', 'BEUT', 'Student Health Center'],
   ['General Services Complex', 'GSC', 'Aggie One Stop'],
   ['The Pavilion', 'Pavilion', 'PAV'],
   ['George Bush Presidential Library', 'Bush Library', 'Bush', 'BUSH'],
   ['Allen Building', 'Bush School'],
   ['Heep Center', 'Heep', 'Jack K Heep', 'HEEP'],
   ['Kleberg Center', 'Kleberg', 'KLCT'],
   ['Agriculture & Life Sciences Building', 'AGLS'],
   ['Halbouty Geosciences Building', 'Halbouty', 'HALB'],
   ['Francis Hall', 'Francis', 'FRAN'],
   ['Bizzell Hall', 'Bizzell', 'BIZL'],
   ['YMCA Building', 'YMCA', 'The Y'],
   ['Nagle Hall', 'Nagle', 'NAGL'],
   ['Coke Building', 'Coke', 'COKE'],
   ['Duncan Dining Hall', 'Duncan', 'Duncan Dining'],
   ['Thompson Hall', 'Thompson', 'THOM'],
   ['Cain Building', 'James J Cain', 'JCAIN'],
   ['Polo Road Garage', 'Polo Garage', 'Polo'],
   ['Jack K. Williams Administration Building', 'Admin Building', 'Administration Building'],
   ['Richardson Petroleum Engineering Building', 'Richardson', 'RICH'],
   ['Doherty Building', 'Doherty', 'DOHE'],
   ['Bolton Hall', 'Bolton', 'BOLT'],
   ['Fermier Hall', 'Fermier', 'FERM'],
   ['Animal Industries Building', 'Animal Industries', 'ANIN'],
   ['Student Computing Center', 'SCC'],
   ['Ellis Field'],
   ['Mitchell Tennis Center', 'Tennis Center'],
   ['Penberthy Rec Sports Complex', 'Penberthy'],
   ['Texas A&M Hotel and Conference Center', 'TAMU Hotel', 'Doug Pitcock Hotel'],
   ['Mosher Hall', 'Mosher'],
   ['Dunn Hall', 'Dunn'],
   ['Aston Hall', 'Aston'],
   ['Krueger Hall', 'Krueger'],
   ['Walton Hall', 'Walton'],
   ['Hart Hall', 'Hart'],
   ['Moses Hall', 'Moses']
  ],
  // Senior (+85) — specific departments, halls, labs, and lesser-known campus buildings
  [
   ['Blocker Building', 'Blocker', 'BLOC'],
   ['Biological Sciences Building East', 'BSBE'],
   ['Biological Sciences Building West', 'BSBW'],
   ['Engineering Activities Building A', 'EABA'],
   ['Engineering Activities Building B', 'EABB'],
   ['Engineering Activities Building C', 'EABC'],
   ['Civil Engineering Laboratory Building', 'CVLB'],
   ['Cyclotron Institute', 'Cyclotron', 'CYCL'],
   ['Horticulture and Forest Science Building', 'HFSB', 'Horticulture'],
   ['Borlaug Center', 'Norman Borlaug', 'BORL'],
   ['Wildlife and Fisheries Sciences Building', 'WFES'],
   ['Reynolds Medical Sciences Building', 'Reynolds'],
   ['Veterinary Medical Sciences Building', 'VMS', 'Vet School'],
   ['Veterinary Teaching Hospital', 'Small Animal Hospital', 'Large Animal Hospital'],
   ['School of Public Health', 'SPH'],
   ['Irma Lerma Rangel College of Pharmacy', 'Pharmacy Building'],
   ['John E. Hursey Hall', 'Hursey'],
   ['G. Rollie White Coliseum', 'G Rollie White'],
   ['Kyle Field Press Box'],
   ['Rellis Academic Complex', 'RELLIS'],
   ['Trigon', 'The Trigon', 'Sanders Corps of Cadets Center'],
   ['Kyle Field Zone'],
   ['AgriLife Center', 'AgriLife'],
   ['Annenberg Presidential Conference Center', 'Annenberg'],
   ['Clayton W. Williams Jr. Alumni Center', 'Williams Alumni Center', 'Alumni Center'],
   ['Aggie Park Pavilion'],
   ['Koldus Garage', 'Central Campus Garage'],
   ['West Campus Garage', 'WCG'],
   ['Northside Garage', 'NSG'],
   ['Southside Garage', 'SSG'],
   ['Cain Garage'],
   ['University Center Garage', 'UCG'],
   ['Jack E. Brown Chemical Engineering Building', 'Brown Chemical', 'JEB'],
   ['R.C. Slocum Nutrition Center', 'Slocum Nutrition'],
   ['Gilliam Indoor Track Stadium', 'Gilliam Track'],
   ['E.B. Cushing Stadium', 'Cushing Stadium', 'Cushing Track Stadium'],
   ['Davis Player Development Center'],
   ['Coolidge Football Center'],
   ['Aggie Softball Complex', 'Davis Diamond'],
   ['Rec Pool', 'Student Rec Natatorium', 'Natatorium'],
   ['Southside Rec Center','Southside Gym','South Rec'],
   ['Polo Road Rec Center','Polo Gym','Polo Road Gym','Polo Rec'],
   ['PEAP Building', 'PEAP'],
   ['Buzbee Leadership Learning Center', 'Buzbee'],
   ['Plank Leadership Learning Center'],
   ['Schuhmacher Hall', 'Schuhmacher'],
   ['Davis-Gary Hall', 'Davis Gary'],
   ['Appelt Hall', 'Appelt'],
   ['Haas Hall', 'Haas'],
   ['Legett Hall', 'Leggett', 'Legett'],
   ['Neeley Hall', 'Neeley'],
   ['Clements Hall', 'Clements'],
   ['Hobby Hall', 'Hobby'],
   ['Lechner Hall', 'Lechner'],
   ['Wells Hall', 'Wells'],
   ['Underwood Hall', 'Underwood'],
   ['Fowler Hall', 'Fowler'],
   ['Hughes Hall', 'Hughes'],
   ['McFadden Hall', 'McFadden'],
   ['Eppright Hall', 'Eppright'],
   ['Keathley Hall', 'Keathley'],
   ['White Creek Apartments', 'White Creek'],
   ['Spence Hall', 'Spence'],
   ['Kiest Hall', 'Kiest'],
   ['Briggs Hall', 'Briggs'],
   ['Fountain Hall', 'Fountain'],
   ['Gainer Hall', 'Gainer'],
   ['Lacy Hall', 'Lacy'],
   ['Leonard Hall', 'Leonard'],
   ['Harrell Hall', 'Harrell'],
   ['Whiteley Hall', 'Whiteley'],
   ['White Hall'],
   ['Utay Hall', 'Utay'],
   ['Rudder Hall'],
   ['Academic and Agency Building', 'A&A'],
   ['Anthropology Building', 'ANTH'],
   ['Biological Sciences Building', 'BSB'],
   ['Butler Hall', 'Butler'],
   ['Chemistry Annex'],
   ['Entomology Research Lab'],
   ['Gilchrist Building', 'Gilchrist'],
   ['Henderson Hall', 'Henderson'],
   ['Kimbrough Building', 'Kimbrough'],
   ['Mail Services'],
   ['Psychology Building', 'PSYC'],
   ['Teague Research Center', 'Teague'],
   ['Texas A&M Press'],
   ['University Police Department', 'UPD'],
   ['Visitor Center'],
   ['Zoonotic Research Lab'],
   ['Architecture Library'],
   ['Policy Sciences & Economics Library', 'PSEL'],
   ['Central Utility Plant', 'CUP']
  ],
  // Reveille (+100) — exactly 1 answer
  [['Scoates Hall', 'scoates', 'SCTS']]
 ],
 [
  'Name an Aggie tradition',
  // Fish (+10)
  [
   ['Midnight Yell', 'Midnight Yell Practice', "Midnight Yells", "Midnight Yell Practice at Kyle Field", "MYP"],
   ["Gig 'em", 'gigem', 'Gig Em Aggies'],
   ['12th Man', 'Twelfth Man', "The 12th Man", "Standing as the 12th Man", "Spirit of the 12th Man"],
   ['Aggie Ring', 'Ring', "Getting your Aggie Ring", "Getting your ring"],
   ['Howdy', 'Howdy Greeting'],
   ['Reveille', 'Miss Rev', 'First Lady of Aggieland', "Rev", "Miss Reveille", "Reveille the mascot"]
  ],
  // Sophomore (+30)
  [
   ['Campus Muster', 'Muster', 'Aggie Muster', "Muster Ceremony", "Aggie Muster Ceremony"],
   ['Silver Taps', "Taps", "Silver Taps Ceremony"],
   ['Aggie Bonfire', 'Bonfire'],
   ['Ring Dunk', "Ring Dunking", "Dunking", "Dunking the Aggie Ring", "Dunking an Aggie Ring", "Dunk", "Ring Dunks"],
   ['Ring Day'],
   ['Yell Practice'],
   ['Yell Leaders'],
   ['Century Tree'],
   ['Fish Camp', "Freshman Camp"],
   ['Aggie War Hymn', 'War Hymn', "Fight Song", "Aggie Fight Song", "War Hymn Sway"],
   ["Fightin' Texas Aggie Band", 'Aggie Band', 'FTAB', 'Texas Aggie Band'],
   ['Maroon Out', "Maroon Out Game"],
   ['The Big Event', 'Big Event'],
   ['Whoop', "Whooping", "Whoops"]
  ],
  // Junior (+60)
  [
   ['Elephant Walk'],
   ['Pennies on Sully', 'Sully', 'Sul Ross Pennies', 'Pennies on Sul Ross', "Putting pennies on Sully", "Leaving pennies on Sully", "Penny on Sully", "Coins on Sully", "Luck from Sully", "Putting pennies on Sul Ross", "Pennies on Sullys feet"],
   ['Good Bull'],
   ['Pull Out Day'],
   ['Ring Dance'],
   ['T-Camp', 'T Camp'],
   ['Final Review'],
   ['Senior Boots', "Boots", "Corps Boots"],
   ['Spirit of Aggieland'],
   ['Saw Varsity’s Horns Off', 'Saw Varsitys Horns Off', "Sawing Varsitys Horns Off", "Saw em off", "Sawing horns off", "Saw Varsity's Horns Off", "Sawing Varsity’s Horns"],
   ['Corps of Cadets', 'The Corps'],
   ['Fish Drill Team'],
   ['Ross Volunteers', 'RVs'],
   ['Parsons Mounted Cavalry', 'PMC', 'Horseman'],
   ['Aggie Wildcat', 'Wildcat', "Wildcats", "Class Wildcats", "Wildcatting", "Class Wildcat"],
   ['Hump It', "Humping it", "Hump it Ags", "Humping"],
   ['Squeezing', 'Squeeze', 'Squeeze Ags', 'Squeeze Aggies', 'Squeezing Ags', "Squeeze em", "Squeezing for the team"],
   ['Standing at Kyle Field', 'Standing All Game', "Standing during football games", "Standing at football games", "Standing the entire game", "Standing during games", "Standing for the whole game"],
   ['Kissing After a Touchdown', 'Kiss Your Date', "Kissing your date", "Kiss after touchdown", "Kissing after touchdowns", "Touchdown kiss", "Kiss when we score", "Kissing when we score", "Kissing your date after a touchdown"],
   ['Walking on the Grass', 'Dont Walk on the Grass', 'No Grass at MSC', "Dont walk on MSC grass", "Not walking on the grass at the MSC", "Not walking on MSC grass", "Stay off the grass at the MSC", "No walking on the MSC grass", "No walking on the grass at the MSC", "MSC grass", "Not stepping on the MSC grass"],
   ['Remove Your Hat in the MSC', 'Hats Off in the MSC', "No hats in MSC", "Taking off your hat in the MSC", "No hats in the MSC", "Taking hats off in the MSC", "Removing hats in the MSC", "Hats off at the MSC", "Uncover in the MSC"],
   ['BTHO', 'Beat the Hell Outta', "Beat the Hell", "Beat the Hell Out of", "BTHO tu"],
   ['Hullabaloo Caneck Caneck', 'Hullabaloo', 'Caneck Caneck'],
   ['Old Army'],
   ['Howdy Week']
  ],
  // Senior (+85)
  [
   ["Mug Down","Mugging Down","Mugdown at Midnight Yell","Kissing at Midnight Yell"],
   ["Victory Yell","Victory Yell Practice","Postgame Yell Practice"],
   ["Yells","Yelling","Aggie Yells","Yell","Yelling instead of cheering"],
   ["Uncover","Uncovering"],
   ["Red White and Blue Out","Red White Blue Out","RWB Out"],
   ["Spirit Walk","Aggie Spirit Walk"],
   ["12th Man Towel","Waving the 12th Man Towel","12th Man Towels"],
   ["Privileged Words","Class Privileges","Privileges"],
   ["Class Set","Class Sets"],
   ["Aggies Yell","Aggies"],
   ["Military Yell","Military"],
   ["Kyle Field Yell","Kyle Field"],
   ["First Yell","First Yell Practice"],
   ["Reveille Barking in Class","Reveille barks","Class dismissed if Reveille barks","Reveille barking","Reveille cancels class"],
   ["Reveille Cemetery","Reveille Graves","Reveille Graveyard","Reveille Scoreboard"],
   ["Mascot Corporal","Reveille Handler"],
   ["Corps Brass","Brass Week"],
   ["Boot Run","Senior Boot Run"],
   ["Ross Volunteer Firing Squad","Three Volleys"],
   ["Corregidor Muster","Muster at Corregidor"],
   ["Worldwide Muster","Roll Call for the Absent"],
   ["Muster Reflections Display","Reflections Display"],
   ["Ring Turning","Turning your ring","Turning the Aggie Ring","Ring Flip","Flipping your ring"],
   ["Ring Presentation","Ring Presenter"],
   ["Ball Five","Ball 5","Ball Five Chant"],
   ["Olsen Bubbles","Bubbles","Bubble Machines","Blowing Bubbles"],
   ["The Rifleman","Rifleman at Olsen"],
   ["Olsen Magic","Olsen Field Magic"],
   ["Section 203","Olsen Section 203"],
   ["Count the Engines","Counting engines","Train Guess","Guessing the train","Train Game","Guessing the number of engines"],
   ["Reed Rowdies","The Reed Rowdies"],
   ["Fish Review","Freshman Review"],
   ["Aggie Honor System","Honor Pledge"],
   ["Yell Leader Elections","Yell Leader Election"],
   ["Aggie Bonfire Build","Bonfire Build","Building Bonfire","Stack","Bonfire Burn","Burn"],
   ["Maroon and White Game","Maroon White Game"],
   ["Class Yell","Class Yells"],
   ["Aggie Band Halftime Show","Halftime Drill","Halftime Show"],
   ["Saber Arch","Sabre Arch"],
   ["Aggie Veterans Day Review","Veterans Day Review"],
   ["Sausage Race","Olsen Sausage Race"],
   ["Olympic Theme","Olsen Olympic Theme"],
   ["Heckling the Pitcher","Pitcher Heckling"],
   ["Spirit of '02","Spirit of 02","Spirit of 1902","Firing the cannon","Touchdown Cannon","The Cannon","Cannon fire","Firing the cannon after a touchdown"],
   ["Aggie Bonfire Outhouse","Bonfire Outhouse","Burning the outhouse"],
   ["Student Bonfire","Off Campus Bonfire","Off-campus Bonfire"],
   ["Fish Camp Namesakes","Fish Camp Namesake"],
   ["Muster Camaraderie BBQ","Camaraderie BBQ","Muster BBQ","Muster Barbecue"],
   ["Yell Leader Pushups","Yell Leader Push Ups","Touchdown Pushups","Pushups after a touchdown"],
   ["Fish Camp Yells","Fish Camp Yell"],
   ["Class Year Whoop","Class Year Yell"],
   ['Boot Dance'],
   ['Brass Finale'],
   ['Aggie Brass'],
   ['Step Off', "Corps Step Off"],
   ['Locomotive', 'Locomotive Yell'],
   ['Fifteen for Team', 'Fifteen', '15 for Team'],
   ['Skyrocket', 'Skyrocket Yell'],
   ['Horse Laugh', "Hiss", "Hissing", "Hissing instead of booing", "Horselaugh"],
   ['Farmers Fight'],
   ['Choo Choo'],
   ['Military Walk'],
   ['March-In', 'March In', "Corps March In", "Corps March In to Kyle Field"],
   ['March to the Brazos'],
   ['Pass Review'],
   ['Singing Cadets'],
   ['Singing at the Chapel'],
   ['Pass-Back', 'Pass Back', "Passing back yells", "Passbacks", "Passing it back"],
   ['Muster Roll Call', 'Answering Here', "Roll Call of the Absent", "Roll Call"],
   ['Here'],
   ['Fish Fest'],
   ['Sophomore Night'],
   ['Junior E-Walk', 'E-Walk'],
   ['Senior Yell'],
   ['Aggie Ring Pull'],
   ['Academic Plaza Silence'],
   ['Sully Statue'],
   ['Wrecking Crew'],
   ['12th Man Kickoff Team'],
   ['Junction Boys'],
   ['Ol Sarge', 'Old Sarge'],
   ['Bad Bull'],
   ['Redass'],
   ['2 Percent', '2 Percenter', 'Two Percenter'],
   ['Aggie Code of Honor', 'Honor Code'],
   ['Core Values'],
   ['Replant', "Replant Day"],
   ['Aggie Moms'],
   ['Aggie Muster Candles'],
   ['Boot Line'],
   ['Aggie Bonfire Stack'],
   ['Cut', 'Bonfire Cut'],
   ['Yellow Pot', 'Brown Pot', 'White Pot', 'Pink Pot', 'Red Pot'],
   ['Midnight Yell at the Statue'],
   ['Yell Practice Fable', 'Fable'],
   ['Howdy Camp'],
   ['Venture Camp'],
   ['Connect Camp'],
   ['Aggie Orientation'],
   ['Gig Em Week'],
   ['Rudder’s Rangers'],
   ['Seal Team'],
   ['Campus Clean Up'],
   ['Thanks and Gig Em'],
   ['Aggie Spirit'],
   ['Keepers of the Spirit'],
   ['Echo Spot'],
   ['Three-Piece Band'],
   ['Four-Way Cross'],
   ['Block T'],
   ['Lone Star Showdown'],
   ['Southwestern Classic'],
   ['Maroon Effect'],
   ['Stripe the Stadium'],
   ['Kyle Field Sway'],
   ['Ring Wrap'],
   ['Dunking Your Ring'],
   ['Aggie Ring Ceremony'],
   ['Transfer Camp'],
   ['Fish Spurs', 'Spurs'],
   ['Aggie Ring Day Pictures'],
   ['Silver Taps Letters'],
   ['Albritton Carillon'],
   ['12th Man Foundation'],
   ['Aggie Network'],
   ['Fish Pond', "Throwing yell leaders in the fish pond", "Yell Leader Dunk", "Dunking the yell leaders", "Throwing yell leaders into Fish Pond", "Yell Leader Toss", "Fish Pond Toss"],
   ['Ring Check'],
   ['Kiss Under the Century Tree', "Proposing under the Century Tree", "Century Tree Proposal", "Proposals under the Century Tree"],
   ['Walk Alone Under the Century Tree', "Walking under the Century Tree", "Never walk under the Century Tree alone", "Walking under the Century Tree alone"]
  ],
  // Reveille (+100) — exactly 1 answer
  [['Bonfire Remembrance', 'Bonfire Memorial', "Bonfire Remembrance Ceremony", "Bonfire Memorial Ceremony"]]
 ],
 [
  'Name a residence hall',
  // Fish (+10)
  ['Hullabaloo Hall', 'The Commons', 'White Creek Apartments'],
  // Sophomore (+30)
  ['Mosher Hall', 'Dunn Hall', 'Aston Hall', 'Krueger Hall'],
  // Junior (+60)
  [
   'Moses Hall',
   'Walton Hall',
   'Hart Hall',
   ['Davis-Gary Hall', 'Davis Gary'],
   ['Schuhmacher Hall', 'Schuhmacher', 'Schumacher'],
   'Appelt Hall',
   'Haas Hall',
   'The Gardens Apartments'
  ],
  // Senior (+85) — all remaining Northside, Southside, all 12 Corps Quad halls, and historic former dorms
  [
   ['Legett Hall', 'Leggett'],
   'Neeley Hall',
   'Clements Hall',
   ['Hobby Hall', 'Oveta Culp Hobby'],
   'Lechner Hall',
   ['Wells Hall', 'Clyde Wells'],
   'Underwood Hall',
   'Rudder Hall',
   'Fowler Hall',
   'Hughes Hall',
   'McFadden Hall',
   'Eppright Hall',
   'Bizzell Hall',
   'Parker Hall',
   // All 12 Corps of Cadets Quad Halls
   'Spence Hall',
   'Kiest Hall',
   'Briggs Hall',
   'Fountain Hall',
   'Gainer Hall',
   'Lacy Hall',
   'Leonard Hall',
   'Harrell Hall',
   'Whiteley Hall',
   'White Hall',
   'Harrington Hall',
   'Utay Hall',
   // Additional/Historic/Commons halls
   'Nagle Hall',
   'Milner Hall',
   'Hotard Hall',
   'Holder Hall',
   'Crocker Hall',
   'Moore Hall',
   'McInnis Hall',
   'Cain Hall',
   'Lamar Hall',
   'Lucas Hall',
   'Plank Hall',
   'Sanders Hall',
   'Goldberg Hall',
   'Harrigan Hall',
   'Knights Hall',
   'Passel Hall',
   'Schuber Hall',
   'Harte Hall',
   'Welder Hall',
   'Buzbee Hall',
   'Law Hall',
   'Puryear Hall',
   'Mitchell Hall',
   'Bracher Hall',
   'Macy Hall',
   'Margaret Hall',
   'Brazos Hall'
  ],
  // Reveille (+100) — exactly 1 answer
  [['Keathley Hall', 'Keathley', 'Keathly']]
 ],
 [
  'Name a former Aggie football player',
  // Fish (+10)
  [
   ['Johnny Manziel', 'Manziel', 'Johnny Football'],
   ['Mike Evans', 'Evans'],
   ['Myles Garrett', 'Garrett'],
   ['Von Miller', 'Miller']
  ],
  // Sophomore (+30)
  [
   ['Ryan Tannehill', 'Tannehill'],
   ["De'Von Achane", 'Devon Achane', 'Achane'],
   ['Christian Kirk', 'Kirk'],
   ['Kellen Mond', 'Mond'],
   ['Kyler Murray', 'Murray'],
   ['Jake Matthews', 'Matthews'],
   ['John David Crow', 'Crow'],
   ['Dat Nguyen', 'Nguyen']
  ],
  // Junior (+60)
  [
   ['Kyle Allen'],
   ['Josh Reynolds', 'Reynolds'],
   ['Trayveon Williams'],
   ['Isaiah Spiller', 'Spiller'],
   ['Justin Madubuike', 'Madubuike','Nnamdi Madubuike'],
   ['Erik McCoy', 'McCoy'],
   ['Braden Mann', 'Mann'],
   ['Ryan Swope', 'Swope'],
   ['Zach Calzada', 'Calzada'],
   ['Haynes King'],
   ['Randy Bullock', 'Bullock'],
   ['Trevor Knight', 'Knight'],
   ['Speedy Noil', 'Noil'],
   ['Demani Richardson'],
   ['Tyreek Chappell'],
   ['Evan Stewart'],
   ['Noah Thomas'],
   ['Conner Weigman', 'Weigman'],
   ['Max Johnson'],
   ['Nick Starkel', 'Starkel'],
   ['Kenny Hill'],
   ['Luke Joeckel', 'Joeckel'],
   ['Germain Ifedi', 'Ifedi'],
   ['Dan Campbell', 'Campbell'],
   ['Shane Lechler', 'Lechler'],
   ['Dante Hall'],
   ['Aaron Glenn'],
   ['Ray Childress', 'Childress'],
   ['Yale Lary', 'Lary'],
   ['Lester Hayes', 'Hayes'],
   ['Kenyon Green'],
   ['DeMarvin Leal', 'Leal'],
   ['Edgerrin Cooper', 'Cooper'],
   ['Ainias Smith'],
   ['Shemar Stewart'],
   ['Nic Scourton', 'Scourton'],
   ['Shemar Turner'],
   ['KC Concepcion', 'Concepcion'],
   ['Chase Bisontis', 'Bisontis'],
   ['Cashius Howell'],
   ['Nate Boerkircher', 'Boerkircher'],
   ['Tyler Onyedim', 'Onyedim'],
   ['Albert Regis'],
   ['Donovan Wilson'],
   ['Jace Sternberger', 'Sternberger'],
   ['Martellus Bennett', 'Bennett'],
   ['Stephen McGee', 'McGee']
  ],
  // Senior (+85) — extensive NFL draft & historic Aggie legends
  [
   // Texas A&M season rosters 1998–2025 (12thman.com/sports/football/roster/season/{year},
   // files.12thman.com/history/football/rosters/2007.html), historical NFL draft
   // selections and A&M All-Americans. New imports exclude 2026 roster matches.
   "A.J. Hilliard",
   "AJ DiNota",
   "AJ Sanders",
   "Aaron Arterburn",
   "Aaron Brown",
   "Aaron Buckley",
   "Aaron Eike",
   "Aaron Hansford",
   "Aaron Oliver",
   "Aaron Trevino",
   "Ace Fierro",
   "Adam Black",
   "Adam Bob",
   "Adarious Jones",
   "Adren Dorsey",
   "Aidan Herrera",
   "Aki Ogunbiyi",
   "Alan Guerrieri",
   "Alan Reuber",
   "Alan Woodum",
   "Aldo De La Garza",
   "Alessandro Perez",
   "Alex Fernandes",
   "Alex Freeman",
   "Alex Kotzur",
   "Alex Sezer Jr.",
   "Alex Zettler",
   "Allen Woodum",
   "Alonzo Williams",
   "Alton Dixon",
   "Alton Ward",
   "Alvin Munrose",
   "Alvin Walker",
   "Amari Niblack",
   "Amon Simon",
   "Amos Gbunblee",
   "Andre Brooks",
   "Andre White Jr.",
   "Andrew Boykin",
   "Andrew Engram",
   "Andrew Key",
   "Andrew Maleski",
   "Andrew Merrick",
   "Andrew Weaver",
   "Andrew Wolridge",
   "Andy Hillhouse",
   "Andy Matakis",
   "Andy Vincent",
   "Anthony Hines III",
   "Anthony Lewis",
   "Anthony Lucas",
   "Anthony Squillante",
   "Anthony Vela",
   "Anthony Wright",
   "Antoine Gandy",
   "Antonio Doyle Jr.",
   "Antonio Howard",
   "Archie McDaniel",
   "Arkeith Brown",
   "Arthur Sims",
   "Atoa Eskeets",
   "Austin Anderson",
   "Austin English",
   "Austin Frey",
   "Avery Gennesy",
   "Avery Hughes",
   "BJ Mayes",
   "Barney Harris",
   "Barney Welch",
   "Bart Clement",
   "Beau Adams",
   "Ben Bass",
   "Ben Bitner",
   "Ben Bredthauer",
   "Ben Brethauer",
   "Ben Compton",
   "Ben Huskinson",
   "Ben Malena",
   "Ben Miles",
   "Benjamin Bruce",
   "Bernie Sinclair",
   "Bill Conatser",
   "Bill Henderson",
   "Bill Hobbs",
   "Billy Bob Barnett",
   "Billy Cannon Jr.",
   "Billy Chavis",
   "Billy Tidwell",
   "Billy Yates",
   "Bladen Reaves",
   "Blaine Cheatham",
   "Blaine Townsend",
   "Blair Zepeda",
   "Blake Bost",
   "Blake Buntyn",
   "Blake Kendrick",
   "Blake Smith",
   "Blake Trainor",
   "Blane Cheatham",
   "Bo Schneider",
   "Bob Bates",
   "Bob Butchofsky",
   "Bob Long",
   "Bob Tulis",
   "Bobby Gaff",
   "Bobby Joe Conrad",
   "Bobby Marks",
   "Bobby Taylor",
   "Boone Niederhofer",
   "Boone Stutz",
   "Brad Dusek",
   "Braden Meador",
   "Braden White",
   "Bradley Stephens",
   "Brady Marek",
   "Brady Stephenson",
   "Braeden Kobza",
   "Braedon Mowry",
   "Brandal Jackson",
   "Brandon Alexander",
   "Brandon Fails",
   "Brandon Flanagan",
   "Brandon Jackson",
   "Brandon Jennings",
   "Brandon Johnson",
   "Brandon Leone",
   "Brandon Lewis",
   "Branndon Stewart",
   "Brayden Talbert",
   "Brett Wade",
   "Brian Gamble",
   "Brian George",
   "Brian Johnson",
   "Brian Patrick",
   "Brian Thomas",
   "Brian Thompson",
   "Brian Wesley",
   "Brian West",
   "Brian Williams",
   "Brice Dolezal",
   "Britt Lively",
   "Brock Newton",
   "Bruce Welch",
   "Bruno Schroeder",
   "Bryant Singleton",
   "Bryce Barnes",
   "Bryce Foster",
   "Bryce Reed",
   "Bryce Reeves",
   "Burl Jordan",
   "Burnest Rhodes",
   "Buryl Baty",
   "Byron Jones",
   "Byron Jones-Campbell",
   "C.J. Jones",
   "Cade Garcia",
   "Cade Prendergast",
   "Caden Smith",
   "Cagan Baldree",
   "Caleb Chapman",
   "Caleb Eagans",
   "Caleb Little",
   "Caleb Merrell",
   "Caleb Russell",
   "Caleb Surber",
   "Cameron Clear",
   "Cameron Smith",
   "Camron Buckley",
   "Camron Horry",
   "Carl Roaches",
   "Chad Frantzen",
   "Chad Loitz",
   "Chad Schroeder",
   "Chance Gray",
   "Chance Jackson",
   "Chance Nelson",
   "Chantz Johnson",
   "Charles Hewitt",
   "Charles Oliver",
   "Charles Shelling",
   "Charles Strong Jr.",
   "Charles Young",
   "Charley Henke",
   "Charlie Milstead",
   "Charlie Shears",
   "Charlie Thomas",
   "Chase Dube",
   "Chase Kennemer",
   "Chase Lane",
   "Chet Brooks",
   "Chevar Bryson",
   "Chip Ambres",
   "Choo Freeman",
   "Chris Alexander",
   "Chris Caflisch",
   "Chris Calfisch",
   "Chris Crooms",
   "Chris Curiel",
   "Chris Lathrop",
   "Chris Marshall",
   "Chris Montgomery",
   "Chris Morris",
   "Chris Russell Jr.",
   "Chris Sims",
   "Chris Smith",
   "Chris Thierry",
   "Chris Valletta",
   "Chris Yoder",
   "Christian Daimler",
   "Christian Robertson",
   "Christian Rodriguez",
   "Claude George",
   "Clay Honeycutt",
   "Clayton Bantle",
   "Clifford Chattman",
   "Clint Naron",
   "Cobey Sellers",
   "Cody Beyer",
   "Cody Johnson",
   "Cody Polk",
   "Cody Risien",
   "Cody Scates",
   "Cody Wicker",
   "Cody Williams",
   "Colby Freeman",
   "Colby Renfro",
   "Cole Graybill",
   "Cole Smith",
   "Colin Marburger",
   "Collin Strittmatter",
   "Colten Blanton",
   "Colton Beardmore",
   "Colton Bergt",
   "Colton Harveda",
   "Colton Haverda",
   "Colton Prater",
   "Colton Taylor",
   "Colton Thomasson",
   "Colton Valencia",
   "Conner McQueen",
   "Connor Able",
   "Connor Blumrick",
   "Connor Choate",
   "Connor Cook",
   "Connor Feist",
   "Connor Fields",
   "Connor Lanfear",
   "Cooper McCollum",
   "Cordarrian Richardson",
   "Corey Gibas",
   "Corey Meador",
   "Cornelius Anthony",
   "Cory Davis",
   "Coryell Judie",
   "Courtney Lewis",
   "Craig Raschke",
   "Cullen Gillaspia",
   "Cullen Rogers",
   "Cyril Obiozor",
   "Cyrus Allen",
   "D'Andre Hardeman",
   "D'Cardio Cottonham",
   "Dallas Novicke",
   "Dallas Walker IV",
   "Damien West",
   "Damon Tassos",
   "Dana Batiste",
   "Daniel Bushland",
   "Daniel Havens",
   "Daniel Inglett",
   "Daniel LaCamera",
   "Daniel Mach",
   "Danny Baker",
   "Danny Gorrer",
   "Danny Lockhart Jr.",
   "Danny Milam",
   "Darian Claiborne",
   "Darrell Jackson",
   "Darren Brinkley",
   "Darren Lewis",
   "Darrow Hooper",
   "Darvon Hubbard",
   "Darzil Washington",
   "Dashawn Fillmore",
   "David Adame",
   "David Anderson",
   "David Bailey Jr.",
   "David Brelsford",
   "David Callaway",
   "David Darley",
   "David Hoot",
   "David Latham",
   "David Ross",
   "David Tufuga",
   "Davis Plowman",
   "Dawon Gentry",
   "Dayon Hayes",
   "De'Vante Harris",
   "DeAndre Thompson",
   "DeMaurier Thompson",
   "DeQawn Mobley",
   "Dealyn Evans",
   "Debione Renfro",
   "Delvin Wright",
   "Demond Demas",
   "Deneric Prince",
   "Dennis Goehring",
   "Dennis Ransom",
   "Dennis Swilley",
   "Denver Harris",
   "Deondre Jackson",
   "Derace Moser",
   "Derek Dumas",
   "Derek Farmer",
   "Derek Ferraro",
   "Derek Lechler",
   "Derel Walker",
   "Derick Hunter Jr.",
   "Derrick Frazier",
   "Derrick Spiller",
   "Derrick Tucker",
   "Deshawn Capers-Smith",
   "Deshawn Washington",
   "Deshazor Everett",
   "Desmond Gardiner",
   "Deuce Harmon",
   "Devin Gregg",
   "Devin Price",
   "Devonta Burns",
   "Dillon Moore",
   "Dion Pinkard",
   "Domingo Bryant",
   "Dominique Steamer",
   "Domonique Patterson",
   "Don Bishop",
   "Don Ellis",
   "Don Jones",
   "Don Muhlbach",
   "Donell Harris Jr.",
   "Donnie Baggs",
   "Donny Stringer",
   "Donovan Saunders",
   "Doug Neill",
   "Doug Williams",
   "Drake Bhatia",
   "Dreagan Patterson",
   "Drew Beakey",
   "Drew Beltran",
   "Drew Boroughs",
   "Drew Riethman",
   "Drew Williamson",
   "Dreyden Norwood",
   "Dustin Harris",
   "Dustin Long",
   "Dustin Riewe",
   "Dwain Goynes",
   "Dwaine Thomas",
   "Dylan Guthrie",
   "Dylan Mayers",
   "Dylan Taylor",
   "Dylan Wright",
   "E.J. Shankle",
   "Earnest Crownover",
   "Earnest Jackson",
   "Earvin Taylor",
   "Ed Breding",
   "Ed Dusek",
   "Ed Simonini",
   "Eddie Brown",
   "Edgar Fields",
   "Edward Pope",
   "Eli Krozel",
   "Eli Stowers",
   "Elijah Blades",
   "Elijah Jeudy",
   "Ellison Collins",
   "Elvis Simmons",
   "Elwood Kettler",
   "Enai White",
   "Eric Bernard",
   "Eric Crutchfield",
   "Eric England",
   "Eric Jennings",
   "Eric Pennington",
   "Eric Stanford",
   "Erick Young",
   "Erik Mayes",
   "Ernest Campbell",
   "Ernie Pannell",
   "Ethan Moczulski",
   "Ethan West",
   "Evan Eike",
   "Evan Perroni",
   "Everett Smith",
   "Fernando Garza III",
   "Finn Dirstine",
   "Floyd Raven Sr.",
   "Frank Avery",
   "Frank Iheanacho",
   "Frank Myers",
   "Fred Spiller",
   "Frederick Woods",
   "Gabriel Brownlow-Dindy",
   "Galen Gallagher",
   "Gannon Rawlins",
   "Garrett Graham",
   "Garrett Gramling",
   "Garrett Miller",
   "Garrett Townsend",
   "Garrick Williams",
   "Garth TenNapel",
   "Gary Kubiak",
   "Gary Randall",
   "Gaston Lamascus",
   "Gavin Stansbury",
   "Gene Sanders",
   "George Gillar",
   "George Resley",
   "George Woodard",
   "Gerald Carter",
   "Glenn Beal",
   "Glenn Bujnoch",
   "Glenn Lippman",
   "Grant Darnell",
   "Grant Dickey",
   "Grant Gunderson",
   "Grant Gustafson",
   "Grant Perry",
   "Grayson Reed",
   "Greer Shetler",
   "Greg Boothe",
   "Greg Hill",
   "Greg Porter",
   "Hank Hughes",
   "Hardreck Walker",
   "Harold Robertson",
   "Harold Turnage",
   "Harrison Hall",
   "Heng Taing",
   "Henry Smith",
   "Hezekiah Jones",
   "Homer May",
   "Houston Hummel",
   "Howard Matthews",
   "Howard Morrow",
   "Hugh Meyer",
   "Hunter Erb",
   "Hunter Smith",
   "Hunter Vivaldi",
   "Hutson Prioleau",
   "Ikenna Okeke",
   "Ira Valentine",
   "Isaac Flores",
   "Isaiah Golden",
   "Isaiah Raikes",
   "Isaiah Willis",
   "Isendre Ahfua",
   "Ish Harris",
   "Ishmael Wilson",
   "Israel Benjamin",
   "Ivan Robinson",
   "Izaiah Williams",
   "J.J. Gustafson",
   "J.P. LeCompte",
   "JR Rosenberg",
   "Ja'Mar Toombs",
   "Ja'Quay Williams",
   "Jabre Barber",
   "Jack Little",
   "Jack Powell",
   "Jackie Williams",
   "Jackson Oksnee",
   "Jacky Pyburn",
   "Jacob Bostick",
   "Jacob Brasher",
   "Jacob Fitts",
   "Jacob Graham",
   "Jacob Groff",
   "Jacob Kibodi",
   "Jacob Young",
   "Jacob Zeno",
   "Jacoby Mathews",
   "Jaden Platt",
   "Jadon Scarlett",
   "Jagger LaRoe",
   "Jahdae Walker",
   "Jahmir Johnson",
   "Jahzion Harris",
   "Jake Blount",
   "Jake Graham",
   "Jake Johnson",
   "Jake Pagel",
   "Jake Russell",
   "Jake Schwartz",
   "Jake Smith",
   "Jalen Preston",
   "Jalen Waddy",
   "Jalyn Judkins",
   "Jamal Barrett",
   "Jamal Jeffery",
   "James Bailey",
   "James Daniels",
   "James Foster",
   "James Lockhart",
   "James Milkavich",
   "James Pearson",
   "James Sterling",
   "James White",
   "James Zachery",
   "Jami Hightower",
   "Jamie McCoy",
   "Janson Moore",
   "Japhus Brown",
   "Jardin Gilbert",
   "Jared Hocker",
   "Jared Jaroszewski",
   "Jared Morris",
   "Jared Zirkel",
   "Jarred Kerr",
   "Jarret Cantu",
   "Jarrett Johnson",
   "Jarrod Penright",
   "Jarvis Mays",
   "Jashaun Corbin",
   "Jason Bragg",
   "Jason Carter",
   "Jason Frederick",
   "Jason Jack",
   "Jason LeDoux",
   "Jason Mathews",
   "Javonte Kemp",
   "Jaxon Rush",
   "Jaxson Appel",
   "Jaxson Slanker",
   "Jay Arnold",
   "Jay Bradford",
   "Jay Brooks",
   "Jay Lucas",
   "Jay Toliver",
   "Jay Tolliver",
   "Jayden Peevy",
   "Jaydon Hill",
   "Jaylen Henderson",
   "Jayvon Thomas",
   "Jeff Fuller",
   "Jeff Karr",
   "Jeff Paine",
   "Jeff Wilson",
   "Jeff Wood",
   "Jeffrey Hyde",
   "Jeremiah Martin",
   "Jeremiah Stuckey",
   "Jeremy Brown",
   "Jeremy Tabuyo",
   "Jeremy Weisinger",
   "Jermaine Davis",
   "Jerome Myles",
   "Jerome Weber",
   "Jeroy Robinson",
   "Jerry Fontenot",
   "Jerry Johnson III",
   "Jesse Brown",
   "Jesse Hunnicutt",
   "Jesse Woods",
   "Jim Hallmark",
   "Jim Sheffield",
   "Jim Thomason",
   "Jim Winkler",
   "Jimmy Dean",
   "Jimmy Teal",
   "Joas Aguilar",
   "Jodie Richardson",
   "Joe Boyd",
   "Joe Lavilla",
   "Joe Mawad",
   "Joe Weber",
   "Joel Bryan",
   "Joey Perot",
   "Joey Thomas",
   "John Boutte",
   "John Clark",
   "John Farquhar",
   "John Kirk",
   "John Locke",
   "John McCrumbly",
   "John Nienhiser",
   "John R. Kirk",
   "John Ray",
   "John Roberson",
   "John Roper",
   "John Sabra",
   "John Tracey",
   "John-Albert Arechiga",
   "Johnathan Batson",
   "Johnathan Haynes",
   "Johnny Holland",
   "Johnny Ryder",
   "Johntel Franklin",
   "Jomo McDuff",
   "Jonah Wilson",
   "Jonathan Mathis",
   "Jonathan Puffer",
   "Jonathan Stewart",
   "Jonathan Wiggins",
   "Jonte Buhl",
   "Jonte Newman",
   "Jordan Anthony",
   "Jordan Chambless",
   "Jordan Davis",
   "Jordan Driver",
   "Jordan Frese",
   "Jordan Jefferson",
   "Jordan Johnson",
   "Jordan Mastrogiovanni",
   "Jordan Moore",
   "Jordan Peterson",
   "Jordan Points",
   "Jordan Pride",
   "Jordan Richmond",
   "Jordan Spasojevic-Moko",
   "Jordan Traylor",
   "Jorrie Adams",
   "Josch Motley",
   "Joseph Cheek",
   "Joseph Villavisencio",
   "Josh Ayers",
   "Josh Bankhead",
   "Josh Celiscar",
   "Josh DeBerry",
   "Josh Lambo",
   "Josh Moten",
   "Josh Rogers",
   "Josh Russell",
   "Josh Walker",
   "Joshua Stump",
   "Ju Parks",
   "Julien Obioha",
   "Jurriente Davis",
   "Justice Bean",
   "Justin Bass",
   "Justin Brantly",
   "Justin Breshears",
   "Justin Dunning",
   "Justin Dworaczyk",
   "Justin Ferrell",
   "Justin Manning",
   "Justin McQueen",
   "Justin Mellenbruch",
   "Justin Ortega",
   "Justin Warren",
   "K.J. Grimes",
   "K.J. Williams",
   "Kalvin Cline",
   "Kalvin Guyton",
   "Kam Brown",
   "Kam Dewberry",
   "Kameron Miles",
   "Kameron Yellin",
   "Kary Vincent",
   "Kasey Cheshier",
   "Kason Tullos",
   "Ke'Shun Brown",
   "Ke'undre Azakytu",
   "Keaton Sutherland",
   "Keeath Magee II",
   "Keegan Andrews",
   "Keelan Jackson",
   "Keith Alex",
   "Keith Baldwin",
   "Keith Dickerson",
   "Keith Ford",
   "Keith Guthrie",
   "Keith Joseph",
   "Keith McAfee",
   "Keith Mitchell",
   "Keith Steptoe",
   "Keith Woodside",
   "Keldrick Carper",
   "Kellen Diesch",
   "Kellen Heard",
   "Kelvin Flood",
   "Kelvion Riggins",
   "Kemah Siverand",
   "Ken Beck",
   "Ken McLean",
   "Ken Wood",
   "Kendall Bussey",
   "Kenneth Hall",
   "Kenneth Marshall",
   "Kenny Brown",
   "Kenric McNeal",
   "Kent Robinson",
   "Kenyon Jackson",
   "Keon Furtch",
   "Keondra Smith",
   "Kerry Franks",
   "Kevin Bryan",
   "Kevin Mangum",
   "Kevin Matthews",
   "Kevin Westerman",
   "Kevin Wilson",
   "Keynel McZeal",
   "Kiante McCoy",
   "Kimo Tipoti",
   "Kip Corrington",
   "Kirby Ennis",
   "Kirk Elder",
   "Kirk Merritt",
   "Klyde Chriss",
   "Kobe Miller",
   "Kody Johnston",
   "Koli Faaiu",
   "Kolten Thigpen",
   "Konnor Hitchcock",
   "Kristian Chavis",
   "Kurtis Bradicich",
   "Kwame Etwi",
   "Kyle Aubuchon",
   "Kyle Charles",
   "Kyle Fitzgerald",
   "Kyle Mangan",
   "Kyle Ohlen",
   "Kyle Serres",
   "Kyle Walsh",
   "Kyle Whitley",
   "Kyrion Parker",
   "L'Tydrick Riley",
   "LJ Johnson Jr.",
   "LT Overton",
   "LaQuvionte Gonzalez",
   "Lance Teichelman",
   "Landis Durham",
   "Landry Estes",
   "Larry Horton",
   "Larry Kelm",
   "Larry Lee",
   "Larry Pryor",
   "Larry Stegent",
   "Latrael Cooper",
   "Lawrence Hooper",
   "Layne Neumann",
   "LeBrandon Shepard",
   "LeKendrick Williams",
   "Lee Foliaki",
   "Lee Grimes",
   "Lee Rodgers",
   "Lee Roy Caffey",
   "Len Dickey",
   "Leo Daniels",
   "Leonard Forey",
   "Leroy Chevalier",
   "Leroy Hodge",
   "Levi Hancock",
   "Liam Padron",
   "Linnis Smith",
   "Lionel Smith",
   "Logan Bland",
   "Logan Fisher",
   "Logan Ortiz",
   "Lonnie Madison",
   "Lorenzo Calloway",
   "Louie Swope",
   "Louis Cheek",
   "Lucas Patterson",
   "Lucas Pernas",
   "Luke Laufenberg",
   "Luke Matthews",
   "Luke Miller",
   "Luke Williams",
   "Luke Woodley",
   "Mac Labhart",
   "Mack Moore",
   "Malcom Johnson",
   "Malcome Kennedy",
   "Malick Sylla",
   "Marc Broyles",
   "Marcus Buckley",
   "Marcus Burris Jr.",
   "Marcus Gold",
   "Marcus Jasmin",
   "Marcus Jenkins",
   "Marion Flanagan",
   "Marion Pugh",
   "Mark Dennard",
   "Mark Dodge",
   "Mark Farris",
   "Mark Wagner",
   "Mark Wheeler",
   "Marques Thornton",
   "Marquez Johnson",
   "Marquis Carpenter",
   "Marquis Groves-Killebrew",
   "Marshall Robnett",
   "Martin Ruby",
   "Martrell Harris Jr.",
   "Marvin Taylor III",
   "Mason Sargent",
   "Matt Allen",
   "Matt Almaraz",
   "Matt Bumgardner",
   "Matt Davis",
   "Matt Douglas",
   "Matt Featherston",
   "Matt Fritsche",
   "Matt Joeckel",
   "Matt Moss",
   "Matt Rankin",
   "Matt Schobel",
   "Matt Sherman",
   "Matt Szymanski",
   "Matt Wilkins",
   "Matthew Coleman",
   "Matthew Kirchner",
   "Matthew LaFon",
   "Matthew Wykoff",
   "Maurice Harris",
   "Maurice Moorman",
   "Max Wright",
   "McCrae Rutledge",
   "Melvin Bullitt",
   "Micah Tease",
   "Micaiah Overton",
   "Michael Bennett",
   "Michael Corey",
   "Michael Ebbitt",
   "Michael Hodges",
   "Michael Jennings",
   "Michael Lamothe",
   "Michael Mahan",
   "Michael Maldonado",
   "Michael Montgomery",
   "Michael Osadebey",
   "Michael Richardson",
   "Michael Shumard",
   "Michael Walker",
   "Michael Weeks",
   "Michael de la Torre",
   "Mickey Jones",
   "Mike Arthur",
   "Mike Kazmierski",
   "Mike L. Jones",
   "Mike Matthews",
   "Mike Mosley",
   "Mike Pinesette",
   "Mike Whitwell",
   "Mike Williams",
   "Miles O'Neill",
   "Misi Tupe",
   "Mister Jones",
   "Mitchell Crouch",
   "Mitchell Howard",
   "Mo Moorman",
   "Mohamed Diallo",
   "Monte Moncrief",
   "Morgan Whatley",
   "Moses Reynolds",
   "Moses Vakalahi",
   "Naquil Betrand",
   "Nate Askew",
   "Nathan Figueroa",
   "Nathan Gutekunst",
   "Nathan Haile",
   "Nathan Jackson",
   "Nathan Kellman",
   "Nehemiah Hicks",
   "Nelson McGuire",
   "Nick Brown",
   "Nick Cobb",
   "Nick Harvey",
   "Nick Lamantia",
   "Nick Lednicky",
   "Nick Losada",
   "Nick Rhodes",
   "Nick Trice",
   "Nigel Brobbey",
   "Noah Barker",
   "Noel Ellis",
   "Nurahda Manning",
   "Odell Stautzenberger",
   "Ondario Robinson",
   "Oschlor Flemming",
   "Otto Payne",
   "Owen Jebson",
   "PJ Williams",
   "Patrick Bates",
   "Patrick Fleming",
   "Patrick Lewis",
   "Patrick O’Quinn",
   "Paul Freeney",
   "Peter Grady",
   "Peter Martin II",
   "Philip Walter",
   "Pierce Turner",
   "Pierre Brown",
   "Polo Manukainiu",
   "Preston Landis",
   "Price Ferguson",
   "Priest Willis",
   "Qualen Cunningham",
   "Quartney Davis",
   "Quentin Holman",
   "Quinlin Germany",
   "R.J. Orebo",
   "Rakeem Boyd",
   "Ralph Sacra",
   "Randall Webb",
   "Randle Jackson",
   "Randy Dausin",
   "Randy Matson",
   "Rankin Britt",
   "Rawley Farrell",
   "Ray Bucek",
   "Ray Graves",
   "Ray Kubala",
   "Raymond Cottrell",
   "Reece Fierro",
   "Reed Johnston",
   "Reese Mason",
   "Reggie Chevis",
   "Reggie Rusk",
   "Reinard Britz",
   "Remington Strickland",
   "Renuel Greene",
   "Reuben Fatheree II",
   "Rhontae Scales",
   "Richard Moore",
   "Richard Osborne",
   "Richard Whitaker",
   "Richie Bean",
   "Rick Cunningham",
   "Ricky Cardoza",
   "Ricky Cavanaugh",
   "Ricky Seeker",
   "Riley Anderson",
   "Riley Garner",
   "RoDerrick Broughton",
   "Rob Goode",
   "Rob Rhodeback",
   "Robbie Frost",
   "Robert Bailey",
   "Robert Congel",
   "Robert Jackson",
   "Robert Wilson",
   "Rod Bernstine",
   "Rod Davis",
   "Rod Harris",
   "Rod Saddler",
   "Rodas Johnson",
   "Roddy Alexander",
   "Roddy Osbourne",
   "Roger Holland",
   "Roger Vick",
   "Rolf Krueger",
   "Ronald Jones",
   "Ronald Patton",
   "Roney Elam",
   "Ronnie Crosby III",
   "Roshauud Paul",
   "Ross Brupbacher",
   "Ross Gilliam",
   "Roy Young",
   "Roylin Bradley",
   "Russ Hudeck",
   "Russell Bynum",
   "Ry Marek",
   "Ryan Buscha",
   "Ryan Campbell",
   "Ryan Epperson",
   "Ryan Koch",
   "Ryan Lindblade",
   "Ryan Liscum",
   "Ryan McCollum",
   "Ryan O'Bryant",
   "Ryan Renick",
   "Ryan Steinbrunner",
   "Ryan Vaughan",
   "Ryan Whitmer",
   "Rylan Kennedy",
   "Rylan Riney",
   "Sabian Holmes",
   "Sam Giamfortone",
   "Sam Giesselmann",
   "Sam Mathews",
   "Sam McCall",
   "Sam Moeller",
   "Sam Moses",
   "Sam Salz",
   "Sam Stanley",
   "Samson Taylor",
   "Samu Taumanupepe",
   "Samuel McSwain",
   "Samuel Phillips",
   "Samuel Thornton",
   "Santino Marchiol",
   "Sawyer Bolli",
   "Scooby Williams",
   "Scott Renkes",
   "Scott Stickane",
   "Sean Coryatt",
   "Sean McKinney",
   "Sean Weston",
   "Sebastian Larue",
   "Sedrick Curry",
   "Semisi Heimuli",
   "Seth Gardner",
   "Seth Hiddink",
   "Seth Small",
   "Seth Wicks",
   "Shaan Washington",
   "Shane Calhoun",
   "Shane Garrett",
   "Shane Huhn",
   "Shane Tripucka",
   "Shannon Mitchell",
   "Shaun Ward",
   "Shayvion Hatten",
   "Shea Holder",
   "Shelby Trahan",
   "Shep Klinke",
   "Shun Horn",
   "Sirr Parker",
   "Smart Chibuzo",
   "Smoke Bouie",
   "Solomon DeShields",
   "Solomon Williams",
   "Spencer Higdon",
   "Spencer Nealy",
   "Spencer Robnett",
   "Stacy Jones",
   "Stephen Barrera",
   "Stephen Hodge",
   "Stephen Young",
   "Steve Bullitt",
   "Steve O'Neal",
   "Steven Campbell",
   "Steven Jenkins",
   "Steven Terrell",
   "T.J. Sanders",
   "TD Moton",
   "TJ Shanahan",
   "TaTa Thompson",
   "Tango McCauley",
   "Tank Davis",
   "Tank Marshall",
   "Tanner Schorp",
   "Tarian Lee Jr.",
   "Tashumbrae' Brown",
   "Tavares Garner",
   "Taylor Bertolet",
   "Taylor Martinez",
   "Taylor Randle",
   "Taylor Schuster",
   "Taylor Stump",
   "Taylor Ward",
   "Terence Kitchens",
   "Terrence McCoy",
   "Terrence Thomas",
   "Terry Nichols",
   "Theo Melin Öhrström",
   "Thomas Carriger",
   "Thomas Johnson",
   "Thomas Jones",
   "Thomas Perry",
   "Thomas Spann",
   "Tim Gray",
   "Tim Philbeck",
   "Tim Van Zant",
   "Timm Gergeni",
   "Toby McCarthy",
   "Todd Howard",
   "Todd Pegram",
   "Tom Buckman",
   "Tom Maxwell",
   "Tommy Dorman",
   "Tommy Maxwell",
   "Tommy Robison",
   "Tommy Sanders",
   "Toney Hurd Jr.",
   "Tony Grimes",
   "Tony Jerod-Eddie",
   "Toron Wooldridge",
   "Toya Jones",
   "Tra Carson",
   "Tramain Jacobs",
   "Travis Arthur",
   "Travis Labhart",
   "Travis Pepin",
   "Travis Reynolds",
   "Travis Schneider",
   "Travon Fuller",
   "Tre Watson",
   "Trent Hunter",
   "Trevor Elbert",
   "Trevor Wood",
   "Trey Brooks",
   "Trey Jones III",
   "Trey Parker",
   "Trey Williams",
   "Trey Zuhn III",
   "Tristan Horton",
   "Tristan Jernigan",
   "Troy Jack Smith",
   "Truette Tumey",
   "Tunmise Adeleye",
   "Ty Banco",
   "Ty Branyon",
   "Tyler Bruggman",
   "Tyler Bulthuis",
   "Tyler Godwin",
   "Tyler Kociuba",
   "Tyler Ondrusek",
   "Tyler Scoggin",
   "Tyndall McNamara",
   "Tyree Johnson",
   "Tyree Wilson",
   "Tyrell Taylor",
   "Tyrone Taylor",
   "Uzoma Nwachukwu",
   "Vance Smith",
   "Vernon Jackson",
   "Victor Davis",
   "Vincent Williams",
   "Wade Lightsey",
   "Wayne Asberry",
   "Wells Childress",
   "Wendell Housely",
   "Wes Bautovich",
   "Wes Dennard",
   "Wesley Watson",
   "Will Gunnell",
   "Will Harris",
   "Will Paulhill",
   "Will Randolph",
   "Will Simpson",
   "Will Smoot",
   "William Huntsinger",
   "William Morrisey",
   "William Thomas",
   "Willie Zapalac",
   "Winston Gamso",
   "Yemi Babalola",
   "Yulkeith Brown",
   "Zach Daniel",
   "Zach Ledwik",
   "Zachary Clay",
   "Zachary Cuellar",
   "Zaycoven Henderson",
   "Zed Coston",
   'John Kimbrough',
   'Jack Pardee',
   'Bob Smith',
   'Joe Routt',
   'Charlie Krueger',
   'Gene Stallings',
   'Tony Franklin',
   'Curtis Dickey',
   'Bubba Bean',
   'Jacob Green',
   'Richmond Webb',
   'Quentin Coryatt',
   'Kevin Smith',
   ['Bucky Richardson','John Bucky Richardson'],
   'Kevin Murray',
   'Corey Pullig',
   'Jerrod Johnson',
   'Edd Hargett',
   'R.C. Slocum',
   'Dave Elmendorf',
   'Garland Boyette',
   'Dick Todd',
   'Sam Adams',
   'Pat Thomas',
   'Homer Jordan',
   'Anthony Toney',
   'Johnny Hector',
   'Matt Darwin',
   'Mark Lewis',
   'Ken Reeves',
   'Thomas Sanders',
   'Aaron Wallace',
   'Mike Jones',
   'Mickey Washington',
   'Gary Jones',
   'Terry Price',
   'Rodney Thomas',
   'Antonio Armstrong',
   'Reggie Brown',
   'Leeland McElroy',
   'Ray Mickens',
   'Detron Smith',
   'Hunter Goodwin',
   'Hayward Clay',
   'Brandon Mitchell',
   'Albert Connell',
   'Calvin Collins',
   'Ed Jasper',
   'Chris Ruhman',
   'Steve McKinney',
   'Rex Tucker',
   'Rich Coady',
   'Warrick Holdman',
   'Cameron Spikes',
   'Jason Webster',
   'Chris Cole',
   'Robert Ferguson',
   'Ron Edwards',
   'Michael Jameson',
   'Jason Glenn',
   'Chris Taylor',
   'Ronald Flemons',
   'Seth McKinney',
   'Rocky Bernard',
   'Ty Warren',
   'Sammy Davis',
   'Bethel Johnson',
   'Terrence Kiel',
   'Taylor Whitley',
   'Chance Pearce',
   'Jamaar Taylor',
   'Terrence Murphy',
   'Geoff Hangartner',
   'Mike Montgomery',
   'Johnny Jolly',
   'Reggie McNeal',
   'Cody Wallace',
   'Red Bryant',
   'Chris Harrington',
   'Corey Clark',
   'Mike Goodson',
   'Jordan Pugh',
   'Cyrus Gray',
   'Terrence Frederick',
   'Christine Michael',
   'Damontre Moore',
   'Sean Porter',
   'Cedric Ogbuehi',
   'Jarvis Harrison',
   'Brandon Williams',
   'Drew Kaser',
   'Justin Evans',
   'Daeshon Hall',
   'Jermaine Eluemunor',
   'Armani Watts',
   'Damion Ratley',
   'Kingsley Keke',
   'Daylon Mack',
   'Bobby Brown III',
   'Dan Moore Jr.',
   'Buddy Johnson',
   'Micheal Clemons',
   'Antonio Johnson',
   'Jaylon Jones',
   'McKinnley Jackson',
   'Layden Robinson',
   'Will Lee III',
   'Dametrious Crownover',
   "Ar'maj Reed-Adams",
   ['Jorvorskie Lane','Javorski Lane','J Train','J-Train'],
   'Ricky Seals-Jones',
   'Jhamon Ausbon',
   'Jalen Wydermyer',
   'Baylor Cupp',
   'Charles Omenihu',
   'Tyrel Dodson',
   'Otaro Alaka',
   "Leon O'Neal",
   'Randy McCown',
   'Jameill Showers',
   'Jake Hubenak',
   'Kendrick Rogers',
   'Koda Martin',
   'Connor McQueen',
   'Carson Green',
   'Kenyatta Watson',
   'Myles Jones',
   'Devin Morris',
   'Fadil Diggs',
   'Walter Nolen',
   'Evan Pryor',
   'Rueben Owens',
   'Amari Daniels',
   'EJ Smith',
   ['Moose Muhammad III','Moose Muhammad','Muhsin Muhammad III'],
   'Caden Davis',
   'Randy Bond',
   'Nik Constantinou',
   'Donovan Green',
   'Taurean York',
   'Le’Veon Moss',
   'Marcel Reed'
  ],
  // Reveille (+100) — exactly 1 answer
  [['E. King Gill', 'e king gill', 'king gill','E King','The Original 12th Man']]
 ],
 [
  'Name an engineering discipline at A&M',
  // Fish (+10)
  [
   ['Mechanical Engineering', 'MEEN', 'Mech E', 'Mechanical'],
   ['Computer Science', 'CS', 'CPSC', 'Comp Sci']
  ],
  // Sophomore (+30)
  [
   ['Electrical Engineering', 'EE', 'ELEN', 'Electrical'],
   ['Computer Engineering', 'CE', 'CPEN', 'Comp E', 'Computer'],
   ['Aerospace Engineering', 'AERO', 'Aerospace'],
   ['Civil Engineering', 'CVEN', 'Civil'],
   ['Chemical Engineering', 'CHEN', 'Chemical']
  ],
  // Junior (+60)
  [
   ['Biomedical Engineering', 'BMEN', 'Biomedical', 'Biomed'],
   ['Industrial & Systems Engineering', 'ISEN', 'Industrial', 'Industrial and Systems'],
   ['Petroleum Engineering', 'PETE', 'Petroleum'],
   ['Nuclear Engineering', 'NUEN', 'Nuclear'],
   ['Architectural Engineering', 'AREN', 'Architectural'],
   ['Environmental Engineering', 'EVEN', 'Environmental'],
   ['Space Engineering', 'Space'],
   ['Data Engineering', 'Data']
  ],
  // Senior (+85) — all remaining ETID, Multidisciplinary, graduate & specialized tracks
  [
   ['Ocean Engineering', 'OCEN', 'Ocean'],
   ['Materials Science & Engineering', 'MSEN', 'Materials Science', 'Materials'],
   ['Interdisciplinary Engineering', 'ITED', 'Interdisciplinary'],
   ['Electronic Systems Engineering Technology', 'ESET'],
   ['Manufacturing & Mechanical Engineering Technology', 'MMET'],
   ['Industrial Distribution', 'ID', 'IDIS'],
   ['Multidisciplinary Engineering Technology', 'MXET'],
   ['General Engineering', 'GE', 'ETAM'],
   ['Computing', 'COMP'],
   ['Software Engineering', 'Software'],
   ['Mechatronics', 'Mechatronics Engineering'],
   ['Robotics', 'Robotics Engineering'],
   ['Cybersecurity Engineering', 'Cybersecurity'],
   ['Structural Engineering', 'Structural'],
   ['Thermal Engineering', 'Thermal'],
   ['Systems Engineering', 'Systems'],
   ['Safety Engineering', 'Safety'],
   ['Engineering Management', 'Management'],
   ['Engineering Physics', 'Physics'],
   ['Subsea Engineering', 'Subsea'],
   ['Energy Engineering', 'Energy'],
   ['Health Physics'],
   ['Geotechnical Engineering', 'Geotechnical'],
   ['Transportation Engineering', 'Transportation'],
   ['Water Resources Engineering', 'Water Resources'],
   ['Electro-Marine Engineering', 'Electro Marine'],
   ['Nanotechnology', 'Nano'],
   ['Controls Engineering', 'Controls'],
   ['Embedded Systems'],
   ['Construction Engineering', 'Construction'],
   ['Agricultural Systems Management', 'AGSM'],
   ['Biotechnical Engineering', 'Biotechnical'],
   ['Optical Engineering', 'Optical'],
   ['Quantum Engineering', 'Quantum']
  ],
  // Reveille (+100) — exactly 1 answer
  [['Biological & Agricultural Engineering', 'BAEN', 'Biological and Agricultural', 'Agricultural Engineering']]
 ],
 [
  'Name a restaurant in Century Square',
  // Fish (+10)
  [
   'CAVA',
   ['Hopdoddy Burger Bar', 'Hopdoddy'],
   ['Blaze Pizza', 'Blaze'],
   ['Piada Italian Street Food', 'Piada']
  ],
  // Sophomore (+30)
  [
   ['Sweet Paris Crêperie', 'Sweet Paris', 'Sweet Paris Creperie'],
   ['Lick Honest Ice Creams', 'Lick', 'Lick Ice Cream'],
   "Tiff's Treats",
   ['Harvest Coffee Bar', 'Harvest Coffee', 'Harvest'],
   'Houston Hot Chicken',
   'Sharetea'
  ],
  // Junior (+60)
  [
   ["Juanita's Tex Mex Cantina", 'Juanitas', 'Juanita', 'Juanitas Tex Mex'],
   ['CoCo Shrimp', 'Coco Shrimp'],
   ["Red's Ice House", 'Reds', 'Reds Ice House'],
   ['4 Brothers NY Bagels', '4 Brothers', 'Four Brothers'],
   'Hey Sugar',
   ['Star Cinema Grill', 'Star Cinema']
  ],
  // Senior (+85) — Cavalry Court bar/grill + well-known former Century Square tenants
  [
   ['The Canteen Bar & Grill', 'Canteen', 'The Canteen', 'Canteen Restaurant and Bar'],
   ["Mo's Irish Pub", 'Mos Irish Pub', 'Mos'],
   ["Zoës Kitchen", 'Zoes Kitchen', 'Zoes'],
   ['PORTERS Dining + Bar', 'Porters', 'Porters Dining'],
   'Pokeworks',
   ['Mess Waffles, Etc.', 'Mess Waffles', 'Mess']
  ],
  // Reveille (+100) — exactly 1 answer
  [['1791 Whiskey Bar', '1791']]
 ],
 [
  'Name a place to study on campus',
  // Fish (+10)
  [
   ['Evans Library', 'Evans', 'Sterling C Evans', 'Sterling C Evans Library'],
   ['MSC', 'Memorial Student Center'],
   ['Zachry Engineering Education Complex', 'Zach', 'Zachry', 'ZACH']
  ],
  // Sophomore (+30)
  [
   ['The Commons', 'Commons'],
   ['West Campus Library', 'WCL'],
   ['Starbucks', 'Quadbucks','Starbucks Coffee','Evans Starbucks','Zachry Starbucks','Starbucks at Evans','Starbucks at Zachry','Quad Starbucks','Starbucks at the Quad'],
   ['Dorm', 'My Dorm', 'My Room', 'Residence Hall','Dorm Room','Dorms','Dormitory','My Dorm Room'],
   ['Evans Annex', 'Annex', 'Library Annex'],
   ['MSC Flag Room', 'Flag Room'],
   ['Wehner Building', 'Wehner', 'Mays']
  ],
  // Junior (+60)
  [
   ['Business Library', 'BLCC'],
   ['Medical Sciences Library', 'MSL'],
   ['Academic Building', 'ACAD', 'Academic Plaza'],
   ['Blocker Building', 'Blocker', 'BLOC'],
   ['The Quad', 'Quad'],
   ['Aggie Park'],
   ['Rudder Tower', 'Rudder'],
   ['Hullabaloo Hall', 'Hullabaloo'],
   ['The Gardens', 'Reta A Haynes Gardens', 'Texas A&M Gardens'],
   ['Student Computing Center', 'SCC'],
   ['Open Access Lab', 'OAL'],
   ['Langford Architecture Center', 'Langford'],
   ['Emerging Technologies Building', 'ETB'],
   ['Innovative Learning Classroom Building', 'ILCB'],
   ['Interdisciplinary Life Sciences Building', 'ILSB'],
   ['Liberal Arts and Arts & Humanities Building', 'LAAH']
  ],
  // Senior (+85) — specific floors, reading rooms, outdoor spots, departmental buildings
  [
   ['Evans 5th Floor', '5th Floor Evans'],
   ['Evans 4th Floor', '4th Floor Evans'],
   ['Evans 3rd Floor', '3rd Floor Evans'],
   ['Evans 2nd Floor', '2nd Floor Evans'],
   ['Evans 1st Floor', 'Study Pods'],
   ['Evans Annex 5th Floor', 'Annex 5th Floor'],
   ['Architecture & Art Library', 'Architecture Library', 'Annex 6th Floor'],
   ['Policy Sciences & Economics Library', 'PSEL'],
   ['Kelsey Reading Room'],
   ['Zachry 5th Floor', '5th Floor Zachry'],
   ['Zachry Green Roof', 'Green Roof'],
   ['MSC 2nd Floor Walkway', 'MSC Walkway', 'MSC Rudder Walkway'],
   ['MSC 12th Man Hall', '12th Man Hall'],
   ['MSC Game Room', 'Evans Game Room', 'Game Room'],
   ['The Studio'],
   ['Maker Zone'],
   ['All Faiths Chapel', 'Chapel'],
   ['Horticulture Gardens'],
   ['Century Tree'],
   ['Fish Pond'],
   ['George Bush Library Pond', 'Bush Pond', 'Bush Library'],
   ['White Creek Apartments', 'White Creek'],
   ['Sbisa Dining Hall', 'Sbisa'],
   ['Duncan Dining Hall', 'Duncan'],
   ['Halbouty Geosciences Building', 'Halbouty'],
   ['Heldenfels Hall', 'Heldenfels'],
   ['Mitchell Physics Building', 'Mitchell Physics', 'MPHY'],
   ['Peterson Building', 'Peterson', 'PETR'],
   ['Wisenbaker Engineering Building', 'Wisenbaker', 'WERC'],
   ['Harrington Tower', 'Harrington'],
   ['Chemistry Building', 'Chem'],
   ['Koldus Building', 'Koldus'],
   ['Kleberg Center', 'Kleberg'],
   ['AGLS Building', 'AGLS'],
   ['Heep Center', 'Heep'],
   ['Francis Hall', 'Francis'],
   ['YMCA Building', 'YMCA'],
   ['Nagle Hall', 'Nagle'],
   ['Cain Building', 'JCAIN'],
   ['Thompson Hall', 'Thompson'],
   ['Coke Building', 'Coke'],
   ['Polo Road Garage', 'Polo'],
   ['Student Recreation Center', 'Student Rec Center', 'Rec Center', 'Rec', 'Main Rec', 'Main Gym', 'Student Rec', 'Student Gym', 'Rec Sports', 'Big Rec', 'SRC'],
   ['Polo Road Rec Center','Polo Gym','Polo Road Gym','Polo Rec','Polo Rd Rec','Polo Road Recreation Center','Polo Recreation Center','PRRC'],
   ['Southside Rec Center','Southside Gym','South Rec','Southside Recreation Center','South Gym','SSRC'],
   ['Penberthy Rec Sports Complex','Penberthy','Penberthy Fields','Penberthy Rec'],
   ['Physical Education Activity Program Building','PEAP'],
   ['Omar Smith Instructional Tennis Center','Omar Smith','Omar Smith Tennis Center','Tennis Center'],
   ['Chick-fil-A','Chic Fil A','Chik Fil A','CFA','Chickfila MSC','MSC Chickfila','Sbisa Chickfila','Chickfila Underground','Southside Chickfila'],
   ['Panda Express','Panda','Panda MSC','MSC Panda','Panda at Polo','Polo Panda','Panda Express MSC','Panda Express Polo'],
   ['Smoothie King','Smoothie King Underground'],
   ['Houston Street Subs','Houston St Subs','Houston Street','HSS'],
   ['Pizza at Underground','Pizza @ Underground','Underground Pizza'],
   ['Einstein Bros Bagels','Einstein Bros','Einsteins','Einstein','Einstein Bagels'],
   ['1876 Burgers','1876','1876 Burger'],
   ["Copperhead Jack's",'Copperhead','Copperhead Jack'],
   ["Rev's American Grill",'Revs','Revs Grill'],
   ["Spin N Stone Pizza",'Spin N Stone','Spin and Stone','Spin N Stone Pasta'],
   ['Cabo Grill','Cabo'],['Abu Omar Halal','Abu Omar'],'Shake Smart','Salata',
   ['Creekside Market','Creekside','The Grill at Creekside','Creekside Grill'],
   ['West Campus Food Hall','West Campus Food Court','WCFH'],
   ['MSC Food Court','MSC Underground','MSC Basement','Lower Level MSC','MSC Lower Level'],
   ['Underground Food Court','Underground','Sbisa Underground','UGFC'],
   ['Commons Dining Hall','Southside Commons','Commons Dining'],
   ['Aggie Express','Aggie Express Commons','Aggie Express Hullabaloo','AgEx','Aggie Express Pavilion'],
   ['Market at Polo Road Garage','Polo Market'],'Market at Lamar St',
   ['Reynolds and Reynolds Cafe','Reynolds Cafe'],['The 41st Club','41st Club'],
   ['Vet Med Cafe','Veterinary Medicine Cafe'],'Whoop Coop','Chick N Grill',
   ['ILCB Food Truck','ILCB Food Trucks'],['Food Trucks','Food Truck'],['The Junction Market and Cafe','Junction Market','Junction Cafe'],'Brazos Proper Texas Kitchen','The Backyard','Block T Bar and Grill',
   ['Reed Arena'],
   ['Buzbee Leadership Learning Center', 'Buzbee'],
   ['Plank Leadership Learning Center', 'Plank'],
   ['The Pavilion', 'Pavilion'],
   ['Market Express'],
   ['West Campus Library 3rd Floor', 'WCL 3rd Floor'],
   ['Student Veteran Study Room'],
   ['Courtyard', 'Quad Courtyard'],
   ['Academic Plaza Lawn', 'Lawn'],
   ['Aggie Park Bench'],
   ['Kyle Field'],
   ['Albritton Bell Tower', 'Albritton'],
   ['Brazos']
  ],
  // Reveille (+100) — exactly 1 answer
  [['Cushing Memorial Library','Cushing','CUSH','Cushing Library','Cushing Lib','Cushing Memorial Library and Archives','Cushing Library and Archives','Cushing Archives']]
 ]
]

bank.push(...day2Bank, ...day3Bank, ...day4Bank, ...day5Bank, ...day6Bank, ...day7Bank, ...day8Bank)
// Additional undergraduate catalog and Get Involved entries for flight 2.
const additionalCourses: [string,string][] = [
 ["MARR 102", "Engine Room Resource Management and Dynamics"],
 ["ECEN 209", "Introduction to Computer Programming and Algorithms"],
 ["ECEN 210", "Computer Programming and Algorithms"],
 ["ECEN 214", "Electrical Circuit Theory"],
 ["ECEN 215", "Principles of Electrical Engineering"],
 ["ECEN 248", "Introduction to Digital Systems Design"],
 ["ECEN 250", "Machine Learning for Electrical Engineering"],
 ["ECEN 285", "Directed Studies"],
 ["ECEN 289", "Special Topics in..."],
 ["ECEN 291", "Research"],
 ["ECEN 303", "Random Signals and Systems"],
 ["ECEN 314", "Signals and Systems"],
 ["ECEN 322", "Electric and Magnetic Fields"],
 ["ECEN 325", "Electronics"],
 ["ECEN 326", "Electronic Circuits"],
 ["ECEN 333", "At the Interface of Engineering and Life Sciences"],
 ["ECEN 340", "Electric Energy Conversion"],
 ["ECEN 360", "Computational Data Science"],
 ["ECEN 370", "Electronic Properties of Materials"],
 ["ECEN 399", "High Impact Professional Development"],
 ["ECEN 411", "Introduction to Magnetic Resonance Imaging and Magnetic Resonance Spectroscopy"],
 ["ECEN 412", "Ultrasound Imaging"],
 ["ECEN 414", "Biosensors"],
 ["ECEN 415", "Physical and Economical Operations of Sustainable Energy Systems"],
 ["ECEN 419", "Genomic Signal Processing"],
 ["ECEN 420", "Linear Control Systems"],
 ["ECEN 423", "Computer and Wireless Networks"],
 ["ECEN 424", "Fundamentals of Networking"],
 ["ECEN 425", "Radio Frequency and Microwave Engineering"],
 ["ECEN 426", "Security of Embedded Systems"],
 ["ECEN 431", "RF Circuits for Wireless Communications"],
 ["ECEN 432", "Data Conversion Systems and Circuits"],
 ["ECEN 433", "Advanced Micromachining Technologies for the Informational Era"],
 ["ECEN 435", "Audio Engineering"],
 ["ECEN 438", "Power Electronics"],
 ["ECEN 447", "Digital Image Processing"],
 ["ECEN 449", "Microprocessor Systems Design"],
 ["ECEN 451", "Antenna Engineering"],
 ["ECEN 453", "Microwave Solid-State Circuits and Systems"],
 ["ECEN 454", "Digital Integrated Circuit Design"],
 ["ECEN 455", "Digital Communications"],
 ["MEEN 402", "Intermediate Design"],
 ["MEEN 404", "Experimental Design and Data Analysis"],
 ["HIST 289", "Special Topics in..."],
 ["HIST 291", "Research"],
 ["HIST 337", "War and Society in Europe Since 1900"],
 ["HIST 339", "Eastern Europe"],
 ["HIST 340", "Global Communism - Its Rise, Fall and Legacies"],
 ["HIST 343", "Inter-American Relations"],
 ["HIST 348", "Modern Middle East"],
 ["HIST 378", "Afro-Latin America"],
 ["HIST 379", "Modern Korea"],
 ["HIST 380", "The Mongols in World History"],
 ["HIST 433", "Digital Humanities Theory and Practice"],
 ["HIST 436", "Seventeenth-Century Britain"],
 ["HIST 463", "American Foreign Relations Since 1913"],
 ["HIST 464", "International Developments Since 1918"],
 ["HIST 471", "Survey of World History for Elementary Education Certification"],
 ["HIST 472", "Programming for Historians"],
 ["HIST 475", "Empires in History"],
 ["HIST 484", "Internship"],
 ["HIST 485", "Directed Studies"],
 ["HIST 489", "Special Topics in..."],
 ["HIST 491", "Research"],
 ["HIST 497", "Independent Honors Studies"],
 ["PBSI 251", "Survey of Industrial/Organizational Psychology"],
 ["PBSI 285", "Directed Studies"],
 ["PBSI 289", "Special Topics in..."],
 ["PBSI 291", "Research"],
 ["PBSI 301", "Elementary Statistics for Psychology"],
 ["PBSI 302", "Research Design and Methods in Psychological Science"],
 ["PBSI 305", "Psychology of Adjustment and Personal Growth"],
 ["PBSI 330", "Personality"],
 ["PBSI 332", "Neuroscience of Learning and Memory"],
 ["PBSI 333", "Biology of Psychological Disorders"],
 ["PBSI 336", "Drugs and Behavior"],
 ["PBSI 340", "Learning"],
 ["PBSI 346", "Psychology of Language"],
 ["PBSI 350", "Cognitive Neuroscience"],
 ["PBSI 352", "Organizational Psychology"],
 ["PBSI 485", "Directed Studies"],
 ["PBSI 489", "Special Topics in..."],
 ["PBSI 491", "Research"],
 ["ECON 446", "Financial Economics of Pensions and Endowments"],
 ["ITSV 101", "Introduction to Information Technology Service Management"],
 ["ITSV 272", "Foundations of Information Technology Management"],
 ["ITSV 274", "Foundations of Networking"],
 ["ITSV 303", "Unix System Administration Practices"],
 ["ITSV 308", "Cybersecurity and Digital Ethics"],
 ["ITSV 316", "Database Systems Administration and Application"],
 ["ITSV 385", "Information Technology Management and Service Delivery"],
 ["ITSV 396", "Foundations of Data Analytics in Information Technology Service Management"],
 ["ITSV 412", "Contemporary Issues in Technology Management"],
 ["ITSV 465", "DevOps and High Velocity Service Delivery"],
 ["ITSV 475", "Information Technology Service Management Capstone I"],
 ["ITSV 476", "Information Technology Service Management Capstone II"],
 ["MICR 289", "Special Topics in..."],
 ["MICR 291", "Research"],
 ["MICR 489", "Special Topics in..."],
 ["MICR 491", "Research"],
 ["DDHS 3020", "Theory of Dental Hygiene Practice I"],
 ["DDHS 3110", "Introduction To Dentistry"],
 ["DDHS 3120", "Dental Anatomy"],
 ["DDHS 3160", "Preclinical Dental Hygiene"],
 ["DDHS 3220", "Oral Radiology"],
 ["DDHS 3250", "Biomedical Sciences I"],
 ["DDHS 3310", "Health Education and Behavioral Science"],
 ["DDHS 3325", "Microbiology"],
 ["DDHS 3340", "Biomedical Sciences II"],
 ["DDHS 3410", "Introduction to Pathology"],
 ["DDHS 3425", "Health Promotion and Disease Prevention"],
 ["DDHS 3530", "Applied Dental Materials"],
 ["DDHS 3830", "Clinical Dental Hygiene I"],
 ["DDHS 4010", "National Board Review"],
 ["DDHS 4015", "Pharmacology"],
 ["DDHS 4025", "Oral Pathology"],
 ["DDHS 4110", "Medical Emergencies"],
 ["DDHS 4140", "Clinical Dental Hygiene III"],
 ["DDHS 4210", "Professional Ethics"],
 ["DDHS 4220", "Comprehensive Care Seminar"],
 ["DDHS 4240", "Clinical Dental Hygiene IV"],
 ["DDHS 4310", "Oral Radiography"],
 ["DDHS 4320", "Perspectives in Dental Hygiene"],
 ["DDHS 4410", "Gerontology"],
 ["DDHS 4510", "Pediatric Dentistry"],
 ["DDHS 4530", "Public and Community Health"],
 ["DDHS 4610", "Periodontics"],
 ["DDHS 4620", "Theory of Dental Hygiene Practice II"],
 ["DDHS 4710", "Applied Research Methods"],
 ["DDHS 4715", "Research Methods"],
 ["DDHS 4810", "Local Anesthesia and Nitrous Oxide/Oxygen Sedation"],
 ["DDHS 4820", "Clinical Dental Hygiene II"],
 ["IDIS 443", "Distribution Project and Process Management"],
 ["IDIS 444", "Distribution Project and Process Management II"],
 ["IDIS 450", "Analytics for Distribution Operation"],
 ["IDIS 464", "Distributor Operations and Financial Management"],
 ["IDIS 471", "Industrial Business to Business Marketing"],
 ["IDIS 481", "Seminar - Internship Preparation"],
 ["IDIS 484", "Professional Internship"],
 ["IDIS 485", "Directed Studies"],
 ["IDIS 489", "Special Topics in..."],
 ["IDIS 491", "Research"],
 ["COMM 289", "Special Topics in..."],
 ["COMM 291", "Research"],
 ["COMM 301", "Rhetorical Theory"],
 ["COMM 308", "Research Methods in Communication"],
 ["COMM 320", "Organizational Communication"],
 ["COMM 354", "Money, Power and Communication"],
 ["COMM 370", "Health Communication"],
 ["COMM 410", "Radio, Records and Popular Music"],
 ["COMM 450", "Media Campaigns"],
 ["COMM 483", "Health Communication Practicum"],
 ["COMM 484", "Internship in Communication"],
 ["COMM 485", "Directed Studies"],
 ["COMM 487", "Communication, Diversity and Social Justice Capstone Experience"],
 ["COMM 488", "Global Media Practicum"],
 ["COMM 489", "Special Topics in..."],
 ["COMM 491", "Research"],
 ["COMM 497", "Independent Honors Studies"],
 ["ANSC 439", "Feedlot Risk Management"],
 ["ANSC 429", "Dairy Production Management"],
 ["ANSC 432", "Equine Industry Tour"],
 ["ANSC 434", "Animal Reproduction Management"],
 ["ANSC 436", "Texas Panhandle Beef Production Tour"],
 ["ANSC 437", "Marketing and Grading of Livestock and Meat"],
 ["BAEN 366", "Transport Processes in Biological Systems"],
 ["BAEN 370", "Measurement and Control of Biological Systems and Agricultural Processes"],
 ["BAEN 375", "Design Fundamentals for Agricultural Machines and Structures"],
 ["BAEN 399", "Professional Development"],
 ["BAEN 401", "Bioprocess Systems Design"],
 ["BAEN 412", "Hydraulic Power"],
 ["GEOG 435", "Principles of Plant Geography"]
]
for(const [code,title] of additionalCourses){
 const number=Number(code.split(' ')[1])
 bank[13][number<200?2:number<300?3:4].push([code+' - '+title,code,title])
}
bank[11][4].push(
 "Sisterhood of Aggie Mentors",
 "Society of American Military Engineers",
 "Kappa Delta Chi",
 "Multicultural Greek Council",
 "Cupcakes For A Cause",
 "Gamma Phi Omega (Formerly Cygnets)",
 "Lilies",
 "Omega Chi Epsilon Chemical Engineering Honor Society",
 "Freshmen Aggies Spreading Tradition",
 "MSC Hospitality",
 "TAMUG Yell Leaders",
 "Texas A&M Class of 2029",
 "Texas A&M Class of 2027",
 "Texas A&M Class of 2028",
 "The Society of Mechatronics Engineering Technology",
 "Corps of Cadets Mens Basketball Team",
 "Corps of Cadets Triathlon Team",
 "Memorial Student Center Council",
 "Asian Presidents Council",
 "Texas A&M Chinese Student Association",
 "Texas A&M Iron Spikes",
 "Lambda Chi Alpha",
 "Christians at Texas A&M",
 "Sigma Gamma Rho",
 "Sigma Chi Fraternity",
 "Theta Chi Fraternity",
 "Texas A&M Pre-Medical Society",
 "Texas A&M HEARTS",
 "Minority Association of Pre-Health and Pre-Medical"
)
bank[12][4].push(['01/04 Bonfire and Gig Em','01/04','1/4','Bonfire and Gig Em','Bonfire Gig Em'],['03/05 Yell Practice and Bush School','03/05','3/5','Yell Practice and Bush School','Yell Practice Bush School'])
const extraForms: Record<string,string[]> = {
 'Computer Science':['CSCE','CompSci','Computer Sci'], 'General Engineering':['Engineering','ETAM'],
 'Computer Engineering':['C E N','CEEN','CPEG'], 'Biomedical Sciences':['Biomed'],
 'Political Science':['PoliSci','Political Sciences'], 'Communication':['Communications'],
 'Association for Computing Machinery':['ACM'], 'Baptist Student Ministry':['BSM'],
 'Multicultural Greek Council':['MGC'], 'Texas A&M Chinese Student Association':['CSA'],
 'Texas A&M Iron Spikes':['Iron Spikes'], 'Sigma Chi Fraternity':['Sigma Chi'],
 'Theta Chi Fraternity':['Theta Chi'], 'Freshmen Aggies Spreading Tradition':['FAST'],
 'Lambda Chi Alpha':['LXA'], 'Gamma Phi Omega (Formerly Cygnets)':['Gamma Phi Omega'],
 'Swimming and Diving':['swim','swimming diving','swim dive'], 'Track and Field':['track field','T&F'],
 'Basketball':['hoops','bball'], 'Volleyball':['vball'], 'Equestrian':['horse riding'],
 'Starbucks':['Quadbucks','Starbucks Coffee'], 'MSC Food Court':['Memorial Student Center Food Court','MSC','MSC retail'],
 'Sbisa Dining Hall':['Sbisa Dining'], '1876 Burgers':['1876 burger'], 'Aggie Express':['Aggie Express at Commons','Aggie Express at Hullabaloo'],
 'Pizza @ Underground':['pizza underground'], 'West Campus Food Hall':['West Campus Dining Hall']
}
const courseNicknames:Record<string,string[]>={
 'CSCE 221':['DSA','Data Structures','Data Structures & Algorithms'],
 'CSCE 222':['Discrete Structures'], 'CSCE 312':['Computer Organization','Comp Org'],
 'CSCE 313':['Computer Systems'], 'CSCE 120':['Program Design','Programming Design and Concepts'],
 'MATH 308':['Diff Eq','Differential Equations','DiffEQs'], 'MATH 304':['Linear Algebra'],
 'MATH 251':['Multivariable Calc','Calc III'], 'MATH 152':['Engineering Math 2'],
 'CHEM 227':['Ochem 1','Organic Chem 1'], 'CHEM 228':['Ochem 2','Organic Chem 2']
}
const subjects:Record<string,string>={
 cs:'CSCE',cse:'CSCE',cpsc:'CSCE',compsci:'CSCE',computerscience:'CSCE',computerengineering:'CSCE',
 ee:'ECEN',ece:'ECEN',elen:'ECEN',electricalengineering:'ECEN',me:'MEEN',mech:'MEEN',mechanicalengineering:'MEEN',
 bme:'BMEN',biomedicalengineering:'BMEN',chemicalengineering:'CHEN',cheme:'CHEN',civil:'CVEN',civilengineering:'CVEN',
 aerospace:'AERO',ie:'ISEN',industrialengineering:'ISEN',engineering:'ENGR',engrng:'ENGR',
 mathematics:'MATH',maths:'MATH',mat:'MATH',physics:'PHYS',phy:'PHYS',chemistry:'CHEM',bio:'BIOL',biology:'BIOL',
 english:'ENGL',eng:'ENGL',history:'HIST',government:'POLS',gov:'POLS',govt:'POLS',politicalscience:'POLS',
 psych:'PBSI',psyc:'PBSI',psychology:'PBSI',sociology:'SOCI',soc:'SOCI',stats:'STAT',statistics:'STAT',
 economics:'ECON',accounting:'ACCT',finance:'FINC',fin:'FINC',management:'MGMT',marketing:'MKTG',
 philosophy:'PHIL',geography:'GEOG',kinesiology:'KINE',communication:'COMM',spanish:'SPAN'
}
const byNumber=new Map<string,string[]>()
for(const [,code] of (bank[13].slice(1) as Entry[][]).flat().map(formsOf)){
 const [subject,number]=code.split(' ')
 if(!byNumber.has(number))byNumber.set(number,[])
 byNumber.get(number)!.push(subject)
}
function courseCorrection(input:string){
 const parts=/^([a-z]+)([0-9]{3,4})$/.exec(input)
 if(!parts)return
 const [,prefix,number]=parts
 const choices=byNumber.get(number)??[]
 const target=subjects[prefix]
 if(target)return choices.includes(target)?target+' '+number:undefined
 if(prefix.length<3)return
 const matches=choices.filter(s=>editDist(prefix,s.toLowerCase())===1)
 if(matches.length===1)return matches[0]+' '+number
}


// Share current housing with the study prompt. Exclude the historical entries after Utay.
const housing = bank[2]
const activeSenior = housing[4].slice(0, housing[4].findIndex(e => canonical(e) === 'Utay Hall') + 1)
for (const entry of [...housing[1], ...housing[2], ...housing[3], ...activeSenior, ...housing[5]]) {
 if (!['The Commons','Hullabaloo Hall','White Creek Apartments'].includes(canonical(entry))) bank[6][4].push(entry)
}

const prefixes = /^(the|texas a ?m|texas a and m|tamu|aggie|historic|old)\s+/
const commonSuffixes = /\s+(hall|building|bldg|center|complex|library|memorial|tower|field|arena|stadium|pavilion|chapel|plaza|garage|commons|apartments|dorm|practice|park|room)$/
const engSuffixes = /\s+(engineering|technology|science|sciences|department|major|program)$/
const foodSuffixes = /\s+(restaurant|bar|grill|cantina|ice house|ice creams|ice cream|burger bar|pizza|coffee bar|coffee|bagels|ny bagels|creperie|whiskey bar|dining|and bar|pub|street food|etc)$/
const nameSuffixes = /\s+(jr|sr|ii|iii|iv)$/

function norm(s: string, qIdx = -1, stripDescriptors = true): string {
 if(qIdx===30&&stripDescriptors)return norm(s,10)
 let v = s
  .normalize('NFKD')
  .replace(/[\u0300-\u036f]/g, '')
  .toLowerCase()
  .replace(/&/g, ' and ')
  .replace(/['’`+.,()/-]+/g, ' ')
  .replace(/\s+/g, ' ')
  .trim()
 if(qIdx===43)v=v.replace(/^(?:professor|prof|dr|doctor) /,'')
 if(qIdx>=35&&qIdx<=41){
  v=v.replace(/^the /,'')
  if(qIdx===35)v=v.replace(/^(?:sbisa|commons|duncan) /,'').replace(/s$/,'')
  if(qIdx===36)v=v.replace(/^minor in /,'').replace(/ minor$/,'')
  if(qIdx===37)v=v.replace(/ (?:tx|texas|campus)$/,'')
  if(qIdx===38)v=v.replace(/^(?:engl|eng|english) *(\d{3})\b.*$/,'$1')
  if(qIdx===39)v=v.replace(/ (?:national |international )?(?:frat|fraternity)(?: inc)?$/,'')
  if(qIdx===40)v=v.replace(/freshmen/g,'freshman').replace(/^msc /,'').replace(/ flo$/,'')
  return v.replace(/ and /g,'').replace(/[^a-z0-9]/g,'')
 }
 if(qIdx>=28&&qIdx<=34){
  if(stripDescriptors){
   if(qIdx===28)v=v.replace(/^(?:the |bus stop )/,'').replace(/ (?:bus stop|stop|inbound|outbound)$/,'').replace(/ (and|at) /g,' ')
   if(qIdx===29||qIdx===33)v=v.replace(/^(?:president|coach|dr) /,'').replace(nameSuffixes,'')
   if(qIdx===31)v=v.replace(/^(?:(?:texas a and m|tamu|aggie|club|men s|women s|mens|womens|men|women) )+/,'').replace(/(?: (?:team|sport|club))+$/,'')
   if(qIdx===32)v=v.replace(/^the /,'').replace(/ (?:statue|monument|memorial|sculpture)$/,'')
   if(qIdx===34)v=v.replace(/ x mas /g,' christmas ').replace(/\bxmas\b/g,'christmas').replace(/^the /,'')
  }
  return v.normalize('NFC').replace(/[^\p{L}\p{N}\p{M}]/gu,'')
 }
 if(qIdx>=21&&qIdx<=27){
  if(stripDescriptors){
   if(qIdx===21)v=v.replace(/ (?:building|bldg|hall|center|centre|complex|arena)$/,'')
   if(qIdx===22)v=v.replace(/ (?:in |at )?century square$/,'').replace(/ (?:boutique|store|shop)$/,'')
   if(qIdx===23)v=v.replace(nameSuffixes,'')
   if(qIdx===24)v=v.replace(/ (?:in )?college station(?: tx)?$/,'')
    .replace(/ (?:street|st|avenue|ave|av|rd|road|dr|drive|boulevard|blvd|parkway|pkwy|pky|court|ct|place|pl|way|lane|ln|circle|cir|terrace|ter|trail|trl|loop|crossing|xing|cove|cv|path|run|trace|trce)(?: (?:[nesw]|north|south|east|west))?$/,'')
   if(qIdx===25)v=v.replace(/^(?:texas a and m|tamu) /,'').replace(/^(?:school|college) of /,'')
   if(qIdx===26)v=v.replace(/ (?:on |in |at )?northgate$/,'').replace(/ (?:bar|pub|saloon|lounge|nightclub)$/,'')
   if(qIdx===27)v=v.replace(/ (?:19|20)\d\d$/,'')
   if([21,22,25,26,27].includes(qIdx))v=v.replace(/^the /,'')
  }
  // Keep non-Latin titles searchable, including syllables, vowel signs and marks.
  if(qIdx===27)return v.normalize('NFC').replace(/[^\p{L}\p{N}\p{M}]/gu,'')
  return v.replace(/[^a-z0-9]/g,'')
 }
 if (qIdx === 6) {
  v = v.replace(/^(?:in |at )?(?:the )?(?:study rooms?|study lounges?|study areas?) (?:in|at|of) /, '')
       .replace(/^(?:in|at) /, '')
       .replace(/\s+(?:(?:group|private|quiet|floor) )?(?:study|studying) ?(?:rooms?|lounges?|spaces?|areas?|halls?|spots?)$/, '')
       .replace(/\s+(?:dorm rooms?|lounges?|common rooms?)$/, '')
 }
 if (qIdx === 6 || qIdx === 10) {
  // Allow branch names on either side of a restaurant name.
  const venue = /^(?:chick ?fil ?a|cfa|panda(?: express)?|starbucks|shake smart|smoothie king|houston (?:street|st) subs|copperhead jack s|salata|spin n stone pizza|aggie express)$/
  const branchless = v.replace(/^(?:the )?(?:msc|polo(?: road)?(?: garage)?|west campus(?: food hall)?|sbisa|underground|commons|evans|zachry|quad|rec center|southside|northside) /,'')
   .replace(/ (?:at |in |@ )?(?:the )?(?:msc|polo(?: road)?(?: garage)?|west campus(?: food hall)?|sbisa|underground|commons|evans(?: library)?|zachry|quad|rec center|southside|northside)$/,'')
  if (venue.test(branchless)) v = branchless
 }
 if(qIdx===9)v=v.replace(/^(?:men|women)(?: s|s)? /,'').replace(/ (?:men|women)(?: s|s)?$/,'')
 if(qIdx===12)v=v.replace(/^(?:aggie |tamu )?(?:bus )?(?:route |bus )?(?:number |#)?(?=\d)/,'').replace(/^(?:route|bus) /,'')
 if(qIdx===10 && !/^(?:pizza|market|the grill|grill)/.test(v))v=v.replace(/^(?:msc|creekside market|creekside|sbisa|northside|underground|west campus food hall|polo road garage) (?=houston|spin|rev |cabo|abu |einstein|copperhead|shake|smoothie|chick|panda|salata)/,'').replace(/ (?:at |in )?(?:the )?(?:msc|creekside market|northside|west campus food hall|polo road garage|underground)$/,'')
 if(qIdx===13)v=v.replace(/^(?:class|course) /,'').replace(/^([a-z]+) *(\d{3}) (?:section |sec )?\d{3}$/, '$1$2')
 // Daily 3: normalize titles, sports formats, property and business descriptors.
 if(qIdx===14||qIdx===15)v=v.replace(/^(?:(?:doctor|dr|professor|prof|general|gen|colonel|col|honorable|hon) )+/,'').replace(/ (?:ph d|phd|md|m d)$/,'')
 if(stripDescriptors){
  if(qIdx===17)v=v.replace(/^(?:(?:tamu|aggie|intramural|im|men s|women s|mens|womens|men|women|coed|co ed|corec|co rec|recreational) )+/,'')
   .replace(/(?: (?:men s|women s|coed|co ed|tournament|league|singles|doubles|recreational|competitive))+$/,'')
   .replace(/^(?:8v8|7v7|11v11) (?:outdoor )?soccer$/,'soccer')
   .replace(/^(?:outdoor )?soccer(?: league)? (?:8v8|7v7|11v11)$/,'soccer')
  if(qIdx===18||qIdx===20){
   v=v.replace(/^(?:college station|cstat|bcs|bryan) /,'').replace(/ (?:texas|tx)$/,'')
   // Peel off stacked descriptors in either order, preserving exact names above.
   const suffix=qIdx===18
    ?/ (?:at northgate|in northgate|northgate|student housing|student living|student apartments|apartments?|apts?|apartment homes|townhomes?|condos?|housing|complex|(?:(?:at|of|in) )?(?:college station|cstat|bcs))$/
    :/ (?:in )?(?:bryan college station|college station|bryan|cstat|bcs|restaurants?|fast food)$/
   while(suffix.test(v))v=v.replace(suffix,'')
  }
 }
 if (!stripDescriptors) return v.replace(/[^a-z0-9]/g, '')
 if(qIdx===14||qIdx===15)return v.replace(nameSuffixes,'').replace(/[^a-z0-9]/g,'')
 if(qIdx===16)return v.replace(/[^a-z0-9]/g,'')
 if(qIdx===17)return v.replace(/[^a-z0-9]/g,'')
 if(qIdx===18)return v.replace(/^the /,'').replace(/ (?:at northgate|of college station|apartments?|apts?|apartment homes|townhomes?|housing|complex)$/,'').replace(/[^a-z0-9]/g,'')
 if(qIdx===19)return v.replace(/^(?:the )/,'').replace(/ (?:incorporated|inc|corporation|corp|limited|ltd|llc|llp|lp|pllc|company|co)$/,'').replace(/[^a-z0-9]/g,'')
 if(qIdx===20)return v.replace(/^the /,'').replace(/ (?:restaurant|restaurants|drive in|grill|subs|pizza|chicken fingers|burger bar)$/,'').replace(/[^a-z0-9]/g,'')
 v = v.replace(prefixes, '')
 // Keep the stadium distinct from the library, including during typo matching.
 if (qIdx === 0 && /stadium$/.test(v) && /cush/.test(v)) return v.replace(/[^a-z0-9]/g,'')
 if (qIdx === 1) v = v.replace(/^(?:attending|going to|participating in|doing|saying|singing) (?:the )?(?:aggie )?/, '')
 if (qIdx === 3 || qIdx === 8) v = v.replace(/^(?:qb|wr|rb|te|lb|de|dt|db|ol|quarterback|running back|wide receiver) /,'')
 if (qIdx === 7) v = v.replace(/\s+(?:major|degree|degree program)$/, '')
 if (qIdx === 12 || qIdx === 13) return v.replace(/[^a-z0-9]/g, '')
 if (qIdx === 11 || qIdx === 9 || qIdx === 7) return v.replace(/[^a-z0-9]/g, '')
 const suf =
  qIdx === 3 || qIdx === 8
   ? nameSuffixes
   : qIdx === 4
    ? engSuffixes
    : qIdx === 5 || qIdx === 10
     ? foodSuffixes
     : qIdx === 0 || qIdx === 2 || qIdx === 6
      ? commonSuffixes
      : /\s+(practice|yell|greeting|tradition)$/
 while (suf.test(v)) v = v.replace(suf, '').trim()
 if (qIdx === 0 || qIdx === 6) {
  // Also strip trailing engineering/education descriptors after building names (e.g. "zachary engineering building")
  while (/\s+(engineering|education|sciences|memorial|dining|hall|building|center|complex|library)$/.test(v)) {
   v = v.replace(/\s+(engineering|education|sciences|memorial|dining|hall|building|center|complex|library)$/, '').trim()
  }
 }
 return v.replace(/[^a-z0-9]/g, '')
}

function editDist(a: string, b: string): number {
 const m = a.length, n = b.length
 if (Math.abs(m - n) > 4) return 5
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

function canonical(entry: Entry): string {
 return Array.isArray(entry) ? entry[0] : entry
}

function formsOf(entry: Entry): string[] {
 return Array.isArray(entry) ? entry : [entry]
}

// Track unique aliases separately from the rarity lookup: professors should
// be displayed by their full canonical name, not the abbreviation entered.
type FacultyMatch = {name:string,t:number}
type FacultyIndex = Map<string,FacultyMatch|null>
function indexFaculty(index:FacultyIndex,key:string,match:FacultyMatch){
 if(!key)return
 if(!index.has(key))index.set(key,match)
 else if(index.get(key)?.name!==match.name)index.set(key,null)
}

// Index once so the expanded football bank does not need re-normalizing per guess.
function buildLookup(i:number) {
 const row=bank[i]
 const raw = new Map<string,string>(), clean = new Map<string,string>()
 const exact = new Map<string,number>()
 const options: Array<{t:number,name:string,plain:string,full:string}> = []
 const lastNames = new Map<string,Set<string>>()
 const facultyExplicit:FacultyIndex = new Map(), facultyAliases:FacultyIndex = new Map()
 const groups = row.slice(1) as Entry[][]
 if (i === 3 || i === 8 || i === 14 || i === 15 || i === 23 || i === 29 || i === 33) for (const entry of groups.flat()) {
  const name = canonical(entry)
  const last = name.replace(/\s+(jr\.?|sr\.?|ii|iii|iv)$/i,'').split(' ').pop()!
  const key = norm(last,i)
  if (!lastNames.has(key)) lastNames.set(key,new Set())
  lastNames.get(key)!.add(norm(name,i))
 }
 groups.forEach((group,t)=>group.forEach(entry=>{
  const name=canonical(entry)
  exact.set(name.trim().toLowerCase(),t)
  // A display name takes precedence over another entry's shorthand.
  raw.set(norm(name,i,false),name)
 }))
 groups.forEach((group,t)=>group.forEach(entry=>{
  const name=canonical(entry)
  const forms=[...formsOf(entry)]
  if(i===14)for(const f of forms){
   indexFaculty(facultyExplicit,norm(f,i,false),{name,t})
   indexFaculty(facultyExplicit,norm(f,i),{name,t})
  }
  if((i>=7&&i<=13)||i===30)forms.push(...(extraForms[name]??[]))
  if(i===13){
   forms.push(...(courseNicknames[forms[1]]??[]))
   const title=forms[2]
   const numbered=title.replace(/\b(III|II|I)$/,v=>String(v.length))
   if(numbered!==title)forms.push(numbered)
  }
  if (i===3 || i===8 || i===23 || i===29 || i===33) {
   const last=name.replace(/\s+(jr\.?|sr\.?|ii|iii|iv)$/i,'').split(' ').pop()!
   if (norm(last,i).length>=3 && lastNames.get(norm(last,i))?.size===1) forms.push(last)
  }
  if(i===14||i===15){
   const parts=name.replace(/,?\s+(jr\.?|sr\.?|ii|iii|iv)$/i,'').trim().split(/\s+/)
   if(parts.length>=2){
    const last=parts.at(-1)!
    if(norm(last,i).length>=3)forms.push(last)
    forms.push(parts[0]+' '+last)
    if(parts.length>=3)forms.push(parts[0].replace(/\./g,'')+' '+last)
    if(parts[0].length>=2)forms.push(parts[0][0]+' '+last)
    if(i===14){
     const initials=(given:string)=>given.trim().split(/[\s-]+/).map(p=>p[0]??'').join('')
     forms.push(initials(parts.slice(0,-1).join(' '))+' '+last)
     // The faculty catalog includes surname-first forms, which retain compound surnames.
     for(const f of formsOf(entry)){
      const comma=f.indexOf(',')
      if(comma<0)continue
      const surname=f.slice(0,comma).trim(),given=f.slice(comma+1).trim()
      if(surname&&given)forms.push(initials(given)+' '+surname,given[0]+' '+surname)
     }
    }
    const nick=name.match(/["“]([^"”]+)["”]/)
    if(nick)forms.push(nick[1]+' '+last)
   }
  }
  if(i===28&&name.includes(' / ')){
   const [a,b]=name.split(' / ')
   forms.push(b+' and '+a)
  }
  if(i===34&&name.includes(' ('))forms.push(name.split(' (')[0])
  if(i===23){
   const base=name.replace(/,?\s+(jr\.?|sr\.?|ii|iii|iv)$/i,'').trim()
   const parts=base.split(/\s+/), last=parts.at(-1)!
   if(parts.length>1){
    forms.push(parts[0]+' '+last,last+', '+parts[0],last+', '+parts.slice(0,-1).join(' '))
    if(parts.length>2)forms.push(parts.slice(0,-1).map(p=>p[0]).join('')+' '+last)
   }
  }
  if(i===27){
   for(const title of formsOf(entry)){
    if(/\bchristmas\b/i.test(title))forms.push(title.replace(/\bchristmas\b/gi,'Xmas'))
    if(/\bxmas\b/i.test(title))forms.push(title.replace(/\bxmas\b/gi,'Christmas'))
    if(/\d/.test(title))forms.push(title.replace(/\b(2|3|4|5|6)\b/g,n=>['','','II','III','IV','V','VI'][Number(n)]))
   }
  }
  if(i===14||i===15||i===23){
   const parts=name.trim().split(/\s+/)
   if(parts.length>1)forms.push(parts.at(-1)+', '+parts.slice(0,-1).join(' '))
  }
  if(i===19){
   const short=name.match(/\(([^)]+)\)$/)
   if(short){forms.push(short[1],name.replace(/\s*\([^)]*\)$/,''))}
  }
  for (const f of forms) {
   const plain=norm(f,i),full=norm(f,i,false)
   if(i===14){
    indexFaculty(facultyAliases,full,{name,t})
    indexFaculty(facultyAliases,plain,{name,t})
   }
   if (!raw.has(full)) raw.set(full,name)
   if (!clean.has(plain)) clean.set(plain,name)
   // Match short Olympic given names exactly. Fuzzy matching James also caught Jones.
   if(i===33 && ['jim','james','john','michael'].includes(plain))continue
   options.push({t,name,plain,full})
  }
 }))
 // The university-wide faculty catalog needs a compact typo index: avoid
 // repeating identical raw/clean forms and computing a full matrix per name.
 const facultyOptions = i===14 ? [...new Map(options.flatMap(o=>[o.plain,o.full].map(target=>{
  const key=o.t+':'+norm(o.name,i,false)
  return [key+':'+target,{target,key,name:o.name,mask:letterMask(target)}] as const
 }))).values()] : []
 return {raw,clean,options,facultyOptions,exact,facultyExplicit,facultyAliases}
}
// Build each question index once per worker, on its first guess.
const indices: ReturnType<typeof buildLookup>[]=[]
function lookup(i:number){return indices[i] ??= buildLookup(i)}

// A letter-presence difference is a safe lower bound: a single edit can
// change at most two distinct letters. A transposition changes none.
function letterMask(s:string):number {
 let mask=0
 for(let j=0;j<s.length;j++)mask|=1<<(s.charCodeAt(j)%32)
 return mask
}
function bitCount(n:number):number {
 n=n>>>0
 n=n-((n>>>1)&0x55555555)
 n=(n&0x33333333)+((n>>>2)&0x33333333)
 return (((n+(n>>>4))&0x0f0f0f0f)*0x01010101)>>>24
}
function boundedDistance(a:string,b:string,cap:number,rows:Int16Array[]):number{
 const n=b.length,m=a.length,inf=cap+1
 if(Math.abs(m-n)>cap)return inf
 let [older,prev,cur]=rows
 for(let j=0;j<=Math.min(n,cap);j++)prev[j]=j
 if(n>cap)prev[cap+1]=inf
 for(let i=1;i<=m;i++){
  const lo=Math.max(1,i-cap),hi=Math.min(n,i+cap)
  cur[lo-1]=lo===1?i:inf
  if(hi<n)cur[hi+1]=inf
  let min=cur[lo-1]
  const ac=a.charCodeAt(i-1)
  for(let j=lo;j<=hi;j++){
   const bc=b.charCodeAt(j-1)
   let v=Math.min(prev[j]+1,cur[j-1]+1,prev[j-1]+(ac===bc?0:1))
   if(i>1&&j>1&&ac===b.charCodeAt(j-2)&&a.charCodeAt(i-2)===bc)v=Math.min(v,older[j-2]+1)
   cur[j]=v
   if(v<min)min=v
  }
  if(min>cap)return inf
  const temp=older;older=prev;prev=cur;cur=temp
 }
 return prev[n]
}
function facultySuggestion(input:string,rawInput:string):string|undefined{
 const options=lookup(14).facultyOptions
 const inputs=[...new Set([input,rawInput])]
 const closest=new Map<string,string>()
 let best=Infinity
 // Prefix suggestions are preferred, just as for the other questions.
 for(const q of inputs)if(q.length>=4)for(const o of options){
  if(o.target.length>=4&&o.target.length<=q.length*2&&o.target.startsWith(q))closest.set(o.key,o.name)
 }
 if(closest.size)return closest.size===1?closest.values().next().value:undefined
 const rows=Array.from({length:3},()=>new Int16Array(110))
 for(const q of inputs){
  const mask=letterMask(q)
  for(const o of options){
   const len=Math.min(q.length,o.target.length)
   if(len<3||o.target.length<4||o.target.length>=110)continue
   const max=len>=15?4:len>=8?3:len>=5?2:1
   const cap=Math.min(max,best)
   if(Math.abs(q.length-o.target.length)>cap||bitCount(mask^o.mask)>2*cap)continue
   const d=boundedDistance(q,o.target,cap,rows)
   if(d>cap)continue
   if(d<best){best=d;closest.clear()}
   closest.set(o.key,o.name)
  }
 }
 return closest.size===1?closest.values().next().value:undefined
}

// Admin question catalog without exposing future answer banks.
export function questionTitle(i:number):string { return bank[i]?.[0]??'Unknown question' }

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
 const typed=typeof a==='string'?a.trim():''
 const {raw,clean,options,exact,facultyExplicit,facultyAliases}=lookup(i)
 // The second Enter sends the suggestion verbatim. Ignore case here,
 // but keep the original punctuation and spacing for direct matches.
 const tier=exact.get(typed.toLowerCase())
 if(tier!==undefined)return Response.json({q:row[0],r:tier})
 const inputNorm = norm(typed,i)
 if (!inputNorm || inputNorm.length > (i === 13 ? 200 : 100)) return Response.json({ q: row[0], r: -1 })
 const rawInput=norm(typed,i,false)
 let name=raw.get(rawInput)??clean.get(inputNorm)
 // Preserve exact titles first, then offer the base song for recording variants.
 if(i===34&&!name){
  const base=typed.replace(/\s+(?:by\s+[^()]+|[-–—(\[]*\s*(?:naughty|clean|explicit|acoustic|live|original|deluxe|extended|radio|holiday|studio|remastered|instrumental|sped up|slowed|taylor['’]s)(?:\s+(?:version|ver\.?|edit|mix|remix|recording))?[)\]]*|\(?remix\)?)$/i,'').trim()
  if(base&&base!==typed)name=raw.get(norm(base,i,false))??clean.get(norm(base,i))
 }
 if(i===14){
  const match=facultyExplicit.get(rawInput)??facultyExplicit.get(inputNorm)
   ??facultyAliases.get(rawInput)??facultyAliases.get(inputNorm)
  if(match)name=match.name
 }
 if(name)return Response.json({q:row[0],r:-1,suggestion:name})
 if(i===13 && /\d{3,}$/.test(inputNorm)){
  const code=courseCorrection(inputNorm)
  const suggestion=code?raw.get(norm(code,i,false)):undefined
  return Response.json({q:row[0],r:-1,...(suggestion?{suggestion}:{})})
 }
 if(i===14){
  const suggestion=inputNorm.length>=3?facultySuggestion(inputNorm,rawInput):undefined
  return Response.json({q:row[0],r:-1,...(suggestion?{suggestion}:{})})
 }
 let bestDist = Infinity
 const closest = new Map<string, string>()
 if (inputNorm.length >= 3 && (i !== 12 || !/^\d+$/.test(inputNorm))) {
  for (const {t,name,plain,full} of options) {
     for (const [input, target] of [[inputNorm,plain],[rawInput,full]]) {
      const early = i <= 2 || (i >= 7 && i <= 10) || i >= 14
      const len = Math.min(input.length,target.length)
      if (target.length < 4 || len < 3) continue
      const maxDist = len >= 15 ? 4 : len >= (early ? 8 : 9) ? 3 : len >= (early ? 5 : 6) ? 2 : 1
      // Prefer distinctive unfinished names over unrelated spelling neighbors.
      const prefix = len >= (early || i === 6 ? 4 : 5) && target.startsWith(input) && target.length <= 2 * len
      if (!prefix && Math.abs(input.length - target.length) > maxDist) continue
      const d = prefix ? 0.5 : editDist(input, target)
      if (d > maxDist || d > bestDist) continue
      if (d < bestDist) {
       closest.clear()
       bestDist = d
      }
      closest.set(t + ':' + norm(name, i, false), name)
     }
  }
 }
 const suggestion = closest.size === 1 ? closest.values().next().value : undefined
 return Response.json({ q: row[0], r: -1, ...(suggestion ? { suggestion } : {}) })
}

