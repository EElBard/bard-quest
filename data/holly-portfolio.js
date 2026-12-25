/**
 * Holly Randel, MLIS — Youth Services Librarianship Portfolio Data (holly.bard.quest)
 *
 * Source: Holly Randel's Youth Department Head Portfolio (2026).
 *
 * TO ADD REAL EVENT OR BOOK DISPLAY PHOTOS LATER:
 * 1. Save photographs inside `/assets/holly/` (e.g., `legendcon-2026.jpg`).
 * 2. Set `image: '/assets/holly/your-photo.jpg'` and `imageAlt: 'Descriptive alt text'`
 *    on any entry below. Entries without photos render cleanly as pure typographic
 *    library catalog slips with zero placeholder boxes.
 */

export const HOLLY_PROFILE = {
  name: 'Holly Randel',
  credential: 'MLIS',
  title: 'Youth Services Librarian',
  branch: 'Enterprise Library',
  district: 'Las Vegas–Clark County Library District',
  location: 'Las Vegas, Nevada',
  email: 'hollycrandel@gmail.com',
  education: {
    degree: 'Master of Library and Information Science (MLIS)',
    institution: 'University of Oklahoma',
  },
  callNumber: {
    dewey: '027.625',
    cutter: 'RAN',
    year: '2026',
  },
  summary:
    'Youth Services Librarian at Enterprise Library in the Las Vegas–Clark County Library District — leading youth and teen staff, curating responsive collections, inventing multigenerational library escape rooms, and co-founding LegendCon to turn neighborhood branches into vibrant third places.',
};

export const HOLLY_CATALOG_TABS = [
  {
    id: 'all',
    label: 'Complete Catalog',
    drawerCode: 'ALL · 01–14',
    note: 'Every cataloged youth program, original escape room, district-wide convention, and signature community celebration from Enterprise Library and East Las Vegas Library.',
  },
  {
    id: 'programs',
    label: 'Storytimes & Youth',
    drawerCode: 'JUV · 01–04',
    note: 'Evening family storytimes, early-literacy gatherings, Club STEAM sessions, and resourceful drop-in craft programs designed to welcome caregivers, preschoolers, and elementary readers.',
  },
  {
    id: 'escape-rooms',
    label: 'Escape Rooms',
    drawerCode: 'ESC · 01–03',
    note: 'Identifying a gap in multigenerational programming at Enterprise Library, I conceptualized, wrote, designed, purchased, and scheduled an original series of 45-minute Storyroom escape rooms for families of 4 to 6.',
  },
  {
    id: 'featured',
    label: 'Featured Events',
    drawerCode: 'EVT · 01–05',
    note: 'District-wide conventions, branch festivals, STEM celebrations, and back-to-school outreach built through creative partnerships, volunteer teams, and structured run-of-show management.',
  },
  {
    id: 'signature',
    label: 'Signature Events',
    drawerCode: 'SIG · 01–02',
    note: 'Flagship cultural and seasonal celebrations welcoming 2,000+ community members — balancing performer contracts, nonprofit partnerships, handmade game sets, and branch operations.',
  },
];

