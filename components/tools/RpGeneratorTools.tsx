'use client';

import React, { useState } from 'react';
import { Copy, Check, RefreshCw, Plus, Trash2, Shuffle, Bookmark, Download } from 'lucide-react';
import { useLocalStorageState } from '@/lib/use-local-storage';

// ============================================================================
// 9. GANG & CREW NAME + [TAG] GENERATOR
// ============================================================================
const CREW_POOLS: Record<string, { prefixes: string[]; nouns: string[]; mottos: string[] }> = {
  'Street Crew': {
    prefixes: ['Ocean Drive', 'Neon', 'Midnight', 'Bayside', 'South Beach', 'Catalina', 'Palmetto'],
    nouns: ['Runners', 'Syndicate', 'Drifters', 'Kings', 'Crew', 'Phantoms', 'Hustlers'],
    mottos: ['Own the strip after midnight.', 'Fast exit, clean cut.', 'No plates, no witnesses.'],
  },
  Cartel: {
    prefixes: ['Santa Cruz', 'Coral', 'Golden', 'Solis', 'Tropic', 'Sinaloa', 'Mariposa'],
    nouns: ['Cartel', 'Familia', 'Union', 'Network', 'Brotherhood', 'Harbor', 'Consortium'],
    mottos: ['Respect is paid on time.', 'Every dock answers to one ledger.', 'Quiet routes move heavy weight.'],
  },
  'Biker MC': {
    prefixes: ['Iron', 'Swamp', 'Everglades', 'Highway 27', 'Chrome', 'Asphalt', 'Redline'],
    nouns: ['Reapers MC', 'Outlaws MC', 'Vultures MC', 'Nomads MC', 'Wolves MC', 'Saints MC'],
    mottos: ['Two wheels, zero surrender.', 'Ride together, burn the road.', 'Patches earned on blacktop.'],
  },
  'Cyber Heist': {
    prefixes: ['Zero-Day', 'Cipher', 'Proxy', 'Volt', 'Ghost', 'Static', 'Obsidian'],
    nouns: ['Collective', 'Cell', 'Operators', 'Protocol', 'Unit', 'Vault', 'Division'],
    mottos: ['Cameras blink when we pass.', 'Silent breach, clean wire.', 'Every firewall has a side door.'],
  },
  'Coastal Smugglers': {
    prefixes: ['Tidewater', 'Reef', 'Keystone', 'Pelican', 'Saltwater', 'Deepwater', 'Mangrove'],
    nouns: ['Corsairs', 'Skippers', 'Fleet', 'Raiders', 'Mariners', 'Cargo', 'Navigators'],
    mottos: ['High tide hides deep cargo.', 'Offshore miles, zero jurisdiction.', 'Faster than Coast Guard radar.'],
  },
};

function makeCrewTag(name: string): string {
  const words = name.replace(/[^A-Za-z0-9 ]/g, '').trim().split(/\s+/);
  if (words.length >= 2) {
    return (words[0].slice(0, 2) + words[1].slice(0, 2)).toUpperCase();
  }
  return name.slice(0, 4).toUpperCase();
}

function buildCrewBatch(selectedStyle: string, deterministic = false) {
  const pool = CREW_POOLS[selectedStyle];
  const items: { name: string; tag: string; motto: string }[] = [];
  for (let i = 0; i < 6; i++) {
    const p = pool.prefixes[deterministic ? i % pool.prefixes.length : Math.floor(Math.random() * pool.prefixes.length)];
    const n = pool.nouns[deterministic ? i % pool.nouns.length : Math.floor(Math.random() * pool.nouns.length)];
    const m = pool.mottos[deterministic ? i % pool.mottos.length : Math.floor(Math.random() * pool.mottos.length)];
    const fullName = `${p} ${n}`;
    items.push({ name: fullName, tag: makeCrewTag(fullName), motto: m });
  }
  return items;
}

const EMPTY_SAVED_CREWS: { name: string; tag: string }[] = [];

