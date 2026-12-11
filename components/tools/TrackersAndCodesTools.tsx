'use client';

import React, { useMemo, useState } from 'react';
import {
  Check,
  Copy,
  Download,
  RotateCcw,
  Search,
  AlertTriangle,
  CheckCircle2,
} from 'lucide-react';
import { useLocalStorageState } from '@/lib/use-local-storage';

// ============================================================================
// 1. 100% COMPLETION TRACKER + PNG PROGRESS CARD
// ============================================================================
interface CompletionTask {
  id: string;
  title: string;
  category: 'Story Missions' | 'Strangers & Freaks' | 'Hobbies & Pastimes' | 'Collectibles' | 'Random Events';
  weight: number;
}

const COMPLETION_TASKS: CompletionTask[] = [
  { id: 'story-1', title: 'Prologue & Leonida Keys Arrival', category: 'Story Missions', weight: 10 },
  { id: 'story-2', title: 'Port Gellhorn Pawn & Dockyard Arc', category: 'Story Missions', weight: 10 },
  { id: 'story-3', title: 'Vice Beach High-Rise Setup & Recon', category: 'Story Missions', weight: 10 },
  { id: 'story-4', title: 'Grassrivers Airboat Extraction', category: 'Story Missions', weight: 10 },
  { id: 'story-5', title: 'Downtown Vice Reserve Finale', category: 'Story Missions', weight: 10 },
  { id: 'stranger-1', title: 'Ocean Drive Influencer Scandal (4 parts)', category: 'Strangers & Freaks', weight: 5 },
  { id: 'stranger-2', title: 'Kelly County Bounty Hunter Contracts', category: 'Strangers & Freaks', weight: 5 },
  { id: 'stranger-3', title: 'Ambrosia Scrapyard Street Racers', category: 'Strangers & Freaks', weight: 5 },
  { id: 'hobby-1', title: 'Vice Bay Jet Ski & Speedboat Time Trials', category: 'Hobbies & Pastimes', weight: 5 },
  { id: 'hobby-2', title: 'Downtown Shooting Range Gold Medals', category: 'Hobbies & Pastimes', weight: 5 },
  { id: 'hobby-3', title: 'Leonida Triathlon & Coastal Wingsuit', category: 'Hobbies & Pastimes', weight: 5 },
  { id: 'collect-1', title: '25/50 Leonida Stunt Jumps Cleared', category: 'Collectibles', weight: 5 },
  { id: 'collect-2', title: '30 Hidden Coastal Contraband Packages', category: 'Collectibles', weight: 5 },
  { id: 'collect-3', title: '20 Grassrivers & Keys Wildlife Photos', category: 'Collectibles', weight: 5 },
  { id: 'event-1', title: '15 Dynamic Armored Truck & Roadside Events', category: 'Random Events', weight: 5 },
];

const EMPTY_IDS: string[] = [];