export const HOLLY_CATALOG_ENTRIES = [
  /* ── Featured Events (Flagship first in Complete Catalog order) ────────── */
  {
    id: 'legendcon',
    category: 'featured',
    callNumber: 'EVT · 793.9 · LEG',
    stamp: '250–700 / Yr',
    title: 'LegendCon',
    subtitle: 'District-Wide Multigenerational Tabletop RPG Convention',
    date: 'Feb 2024 · Feb 2025 · Apr 2026 · Feb 2027',
    branch: 'Las Vegas–Clark County Library District',
    audience: 'Multigenerational — Families, Teens & Adults',
    role: 'Co-Founder & Co-Chair (3+ Years)',
    summary:
      'The only large-scale, multigenerational tabletop role-playing convention within the Las Vegas–Clark County Library District. Brings together families, teens, adults, and local creators for free tabletop RPGs, board and card games, food trucks, and a bustling vendor alley.',
    details: [
      'Launched and operated the first two years with zero dedicated funding through creative community partnerships and dedicated volunteers.',
      'Secured contracted-services funding to expand programming with tabletop RPG specialists and creators presenting on game design, storytelling, and creative craft.',
      'Coordinates local vendors, food trucks, volunteers, and gaming educators to sustain an annual celebration of play, lifelong learning, and intergenerational connection.',
    ],
    image: null,
    imageAlt: '',
  },
  {
    id: 'twisted-fairytale-escape',
    category: 'escape-rooms',
    callNumber: 'ESC · 398.2 · TWI',
    stamp: '166 Participants',
    title: 'Twisted Fairytale Escape Room',
    subtitle: 'Original Grimm Brothers Multigenerational Escape Room',
    date: 'Feb 15, 2026 · Encore May 14–15, 2026',
    branch: 'Enterprise Library',
    audience: 'Multigenerational — Families of 4 to 6',
    role: 'Creator, Puzzle Writer & Lead Coordinator',
    summary:
      'Created to wrap up the Winter Reading Challenge, inviting families into a Grimm Brothers–inspired adventure to recover the Magic Mirror before Snow White’s evil stepmother could seize it. Overwhelming demand led to two encore dates in May, with every single time slot fully booked.',
    details: [
      '166 total participants hosted across three days of back-to-back 45-minute Storyroom sessions.',
      'Expanded from one February date to two additional May dates to accommodate waitlist families and newcomers.',
      'Post-program family feedback highlighted strong enthusiasm for more original escape rooms and expanded time slots.',
    ],
    image: null,
    imageAlt: '',
  },
  {
    id: 'dia-de-muertos',
    category: 'signature',
    callNumber: 'SIG · 394.2 · DIA',
    stamp: '2,000 Attendees',
    title: 'Día de Muertos',
    titleLang: 'es',
    subtitle: 'Large-Scale Cultural Celebration & Community Resource Fair',
    date: 'Nov 4, 2023 & 2024',
    branch: 'East Las Vegas Library',
    audience: 'Multigenerational Community',
    role: 'Committee Head (2023) · Head of Contracts (2024)',
    summary:
      'Led overall event planning in 2023 and contract management in 2024 for a vibrant 2,000-guest cultural celebration blending traditional dance, live mariachi, pan dulce, face painting, and local family-support nonprofits.',
    details: [
      'Contracted Ballet Folklórico Sol Huasteco, Janet Lenox (face painting & balloon art), Star Girl (face painting), Vence’s Taqueria, and Cake World for pan dulce.',
      'Sustained community performance partnerships with J.D. Middle School and FAYM Mariachi.',
      'Coordinated local services and nonprofits including Clark County Dept. of Family Services, CSN School of Dental, UNR Extension – Partner in Parenting, Silver Summit Healthcare, and EmployNV Youth Hub.',
    ],
    image: null,
    imageAlt: '',
  },
  {
    id: 'fall-o-ween',
    category: 'signature',
    callNumber: 'SIG · 394.2 · FAL',
    stamp: '2,000 Attendees',
    title: 'Fall-O-Ween',
    subtitle: 'Branch-Wide Autumn Carnival & Family Festival',
    date: 'Oct 18, 2025 & 2026',
    branch: 'Enterprise Library',
    audience: 'Multigenerational Community',
    role: 'Games & Contracts Committees · A/V Lead',
    summary:
      'Co-produced a high-energy 2,000-attendee signature autumn festival — combining performer contracting, handcrafted carnival backdrops, tiered prize sourcing, and live audio-visual atmosphere.',
    details: [
      'Scouted and served as contract point-of-contact for featured performers including Mike Gold (Balloon Twist) and Miss Fairy G.',
      'Built custom physical backdrops on the games sub-committee for Tin Can Alley, Fish Pole Frenzy, and Ring Toss.',
      'Managed tiered prize sourcing across both 2025 and 2026 editions, handled A/V logistics, and curated a family-friendly event soundtrack.',
    ],
    image: null,
    imageAlt: '',
  },
  {
    id: 'art-and-music-festival',
    category: 'featured',
    callNumber: 'EVT · 700.7 · ART',
    stamp: '400 Attendees',
    title: 'Art and Music Festival',
    subtitle: 'Outdoor Plaza Concert, Mural & Studio Workshop Festival',
    date: 'April 27, 2024',
    branch: 'East Las Vegas Library',
    audience: 'Multigenerational Community',
    role: 'Concept Creator & Committee Chair',
    summary:
      'Conceptualized and chaired a plaza-wide celebration of local East Las Vegas artists and musicians — pairing live performances with hands-on community artmaking and neighborhood hospitality.',
    details: [
      'Curated a diverse live lineup featuring Folklórico dancers, Hip-Hop dancers, two live bands, and a local rapper on the library plaza.',
      'Integrated active participation with a collaborative community mural and three indoor watercolor classes.',
      'Coordinated library operations, community engagement staff, community partners, and a local food truck from initial concept through day-of execution.',
    ],
    image: null,
    imageAlt: '',
  },
  {
    id: 'glow-back-to-school',
    category: 'featured',
    callNumber: 'EVT · 371.2 · GLO',
    stamp: '250 Guests · 200+ Supplies',
    title: 'Glow Back-to-School Party & Supply Giveaway',
    subtitle: 'Neon Family Celebration, Star Lab Planetarium & Outreach',
    date: 'August 7, 2026',
    branch: 'Enterprise Library',
    audience: 'Students K–12 & Families',
    role: 'Lead Planner, Budget & Run-of-Show Lead',
    summary:
      'Planned and delivered Enterprise Library’s back-to-school bash on a $2,000 budget — pairing essential backpack and school supply distribution with a glow-in-the-dark neon party and the District’s inflatable Star Lab planetarium.',
    details: [
      'Allocated $1,000 toward school supplies (distributing 200+ supplies and 100 backpacks to local families) and $1,000 toward glow-in-the-dark party experiences.',
      'Integrated programming around Star Lab, the Library District’s inflatable planetarium for ages 3–17.',
      'Authored the complete run-of-show and managed branch staff schedules across all activity stations.',
    ],
    image: null,
    imageAlt: '',
  },
  {
    id: 'animefest',
    category: 'featured',
    callNumber: 'EVT · 741.5 · ANI',
    stamp: '10-Yr Anniversary',
    title: 'Teen AnimeFest',
    subtitle: 'District-Wide Fandom Festival & 10-Year Milestone',
    date: '2023 · 2024 · 2025',
    branch: 'Las Vegas–Clark County Library District',
    audience: 'Teens & Fandom Community',
    role: 'Committee Member (2023–25) · Interim Co-Chair (2025)',
    summary:
      'Three consecutive years on the AnimeFest planning committee — stepping up as Interim Co-Chairman for the festival’s landmark 10-year anniversary while overseeing event operations and booked talent.',
    details: [
      'Coordinated core festival logistics: supplemental security, tables, welcome tents, walkie-talkie packs, and contract administration.',
      'Managed communications and schedules for booked festival talent throughout 2024–2025.',
      'Co-led cross-branch execution as Interim Co-Chairman for the 2025 10-year anniversary celebration.',
    ],
    image: null,
    imageAlt: '',
  },
  {
    id: 'science-is-everywhere',
    category: 'featured',
    callNumber: 'EVT · 507.8 · SCI',
    stamp: '200 Participants',
    title: 'Science is Everywhere Day',
    subtitle: 'Indoor & Patio Hands-On Youth STEM Festival',
    date: 'April 26, 2026',
    branch: 'Enterprise Library',
    audience: 'Students K–5',
    role: 'Lead Program Planner & Facilitator',
    summary:
      'Planned and led Enterprise Library’s interactive K–5 STEM festival, turning both the Storyroom and outdoor patio into tactile discovery labs for 200 young scientists.',
    details: [
      'Inside the Storyroom: interactive static electricity experiments using balloons to demonstrate everyday physics.',
      'Outside on the patio: guided chemistry lessons exploring the science of polymers and slime, with take-home creations for every child.',
    ],
    image: null,
    imageAlt: '',
  },
  {
    id: 'mo-willems-storytime',
    category: 'programs',
    callNumber: 'JUV · E · WIL',
    stamp: '60 Participants',
    title: 'Your Friend Mo Willems Family Storytime',
    subtitle: 'Evening Character-Themed Storytime & Interactive Craft',
    date: 'August 25, 2026 · 4:30–5:30 p.m.',
    branch: 'Enterprise Library',
    audience: 'Family Storytime — Ages 3–11',
    role: 'Storytime Designer & Host',
    summary:
      'An imaginative early-evening family storytime celebrating Mo Willems’ beloved picture-book cast — bridging preschool listeners and independent early elementary readers in one lively hour.',
    details: [
      'Featured Mo Willems character Bingo, dressing Gerald and Piggie for their party, and letting young patrons steer Pigeon’s bus.',
      'Culminated in a signature craft where families designed their own Knuffle Bunny and sent their stuffy through a handmade art washing machine.',
      'Strong multigenerational turnout validated evening storytime scheduling for working families.',
    ],
    image: null,
    imageAlt: '',
  },
  {
    id: 'pete-the-cat-storytime',
    category: 'programs',
    callNumber: 'JUV · E · PET',
    stamp: '60 Participants',
    title: 'Getting Groovy With Pete the Cat Storytime',
    subtitle: 'Evening Family Read-Aloud, Rhymes & Craft',
    date: 'May 28, 2026 · 4:30–5:30 p.m.',
    branch: 'Enterprise Library',
    audience: 'Family Storytime — Ages 3–11',
    role: 'Storytime Designer & Host',
    summary:
      'Welcomed 60 children and caregivers into the Storyroom for an upbeat evening storytime featuring stories, playful rhymes with Pete the Cat and friends, and a Pete-inspired hands-on craft.',
    details: [
      'Scheduled intentionally in the 4:30–5:30 p.m. window to reach working caregivers and school-age siblings.',
      'Warm community reception surfaced ongoing demand for themed evening family storytimes across the branch calendar.',
    ],
    image: null,
    imageAlt: '',
  },
  {
    id: 'fall-craft-buffet',
    category: 'programs',
    callNumber: 'JUV · 745.5 · FAL',
    stamp: '100 Participants · $0 Budget',
    title: 'Fall Craft Buffet',
    subtitle: 'Zero-Budget Resourceful Drop-In Family Making',
    date: 'November 12, 2025',
    branch: 'Enterprise Library',
    audience: 'Multigenerational',
    role: 'Planner & Facilitator',
    summary:
      'Resourcefully transformed leftover craft supplies and prizes from the Fall-O-Ween signature event into a welcoming, come-and-go family craft buffet — serving 100 community members with zero additional budget.',
    details: [
      'Opened access for families who couldn’t attend Fall-O-Ween, faced parking congestion, or simply wanted another relaxed afternoon of autumn making.',
      'Demonstrated sustainable material stewardship and high community impact without new expenditure.',
    ],
    image: null,
    imageAlt: '',
  },
  {
    id: 'international-spies-escape',
    category: 'escape-rooms',
    callNumber: 'ESC · 793.7 · SPY',
    stamp: '40 Guests · 8 Sessions',
    title: 'International Spies Escape Room',
    subtitle: 'Summer Challenge Finale Storyroom Adventure',
    date: 'September 14, 2025',
    branch: 'Enterprise Library',
    audience: 'Multigenerational — Families of 4 to 6',
    role: 'Creator, Puzzle Writer & Lead Coordinator',
    summary:
      'Debuted Holly’s original escape-room series as the Summer Challenge finale — converting the Storyroom into an airport holding cell where families had 45 minutes to outsmart the villainous Faction 451.',
    details: [
      'Served 40 participants across eight tightly paced 45-minute sessions.',
      'Conceived, scripted, prop-sourced, and scheduled completely in-house to pioneer multigenerational programming at Enterprise Library.',
    ],
    image: null,
    imageAlt: '',
  },
  {
    id: 'escape-frankensteins-lab',
    category: 'escape-rooms',
    callNumber: 'ESC · 823.7 · FRA',
    stamp: '72 Slots Planned',
    title: "Escape Frankenstein's Lab",
    subtitle: 'Autumn Gothic Literary Escape Room',
    date: 'October 24–25 (Planned)',
    branch: 'Enterprise Library',
    audience: 'Multigenerational — Families of 4 to 6',
    role: 'Creator, Puzzle Writer & Lead Coordinator',
    summary:
      'The third original installment in Enterprise Library’s family escape-room tradition — scaling capacity to 72 participant slots across two October days of 45-minute gothic mystery sessions.',
    details: [
      'Designed end-to-end from literary inspiration and tactile puzzle locks to session scheduling.',
      'Expanded two-day format directly answers patron feedback requesting additional escape-room availability.',
    ],
    image: null,
    imageAlt: '',
  },
  {
    id: 'ongoing-youth-series',
    category: 'programs',
    callNumber: 'JUV · 027.6 · SER',
    stamp: 'Recurring Series',
    title: 'Club STEAM, Preschool Storytime & Seasonal Specials',
    subtitle: 'Consistent Weekly & Seasonal Youth Touchpoints',
    date: 'Club STEAM (Sept 2025) · Preschool & Summer Ween (Summer 2026)',
    branch: 'Enterprise Library',
    audience: 'Preschool & Elementary Readers',
    role: 'Youth Services Librarian',
    summary:
      'Core ongoing branch programming anchoring Enterprise Library’s youth calendar — from curiosity-driven Club STEAM afternoons to weekly Preschool Storytimes and playful seasonal specials like Summer Ween.',
    details: [
      'Club STEAM (Sept 11, 2025): hands-on exploration blending science, engineering, and creative play for school-age youth.',
      'Preschool Storytime (June 25, 2026): early-literacy songs, read-alouds, and caregiver engagement.',
      'Summer Ween Preschool Special (July 18, 2026): lighthearted mid-summer themed celebration for young readers.',
    ],
    image: null,
    imageAlt: '',
  },
];

