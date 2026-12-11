export type ToolTabCategory =
  | 'Trackers & Codes'
  | 'PC & Performance'
  | 'RP & Generators'
  | 'Creators & Money';

export interface ToolItem {
  slug: string;
  title: string;
  shortTitle: string;
  tabCategory: ToolTabCategory;
  subCategory: string;
  description: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  iconName: string;
  savesLocally: boolean;
  estimatedTime: string;
  relatedGuideSlug?: string;
}

export const TOOL_TABS: ('All Tools' | ToolTabCategory)[] = [
  'All Tools',
  'Trackers & Codes',
  'PC & Performance',
  'RP & Generators',
  'Creators & Money',
];

export const TOOLS_DATA: ToolItem[] = [
  // Trackers & Codes (1-4)
  {
    slug: '100-percent-completion-tracker',
    title: '100% Completion Checklist & Card',
    shortTitle: '100% Completion Tracker',
    tabCategory: 'Trackers & Codes',
    subCategory: 'Trackers & Codes',
    description:
      'Interactive story, strangers, hobbies, and collectibles checklist with browser auto-save and downloadable PNG progress card.',
    seoTitle: 'GTA 6 100% Completion Tracker & Exportable Progress Card',
    seoDescription:
      'Track every story mission, stranger encounter, stunt jump, and collectible toward 100% completion in GTA 6. Auto-saves locally and exports a PNG progress card.',
    keywords: ['100% completion', 'checklist', 'progress tracker', 'leonida'],
    iconName: 'CheckSquare',
    savesLocally: true,
    estimatedTime: '2 min setup',
    relatedGuideSlug: 'gta-6-100-percent-completion-guide',
  },
  {
    slug: 'safe-codes-finder',
    title: 'Safe Codes & Lock Combinations Finder',
    shortTitle: 'Safe Codes Finder',
    tabCategory: 'Trackers & Codes',
    subCategory: 'Trackers & Codes',
    description:
      'Searchable directory of safe codes, keypad combinations, and lockbox pins organized by Leonida district and mission.',
    seoTitle: 'GTA 6 Safe Codes Finder — Lock Combinations by Location',
    seoDescription:
      'Find every safe code and keypad combination across Vice Beach, Port Gellhorn, and Downtown Vice. Search by location, copy instantly, and track opened safes.',
    keywords: ['safe codes', 'lock combinations', 'keypad pins', 'vault'],
    iconName: 'KeyRound',
    savesLocally: true,
    estimatedTime: 'Instant lookup',
    relatedGuideSlug: 'gta-6-safe-codes-list',
  },
  {
    slug: 'trophy-platinum-roadmap',
    title: 'Trophy & Platinum Achievement Roadmap',
    shortTitle: 'Trophy & Platinum Roadmap',
    tabCategory: 'Trackers & Codes',
    subCategory: 'Trackers & Codes',
    description:
      'PS5 Platinum and Xbox Gamerscore achievement tracker featuring missable trophy warnings and stage-by-stage filters.',
    seoTitle: 'GTA 6 Trophy & Platinum Achievement Roadmap Tracker',
    seoDescription:
      'Plan your PS5 Platinum and Xbox achievement run with missable trophy alerts, hidden story tasks, and local progress tracking.',
    keywords: ['platinum', 'trophies', 'achievements', 'missable'],
    iconName: 'Trophy',
    savesLocally: true,
    estimatedTime: '60-90 hr run',
    relatedGuideSlug: 'gta-6-100-percent-completion-guide',
  },
  {
    slug: 'collectibles-checklist',
    title: 'Leonida Collectibles & Stunt Jumps Tracker',
    shortTitle: 'Collectibles Checklist',
    tabCategory: 'Trackers & Codes',
    subCategory: 'Trackers & Codes',
    description:
      'Track stunt jumps, hidden packages, wildlife photo logs, and scenic Vice City spots by region with completion meters.',
    seoTitle: 'GTA 6 Collectibles Checklist — Stunt Jumps, Wildlife & Packages',
    seoDescription:
      'Check off every stunt jump, hidden package, and wildlife photo across Leonida. Filter by district and auto-save directly in your browser.',
    keywords: ['collectibles', 'stunt jumps', 'hidden packages', 'wildlife'],
    iconName: 'MapPin',
    savesLocally: true,
    estimatedTime: 'Region filter',
    relatedGuideSlug: 'gta-6-100-percent-completion-guide',
  },

  // PC & Performance (5-8)
  {
    slug: 'pc-requirements-checker',
    title: 'PC Requirements & Upgrade Checker',
    shortTitle: 'PC Requirements Checker',
    tabCategory: 'PC & Performance',
    subCategory: 'PC & Performance',
    description:
      'Select your CPU, GPU, RAM, and SSD to get an instant readiness score, bottleneck check, and targeted upgrade advice.',
    seoTitle: 'GTA 6 PC Requirements Checker & Upgrade Analyzer',
    seoDescription:
      'Check if your PC can run GTA 6 at Minimum, Recommended, or Ultra specs. Compare your CPU, GPU, RAM, and NVMe SSD with upgrade advice.',
    keywords: ['pc requirements', 'can i run it', 'specs checker', 'gpu upgrade'],
    iconName: 'Cpu',
    savesLocally: false,
    estimatedTime: '30 sec check',
    relatedGuideSlug: 'gta-6-pc-requirements-and-upgrade-guide',
  },
  {
    slug: 'fps-estimator',
    title: '1080p / 1440p / 4K FPS Estimator',
    shortTitle: 'FPS Estimator',
    tabCategory: 'PC & Performance',
    subCategory: 'PC & Performance',
    description:
      'Estimate average frame rates, 1% lows, VRAM footprint, and CPU/GPU bottlenecks across DLSS, FSR, and Ray Tracing presets.',
    seoTitle: 'GTA 6 FPS Estimator — 1080p, 1440p & 4K Frame Rate Calculator',
    seoDescription:
      'Calculate projected GTA 6 FPS, 1% lows, and VRAM usage for your graphics card and CPU across Ultra, High, DLSS, and Frame Generation settings.',
    keywords: ['fps calculator', 'dlss', 'ray tracing', 'vram', 'bottleneck'],
    iconName: 'Gauge',
    savesLocally: false,
    estimatedTime: 'Instant calc',
    relatedGuideSlug: 'gta-6-pc-requirements-and-upgrade-guide',
  },
  {
    slug: 'download-storage-calculator',
    title: 'Download Time & SSD Storage Calculator',
    shortTitle: 'Download & Storage Calc',
    tabCategory: 'PC & Performance',
    subCategory: 'PC & Performance',
    description:
      'Calculate exact pre-load download time from your Mbps speed plus SSD unpacking overhead and total free space needed.',
    seoTitle: 'GTA 6 Download Time & SSD Storage Space Calculator',
    seoDescription:
      'Estimate how long GTA 6 will take to download on your internet speed and check total NVMe SSD space required for compressed unpacking.',
    keywords: ['download size', 'ssd space', 'download calculator', 'nvme'],
    iconName: 'HardDrive',
    savesLocally: false,
    estimatedTime: '10 sec calc',
    relatedGuideSlug: 'gta-6-download-size-and-storage-prep',
  },
  {
    slug: 'controller-sensitivity-converter',
    title: 'Controller Sensitivity & Deadzone Converter',
    shortTitle: 'Sensitivity Converter',
    tabCategory: 'PC & Performance',
    subCategory: 'PC & Performance',
    description:
      'Convert aim sensitivity, ADS scaling, response curves, and stick deadzones from GTA V, COD, Apex, or Fortnite.',
    seoTitle: 'GTA 6 Controller Sensitivity & Deadzone Converter',
    seoDescription:
      'Convert your controller aim sensitivity, ADS multiplier, and deadzone settings from Call of Duty, GTA V, Apex, and Fortnite.',
    keywords: ['controller sensitivity', 'deadzone', 'aim settings', 'ps5 dualsense'],
    iconName: 'Gamepad2',
    savesLocally: true,
    estimatedTime: '1 min tune',
  },

  // RP & Generators (9-13)
  {
    slug: 'gang-name-generator',
    title: 'Syndicate & Crew Name + [TAG] Generator',
    shortTitle: 'Gang Name Generator',
    tabCategory: 'RP & Generators',
    subCategory: 'RP & Generators',
    description:
      'Generate Vice City street crew, cartel, biker MC, and coastal smuggler names complete with 4-letter [TAG] and 1-click copy.',
    seoTitle: 'GTA 6 Crew & Gang Name Generator with 4-Letter [TAG]',
    seoDescription:
      'Generate authentic Leonida gang, syndicate, cartel, and MC crew names with matching 4-character tags for GTA 6 Online and RP.',
    keywords: ['gang names', 'crew tag', 'rp syndicate', 'mc name'],
    iconName: 'Users',
    savesLocally: true,
    estimatedTime: 'Instant batch',
  },
  {
    slug: 'character-name-generator',
    title: 'Leonida RP Character Name Generator',
    shortTitle: 'Character Name Generator',
    tabCategory: 'RP & Generators',
    subCategory: 'RP & Generators',
    description:
      'Create grounded Vice City and Leonida roleplay character names, street aliases, and short origin hooks.',
    seoTitle: 'GTA 6 RP Character Name & Alias Generator',
    seoDescription:
      'Generate realistic Vice City and Leonida RP character names, street nicknames, and background hooks with one-click shortlist saving.',
    keywords: ['character names', 'rp alias', 'vice city names', 'roleplay'],
    iconName: 'UserPlus',
    savesLocally: true,
    estimatedTime: 'Instant batch',
    relatedGuideSlug: 'gta-6-rp-character-creation-guide',
  },
  {
    slug: 'rp-backstory-generator',
    title: 'RP Character Backstory & Bio Builder',
    shortTitle: 'RP Backstory Generator',
    tabCategory: 'RP & Generators',
    subCategory: 'RP & Generators',
    description:
      'Build a complete roleplay character dossier including upbringing, fatal flaw, core motivation, and starting Leonida district.',
    seoTitle: 'GTA 6 RP Backstory & Character Bio Generator',
    seoDescription:
      'Create rich multi-paragraph roleplay character backstories, traits, motivations, and district ties for GTA 6 RP servers.',
    keywords: ['rp backstory', 'character bio', 'fivem', 'roleplay lore'],
    iconName: 'FileText',
    savesLocally: true,
    estimatedTime: '1 min build',
    relatedGuideSlug: 'gta-6-rp-character-creation-guide',
  },
  {
    slug: 'business-name-generator',
    title: 'Nightclub, Auto Shop & Empire Name Maker',
    shortTitle: 'Business Name Generator',
    tabCategory: 'RP & Generators',
    subCategory: 'RP & Generators',
    description:
      'Name nightclubs, exotic garages, boat charters, and front companies tailored to Vice Beach and Port Gellhorn.',
    seoTitle: 'GTA 6 Business, Nightclub & Front Empire Name Generator',
    seoDescription:
      'Generate memorable names and taglines for GTA 6 nightclubs, exotic auto shops, boat rentals, and money-laundering fronts.',
    keywords: ['nightclub name', 'auto shop name', 'business rp', 'empire'],
    iconName: 'Building2',
    savesLocally: true,
    estimatedTime: 'Instant batch',
  },
  {
    slug: 'heist-crew-role-picker',
    title: 'Heist Crew Role Picker & Fair Rotator',
    shortTitle: 'Heist Crew Role Picker',
    tabCategory: 'RP & Generators',
    subCategory: 'RP & Generators',
    description:
      'Fairly assign 2 to 8 squad members to Driver, Hacker, Lookout, Pilot, or Vault Tech with anti-repeat rotation.',
    seoTitle: 'GTA 6 Heist Crew Role Picker — Fair Squad Assignment',
    seoDescription:
      'Randomize and rotate heist roles fairly for 2 to 8 players across Vault Breach, Yacht Exfil, and Armored Convoy setups.',
    keywords: ['heist roles', 'squad picker', 'crew randomizer', 'co-op'],
    iconName: 'Shuffle',
    savesLocally: true,
    estimatedTime: '15 sec spin',
  },

  // Creators & Money (14-20)
  {
    slug: 'license-plate-generator',
    title: 'Custom Leonida License Plate Maker',
    shortTitle: 'License Plate Generator',
    tabCategory: 'Creators & Money',
    subCategory: 'Creators & Visuals',
    description:
      'Canvas-based custom Leonida and Vice City license plate editor with sunset themes, custom text, and crisp PNG download.',
    seoTitle: 'GTA 6 Leonida License Plate Generator — Download Custom PNG',
    seoDescription:
      'Design and download high-resolution custom Leonida and Vice City license plates with neon sunset, classic sunshine, and midnight carbon styles.',
    keywords: ['license plate', 'leonida plate', 'custom plate png', 'vice city'],
    iconName: 'RectangleHorizontal',
    savesLocally: false,
    estimatedTime: '30 sec export',
  },
  {
    slug: 'thumbnail-banner-maker',
    title: 'YouTube & Shorts Neon Thumbnail Maker',
    shortTitle: 'Thumbnail Banner Maker',
    tabCategory: 'Creators & Money',
    subCategory: 'Creators & Visuals',
    description:
      'Create 16:9 YouTube or 9:16 Shorts GTA 6 thumbnails with neon typography, corner tags, and instant PNG export.',
    seoTitle: 'GTA 6 YouTube & Shorts Thumbnail Banner Maker',
    seoDescription:
      'Build crisp 1280x720 YouTube and 1080x1920 Shorts thumbnails with Vice City neon gradients, custom badges, and instant PNG export.',
    keywords: ['thumbnail maker', 'youtube banner', 'shorts creator', 'png export'],
    iconName: 'Image',
    savesLocally: false,
    estimatedTime: '1 min export',
  },
  {
    slug: 'meme-generator',
    title: 'Vice City Meme & Caption Maker',
    shortTitle: 'Meme Generator',
    tabCategory: 'Creators & Money',
    subCategory: 'Creators & Visuals',
    description:
      'Classic top/bottom caption editor with curated Leonida canvas scenes or your own image upload plus instant PNG download.',
    seoTitle: 'GTA 6 Meme Generator — Custom Captions & Vice City Templates',
    seoDescription:
      'Create GTA 6 memes with crisp outlined captions, curated Leonida scenes, or custom image uploads directly in your browser.',
    keywords: ['meme generator', 'caption maker', 'gta 6 memes', 'png'],
    iconName: 'SmilePlus',
    savesLocally: false,
    estimatedTime: '30 sec export',
  },
  {
    slug: 'which-character-are-you-quiz',
    title: 'Which Leonida Archetype Are You? Quiz',
    shortTitle: 'Character Quiz',
    tabCategory: 'Creators & Money',
    subCategory: 'Creators & Visuals',
    description:
      '9-question interactive personality quiz that matches your playstyle to a Leonida archetype with a shareable breakdown.',
    seoTitle: 'Which GTA 6 Character Archetype Are You? 9-Question Quiz',
    seoDescription:
      'Take the 9-question Leonida personality quiz to discover your GTA 6 playstyle archetype, strengths, and ideal crew role.',
    keywords: ['personality quiz', 'character quiz', 'leonida archetype'],
    iconName: 'Compass',
    savesLocally: false,
    estimatedTime: '2 min quiz',
  },
  {
    slug: 'money-goal-planner',
    title: 'Empire & Supercar Money Goal Planner',
    shortTitle: 'Money Goal Planner',
    tabCategory: 'Creators & Money',
    subCategory: 'Money & Planning',
    description:
      'Calculate exact grind hours, sessions, and target dates needed to afford supercars, penthouses, yachts, and nightclubs.',
    seoTitle: 'GTA 6 Money Goal Planner — Grind Sessions & Payout Calculator',
    seoDescription:
      'Plan how many heist sessions and play days you need to buy supercars, penthouses, and businesses in GTA 6.',
    keywords: ['money calculator', 'grind planner', 'fast money', 'payouts'],
    iconName: 'DollarSign',
    savesLocally: true,
    estimatedTime: '1 min plan',
    relatedGuideSlug: 'how-to-make-money-fast-in-gta-6',
  },
  {
    slug: 'vehicle-comparison',
    title: 'Side-by-Side Vehicle Stats Comparison',
    shortTitle: 'Vehicle Comparison',
    tabCategory: 'Creators & Money',
    subCategory: 'Money & Planning',
    description:
      'Compare top speed, acceleration, braking, handling, armor, and price across iconic Vice City sports, muscle, and hypercars.',
    seoTitle: 'GTA 6 Vehicle Comparison Tool — Speed, Handling & Price',
    seoDescription:
      'Compare Vice City supercars, muscle cars, boats, and motorcycles side-by-side on top speed, handling, braking, and value.',
    keywords: ['vehicle comparison', 'fastest cars', 'car stats', 'vice city cars'],
    iconName: 'Car',
    savesLocally: false,
    estimatedTime: 'Instant compare',
  },
  {
    slug: 'save-slot-manager',
    title: '15-Slot Story & Backup Save Planner',
    shortTitle: 'Save Slot Manager',
    tabCategory: 'Creators & Money',
    subCategory: 'Money & Planning',
    description:
      'Organize, label, and protect all 15 console or PC save slots across chapters and point-of-no-return missions.',
    seoTitle: 'GTA 6 Save Slot Manager — Organize 15 Story & Backup Slots',
    seoDescription:
      'Plan and label your 15 GTA 6 story save slots to prevent overwriting missable trophy backups and 100% completion runs.',
    keywords: ['save slots', 'backup manager', 'missable missions', 'chapters'],
    iconName: 'Save',
    savesLocally: true,
    estimatedTime: 'Local auto-save',
  },
];

export function getToolBySlug(slug: string): ToolItem | undefined {
  return TOOLS_DATA.find((t) => t.slug === slug);
}