export function GangNameGeneratorTool() {
  const styles = Object.keys(CREW_POOLS);
  const [style, setStyle] = useState(styles[0]);
  const [results, setResults] = useState<{ name: string; tag: string; motto: string }[]>(() =>
    buildCrewBatch(styles[0], true)
  );
  const [saved, setSaved] = useLocalStorageState<{ name: string; tag: string }[]>(
    'leonida-saved-crews',
    EMPTY_SAVED_CREWS
  );
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const generateBatch = (selectedStyle: string) => {
    setResults(buildCrewBatch(selectedStyle, false));
  };

  const toggleSave = (item: { name: string; tag: string }) => {
    setSaved((prev) =>
      prev.some((s) => s.name === item.name)
        ? prev.filter((s) => s.name !== item.name)
        : [...prev, item]
    );
  };

  const copyText = (key: string, text: string) => {
    navigator.clipboard?.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1400);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-zinc-200 dark:border-[#27272A] bg-white dark:bg-[#18181B] p-5">
        <div className="flex flex-wrap gap-2">
          {styles.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => {
                setStyle(s);
                generateBatch(s);
              }}
              className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors ${
                style === s
                  ? 'bg-gradient-to-r from-pink-500 to-cyan-500 text-white'
                  : 'border border-zinc-300 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => generateBatch(style)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold text-white bg-zinc-900 dark:bg-zinc-800 hover:bg-pink-500 transition-colors"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Generate 6 Names</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {results.map((item, idx) => {
          const isSaved = saved.some((s) => s.name === item.name);
          const key = `${item.name}-${idx}`;
          return (
            <div
              key={key}
              className="rounded-xl border border-zinc-200 dark:border-[#27272A] bg-white dark:bg-[#18181B] p-5 flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-tabular text-xs font-semibold text-cyan-500">[{item.tag}]</span>
                  <button
                    type="button"
                    onClick={() => toggleSave({ name: item.name, tag: item.tag })}
                    className={`text-xs inline-flex items-center gap-1 ${
                      isSaved ? 'text-pink-500 font-medium' : 'text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200'
                    }`}
                  >
                    <Bookmark className="w-3.5 h-3.5" />
                    <span>{isSaved ? 'Saved' : 'Save'}</span>
                  </button>
                </div>
                <h3 className="text-lg font-bold text-zinc-950 dark:text-white mt-1">{item.name}</h3>
                <p className="text-xs text-zinc-500 mt-1">{item.motto}</p>
              </div>
              <button
                type="button"
                onClick={() => copyText(key, `${item.name} [${item.tag}]`)}
                className="inline-flex items-center justify-center gap-1.5 h-9 rounded-lg border border-zinc-200 dark:border-zinc-700 text-xs font-medium hover:border-cyan-500 transition-colors"
              >
                {copiedKey === key ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedKey === key ? 'Copied' : `Copy "${item.name} [${item.tag}]"`}</span>
              </button>
            </div>
          );
        })}
      </div>

      {saved.length > 0 && (
        <div className="rounded-xl border border-zinc-200 dark:border-[#27272A] bg-white dark:bg-[#18181B] p-5 space-y-3">
          <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">Saved Crew Shortlist</h3>
          <div className="flex flex-wrap gap-2">
            {saved.map((s) => (
              <span
                key={s.name}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-zinc-100 dark:bg-zinc-900 text-xs font-medium"
              >
                <span>{s.name} [{s.tag}]</span>
                <button
                  type="button"
                  onClick={() => toggleSave(s)}
                  className="text-zinc-400 hover:text-red-500"
                  aria-label={`Remove ${s.name}`}
                >
                  ×
                </button>
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// 10. CHARACTER NAME GENERATOR
// ============================================================================
const CHAR_NAMES: Record<string, { first: string[]; last: string[]; aliases: string[] }> = {
  'Leonida Local': {
    first: ['Mateo', 'Valeria', 'Devon', 'Camila', 'Tyson', 'Elena', 'Marcus', 'Brianna'],
    last: ['Reyes', 'Calhoun', 'Delgado', 'Mercer', 'Navarro', 'Vance', 'Brooks', 'Castillo'],
    aliases: ['"Gator"', '"Keys"', '"Two-Stroke"', '"Sundown"', '"Sawgrass"', '"Skipper"'],
  },
  'Vice Beach High-Roller': {
    first: ['Julian', 'Sienna', 'Rafael', 'Katarina', 'Dante', 'Chloe', 'Lorenzo', 'Nadia'],
    last: ['Moreau', 'Sterling', 'Montoya', 'Fontana', 'Sinclair', 'DeLuca', 'Bauer', 'Cortez'],
    aliases: ['"Velvet"', '"Penthouse"', '"Ace"', '"Monaco"', '"Neon"', '"Cashmere"'],
  },
  'Port Gellhorn Outlaw': {
    first: ['Cole', 'Harlan', 'Rayna', 'Jett', 'Wyatt', 'Sierra', 'Boone', 'Tessa'],
    last: ['Galloway', 'Hickman', 'Rowe', 'Tanner', 'Strickland', 'Callahan', 'Kincaid', 'Boone'],
    aliases: ['"Wrench"', '"Crowbar"', '"Diesel"', '"Dockside"', '"Gravel"', '"Nightshift"'],
  },
};

function buildCharacterBatch(selected: string, deterministic = false) {
  const pool = CHAR_NAMES[selected];
  const list: { full: string; alias: string }[] = [];
  for (let i = 0; i < 6; i++) {
    const f = pool.first[deterministic ? i % pool.first.length : Math.floor(Math.random() * pool.first.length)];
    const l = pool.last[deterministic ? i % pool.last.length : Math.floor(Math.random() * pool.last.length)];
    const a = pool.aliases[deterministic ? i % pool.aliases.length : Math.floor(Math.random() * pool.aliases.length)];
    list.push({ full: `${f} ${l}`, alias: a });
  }
  return list;
}

export function CharacterNameGeneratorTool() {
  const origins = Object.keys(CHAR_NAMES);
  const [origin, setOrigin] = useState(origins[0]);
  const [names, setNames] = useState<{ full: string; alias: string }[]>(() =>
    buildCharacterBatch(origins[0], true)
  );
  const [copied, setCopied] = useState<string | null>(null);

  const generate = (selected: string) => {
    setNames(buildCharacterBatch(selected, false));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-zinc-200 dark:border-[#27272A] bg-white dark:bg-[#18181B] p-5">
        <div className="flex flex-wrap gap-2">
          {origins.map((o) => (
            <button
              key={o}
              type="button"
              onClick={() => {
                setOrigin(o);
                generate(o);
              }}
              className={`px-3.5 py-2 rounded-lg text-xs font-medium ${
                origin === o
                  ? 'bg-gradient-to-r from-pink-500 to-cyan-500 text-white'
                  : 'border border-zinc-300 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300'
              }`}
            >
              {o}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => generate(origin)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold text-white bg-zinc-900 dark:bg-zinc-800 hover:bg-cyan-500 transition-colors"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Generate Names</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {names.map((n, i) => (
          <div
            key={`${n.full}-${i}`}
            className="rounded-xl border border-zinc-200 dark:border-[#27272A] bg-white dark:bg-[#18181B] p-5 space-y-3"
          >
            <div>
              <div className="text-xs text-pink-500 font-medium">{origin}</div>
              <div className="text-lg font-bold text-zinc-950 dark:text-white mt-0.5">{n.full}</div>
              <div className="text-xs text-zinc-500 font-mono-tabular">Street Alias: {n.alias}</div>
            </div>
            <button
              type="button"
              onClick={() => {
                navigator.clipboard?.writeText(`${n.full} (${n.alias})`);
                setCopied(`${n.full}-${i}`);
                setTimeout(() => setCopied(null), 1300);
              }}
              className="w-full inline-flex items-center justify-center gap-1.5 h-9 rounded-lg border border-zinc-200 dark:border-zinc-700 text-xs font-medium hover:border-pink-500"
            >
              {copied === `${n.full}-${i}` ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied === `${n.full}-${i}` ? 'Copied' : 'Copy Name & Alias'}</span>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

// ============================================================================
// 11. RP BACKSTORY GENERATOR
// ============================================================================
export function RpBackstoryGeneratorTool() {
  const [name, setName] = useState('Mateo Reyes');
  const [archetype, setArchetype] = useState('Coastal Smuggler');
  const [district, setDistrict] = useState('Port Gellhorn');
  const [flaw, setFlaw] = useState('Owes $40k to a crooked harbor inspector');
  const [motivation, setMotivation] = useState('Buy out his family marina slip');
  const [copied, setCopied] = useState(false);

  const bioText = `CHARACTER DOSSIER — ${name.toUpperCase()}
Archetype: ${archetype} | Home District: ${district}

Background:
Raised along the docks and backstreets of ${district}, ${name} learned early that legitimate paychecks rarely cover rising Leonida rents. After spending three years running late-night deliveries and keeping a low profile under a cover trade, a deal gone sideways left them scrambling for liquid cash.

Core Conflict & Flaw:
${flaw}. Because of this pressure, ${name} struggles to turn down risky high-payout jobs even when the heat is rising.

Primary Motivation:
${motivation}—and build enough leverage to operate independently without answering to local syndicates.

Starting Loadout & Hook:
Reliable beat-up coupe with clean plates, prepaid burner phone, and one trusted mechanic contact near ${district}.`;

  const downloadTxt = () => {
    const blob = new Blob([bioText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${name.toLowerCase().replace(/\s+/g, '-')}-rp-bio.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 rounded-xl border border-zinc-200 dark:border-[#27272A] bg-white dark:bg-[#18181B] p-6">
        <div className="space-y-1.5">
          <label className="text-xs font-medium text-zinc-500">Character Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full h-11 px-3 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 text-sm"
          />
        </div>
        <div className="space-y-1.5">
          <label className="text-xs font-medium text-zinc-500">Archetype</label>
          <select
            value={archetype}
            onChange={(e) => setArchetype(e.target.value)}
            className="w-full h-11 px-3 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 text-sm"
          >
            <option>Coastal Smuggler</option>
            <option>Getaway Tuner</option>
            <option>Nightclub Promoter</option>
            <option>Ex-Logistics Broker</option>
            <option>Freelance Private Eye</option>
          </select>
        </div>
        <div className="space-y-1.5">
          <label className="text-xs font-medium text-zinc-500">Starting District</label>
          <select
            value={district}
            onChange={(e) => setDistrict(e.target.value)}
            className="w-full h-11 px-3 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 text-sm"
          >
            <option>Port Gellhorn</option>
            <option>Vice Beach</option>
            <option>Downtown Vice</option>
            <option>Leonida Keys</option>
            <option>Grassrivers</option>
          </select>
        </div>
        <div className="space-y-1.5 md:col-span-2 lg:col-span-1">
          <label className="text-xs font-medium text-zinc-500">Fatal Flaw / Debt</label>
          <input
            type="text"
            value={flaw}
            onChange={(e) => setFlaw(e.target.value)}
            className="w-full h-11 px-3 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 text-sm"
          />
        </div>
        <div className="space-y-1.5 md:col-span-2">
          <label className="text-xs font-medium text-zinc-500">Primary Motivation</label>
          <input
            type="text"
            value={motivation}
            onChange={(e) => setMotivation(e.target.value)}
            className="w-full h-11 px-3 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 text-sm"
          />
        </div>
      </div>

      <div className="rounded-xl border border-zinc-200 dark:border-[#27272A] bg-white dark:bg-[#18181B] p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-base font-semibold text-zinc-950 dark:text-white">Generated Roleplay Dossier</h3>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => {
                navigator.clipboard?.writeText(bioText);
                setCopied(true);
                setTimeout(() => setCopied(false), 1500);
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold text-white bg-gradient-to-r from-pink-500 to-cyan-500"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied Bio' : 'Copy Bio'}</span>
            </button>
            <button
              type="button"
              onClick={downloadTxt}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium border border-zinc-300 dark:border-zinc-700"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export TXT</span>
            </button>
          </div>
        </div>
        <pre className="whitespace-pre-wrap font-sans text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed bg-zinc-50 dark:bg-zinc-900 p-5 rounded-lg border border-zinc-200 dark:border-zinc-800">
          {bioText}
        </pre>
      </div>
    </div>
  );
}

// ============================================================================
// 12. BUSINESS NAME GENERATOR
// ============================================================================
const BIZ_DATA: Record<string, { names: string[]; taglines: string[] }> = {
  'Nightclub & Lounge': {
    names: ['Club Mirage', 'Velvet Tide', 'Flamingo Noir', 'Solstice Lounge', 'Neon Palm', 'Onyx Bay'],
    taglines: ['VIP bottles until sunrise.', 'Vice Beach after dark.', 'Private booths. Zero questions.'],
  },
  'Exotic Auto Shop': {
    names: ['Bayside Customs', 'Apex Twin-Turbo', 'Ocean Drive Imports', 'Redline Dyno Works', 'Carbon Key Garage'],
    taglines: ['Clean VINs and twin-scroll tuning.', 'Built for midnight causeway runs.', 'Precision aero and stealth wraps.'],
  },
  'Boat & Yacht Charter': {
    names: ['Coral Key Charters', 'Deepwater Excursions', 'Sunline Marine', 'Pelican Harbor Fleet', 'Horizon Yachts'],
    taglines: ['Offshore luxury & private slips.', 'Skip the Coast Guard traffic.', 'Fast hulls ready at Pier 9.'],
  },
  'Pawn & Front Co.': {
    names: ['Gellhorn Gold & Loan', 'Sunrise Bail & Pawn', 'Bayside Freight Logistics', 'Emerald Cleaners', '24H Coin Wash'],
    taglines: ['Cash in hand, no receipt required.', 'All day, every district.', 'Quiet accounting since 1998.'],
  },
};

function buildBizList(t: string) {
  const pool = BIZ_DATA[t];
  return pool.names.map((n, idx) => ({
    name: n,
    tagline: pool.taglines[idx % pool.taglines.length],
  }));
}

export function BusinessNameGeneratorTool() {
  const types = Object.keys(BIZ_DATA);
  const [bizType, setBizType] = useState(types[0]);
  const [items, setItems] = useState<{ name: string; tagline: string }[]>(() =>
    buildBizList(types[0])
  );
  const [copied, setCopied] = useState<string | null>(null);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2 rounded-xl border border-zinc-200 dark:border-[#27272A] bg-white dark:bg-[#18181B] p-5">
        {types.map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => {
              setBizType(t);
              setItems(buildBizList(t));
            }}
            className={`px-3.5 py-2 rounded-lg text-xs font-medium ${
              bizType === t
                ? 'bg-gradient-to-r from-pink-500 to-cyan-500 text-white'
                : 'border border-zinc-300 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map((item) => (
          <div
            key={item.name}
            className="rounded-xl border border-zinc-200 dark:border-[#27272A] bg-white dark:bg-[#18181B] p-5 space-y-3"
          >
            <div>
              <div className="text-xs text-cyan-500 font-medium">{bizType}</div>
              <div className="text-lg font-bold text-zinc-950 dark:text-white mt-0.5">{item.name}</div>
              <p className="text-xs text-zinc-500 mt-1">{item.tagline}</p>
            </div>
            <button
              type="button"
              onClick={() => {
                navigator.clipboard?.writeText(item.name);
                setCopied(item.name);
                setTimeout(() => setCopied(null), 1300);
              }}
              className="w-full inline-flex items-center justify-center gap-1.5 h-9 rounded-lg border border-zinc-200 dark:border-zinc-700 text-xs font-medium hover:border-cyan-500"
            >
              {copied === item.name ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied === item.name ? 'Copied' : 'Copy Name'}</span>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

// ============================================================================
// 13. HEIST CREW ROLE PICKER
// ============================================================================
const HEIST_ROLES: Record<string, string[]> = {
  'Vault Breach (4-8 Players)': ['Vault Hacker', 'Getaway Driver', 'Pointman / Muscle', 'Lobby Crowd Control', 'Roof Lookout', 'Thermal Cutter', 'Chopper Pilot', 'Comms Relay'],
  'Yacht Exfil (2-6 Players)': ['Speedboat Captain', 'Deck Breacher', 'Safe Cracker', 'Sniper Overwatch', 'Heli Extraction', 'Radar Jammer'],
  'Armored Convoy (2-4 Players)': ['Intercept Driver', 'Heavy Gunner', 'EMP Specialist', 'Escape Spotter'],
};

export function HeistCrewRolePickerTool() {
  const defaultPlayers = ['Player 1', 'Player 2', 'Player 3', 'Player 4'];
  const defaultHeist = Object.keys(HEIST_ROLES)[0];
  const [players, setPlayers] = useState<string[]>(defaultPlayers);
  const [newName, setNewName] = useState('');
  const [heistType, setHeistType] = useState<string>(defaultHeist);
  const [assignments, setAssignments] = useState<{ player: string; role: string }[]>(() =>
    defaultPlayers.map((player, idx) => ({
      player,
      role: HEIST_ROLES[defaultHeist][idx % HEIST_ROLES[defaultHeist].length],
    }))
  );
  const [rotationOffset, setRotationOffset] = useState(0);

  const assignRoles = (fairRotate = false, targetHeist = heistType) => {
    const rolesPool = [...HEIST_ROLES[targetHeist]];
    if (fairRotate) {
      const nextOffset = rotationOffset + 1;
      setRotationOffset(nextOffset);
      const res = players.map((player, idx) => ({
        player,
        role: rolesPool[(idx + nextOffset) % rolesPool.length],
      }));
      setAssignments(res);
      return;
    }

    // Fisher-Yates shuffle
    for (let i = rolesPool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [rolesPool[i], rolesPool[j]] = [rolesPool[j], rolesPool[i]];
    }
    setAssignments(players.map((player, idx) => ({ player, role: rolesPool[idx % rolesPool.length] })));
  };

  const addPlayer = () => {
    const clean = newName.trim();
    if (!clean || players.length >= 8) return;
    setPlayers([...players, clean]);
    setNewName('');
  };

  const removePlayer = (idx: number) => {
    if (players.length <= 2) return;
    setPlayers(players.filter((_, i) => i !== idx));
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-xl border border-zinc-200 dark:border-[#27272A] bg-white dark:bg-[#18181B] p-6 space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-zinc-500">Heist Setup</label>
            <select
              value={heistType}
              onChange={(e) => {
                setHeistType(e.target.value);
                assignRoles(false, e.target.value);
              }}
              className="w-full h-11 px-3 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 text-sm"
            >
              {Object.keys(HEIST_ROLES).map((h) => (
                <option key={h} value={h}>{h}</option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs text-zinc-500">
              <span>Squad Members ({players.length}/8)</span>
              <span>Min 2 players</span>
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && addPlayer()}
                placeholder="Add teammate gamertag..."
                className="flex-1 h-10 px-3 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 text-sm"
              />
              <button
                type="button"
                onClick={addPlayer}
                disabled={players.length >= 8}
                className="inline-flex items-center gap-1 px-3.5 h-10 rounded-lg text-xs font-semibold text-white bg-zinc-900 dark:bg-zinc-800 disabled:opacity-40"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add</span>
              </button>
            </div>
            <div className="space-y-2 pt-2">
              {players.map((p, i) => (
                <div key={`${p}-${i}`} className="flex items-center justify-between px-3 py-2 rounded-lg bg-zinc-100 dark:bg-zinc-900 text-sm">
                  <input
                    type="text"
                    value={p}
                    onChange={(e) => {
                      const copy = [...players];
                      copy[i] = e.target.value;
                      setPlayers(copy);
                    }}
                    className="bg-transparent focus:outline-none font-medium"
                  />
                  {players.length > 2 && (
                    <button
                      type="button"
                      onClick={() => removePlayer(i)}
                      className="text-zinc-400 hover:text-red-500"
                      aria-label={`Remove ${p}`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-2 pt-2">
            <button
              type="button"
              onClick={() => assignRoles(false)}
              className="flex-1 inline-flex items-center justify-center gap-2 h-11 px-4 rounded-lg text-xs font-semibold text-white bg-gradient-to-r from-pink-500 to-cyan-500"
            >
              <Shuffle className="w-4 h-4" />
              <span>Randomize Roles</span>
            </button>
            <button
              type="button"
              onClick={() => assignRoles(true)}
              className="inline-flex items-center justify-center gap-2 h-11 px-4 rounded-lg text-xs font-medium border border-zinc-300 dark:border-zinc-700"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Rotate Fairly</span>
            </button>
          </div>
        </div>

        <div className="rounded-xl border border-zinc-200 dark:border-[#27272A] bg-white dark:bg-[#18181B] p-6 space-y-4">
          <h3 className="text-base font-semibold text-zinc-950 dark:text-white">Assigned Heist Roles</h3>
          <div className="divide-y divide-zinc-200 dark:divide-zinc-800">
            {assignments.map((a, idx) => (
              <div key={`${a.player}-${idx}`} className="py-3.5 flex items-center justify-between gap-4">
                <span className="font-medium text-sm text-zinc-900 dark:text-zinc-100">{a.player}</span>
                <span className="text-sm font-semibold text-cyan-600 dark:text-cyan-400">{a.role}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
