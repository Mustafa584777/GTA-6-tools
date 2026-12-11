export interface GuideSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  table?: {
    headers: string[];
    rows: string[][];
  };
}

export interface GuideItem {
  slug: string;
  title: string;
  category: string;
  readTime: string;
  updatedAt: string;
  summary: string;
  seoTitle: string;
  seoDescription: string;
  relatedToolSlug: string;
  relatedToolLabel: string;
  relatedToolBlurb: string;
  sections: GuideSection[];
}

export const GUIDES_DATA: GuideItem[] = [
  {
    slug: 'gta-6-safe-codes-list',
    title: 'GTA 6 Safe Codes & Keypad Combinations Directory',
    category: 'Trackers & Secrets',
    readTime: '5 min read',
    updatedAt: 'December 2026',
    summary:
      'How safe cracking, keypad clues, and wall-safe combinations work across Vice Beach, Port Gellhorn, and Grassrivers.',
    seoTitle: 'GTA 6 Safe Codes List — All Keypad & Lock Combinations',
    seoDescription:
      'Complete reference for GTA 6 safe codes, environmental clue locations, and district lockboxes across Leonida.',
    relatedToolSlug: 'safe-codes-finder',
    relatedToolLabel: 'Open Safe Codes Finder',
    relatedToolBlurb:
      'Search combinations instantly by district or mission and mark opened safes directly in your browser.',
    sections: [
      {
        id: 'how-safe-codes-work',
        heading: 'How Safe Codes & Keypad Clues Work',
        paragraphs: [
          'Unlike randomized loot crates, high-value wall safes and back-office lockboxes in Leonida store fixed 4- to 6-digit pins tied to nearby environmental storytelling—receipts, calendars, license plates, or sticky notes behind counters.',
          'Checking nearby whiteboards and registers saves lockpick durability and keeps alarm timers from triggering during stealth approaches.',
        ],
        bullets: [
          'Always scan back-office desks and breakroom corkboards before forcing a lock.',
          'Some side-hustle safes share regional prefixes tied to Port Gellhorn shipping manifests.',
          'Once cracked, safes stay permanently marked as cleared on your local save.',
        ],
      },
      {
        id: 'priority-district-safes',
        heading: 'High-Value District Safe Reference',
        paragraphs: [
          'Below is a quick-reference overview of the highest-payout safe categories you will encounter across story chapters and free-roam robberies.',
        ],
        table: {
          headers: ['District', 'Location Type', 'Clue Source', 'Typical Payout'],
          rows: [
            ['Vice Beach', 'Boutique Hotel Backroom', 'Desk Ledger Date', '$12,500 – $24,000'],
            ['Port Gellhorn', 'Pawn & Marine Supply', 'Shipping Manifest', '$8,000 – $18,000'],
            ['Downtown Vice', 'High-Rise Penthouse', 'Framed Anniversary Photo', '$35,000 – $65,000'],
            ['Grassrivers', 'Airboat Outpost', 'Tackle Box Note', '$6,500 – $14,000'],
          ],
        },
      },
      {
        id: 'stealth-tips',
        heading: 'Stealth Cracking vs. Thermal Breach',
        paragraphs: [
          'Entering the exact combination avoids alerting nearby patrols and preserves maximum payout bonuses on multi-stage robberies. Keep silent footwear and suppressor attachments equipped when scouting back rooms.',
        ],
      },
    ],
  },
  {
    slug: 'gta-6-pc-requirements-and-upgrade-guide',
    title: 'GTA 6 PC Requirements & Smart Upgrade Guide',
    category: 'PC & Hardware',
    readTime: '7 min read',
    updatedAt: 'December 2026',
    summary:
      'Target GPU, VRAM, CPU thread counts, and NVMe Gen4 SSD tiers for smooth 60+ FPS performance at 1080p, 1440p, and 4K.',
    seoTitle: 'GTA 6 PC Requirements & Hardware Upgrade Guide (1080p–4K)',
    seoDescription:
      'Realistic GTA 6 PC system specs, VRAM targets, CPU bottleneck tips, and cost-effective GPU and SSD upgrades.',
    relatedToolSlug: 'pc-requirements-checker',
    relatedToolLabel: 'Check Your PC Specs',
    relatedToolBlurb:
      'Select your exact CPU, GPU, RAM, and SSD to get an instant compatibility rating and upgrade plan.',
    sections: [
      {
        id: 'baseline-specs',
        heading: 'Projected Hardware Tiers (1080p to 4K)',
        paragraphs: [
          'Dense crowd simulation, dynamic coastal reflections, and high-speed streaming across Leonida place heavy demands on both VRAM capacity (8GB minimum, 12GB+ strongly advised for High/Ultra) and fast PCIe NVMe storage.',
        ],
        table: {
          headers: ['Tier', 'Target Resolution', 'GPU Class', 'CPU / RAM'],
          rows: [
            ['Minimum (30–45 FPS)', '1080p Low/Med', 'RTX 3060 12GB / RX 6600 XT', 'Ryzen 5 5600 / 16GB DDR4'],
            ['Recommended (60 FPS)', '1440p High + DLSS/FSR', 'RTX 4060 Ti / RX 7700 XT', 'Ryzen 7 7700 / 32GB DDR5'],
            ['Ultra / RT (60–100 FPS)', '4K High + Frame Gen', 'RTX 4070 Ti Super / RTX 5070+', 'Ryzen 7 7800X3D / 32GB DDR5'],
          ],
        },
      },
      {
        id: 'bottleneck-priorities',
        heading: 'Where to Spend Your Upgrade Budget First',
        paragraphs: [
          'Avoid pairing a flagship graphics card with an older 6-core CPU if you drive at high speed through Downtown Vice. Frame-time spikes in dense traffic are almost always CPU or slow-storage bound.',
        ],
        bullets: [
          'Move away from mechanical HDDs completely—PCIe Gen4 NVMe SSDs eliminate texture pop-in.',
          '32GB system RAM prevents background browser/Discord stutter during long sessions.',
          '12GB–16GB VRAM gives headroom for Ray Traced reflections without blurry textures.',
        ],
      },
      {
        id: 'upscaling-tuning',
        heading: 'DLSS, FSR & Frame Generation Best Practices',
        paragraphs: [
          'Quality upscaling at 1440p and 4K typically recovers 28–40% frame rate with negligible visual softness while reducing GPU power draw and fan noise.',
        ],
      },
    ],
  },
  {
    slug: 'how-to-make-money-fast-in-gta-6',
    title: 'How to Make Money Fast in GTA 6: Early to Endgame Routes',
    category: 'Money & Strategy',
    readTime: '6 min read',
    updatedAt: 'December 2026',
    summary:
      'Break down the highest cash-per-hour activities, passive front investments, and low-risk setups before chasing supercars.',
    seoTitle: 'How to Make Money Fast in GTA 6 — Best Early & Endgame Routes',
    seoDescription:
      'Maximize cash per hour in GTA 6 with optimal early-game side hustles, passive business fronts, and heist payout strategies.',
    relatedToolSlug: 'money-goal-planner',
    relatedToolLabel: 'Open Money Goal Planner',
    relatedToolBlurb:
      'Plug in your current cash and target supercar or penthouse to map exact grind sessions.',
    sections: [
      {
        id: 'early-game-cash',
        heading: 'First 10 Hours: High-Return Early Hustles',
        paragraphs: [
          'Do not dump your opening story payouts into cosmetic paint jobs or non-armored sports coupes. Prioritize suppressed sidearms, a fast mid-tier escape bike or coupe, and map-revealed wall safes.',
        ],
        bullets: [
          'Clear convenience & pawn safes during free roam between story missions.',
          'Deliver exotic boost targets without collision damage to keep the 100% condition bonus.',
          'Bank liquid cash frequently to avoid hefty hospital or impound deductions.',
        ],
      },
      {
        id: 'income-comparison',
        heading: 'Hourly Payout Comparison by Activity',
        paragraphs: [
          'Comparing active vs. passive cash flow helps you stack passive business safes while running active contracts.',
        ],
        table: {
          headers: ['Activity Type', 'Setup Time', 'Avg Payout / Hour', 'Solo Friendly'],
          rows: [
            ['Safe Cracking & Store Runs', 'None', '$45,000 – $75,000', 'Yes'],
            ['Exotic Vehicle Exports', '5–10 min', '$95,000 – $140,000', 'Yes'],
            ['Nightclub & Marina Fronts', 'Passive Tick', '$50,000 / in-game day', 'Yes'],
            ['Multi-Stage Crew Heists', '35–50 min', '$260,000 – $420,000', '2–4 Players'],
          ],
        },
      },
      {
        id: 'compound-reinvestment',
        heading: 'Reinvesting Into Passive Income',
        paragraphs: [
          'Once you unlock commercial fronts in Vice Beach or Port Gellhorn, upgrade staff efficiency and security before buying luxury penthouses. Passive revenue compounds every hour you spend exploring.',
        ],
      },
    ],
  },
  {
    slug: 'gta-6-100-percent-completion-guide',
    title: 'GTA 6 100% Completion & Missables Roadmap',
    category: 'Completion & Trophies',
    readTime: '6 min read',
    updatedAt: 'December 2026',
    summary:
      'Understand what counts toward true 100% completion, how to protect missable trophies with backup saves, and efficient regional sweeps.',
    seoTitle: 'GTA 6 100% Completion Guide & Missable Trophy Checklist',
    seoDescription:
      'Step-by-step GTA 6 100% completion guide covering story missions, strangers, hobbies, collectibles, and save slot protection.',
    relatedToolSlug: '100-percent-completion-tracker',
    relatedToolLabel: 'Launch 100% Completion Tracker',
    relatedToolBlurb:
      'Track your exact completion percentage across every category and export a shareable PNG summary card.',
    sections: [
      {
        id: 'completion-breakdown',
        heading: 'What Counts Toward 100% Completion',
        paragraphs: [
          'Just like previous Rockstar epics, 100% completion requires completing main story missions alongside a curated subset of world activities—usually leaving a small buffer on total stunt jumps or random encounters.',
        ],
        table: {
          headers: ['Category', 'Weight', 'Notes'],
          rows: [
            ['Main Story Missions', '50%', 'All primary chapters & finales'],
            ['Strangers & Side Arcs', '15%', 'Character-specific regional encounters'],
            ['Hobbies & Pastimes', '15%', 'Street races, shooting range, triathlons, water trials'],
            ['Collectibles & Jumps', '15%', 'Stunt jumps, hidden packages, wildlife logs'],
            ['Random World Events', '5%', 'Dynamic encounters across Leonida'],
          ],
        },
      },
      {
        id: 'save-slot-strategy',
        heading: 'Protecting Missable Trophies With Save Slots',
        paragraphs: [
          'Maintain at least three dedicated manual save slots before major heist forks or chapter transitions so you never have to restart a 60-hour playthrough for one missed optional objective.',
        ],
        bullets: [
          'Slot 1: Active Rolling Progression',
          'Slot 2: Pre-Chapter Milestone Backup',
          'Slot 3: Pre-Finale Point-of-No-Return Archive',
        ],
      },
    ],
  },
  {
    slug: 'gta-6-download-size-and-storage-prep',
    title: 'GTA 6 Download Size, Pre-Load & SSD Storage Prep',
    category: 'Storage & Pre-Load',
    readTime: '4 min read',
    updatedAt: 'December 2026',
    summary:
      'How much free NVMe space to reserve on PS5, Xbox Series X|S, and PC—including compressed pre-load unpacking overhead.',
    seoTitle: 'GTA 6 Download Size & Console/PC Storage Prep Guide',
    seoDescription:
      'Prepare your PS5, Xbox, or PC SSD for GTA 6 launch day. Understand install footprint, unpacking buffer space, and pre-load timing.',
    relatedToolSlug: 'download-storage-calculator',
    relatedToolLabel: 'Calculate Download Time',
    relatedToolBlurb:
      'Enter your internet speed in Mbps to see exact download duration and total SSD headroom needed.',
    sections: [
      {
        id: 'expected-footprint',
        heading: 'Why You Need More Free Space Than the Download Size',
        paragraphs: [
          'Encrypted pre-load archives on PC and consoles frequently require temporary staging space during launch-day decryption. A 160 GB download can temporarily demand 240–300 GB of free contiguous SSD space while unpacking.',
        ],
        table: {
          headers: ['Platform', 'Estimated Base Install', 'Recommended Free Buffer'],
          rows: [
            ['PlayStation 5', '155 – 185 GB', '240 GB free on internal or M.2 NVMe'],
            ['Xbox Series X|S', '150 – 180 GB', '230 GB free on internal or Expansion Card'],
            ['PC (High-Res Textures)', '175 – 220 GB', '320+ GB free on PCIe Gen4 NVMe'],
          ],
        },
      },
      {
        id: 'preload-checklist',
        heading: 'Pre-Load Day Preparation Checklist',
        paragraphs: [
          'Switch from Wi-Fi to wired Cat6 Ethernet before pre-load opens, disable background automatic cloud sync throttles, and verify your SSD stays below 85% total capacity so write speeds do not plummet.',
        ],
      },
    ],
  },
  {
    slug: 'gta-6-rp-character-creation-guide',
    title: 'GTA 6 RP Character Creation & Backstory Guide',
    category: 'Roleplay & Lore',
    readTime: '5 min read',
    updatedAt: 'December 2026',
    summary:
      'Craft memorable, grounded Leonida roleplay characters with realistic flaws, regional accents, and natural faction hooks.',
    seoTitle: 'GTA 6 RP Character Creation & Backstory Writing Guide',
    seoDescription:
      'Learn how to build compelling GTA 6 roleplay characters with realistic flaws, Vice City business fronts, and faction hooks.',
    relatedToolSlug: 'rp-backstory-generator',
    relatedToolLabel: 'Build RP Backstory Now',
    relatedToolBlurb:
      'Generate a complete Leonida roleplay character bio, flaw, motivation, and starting vehicle in seconds.',
    sections: [
      {
        id: 'grounded-characters',
        heading: 'Avoid the "Unstoppable Mastermind" Trap',
        paragraphs: [
          'The best roleplay stories come from characters who need other players—mechanics who owe dock fees, nightclub promoters chasing permits, or getaway drivers with a suspended coastal license.',
        ],
        bullets: [
          'Anchor your backstory to one specific Leonida district like Port Gellhorn or Vice Beach.',
          'Give your character one clear financial debt or personal flaw that drives daily decisions.',
          'Leave room in your bio for rivals and allies to emerge organically in-city.',
        ],
      },
      {
        id: 'archetype-matrix',
        heading: 'Popular Leonida RP Archetype Hooks',
        paragraphs: [
          'Use these quick combinations when pitching a whitelist server application or launching a new crew.',
        ],
        table: {
          headers: ['Archetype', 'Home District', 'Natural Cover Job', 'Core Conflict'],
          rows: [
            ['Coastal Smuggler', 'Leonida Keys', 'Charter Boat Skipper', 'Coast Guard patrol debt'],
            ['Neon Promoter', 'Ocean Drive', 'Boutique Lounge Host', 'Silent partner pressure'],
            ['Garage Tuner', 'Port Gellhorn', 'Late-Night Tow & Paint', 'Stolen VIN parts trail'],
            ['Data Broker', 'Downtown Vice', 'IT Security Consultant', 'Corrupted ledger client'],
          ],
        },
      },
    ],
  },
];

export function getGuideBySlug(slug: string): GuideItem | undefined {
  return GUIDES_DATA.find((g) => g.slug === slug);
}
