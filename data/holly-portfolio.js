/**
 * Holly Randel — Portfolio Data Module (bard.quest/holly)
 *
 * HOW TO UPDATE HOLLY'S PORTFOLIO:
 * 1. Add real photos to `/assets/holly/` (e.g. `storytime-spring.jpg`).
 * 2. Update any entry below with `image: '/assets/holly/your-photo.jpg'`,
 *    a specific `date`, `audience`, `description`, `highlights`, and optional `link`.
 * 3. Change `status` from "Curating" to "Featured" (or a year like "2026").
 */

export const HOLLY_PROFILE = {
  name: 'Holly Randel',
  role: "Children's Services Librarian & Community Program Designer",
  location: 'Las Vegas, Nevada',
  intro:
    'I design joyful youth programs, interactive storytimes, and welcoming community spaces at the public library — blending early literacy, hands-on craft, and thoughtful event curation.',
  pillars: [
    {
      folio: '01',
      title: 'Youth & Early Literacy',
      summary:
        'Storytimes, reading initiatives, and tactile discovery activities tailored to young learners and their families — sparking curiosity before kids ever pick up a chapter book.',
    },
    {
      folio: '02',
      title: 'Community Programming',
      summary:
        'End-to-end planning, scheduling, and hosting of public library programs that turn neighborhood branches into lively, accessible third places across Las Vegas.',
    },
    {
      folio: '03',
      title: 'Hands-On Craft & Displays',
      summary:
        'Seasonal book displays, passive youth craft stations, visual flyers, and take-home kits designed to make every walk through the children’s wing feel special.',
    },
  ],
};

export const HOLLY_CATEGORIES = [
  { id: 'all', label: 'All Collections' },
  { id: 'programs', label: 'Library Programs' },
  { id: 'events', label: 'Events & Displays' },
  { id: 'creative', label: 'Creative Craft' },
];

export const HOLLY_SHOWCASE = [
  {
    id: 'storytime-early-literacy',
    category: 'programs',
    folio: 'Collection I',
    status: 'Ready for Showcase',
    title: 'Storytime & Early Literacy Series',
    audience: 'Toddlers, Preschoolers & Caregivers',
    summary:
      'Curated storytime arcs combining picture books, songs, movement, and simple take-home literacy tips for families. Reserved for Holly’s favorite themed lesson plans, booklists, and session photos.',
    highlights: [
      'Themed picture-book selections & read-aloud pacing',
      'Interactive songs, flannel boards & movement cues',
      'Caregiver early-literacy takeaways',
    ],
    image: null,
    link: null,
  },
  {
    id: 'seasonal-reading-challenges',
    category: 'programs',
    folio: 'Collection II',
    status: 'Ready for Showcase',
    title: 'Seasonal Reading & Youth Discovery',
    audience: 'Elementary & Tween Readers',
    summary:
      'Summer reading tie-ins, scavenger hunts, and playful reading milestones that keep young readers returning to the shelves all year long.',
    highlights: [
      'Interactive reading logs & shelf discovery games',
      'Age-tiered book recommendations',
      'Family celebration kickoffs & milestone rewards',
    ],
    image: null,
    link: null,
  },
  {
    id: 'community-events-workshops',
    category: 'events',
    folio: 'Collection III',
    status: 'Ready for Showcase',
    title: 'Community Events & Branch Workshops',
    audience: 'Las Vegas Families & Local Partners',
    summary:
      'Multi-generational branch gatherings, guest workshops, and seasonal celebrations — coordinated from venue flow and partner outreach to day-of hosting.',
    highlights: [
      'Event run-of-show, scheduling & space setup',
      'Local partner & performer coordination',
      'Accessible, drop-in family activity stations',
    ],
    image: null,
    link: null,
  },
  {
    id: 'visual-displays-passive-craft',
    category: 'events',
    folio: 'Collection IV',
    status: 'Ready for Showcase',
    title: 'Thematic Displays & Passive Stations',
    audience: 'Children’s Wing Visitors',
    summary:
      'Eye-catching seasonal endcaps, book-spotlight walls, and self-guided coloring or craft corners that invite kids to explore whenever they visit the branch.',
    highlights: [
      'Seasonal & cultural heritage book curation',
      'Handcrafted display elements & signage',
      'Zero-barrier passive activities for drop-in visits',
    ],
    image: null,
    link: null,
  },
  {
    id: 'maker-craft-kits',
    category: 'creative',
    folio: 'Collection V',
    status: 'Ready for Showcase',
    title: 'Hands-On Crafts & Take-Home Kits',
    audience: 'Kids, Tweens & Creative Sessions',
    summary:
      'Tactile paper crafts, botanical projects, and seasonal DIY kits engineered to be delight-first, budget-conscious, and approachable for every skill level.',
    highlights: [
      'Clear visual step-by-step craft guides',
      'Sensory-friendly & adaptable materials',
      'Seasonal ornaments, puppets & bookish crafts',
    ],
    image: null,
    link: null,
  },
  {
    id: 'personal-creative-notes',
    category: 'creative',
    folio: 'Collection VI',
    status: 'Ready for Showcase',
    title: 'Personal Creative Work & Curations',
    audience: 'Beyond the Library Desk',
    summary:
      'A personal corner for Holly’s outside-of-work creative projects, seasonal making, favorite book recommendations, and inspiration boards.',
    highlights: [
      'Handcrafted projects & visual moodboards',
      'Favorite reads & seasonal recommendations',
      'Collaborative Bard household creative projects',
    ],
    image: null,
    link: null,
  },
];
