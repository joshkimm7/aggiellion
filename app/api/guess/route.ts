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
   ['Cushing Memorial Library', 'Cushing', 'CUSH'],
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
   ['E.B. Cushing Stadium', 'Cushing Stadium'],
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
   ['Midnight Yell', 'Midnight Yell Practice'],
   ["Gig 'em", 'gigem', 'Gig Em Aggies'],
   ['12th Man', 'Twelfth Man'],
   ['Aggie Ring', 'Ring'],
   ['Howdy', 'Howdy Greeting'],
   ['Reveille', 'Miss Rev', 'First Lady of Aggieland']
  ],
  // Sophomore (+30)
  [
   ['Campus Muster', 'Muster', 'Aggie Muster'],
   ['Silver Taps'],
   ['Aggie Bonfire', 'Bonfire'],
   ['Ring Dunk'],
   ['Ring Day'],
   ['Yell Practice'],
   ['Yell Leaders'],
   ['Century Tree'],
   ['Fish Camp'],
   ['Aggie War Hymn', 'War Hymn'],
   ["Fightin' Texas Aggie Band", 'Aggie Band', 'FTAB', 'Texas Aggie Band'],
   ['Maroon Out'],
   ['The Big Event', 'Big Event'],
   ['Whoop']
  ],
  // Junior (+60)
  [
   ['Elephant Walk'],
   ['Pennies on Sully', 'Sully', 'Sul Ross Pennies', 'Pennies on Sul Ross'],
   ['Good Bull'],
   ['Pull Out Day'],
   ['Ring Dance'],
   ['T-Camp', 'T Camp'],
   ['Final Review'],
   ['Senior Boots'],
   ['Spirit of Aggieland'],
   ['Saw Varsity’s Horns Off', 'Saw Varsitys Horns Off'],
   ['Corps of Cadets', 'The Corps'],
   ['Fish Drill Team'],
   ['Ross Volunteers', 'RVs'],
   ['Parsons Mounted Cavalry', 'PMC', 'Horseman'],
   ['Aggie Wildcat', 'Wildcat'],
   ['Hump It'],
   ['Squeezing', 'Squeeze', 'Squeeze Ags', 'Squeeze Aggies', 'Squeezing Ags'],
   ['Standing at Kyle Field', 'Standing All Game'],
   ['Kissing After a Touchdown', 'Kiss Your Date'],
   ['Walking on the Grass', 'Dont Walk on the Grass', 'No Grass at MSC'],
   ['Remove Your Hat in the MSC', 'Hats Off in the MSC'],
   ['BTHO', 'Beat the Hell Outta'],
   ['Hullabaloo Caneck Caneck', 'Hullabaloo', 'Caneck Caneck'],
   ['Old Army'],
   ['Howdy Week']
  ],
  // Senior (+85)
  [
   ['Boot Dance'],
   ['Brass Finale'],
   ['Aggie Brass'],
   ['Step Off'],
   ['Locomotive', 'Locomotive Yell'],
   ['Fifteen for Team', 'Fifteen', '15 for Team'],
   ['Skyrocket', 'Skyrocket Yell'],
   ['Horse Laugh'],
   ['Farmers Fight'],
   ['Choo Choo'],
   ['Military Walk'],
   ['March-In', 'March In'],
   ['March to the Brazos'],
   ['Pass Review'],
   ['Singing Cadets'],
   ['Singing at the Chapel'],
   ['Pass-Back', 'Pass Back'],
   ['Muster Roll Call', 'Answering Here'],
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
   ['Replant'],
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
   ['Fish Pond'],
   ['Ring Check'],
   ['Kiss Under the Century Tree'],
   ['Walk Alone Under the Century Tree']
  ],
  // Reveille (+100) — exactly 1 answer
  [['Bonfire Remembrance', 'Bonfire Memorial']]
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
   ['Justin Madubuike', 'Madubuike'],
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
   'Bucky Richardson',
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
   'Javorski Lane',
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
   'Moose Muhammad III',
   'Caden Davis',
   'Randy Bond',
   'Nik Constantinou',
   'Donovan Green',
   'Taurean York',
   'Le’Veon Moss',
   'Marcel Reed'
  ],
  // Reveille (+100) — exactly 1 answer
  [['E. King Gill', 'e king gill', 'king gill']]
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
   ['PORTERS Dining + Bar', 'Porters', 'Porters Dining']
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
   ['Piada Italian Street Food', 'Piada'],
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
  [['Cushing Memorial Library', 'Cushing']]
 ]
]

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
 let v = s
  .normalize('NFKD')
  .replace(/[\u0300-\u036f]/g, '')
  .toLowerCase()
  .replace(/&/g, ' and ')
  .replace(/['’`+.,()/-]+/g, ' ')
  .replace(/\s+/g, ' ')
  .trim()
 if (qIdx === 6) {
  v = v.replace(/^(?:in |at )?(?:the )?(?:study rooms?|study lounges?|study areas?) (?:in|at|of) /, '')
       .replace(/^(?:in|at) /, '')
       .replace(/\s+(?:(?:group|private|quiet|floor) )?(?:study|studying) ?(?:rooms?|lounges?|spaces?|areas?|halls?|spots?)$/, '')
       .replace(/\s+(?:dorm rooms?|lounges?|common rooms?)$/, '')
 }
 if (qIdx === 6) {
  // Allow branch names on either side of a restaurant name.
  const venue = /^(?:chick ?fil ?a|cfa|panda(?: express)?|starbucks|shake smart|smoothie king|houston (?:street|st) subs|copperhead jack s|salata|spin n stone pizza|aggie express)$/
  const branchless = v.replace(/^(?:the )?(?:msc|polo(?: road)?(?: garage)?|west campus(?: food hall)?|sbisa|underground|commons|evans|zachry|quad|rec center|southside|northside) /,'')
   .replace(/ (?:at |in |@ )?(?:the )?(?:msc|polo(?: road)?(?: garage)?|west campus(?: food hall)?|sbisa|underground|commons|evans(?: library)?|zachry|quad|rec center|southside|northside)$/,'')
  if (venue.test(branchless)) v = branchless
 }
 if (!stripDescriptors) return v.replace(/[^a-z0-9]/g, '')
 v = v.replace(prefixes, '')
 const suf =
  qIdx === 3
   ? nameSuffixes
   : qIdx === 4
    ? engSuffixes
    : qIdx === 5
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
 const inputNorm = typeof a === 'string' ? norm(a, i) : ''
 if (!inputNorm || inputNorm.length > 100) return Response.json({ q: row[0], r: -1 })
 const groups = row.slice(1) as Entry[][]
 const rawInput = norm(a!, i, false)
 // Pass 1: exact normalized match across all tiers (prevents fuzzy match stealing an exact match in a lower/higher tier)
 const exact = groups.findIndex(group => group.some(entry => formsOf(entry).some(f => norm(f,i,false) === rawInput)))
 if (exact >= 0) return Response.json({ q: row[0], r: exact })
 const r = groups.findIndex((group) =>
  group.some((entry) => formsOf(entry).some((f) => norm(f, i) === inputNorm))
 )
 if (r >= 0) return Response.json({ q: row[0], r })
 // Only suggest a unique closest answer. Exact aliases always win.
 let bestDist = Infinity
 const closest = new Map<string, string>()
 if (inputNorm.length >= 3) {
  for (let t = 0; t < groups.length; t++) {
   for (const entry of groups[t]) {
    for (const f of formsOf(entry)) {
     for (const [input, target] of [[inputNorm, norm(f, i)], [rawInput, norm(f, i, false)]]) {
      const early = i <= 2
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
      const name = canonical(entry)
      closest.set(t + ':' + norm(name, i, false), name)
     }
    }
   }
  }
 }
 const suggestion = closest.size === 1 ? closest.values().next().value : undefined
 return Response.json({ q: row[0], r: -1, ...(suggestion ? { suggestion } : {}) })
}