export const HOLLY_EXPERIENCE = [
  {
    period: 'Jan 2025 – Present',
    role: 'Youth Services Librarian',
    organization: 'Enterprise Library · Las Vegas–Clark County Library District',
    highlights: [
      'Supervise Library Aide I staff responsible for materials handling, shelving, and circulation support functions, coaching team members and fostering a positive service culture.',
      'Coordinate and oversee a team of 10+ teen volunteers — managing onboarding, training, scheduling, guidance, and ongoing supervision.',
      'Design and lead youth, teen, and multigenerational programs including original Storyroom Escape Rooms, evening themed family storytimes, Club STEAM, Science is Everywhere Day (200 guests), and the Glow Back-to-School Party (250 guests, 200+ supplies, $2,000 budget).',
      'Steward the youth collection through new-materials processing, heritage and diversity month displays, patron-trend demand requests, and regular weeding.',
      'Serve as trained Person in Charge (PIC), handling branch operational awareness, policy consistency, incident response, cash drawer reconciliation and reporting, patron reference, and technology assistance.',
    ],
  },
  {
    period: '2024 – Present',
    role: 'Co-Founder & Co-Chair — LegendCon',
    organization: 'Las Vegas–Clark County Library District',
    highlights: [
      'Co-founded and co-chaired the Library District’s only large-scale, multigenerational tabletop role-playing convention (Feb 2024, Feb 2025, Apr 2026, Feb 2027), welcoming 250–700 participants annually.',
      'Operated the first two years with zero dedicated funding through volunteer coordination and community partnerships before securing contracted-services funding for tabletop creators and game-design workshops.',
      'Coordinate local vendors, food trucks, tabletop specialists, and volunteer GMs to deliver free, accessible gaming and creative literacy for Las Vegas families.',
    ],
  },
  {
    period: 'Prior Role',
    role: 'Programming Specialist',
    organization: 'East Las Vegas Library · Las Vegas–Clark County Library District',
    highlights: [
      'Planned and executed large-scale branch programs, community partnerships, budgets, and district-wide initiatives while supervising a part-time employee.',
      'Conceptualized and chaired the Art & Music Festival (400 attendees), uniting live music, Folklórico and Hip-Hop dance, watercolor workshops, and a community mural.',
      'Led Día de Muertos as Committee Head (2023) and Head of Contracts (2024) for 2,000 attendees — managing performer, food, school, and nonprofit partnerships.',
      'Served on district committees including Teen AnimeFest (2023–2025; Talent Coordinator & 2025 10-Year Anniversary Interim Co-Chair) and Kickoff to Kindergarten.',
    ],
  },
];

export const HOLLY_SHELF_SPINES = [
  {
    call: '027.62',
    title: 'Diversity & Heritage Displays',
    subtitle: 'Inclusive seasonal curation',
    cloth: 'forest',
  },
  {
    call: '025.21',
    title: 'Collection Stewardship',
    subtitle: 'Weeding & high-demand requests',
    cloth: 'oxblood',
  },
  {
    call: '398.2',
    title: 'Storyroom Escape Rooms',
    subtitle: 'Original literary puzzles',
    cloth: 'ochre',
  },
  {
    call: '372.4',
    title: 'Early Literacy & Storytime',
    subtitle: 'Evening & preschool read-alouds',
    cloth: 'slate',
  },
  {
    call: '793.9',
    title: 'LegendCon & Tabletop Play',
    subtitle: 'Intergenerational community',
    cloth: 'forest',
  },
];