export function CompletionTrackerTool() {
  const [checkedIds, setCheckedIds] = useLocalStorageState<string[]>('leonida-100pct-checked', EMPTY_IDS);
  const [playerName, setPlayerName] = useLocalStorageState<string>('leonida-100pct-name', 'Vice Runner');
  const [activeCat, setActiveCat] = useState<string>('All');

  const categories = ['All', 'Story Missions', 'Strangers & Freaks', 'Hobbies & Pastimes', 'Collectibles', 'Random Events'];

  const totalWeight = useMemo(() => COMPLETION_TASKS.reduce((acc, t) => acc + t.weight, 0), []);
  const completedWeight = useMemo(
    () => COMPLETION_TASKS.filter((t) => checkedIds.includes(t.id)).reduce((acc, t) => acc + t.weight, 0),
    [checkedIds]
  );
  const percent = Math.round((completedWeight / totalWeight) * 100);

  const visibleTasks = useMemo(
    () => (activeCat === 'All' ? COMPLETION_TASKS : COMPLETION_TASKS.filter((t) => t.category === activeCat)),
    [activeCat]
  );

  const toggleTask = (id: string) => {
    setCheckedIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const downloadCardPng = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 1200;
    canvas.height = 630;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Background
    ctx.fillStyle = '#09090B';
    ctx.fillRect(0, 0, 1200, 630);

    // Subtle accent gradient border
    const grad = ctx.createLinearGradient(0, 0, 1200, 630);
    grad.addColorStop(0, '#EC4899');
    grad.addColorStop(1, '#06B6D4');
    ctx.strokeStyle = grad;
    ctx.lineWidth = 8;
    ctx.strokeRect(20, 20, 1160, 590);

    // Header
    ctx.fillStyle = '#EC4899';
    ctx.font = 'bold 26px sans-serif';
    ctx.fillText('GTA 6 TOOLS · 100% COMPLETION CARD', 64, 88);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 54px sans-serif';
    ctx.fillText(playerName || 'Vice Runner', 64, 160);

    // Big Percentage
    ctx.fillStyle = '#06B6D4';
    ctx.font = 'bold 124px monospace';
    ctx.fillText(`${percent}%`, 64, 315);

    ctx.fillStyle = '#A1A1AA';
    ctx.font = '26px sans-serif';
    ctx.fillText(`${checkedIds.length} of ${COMPLETION_TASKS.length} milestones completed`, 64, 368);

    // Progress Bar
    ctx.fillStyle = '#27272A';
    ctx.fillRect(64, 410, 1072, 26);
    ctx.fillStyle = grad;
    ctx.fillRect(64, 410, Math.max(8, (1072 * percent) / 100), 26);

    // Category Breakdown
    const catList: CompletionTask['category'][] = [
      'Story Missions',
      'Strangers & Freaks',
      'Hobbies & Pastimes',
      'Collectibles',
      'Random Events',
    ];
    catList.forEach((cat, idx) => {
      const catTasks = COMPLETION_TASKS.filter((t) => t.category === cat);
      const done = catTasks.filter((t) => checkedIds.includes(t.id)).length;
      const x = 64 + idx * 218;
      ctx.fillStyle = '#E4E4E7';
      ctx.font = 'bold 18px sans-serif';
      ctx.fillText(cat.split(' ')[0], x, 505);
      ctx.fillStyle = '#10B981';
      ctx.font = 'bold 28px monospace';
      ctx.fillText(`${done}/${catTasks.length}`, x, 545);
    });

    const link = document.createElement('a');
    link.download = `leonida-completion-${percent}pct.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  return (
    <div className="space-y-6">
      {/* Top Progress & Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 rounded-xl border border-zinc-200 dark:border-[#27272A] bg-white dark:bg-[#18181B] p-6">
        <div className="lg:col-span-2 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="text-xs text-zinc-500 dark:text-zinc-400">Overall Progress</div>
              <div className="text-4xl font-bold font-mono-tabular text-zinc-950 dark:text-white">
                {percent}%
              </div>
            </div>
            <div className="flex items-center gap-2">
              <label htmlFor="runner-name" className="text-xs text-zinc-500">
                Card Handle:
              </label>
              <input
                id="runner-name"
                type="text"
                maxLength={24}
                value={playerName}
                onChange={(e) => setPlayerName(e.target.value)}
                className="h-9 px-3 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 text-sm text-zinc-900 dark:text-zinc-100"
              />
            </div>
          </div>
          <div className="h-3 w-full rounded-full bg-zinc-200 dark:bg-zinc-800 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-pink-500 to-cyan-500 transition-all duration-300"
              style={{ width: `${percent}%` }}
            />
          </div>
          <div className="text-xs text-zinc-500 dark:text-zinc-400 font-mono-tabular">
            {checkedIds.length} / {COMPLETION_TASKS.length} milestones checked · Saved automatically in browser
          </div>
        </div>

        <div className="flex flex-col justify-center gap-2.5">
          <button
            type="button"
            onClick={downloadCardPng}
            className="inline-flex items-center justify-center gap-2 h-11 px-4 rounded-lg text-sm font-semibold text-white bg-gradient-to-r from-pink-500 to-cyan-500 hover:opacity-95 transition-opacity"
          >
            <Download className="w-4 h-4" />
            <span>Download PNG Progress Card</span>
          </button>
          <button
            type="button"
            onClick={() => setCheckedIds([])}
            className="inline-flex items-center justify-center gap-2 h-10 px-4 rounded-lg text-xs font-medium border border-zinc-300 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Checklist</span>
          </button>
        </div>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setActiveCat(cat)}
            className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors ${
              activeCat === cat
                ? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-950'
                : 'border border-zinc-200 dark:border-[#27272A] bg-white dark:bg-[#18181B] text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Checklist Items */}
      <div className="divide-y divide-zinc-200 dark:divide-[#27272A] rounded-xl border border-zinc-200 dark:border-[#27272A] bg-white dark:bg-[#18181B]">
        {visibleTasks.map((task) => {
          const done = checkedIds.includes(task.id);
          return (
            <button
              key={task.id}
              type="button"
              onClick={() => toggleTask(task.id)}
              className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left hover:bg-zinc-50 dark:hover:bg-zinc-900/50 transition-colors"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <span
                  className={`w-5 h-5 rounded flex items-center justify-center border shrink-0 transition-colors ${
                    done
                      ? 'bg-emerald-500 border-emerald-500 text-white'
                      : 'border-zinc-400 dark:border-zinc-600'
                  }`}
                >
                  {done && <Check className="w-3.5 h-3.5" />}
                </span>
                <div className="min-w-0">
                  <div
                    className={`text-sm font-medium ${
                      done
                        ? 'line-through text-zinc-400 dark:text-zinc-500'
                        : 'text-zinc-900 dark:text-zinc-100'
                    }`}
                  >
                    {task.title}
                  </div>
                  <div className="text-xs text-zinc-500">{task.category}</div>
                </div>
              </div>
              <span className="text-xs font-mono-tabular text-zinc-500 shrink-0">+{task.weight}%</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ============================================================================
// 2. SAFE CODES FINDER
// ============================================================================
interface SafeCodeEntry {
  id: string;
  location: string;
  district: string;
  missionOrContext: string;
  code: string;
  clueNote: string;
  reward: string;
}

const SAFE_CODES: SafeCodeEntry[] = [
  {
    id: 'safe-vb-1',
    location: 'Ocean View Boutique Back Office',
    district: 'Vice Beach',
    missionOrContext: 'Free Roam / Side Robbery',
    code: '1986',
    clueNote: 'Framed grand-opening photo behind reception desk.',
    reward: '$14,500 + Gold Watch',
  },
  {
    id: 'safe-pg-1',
    location: 'Gellhorn Pawn & Marine Supply',
    district: 'Port Gellhorn',
    missionOrContext: 'Chapter 2 Supply Run',
    code: '4409',
    clueNote: 'Shipping manifest taped inside register drawer.',
    reward: '$9,200 + Suppressor Kit',
  },
  {
    id: 'safe-dt-1',
    location: 'Bayside Financial Penthouse',
    district: 'Downtown Vice',
    missionOrContext: 'High-Roller Recon',
    code: '0724',
    clueNote: 'Anniversary engraving on desk paperweight.',
    reward: '$48,000 + Bearer Bonds',
  },
  {
    id: 'safe-gr-1',
    location: 'Wetlands Airboat Charter Shed',
    district: 'Grassrivers',
    missionOrContext: 'Smuggler Stash',
    code: '3118',
    clueNote: 'Waterproof sticky note inside tackle box.',
    reward: '$11,000 + Flare Pack',
  },
  {
    id: 'safe-kc-1',
    location: 'Uncle Jack Liquor & Lotto',
    district: 'Kelly County',
    missionOrContext: 'Roadside Stop',
    code: '8821',
    clueNote: 'Backroom whiteboard employee pin.',
    reward: '$6,800',
  },
  {
    id: 'safe-amb-1',
    location: 'Ambrosia Refinery Foreman Office',
    district: 'Ambrosia',
    missionOrContext: 'Industrial Yard',
    code: '5903',
    clueNote: 'Safety inspection clipboard beside locker.',
    reward: '$18,500 + Keycard',
  },
  {
    id: 'safe-lk-1',
    location: 'Coral Key Marina Harbormaster',
    district: 'Leonida Keys',
    missionOrContext: 'Dockside Vault',
    code: '2045',
    clueNote: 'Dock slip number + radio frequency on desk.',
    reward: '$22,000',
  },
  {
    id: 'safe-vb-2',
    location: 'Neon Flamingo Club VIP Suite',
    district: 'Vice Beach',
    missionOrContext: 'Nightlife Front',
    code: '7742',
    clueNote: 'DJ booth tracklist receipt.',
    reward: '$29,500',
  },
];

export function SafeCodesFinderTool() {
  const [query, setQuery] = useState('');
  const [district, setDistrict] = useState('All Districts');
  const [openedIds, setOpenedIds] = useLocalStorageState<string[]>('leonida-opened-safes', EMPTY_IDS);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const districts = ['All Districts', 'Vice Beach', 'Port Gellhorn', 'Downtown Vice', 'Grassrivers', 'Kelly County', 'Ambrosia', 'Leonida Keys'];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SAFE_CODES.filter((entry) => {
      if (district !== 'All Districts' && entry.district !== district) return false;
      if (!q) return true;
      return (
        entry.location.toLowerCase().includes(q) ||
        entry.district.toLowerCase().includes(q) ||
        entry.missionOrContext.toLowerCase().includes(q) ||
        entry.code.includes(q)
      );
    });
  }, [query, district]);

  const copyCode = (id: string, code: string) => {
    navigator.clipboard?.writeText(code);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  const toggleOpened = (id: string) => {
    setOpenedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 rounded-xl border border-zinc-200 dark:border-[#27272A] bg-white dark:bg-[#18181B] p-5">
        <div className="md:col-span-2 relative">
          <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by location, mission, or 4-digit code..."
            className="w-full h-11 pl-10 pr-4 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 text-sm text-zinc-900 dark:text-zinc-100"
          />
        </div>
        <select
          value={district}
          onChange={(e) => setDistrict(e.target.value)}
          aria-label="Filter by district"
          className="h-11 px-3 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 text-sm text-zinc-900 dark:text-zinc-100"
        >
          {districts.map((d) => (
            <option key={d} value={d}>
              {d}
            </option>
          ))}
        </select>
      </div>

      <div className="text-xs text-zinc-500 font-mono-tabular">
        Opened {openedIds.length} of {SAFE_CODES.length} safes · Saved locally
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((entry) => {
          const opened = openedIds.includes(entry.id);
          return (
            <div
              key={entry.id}
              className="rounded-xl border border-zinc-200 dark:border-[#27272A] bg-white dark:bg-[#18181B] p-5 space-y-4"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="text-xs text-pink-500 font-medium">
                    {entry.district} · {entry.missionOrContext}
                  </div>
                  <h3 className="text-base font-semibold text-zinc-950 dark:text-white mt-0.5">
                    {entry.location}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => toggleOpened(entry.id)}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                    opened
                      ? 'border-emerald-500/50 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                      : 'border-zinc-300 dark:border-zinc-700 text-zinc-600 dark:text-zinc-400'
                  }`}
                >
                  {opened ? 'Cracked' : 'Mark Cracked'}
                </button>
              </div>

              <div className="flex items-center justify-between gap-3 rounded-lg bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 px-4 py-3">
                <div>
                  <div className="text-[11px] text-zinc-500">Combination</div>
                  <div className="text-2xl font-bold font-mono-tabular tracking-widest text-cyan-600 dark:text-cyan-400">
                    {entry.code}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => copyCode(entry.id, entry.code)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-800 dark:text-zinc-200 hover:border-cyan-500"
                >
                  {copiedId === entry.id ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedId === entry.id ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              <div className="text-xs text-zinc-600 dark:text-zinc-400 space-y-1">
                <p>Clue: {entry.clueNote}</p>
                <p className="font-medium text-zinc-800 dark:text-zinc-200">Reward: {entry.reward}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ============================================================================
// 3. TROPHY & PLATINUM ROADMAP
// ============================================================================
interface TrophyItem {
  id: string;
  name: string;
  grade: 'Platinum' | 'Gold' | 'Silver' | 'Bronze';
  category: 'Story' | 'Completion' | 'Missable' | 'Combat & Stunts';
  missable: boolean;
  description: string;
}

const TROPHIES: TrophyItem[] = [
  { id: 'tr-1', name: 'King & Queen of Leonida', grade: 'Platinum', category: 'Completion', missable: false, description: 'Unlock every base-game trophy in Leonida.' },
  { id: 'tr-2', name: 'All That Glitters', grade: 'Gold', category: 'Completion', missable: false, description: 'Reach 100% total story and world completion.' },
  { id: 'tr-3', name: 'Clean Getaway', grade: 'Silver', category: 'Missable', missable: true, description: 'Complete the Port Gellhorn Dock Raid with zero alarms triggered.' },
  { id: 'tr-4', name: 'No Witness Left Behind', grade: 'Bronze', category: 'Missable', missable: true, description: 'Spare or interrogate the corrupt dock inspector during Chapter 2.' },
  { id: 'tr-5', name: 'Vice Beach Mogul', grade: 'Gold', category: 'Completion', missable: false, description: 'Own and upgrade 5 commercial front properties across Leonida.' },
  { id: 'tr-6', name: 'Skyline Daredevil', grade: 'Silver', category: 'Combat & Stunts', missable: false, description: 'Complete all 50 unique vehicle stunt jumps.' },
  { id: 'tr-7', name: 'Grassrivers Naturalist', grade: 'Bronze', category: 'Completion', missable: false, description: 'Photograph 20 native wildlife species across the wetlands.' },
  { id: 'tr-8', name: 'Golden Hour', grade: 'Silver', category: 'Story', missable: false, description: 'Earn 30 gold medals across Story and Strangers missions.' },
  { id: 'tr-9', name: 'Silent Partner', grade: 'Silver', category: 'Missable', missable: true, description: 'Keep crew loyalty above 90% before initiating the final Downtown heist.' },
  { id: 'tr-10', name: 'Six-Star Legend', grade: 'Bronze', category: 'Combat & Stunts', missable: false, description: 'Survive maximum wanted heat for 5 continuous minutes outside interiors.' },
];

export function TrophyRoadmapTool() {
  const [earned, setEarned] = useLocalStorageState<string[]>('leonida-trophies', EMPTY_IDS);
  const [filter, setFilter] = useState<'All' | 'Missable Only' | 'Remaining'>('All');

  const filtered = useMemo(() => {
    return TROPHIES.filter((t) => {
      if (filter === 'Missable Only') return t.missable;
      if (filter === 'Remaining') return !earned.includes(t.id);
      return true;
    });
  }, [filter, earned]);

  const toggle = (id: string) => {
    setEarned((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const pct = Math.round((earned.length / TROPHIES.length) * 100);

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-zinc-200 dark:border-[#27272A] bg-white dark:bg-[#18181B] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="text-xs text-zinc-500">Platinum Roadmap Progress</div>
          <div className="text-3xl font-bold font-mono-tabular text-zinc-950 dark:text-white">
            {earned.length} / {TROPHIES.length} Trophies ({pct}%)
          </div>
          <div className="text-xs text-amber-600 dark:text-amber-400 flex items-center gap-1.5">
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>3 Missable trophies flagged — keep backup saves before Chapter 2 &amp; Finale</span>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          {(['All', 'Missable Only', 'Remaining'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`px-3.5 py-2 rounded-lg text-xs font-medium ${
                filter === tab
                  ? 'bg-gradient-to-r from-pink-500 to-cyan-500 text-white'
                  : 'border border-zinc-200 dark:border-zinc-700 text-zinc-600 dark:text-zinc-300'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="divide-y divide-zinc-200 dark:divide-[#27272A] rounded-xl border border-zinc-200 dark:border-[#27272A] bg-white dark:bg-[#18181B]">
        {filtered.map((t) => {
          const done = earned.includes(t.id);
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => toggle(t.id)}
              className="w-full flex items-start justify-between gap-4 px-5 py-4 text-left hover:bg-zinc-50 dark:hover:bg-zinc-900/40 transition-colors"
            >
              <div className="flex items-start gap-3.5">
                <span
                  className={`mt-0.5 w-5 h-5 rounded flex items-center justify-center border shrink-0 ${
                    done ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-zinc-400 dark:border-zinc-600'
                  }`}
                >
                  {done && <Check className="w-3.5 h-3.5" />}
                </span>
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                    <span className={done ? 'line-through text-zinc-400' : ''}>{t.name}</span>
                    <span className="text-xs font-normal text-zinc-500">
                      · {t.grade} · {t.category}
                    </span>
                  </div>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400">{t.description}</p>
                  {t.missable && (
                    <div className="inline-flex items-center gap-1 text-xs font-medium text-amber-600 dark:text-amber-400">
                      <AlertTriangle className="w-3 h-3" />
                      <span>Missable Warning: Create manual save before mission trigger</span>
                    </div>
                  )}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ============================================================================
// 4. COLLECTIBLES CHECKLIST
// ============================================================================
interface CollectibleSpot {
  id: string;
  label: string;
  type: 'Stunt Jumps' | 'Hidden Packages' | 'Wildlife Photos' | 'Photo Spots';
  region: string;
}

const COLLECTIBLES: CollectibleSpot[] = [
  { id: 'c1', label: 'Ocean Drive Billboard Rooftop Gap', type: 'Stunt Jumps', region: 'Vice Beach' },
  { id: 'c2', label: 'Port Gellhorn Drawbridge Over-Ship Jump', type: 'Stunt Jumps', region: 'Port Gellhorn' },
  { id: 'c3', label: 'Downtown Monorail Overpass Spiral', type: 'Stunt Jumps', region: 'Downtown Vice' },
  { id: 'c4', label: 'Leonida Keys Broken Causeway Leap', type: 'Stunt Jumps', region: 'Leonida Keys' },
  { id: 'c5', label: 'Sunken Reef Propeller Crate #1', type: 'Hidden Packages', region: 'Leonida Keys' },
  { id: 'c6', label: 'Grassrivers Airboat Dock Stash #2', type: 'Hidden Packages', region: 'Grassrivers' },
  { id: 'c7', label: 'Port Container Crane Cache #3', type: 'Hidden Packages', region: 'Port Gellhorn' },
  { id: 'c8', label: 'Vice Pier Breakwater Buoy #4', type: 'Hidden Packages', region: 'Vice Beach' },
  { id: 'c9', label: 'Albino Gator — North Marsh', type: 'Wildlife Photos', region: 'Grassrivers' },
  { id: 'c10', label: 'Pink Flamingo Flock — Lagoon', type: 'Wildlife Photos', region: 'Vice Beach' },
  { id: 'c11', label: 'Florida Panther — Pine Trail', type: 'Wildlife Photos', region: 'Kelly County' },
  { id: 'c12', label: 'Manatee Pod — Shallow Reef', type: 'Wildlife Photos', region: 'Leonida Keys' },
  { id: 'c13', label: 'Art Deco Hotel Neon Strip at Dusk', type: 'Photo Spots', region: 'Vice Beach' },
  { id: 'c14', label: 'Vice Skyline Reflection Pier', type: 'Photo Spots', region: 'Downtown Vice' },
  { id: 'c15', label: 'Sunset Shrimp Boat Harbor', type: 'Photo Spots', region: 'Port Gellhorn' },
  { id: 'c16', label: 'Seven-Mile Keys Bridge Horizon', type: 'Photo Spots', region: 'Leonida Keys' },
];

export function CollectiblesChecklistTool() {
  const [foundIds, setFoundIds] = useLocalStorageState<string[]>('leonida-collectibles', EMPTY_IDS);
  const [typeFilter, setTypeFilter] = useState<string>('All');

  const types = ['All', 'Stunt Jumps', 'Hidden Packages', 'Wildlife Photos', 'Photo Spots'];
  const visible = useMemo(
    () => (typeFilter === 'All' ? COLLECTIBLES : COLLECTIBLES.filter((c) => c.type === typeFilter)),
    [typeFilter]
  );

  const toggle = (id: string) => {
    setFoundIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {(['Stunt Jumps', 'Hidden Packages', 'Wildlife Photos', 'Photo Spots'] as const).map((cat) => {
          const all = COLLECTIBLES.filter((c) => c.type === cat);
          const done = all.filter((c) => foundIds.includes(c.id)).length;
          return (
            <div
              key={cat}
              className="rounded-xl border border-zinc-200 dark:border-[#27272A] bg-white dark:bg-[#18181B] p-4"
            >
              <div className="text-xs text-zinc-500">{cat}</div>
              <div className="text-2xl font-bold font-mono-tabular text-zinc-950 dark:text-white mt-1">
                {done}/{all.length}
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {types.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTypeFilter(t)}
              className={`px-3.5 py-2 rounded-lg text-xs font-medium ${
                typeFilter === t
                  ? 'bg-gradient-to-r from-pink-500 to-cyan-500 text-white'
                  : 'border border-zinc-200 dark:border-[#27272A] bg-white dark:bg-[#18181B] text-zinc-600 dark:text-zinc-400'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setFoundIds([])}
          className="inline-flex items-center gap-1.5 text-xs text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Clear all</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {visible.map((spot) => {
          const done = foundIds.includes(spot.id);
          return (
            <button
              key={spot.id}
              type="button"
              onClick={() => toggle(spot.id)}
              className={`flex items-center justify-between gap-3 p-4 rounded-xl border text-left transition-colors ${
                done
                  ? 'border-emerald-500/40 bg-emerald-500/5'
                  : 'border-zinc-200 dark:border-[#27272A] bg-white dark:bg-[#18181B] hover:border-cyan-500/50'
              }`}
            >
              <div>
                <div className={`text-sm font-medium ${done ? 'line-through text-zinc-400' : 'text-zinc-900 dark:text-zinc-100'}`}>
                  {spot.label}
                </div>
                <div className="text-xs text-zinc-500 mt-0.5">
                  {spot.type} · {spot.region}
                </div>
              </div>
              <CheckCircle2 className={`w-5 h-5 shrink-0 ${done ? 'text-emerald-500' : 'text-zinc-300 dark:text-zinc-700'}`} />
            </button>
          );
        })}
      </div>
    </div>
  );
}
