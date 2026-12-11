'use client';

import React, { useMemo, useState } from 'react';
import { Plus, Trash2, Download, RotateCcw } from 'lucide-react';
import { useLocalStorageState } from '@/lib/use-local-storage';

// ============================================================================
// 18. MONEY GOAL PLANNER
// ============================================================================
interface GoalPreset {
  label: string;
  cost: number;
}

const GOAL_PRESETS: GoalPreset[] = [
  { label: 'Vice Beach Penthouse', cost: 2450000 },
  { label: 'Bayside Exotic Supercar', cost: 1650000 },
  { label: 'Nightclub Commercial Front', cost: 1200000 },
  { label: 'Offshore Cruiser Yacht', cost: 4800000 },
];

const DEFAULT_GOALS = [{ id: 'g-1', name: 'Vice Beach Penthouse', cost: 2450000 }];

export function MoneyGoalPlannerTool() {
  const [goals, setGoals] = useLocalStorageState<{ id: string; name: string; cost: number }[]>(
    'leonida-money-goals',
    DEFAULT_GOALS
  );
  const [newName, setNewName] = useState('');
  const [newCost, setNewCost] = useState('1500000');
  const [currentCash, setCurrentCash] = useState(320000);
  const [hourlyRate, setHourlyRate] = useState(180000);
  const [hoursPerSession, setHoursPerSession] = useState(2);
  const [sessionsPerWeek, setSessionsPerWeek] = useState(4);

  const plan = useMemo(() => {
    const totalCost = goals.reduce((acc, g) => acc + g.cost, 0);
    const remaining = Math.max(0, totalCost - currentCash);
    const perSession = Math.max(1000, hourlyRate * hoursPerSession);
    const sessionsNeeded = Math.ceil(remaining / perSession);
    const hoursNeeded = Math.round((remaining / Math.max(1000, hourlyRate)) * 10) / 10;
    const daysNeeded = Math.ceil((sessionsNeeded / Math.max(1, sessionsPerWeek)) * 7);

    return { totalCost, remaining, perSession, sessionsNeeded, hoursNeeded, daysNeeded };
  }, [goals, currentCash, hourlyRate, hoursPerSession, sessionsPerWeek]);

  const addGoal = (label: string, cost: number) => {
    if (!label.trim() || cost <= 0) return;
    setGoals((prev) => [...prev, { id: `${Date.now()}-${Math.random()}`, name: label.trim(), cost }]);
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 rounded-xl border border-zinc-200 dark:border-[#27272A] bg-white dark:bg-[#18181B] p-6 space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-zinc-500">Current Bank Balance ($)</label>
            <input
              type="number"
              min={0}
              step={10000}
              value={currentCash}
              onChange={(e) => setCurrentCash(Number(e.target.value) || 0)}
              className="w-full h-11 px-3 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 font-mono-tabular text-sm"
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-zinc-500">Average Income Per Hour ($)</label>
            <input
              type="number"
              min={10000}
              step={10000}
              value={hourlyRate}
              onChange={(e) => setHourlyRate(Number(e.target.value) || 10000)}
              className="w-full h-11 px-3 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 font-mono-tabular text-sm"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-zinc-500">Hours / Session</label>
              <input
                type="number"
                min={0.5}
                max={12}
                step={0.5}
                value={hoursPerSession}
                onChange={(e) => setHoursPerSession(Number(e.target.value) || 1)}
                className="w-full h-11 px-3 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 font-mono-tabular text-sm"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-zinc-500">Sessions / Week</label>
              <input
                type="number"
                min={1}
                max={14}
                value={sessionsPerWeek}
                onChange={(e) => setSessionsPerWeek(Number(e.target.value) || 1)}
                className="w-full h-11 px-3 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 font-mono-tabular text-sm"
              />
            </div>
          </div>

          <div className="pt-2 border-t border-zinc-200 dark:border-zinc-800 space-y-2">
            <div className="text-xs font-medium text-zinc-500">Quick Add Preset Target</div>
            <div className="flex flex-wrap gap-2">
              {GOAL_PRESETS.map((p) => (
                <button
                  key={p.label}
                  type="button"
                  onClick={() => addGoal(p.label, p.cost)}
                  className="px-2.5 py-1.5 rounded-lg border border-zinc-300 dark:border-zinc-700 text-xs hover:border-pink-500"
                >
                  + {p.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex gap-2">
            <input
              type="text"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder="Custom item..."
              className="flex-1 h-10 px-3 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 text-sm"
            />
            <input
              type="number"
              value={newCost}
              onChange={(e) => setNewCost(e.target.value)}
              placeholder="Price"
              className="w-28 h-10 px-3 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 font-mono-tabular text-sm"
            />
            <button
              type="button"
              onClick={() => {
                addGoal(newName, Number(newCost));
                setNewName('');
              }}
              className="px-3 h-10 rounded-lg bg-gradient-to-r from-pink-500 to-cyan-500 text-white"
              aria-label="Add custom purchase goal"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="lg:col-span-7 space-y-4">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="rounded-xl border border-zinc-200 dark:border-[#27272A] bg-white dark:bg-[#18181B] p-4">
              <div className="text-xs text-zinc-500">Total Target</div>
              <div className="text-xl font-bold font-mono-tabular mt-1">${plan.totalCost.toLocaleString()}</div>
            </div>
            <div className="rounded-xl border border-zinc-200 dark:border-[#27272A] bg-white dark:bg-[#18181B] p-4">
              <div className="text-xs text-zinc-500">Still Needed</div>
              <div className="text-xl font-bold font-mono-tabular text-pink-500 mt-1">${plan.remaining.toLocaleString()}</div>
            </div>
            <div className="rounded-xl border border-zinc-200 dark:border-[#27272A] bg-white dark:bg-[#18181B] p-4">
              <div className="text-xs text-zinc-500">Sessions Left</div>
              <div className="text-xl font-bold font-mono-tabular text-cyan-500 mt-1">{plan.sessionsNeeded}</div>
            </div>
            <div className="rounded-xl border border-zinc-200 dark:border-[#27272A] bg-white dark:bg-[#18181B] p-4">
              <div className="text-xs text-zinc-500">Est. Calendar Days</div>
              <div className="text-xl font-bold font-mono-tabular mt-1">{plan.daysNeeded}d</div>
            </div>
          </div>

          <div className="rounded-xl border border-zinc-200 dark:border-[#27272A] bg-white dark:bg-[#18181B] p-5 space-y-3">
            <h3 className="text-sm font-semibold text-zinc-950 dark:text-white">Active Purchase Queue</h3>
            {goals.length === 0 ? (
              <p className="text-sm text-zinc-500 py-4">Add a supercar, penthouse, or business front to calculate your schedule.</p>
            ) : (
              <div className="divide-y divide-zinc-200 dark:divide-zinc-800">
                {goals.map((g) => (
                  <div key={g.id} className="py-3 flex items-center justify-between gap-4">
                    <div>
                      <div className="text-sm font-medium">{g.name}</div>
                      <div className="text-xs font-mono-tabular text-zinc-500">${g.cost.toLocaleString()}</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setGoals((prev) => prev.filter((item) => item.id !== g.id))}
                      className="text-zinc-400 hover:text-red-500"
                      aria-label={`Remove ${g.name}`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 19. VEHICLE COMPARISON TOOL
// ============================================================================
interface VehicleSpec {
  id: string;
  name: string;
  vehicleClass: string;
  price: number;
  drivetrain: string;
  speed: number;
  accel: number;
  braking: number;
  handling: number;
  armor: number;
}

const VEHICLES: VehicleSpec[] = [
  { id: 'cheetah-classic', name: 'Grotti Cheetah Classic', vehicleClass: 'Sports Classic', price: 865000, drivetrain: 'RWD', speed: 88, accel: 84, braking: 79, handling: 86, armor: 40 },
  { id: 'vice-banshee', name: 'Bravado Banshee GTS', vehicleClass: 'Super', price: 1980000, drivetrain: 'RWD', speed: 97, accel: 92, braking: 85, handling: 83, armor: 45 },
  { id: 'coquette-d10', name: 'Invetero Coquette D10', vehicleClass: 'Sports', price: 1510000, drivetrain: 'RWD', speed: 92, accel: 89, braking: 86, handling: 88, armor: 42 },
  { id: 'gauntlet-hellfire', name: 'Bravado Gauntlet Interceptor', vehicleClass: 'Muscle', price: 745000, drivetrain: 'RWD', speed: 86, accel: 91, braking: 72, handling: 70, armor: 65 },
  { id: 'toros-suv', name: 'Pegassi Toros Leonida', vehicleClass: 'SUV', price: 498000, drivetrain: 'AWD', speed: 83, accel: 85, braking: 76, handling: 79, armor: 72 },
  { id: 'kuruma-armored', name: 'Karin Armored Coupé', vehicleClass: 'Armored Sedan', price: 698000, drivetrain: 'AWD', speed: 80, accel: 82, braking: 78, handling: 81, armor: 95 },
  { id: 'shinobi-bike', name: 'Nagasaki Shinobi RS', vehicleClass: 'Motorcycle', price: 1240000, drivetrain: 'RWD', speed: 95, accel: 98, braking: 88, handling: 94, armor: 20 },
  { id: 'longfin-boat', name: 'Shitzu Longfin Offshore', vehicleClass: 'Speedboat', price: 1620000, drivetrain: 'Twin-Prop', speed: 89, accel: 80, braking: 64, handling: 77, armor: 55 },
];

export function VehicleComparisonTool() {
  const [leftId, setLeftId] = useState(VEHICLES[1].id);
  const [rightId, setRightId] = useState(VEHICLES[2].id);

  const left = VEHICLES.find((v) => v.id === leftId) || VEHICLES[0];
  const right = VEHICLES.find((v) => v.id === rightId) || VEHICLES[1];

  const stats: { label: string; key: keyof Pick<VehicleSpec, 'speed' | 'accel' | 'braking' | 'handling' | 'armor'> }[] = [
    { label: 'Top Speed', key: 'speed' },
    { label: 'Acceleration', key: 'accel' },
    { label: 'Braking', key: 'braking' },
    { label: 'Handling', key: 'handling' },
    { label: 'Armor / Durability', key: 'armor' },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 rounded-xl border border-zinc-200 dark:border-[#27272A] bg-white dark:bg-[#18181B] p-6">
        <div className="space-y-1.5">
          <label className="text-xs font-medium text-pink-500">Vehicle A</label>
          <select
            value={leftId}
            onChange={(e) => setLeftId(e.target.value)}
            className="w-full h-11 px-3 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 text-sm"
          >
            {VEHICLES.map((v) => (
              <option key={v.id} value={v.id}>{v.name} ({v.vehicleClass})</option>
            ))}
          </select>
        </div>
        <div className="space-y-1.5">
          <label className="text-xs font-medium text-cyan-500">Vehicle B</label>
          <select
            value={rightId}
            onChange={(e) => setRightId(e.target.value)}
            className="w-full h-11 px-3 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 text-sm"
          >
            {VEHICLES.map((v) => (
              <option key={v.id} value={v.id}>{v.name} ({v.vehicleClass})</option>
            ))}
          </select>
        </div>
      </div>

      <div className="rounded-xl border border-zinc-200 dark:border-[#27272A] bg-white dark:bg-[#18181B] p-6 space-y-6">
        <div className="grid grid-cols-2 gap-4 pb-4 border-b border-zinc-200 dark:border-zinc-800">
          <div>
            <div className="text-xs text-pink-500 font-semibold">{left.vehicleClass} · {left.drivetrain}</div>
            <div className="text-xl font-bold text-zinc-950 dark:text-white mt-0.5">{left.name}</div>
            <div className="text-sm font-mono-tabular text-zinc-500 mt-1">${left.price.toLocaleString()}</div>
          </div>
          <div className="text-right">
            <div className="text-xs text-cyan-500 font-semibold">{right.vehicleClass} · {right.drivetrain}</div>
            <div className="text-xl font-bold text-zinc-950 dark:text-white mt-0.5">{right.name}</div>
            <div className="text-sm font-mono-tabular text-zinc-500 mt-1">${right.price.toLocaleString()}</div>
          </div>
        </div>

        <div className="space-y-5">
          {stats.map((s) => {
            const vA = left[s.key];
            const vB = right[s.key];
            return (
              <div key={s.key} className="space-y-2">
                <div className="flex items-center justify-between text-xs font-medium">
                  <span className="font-mono-tabular text-pink-500">{vA}/100</span>
                  <span className="text-zinc-600 dark:text-zinc-300">{s.label}</span>
                  <span className="font-mono-tabular text-cyan-500">{vB}/100</span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div className="h-2.5 rounded-full bg-zinc-200 dark:bg-zinc-800 overflow-hidden flex justify-end">
                    <div className="h-full bg-pink-500 rounded-full" style={{ width: `${vA}%` }} />
                  </div>
                  <div className="h-2.5 rounded-full bg-zinc-200 dark:bg-zinc-800 overflow-hidden">
                    <div className="h-full bg-cyan-500 rounded-full" style={{ width: `${vB}%` }} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 20. 15-SLOT SAVE MANAGER
// ============================================================================
interface SaveSlot {
  slot: number;
  label: string;
  chapter: string;
  status: 'Active Rolling' | 'Missable Backup' | 'Free Roam' | '100% Milestone' | 'Empty';
  notes: string;
}

const DEFAULT_SLOTS: SaveSlot[] = Array.from({ length: 15 }, (_, idx) => {
  const slot = idx + 1;
  if (slot === 1) return { slot, label: 'Main Story Progression', chapter: 'Chapter 1', status: 'Active Rolling', notes: 'Overwrite regularly during missions.' };
  if (slot === 2) return { slot, label: 'Pre-Port Gellhorn Fork', chapter: 'Chapter 2', status: 'Missable Backup', notes: 'Do NOT overwrite — protects Clean Getaway trophy.' };
  if (slot === 3) return { slot, label: 'Pre-Downtown Finale Lock', chapter: 'Chapter 5', status: 'Missable Backup', notes: 'Point of no return backup.' };
  if (slot === 4) return { slot, label: 'Post-Story Free Roam & Safes', chapter: 'Epilogue', status: '100% Milestone', notes: 'Clean map sweep for stunt jumps.' };
  return { slot, label: `Available Slot ${slot}`, chapter: 'Unassigned', status: 'Empty', notes: '' };
});

export function SaveSlotManagerTool() {
  const [slots, setSlots] = useLocalStorageState<SaveSlot[]>('leonida-save-slots', DEFAULT_SLOTS);

  const updateSlot = (slotNum: number, patch: Partial<SaveSlot>) => {
    setSlots((prev) => prev.map((s) => (s.slot === slotNum ? { ...s, ...patch } : s)));
  };

  const exportJson = () => {
    const blob = new Blob([JSON.stringify(slots, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'leonida-15-save-slots.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-zinc-200 dark:border-[#27272A] bg-white dark:bg-[#18181B] p-5">
        <div className="text-sm text-zinc-600 dark:text-zinc-300">
          Plan all <strong className="font-mono-tabular">15</strong> manual save slots to keep missable checkpoints safe. Auto-saved locally.
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={exportJson}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold text-white bg-gradient-to-r from-pink-500 to-cyan-500"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export JSON</span>
          </button>
          <button
            type="button"
            onClick={() => setSlots(DEFAULT_SLOTS)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium border border-zinc-300 dark:border-zinc-700"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Template</span>
          </button>
        </div>
      </div>

      <div className="space-y-3">
        {slots.map((s) => (
          <div
            key={s.slot}
            className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center rounded-xl border border-zinc-200 dark:border-[#27272A] bg-white dark:bg-[#18181B] p-4"
          >
            <div className="md:col-span-1 font-mono-tabular text-sm font-bold text-pink-500">
              #{String(s.slot).padStart(2, '0')}
            </div>
            <div className="md:col-span-3">
              <input
                type="text"
                value={s.label}
                onChange={(e) => updateSlot(s.slot, { label: e.target.value })}
                aria-label={`Slot ${s.slot} label`}
                className="w-full h-9 px-2.5 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 text-sm font-medium"
              />
            </div>
            <div className="md:col-span-2">
              <input
                type="text"
                value={s.chapter}
                onChange={(e) => updateSlot(s.slot, { chapter: e.target.value })}
                aria-label={`Slot ${s.slot} chapter`}
                className="w-full h-9 px-2.5 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 text-xs"
              />
            </div>
            <div className="md:col-span-2">
              <select
                value={s.status}
                onChange={(e) => updateSlot(s.slot, { status: e.target.value as SaveSlot['status'] })}
                aria-label={`Slot ${s.slot} status`}
                className="w-full h-9 px-2 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 text-xs"
              >
                <option value="Active Rolling">Active Rolling</option>
                <option value="Missable Backup">Missable Backup</option>
                <option value="100% Milestone">100% Milestone</option>
                <option value="Free Roam">Free Roam</option>
                <option value="Empty">Empty</option>
              </select>
            </div>
            <div className="md:col-span-4">
              <input
                type="text"
                value={s.notes}
                placeholder="Mission note or warning..."
                onChange={(e) => updateSlot(s.slot, { notes: e.target.value })}
                aria-label={`Slot ${s.slot} notes`}
                className="w-full h-9 px-2.5 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 text-xs"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
