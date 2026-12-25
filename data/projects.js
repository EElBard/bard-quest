/**
 * Ethan's Side Quests — data catalog for bard.quest
 *
 * Edit this file to add, update, or archive side projects.
 * Categories:
 *   - "apps"      : Flagship personal apps & tools (including *.bard.quest realms)
 *   - "tabletop"  : TTRPG companions & open-source experiments
 *   - "local"     : Las Vegas neighborhood business & live-event websites
 */

export const SIDE_QUESTS = [
  // ── Flagship Side Apps ───────────────────────────────────────────────
  {
    id: 'investiture-forge',
    title: 'Investiture Forge',
    category: 'apps',
    featured: true,
    realm: 'investitureforge.bard.quest',
    status: 'Live Realm',
    tagline: 'Cosmere® RPG Character Companion & Live Tabletop Sheet',
    description:
      'An unofficial, non-commercial fan character builder, campaign tracker, and live tabletop play sheet for The Stormlight Archive and Mistborn — playable in Guest Mode or synced with your party.',
    url: 'https://investitureforge.bard.quest',
    repoUrl: 'https://github.com/EElBard/cosmere-character-forge',
    repoLabel: 'Open-Source Forge',
    tags: ['Cosmere RPG', 'Next.js', 'Tabletop'],
    accent: 'cobalt',
  },
  {
    id: 'cobaltlift',
    title: 'CobaltLift',
    category: 'apps',
    featured: true,
    realm: 'cobaltlift.bard.quest',
    status: 'Live Realm',
    tagline: 'Offline-Ready Strength Tracker with RPG Progression',
    description:
      'A high-reliability workout log built for the gym floor — pairing progressive overload intelligence with IronKin RPG companion progression so every heavy session levels something up.',
    url: 'https://cobaltlift.bard.quest',
    tags: ['Strength Training', 'Offline-First', 'RPG Companion'],
    accent: 'brass',
  },
  {
    id: 'blendrss',
    title: 'BlendRSS',
    category: 'apps',
    featured: true,
    realm: 'blendrss.bard.quest',
    status: 'Live Realm',
    tagline: 'Quiet, Blended RSS Reading',
    description:
      'Merge blogs, newsletters, and independent publications into calm custom Blends — with fast keyboard triage, distraction-free reading, synced bookmarks, and clean OPML import/export.',
    url: 'https://blendrss.bard.quest',
    tags: ['RSS', 'Reading', 'Next.js'],
    accent: 'sage',
  },

  // ── Tabletop & Open-Source Workshop ─────────────────────────────────
  {
    id: 'cosmere-character-forge',
    title: 'Cosmere Character Forge',
    category: 'tabletop',
    featured: true,
    realm: 'github.com/EElBard',
    status: 'Open Source',
    tagline: 'Guided 9-Step Roshar & Scadrial Character Builder',
    description:
      'The open-source Next.js foundation for building Cosmere RPG characters across all 10 Radiant Orders, Singer forms, and Mistborn eras — complete with a plain-English rules glossary.',
    url: 'https://github.com/EElBard/cosmere-character-forge',
    tags: ['Stormlight', 'Mistborn', 'TypeScript'],
    accent: 'cobalt',
  },
  {
    id: 'daggerheart-encounter-manager',
    title: 'Daggerheart Encounter Manager',
    category: 'tabletop',
    featured: false,
    realm: 'github.com/EElBard',
    status: 'Workshop',
    tagline: 'Adversary & Encounter Workbench for Daggerheart',
    description:
      'A tabletop GM utility in progress for assembling Daggerheart encounters, managing adversary instances, and keeping combat tables organized at the table.',
    url: 'https://github.com/EElBard/Daggerheart-Encounter-Manager',
    tags: ['Daggerheart', 'GM Tools', 'TypeScript'],
    accent: 'brass',
  },
  {
    id: 'dc20-character-builder',
    title: 'DC20 Character Builder',
    category: 'tabletop',
    featured: false,
    realm: 'github.com/EElBard',
    status: 'Prototype',
    tagline: 'Interactive Character Sheet Prototype for DC20',
    description:
      'A React + TypeScript character builder prototype exploring sheet ergonomics and form validation for the DC20 fantasy tabletop system.',
    url: 'https://github.com/EElBard/dc20-character-builder',
    tags: ['DC20', 'TTRPG', 'React'],
    accent: 'cobalt',
  },
  {
    id: 'stormlight-character-builder',
    title: 'Stormlight Character Builder (v1)',
    category: 'tabletop',
    featured: false,
    realm: 'stormlight-character-builder.vercel.app',
    status: 'Live Archive',
    tagline: 'Early Standalone Rosharan Sheet',
    description:
      'The original zero-dependency browser sheet that kicked off Investiture Forge — kept live as a lightweight tabletop archive.',
    url: 'https://stormlight-character-builder.vercel.app',
    repoUrl: 'https://github.com/EElBard/cosmere-rpg-character-builder',
    repoLabel: 'GitHub',
    tags: ['Archive', 'HTML/JS', 'Stormlight'],
    accent: 'sage',
  },
  {
    id: 'sorting-algorithms',
    title: 'Sorting Algorithms Visualizer',
    category: 'tabletop',
    featured: false,
    realm: 'github.com/EElBard',
    status: 'Open Source',
    tagline: 'Visual Step-Through of Classic Array Sorts',
    description:
      'A small interactive curiosity showing how classic sorting algorithms move elements step by step.',
    url: 'https://github.com/EElBard/sorting-algorithms-site',
    tags: ['Algorithms', 'Visualizer', 'JavaScript'],
    accent: 'brass',
  },

  // ── Las Vegas Local Business & Event Builds ─────────────────────────
  {
    id: 'the-av-jack',
    title: 'The AV Jack LLC',
    category: 'local',
    featured: true,
    realm: 'theavjack.com',
    status: 'Live Site',
    tagline: 'Las Vegas Event Production Staffing',
    description:
      'Clean production showcase for a Las Vegas live-event staffing partner covering conventions, corporate shows, exhibits, and LED walls — a nod to my live-event lighting roots.',
    url: 'https://www.theavjack.com',
    tags: ['Live Events', 'Las Vegas', 'Production'],
    accent: 'cobalt',
  },
  {
    id: 'pho-king-lv',
    title: 'Phở King Vietnamese Kitchen',
    category: 'local',
    featured: false,
    realm: 'phokinglv.vercel.app',
    status: 'Local Showcase',
    tagline: 'Neighborhood Vietnamese Restaurant in Las Vegas',
    description:
      'Fast, readable menu-first web presence crafted for a favorite local Las Vegas Vietnamese spot.',
    url: 'https://phokinglv.vercel.app',
    tags: ['Restaurant', 'Las Vegas'],
    accent: 'brass',
  },
  {
    id: 'linhs-alterations',
    title: "Linh's Alterations",
    category: 'local',
    featured: false,
    realm: 'linhs-alterations.vercel.app',
    status: 'Local Showcase',
    tagline: 'Tailoring & Garment Fitting Studio',
    description:
      'Crisp service guide for a Las Vegas tailoring shop covering suit fittings, bridal gowns, and hem work.',
    url: 'https://linhs-alterations.vercel.app',
    tags: ['Tailoring', 'Las Vegas'],
    accent: 'sage',
  },
  {
    id: 'polo-cleaners',
    title: 'Polo Cleaners',
    category: 'local',
    featured: false,
    realm: 'polocleaners.vercel.app',
    status: 'Local Showcase',
    tagline: '20+ Years of Garment Care',
    description:
      'Straightforward local business site built around quick drop-off info, hours, and garment care services.',
    url: 'https://polocleaners.vercel.app',
    tags: ['Local Business', 'Las Vegas'],
    accent: 'cobalt',
  },
  {
    id: 'lolas-kitchen',
    title: "Lola's Kitchen",
    category: 'local',
    featured: false,
    realm: 'lolas-kitchen-web.vercel.app',
    status: 'Local Showcase',
    tagline: 'Mexican & Latin Home-Style Kitchen',
    description:
      'Warm neighborhood dining showcase built for a Las Vegas 89183 family-style Mexican and Latin kitchen.',
    url: 'https://lolas-kitchen-web.vercel.app',
    tags: ['Restaurant', 'Las Vegas'],
    accent: 'brass',
  },
  {
    id: 'flowing-tide-pub',
    title: 'Flowing Tide Pub',
    category: 'local',
    featured: false,
    realm: 'flowing-tide-pub.vercel.app',
    status: 'Local Showcase',
    tagline: 'Neighborhood Pub Showcase',
    description:
      'Mobile-friendly local hospitality showcase designed for quick menu browsing and neighborhood hours.',
    url: 'https://flowing-tide-pub.vercel.app',
    tags: ['Hospitality', 'Las Vegas'],
    accent: 'sage',
  },
];

export const QUEST_TABS = [
  { id: 'featured', label: 'Featured' },
  { id: 'apps', label: 'Personal Apps' },
  { id: 'tabletop', label: 'Tabletop & Open Source' },
  { id: 'local', label: 'Vegas Local Builds' },
];
