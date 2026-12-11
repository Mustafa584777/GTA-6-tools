'use client';

import React, { useMemo, useState } from 'react';
import { CheckCircle2, AlertTriangle, Copy, Check } from 'lucide-react';

interface HardwareTier {
  label: string;
  score: number;
  vram?: number;
}

const CPU_LIST: HardwareTier[] = [
  { label: 'Intel Core i5-10400 / Ryzen 5 3600 (6C)', score: 52 },
  { label: 'Intel Core i5-12400F / Ryzen 5 5600 (6C)', score: 70 },
  { label: 'Intel Core i5-13600K / Ryzen 7 5800X3D', score: 85 },
  { label: 'Intel Core i7-14700K / Ryzen 7 7700X', score: 94 },
  { label: 'Ryzen 7 7800X3D / 9800X3D / Core Ultra 9', score: 100 },
];

const GPU_LIST: HardwareTier[] = [
  { label: 'GTX 1660 Super / RX 5600 XT (6GB)', score: 38, vram: 6 },
  { label: 'RTX 3060 12GB / RX 6600 XT (8–12GB)', score: 58, vram: 12 },
  { label: 'RTX 4060 / RX 7600 XT (8–16GB)', score: 68, vram: 8 },
  { label: 'RTX 4060 Ti 16GB / RX 7700 XT (12–16GB)', score: 78, vram: 12 },
  { label: 'RTX 4070 Super / RTX 5070 / RX 7800 XT', score: 89, vram: 12 },
  { label: 'RTX 4080 Super / RTX 5080 / RX 7900 XTX', score: 98, vram: 16 },
];

// ============================================================================
// 5. PC REQUIREMENTS CHECKER
// ============================================================================
export function PcRequirementsCheckerTool() {
  const [cpuIdx, setCpuIdx] = useState(1);
  const [gpuIdx, setGpuIdx] = useState(2);
  const [ramGb, setRamGb] = useState(16);
  const [storage, setStorage] = useState<'hdd' | 'sata' | 'nvme'>('nvme');
  const [targetRes, setTargetRes] = useState<'1080p' | '1440p' | '4k'>('1440p');

  const analysis = useMemo(() => {
    const cpu = CPU_LIST[cpuIdx];
    const gpu = GPU_LIST[gpuIdx];
    const ramScore = ramGb >= 32 ? 100 : ramGb >= 16 ? 78 : 40;
    const storageScore = storage === 'nvme' ? 100 : storage === 'sata' ? 75 : 30;
    const resDemand = targetRes === '4k' ? 88 : targetRes === '1440p' ? 72 : 55;

    const weighted = Math.round(gpu.score * 0.45 + cpu.score * 0.3 + ramScore * 0.15 + storageScore * 0.1);
    const tier =
      weighted >= 86 && storage === 'nvme'
        ? 'Ultra / High-Refresh Ready'
        : weighted >= 70 && storage !== 'hdd'
        ? 'Recommended 60 FPS Ready'
        : weighted >= 52
        ? 'Minimum Playable (30–45 FPS)'
        : 'Below Recommended Baseline';

    const recommendations: string[] = [];
    if (storage === 'hdd') recommendations.push('Critical Upgrade: Move install to a PCIe NVMe Gen4 SSD to prevent severe texture pop-in.');
    if (ramGb < 16) recommendations.push('Upgrade system memory to at least 16GB (32GB ideal for smooth open-world streaming).');
    if (gpu.score < resDemand) recommendations.push(`For ${targetRes}, consider stepping up to a 12GB+ VRAM GPU or enabling Quality DLSS/FSR.`);
    if (cpu.score < gpu.score - 20) recommendations.push('Your CPU may limit 1% low frame rates in dense Downtown Vice traffic.');
    if (recommendations.length === 0) recommendations.push('Balanced build. No urgent hardware bottlenecks detected for your selected resolution.');

    return { weighted, tier, recommendations, cpu, gpu };
  }, [cpuIdx, gpuIdx, ramGb, storage, targetRes]);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 rounded-xl border border-zinc-200 dark:border-[#27272A] bg-white dark:bg-[#18181B] p-6">
        <div className="space-y-1.5">
          <label className="text-xs font-medium text-zinc-500">Processor (CPU)</label>
          <select
            value={cpuIdx}
            onChange={(e) => setCpuIdx(Number(e.target.value))}
            className="w-full h-11 px-3 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 text-sm"
          >
            {CPU_LIST.map((c, idx) => (
              <option key={c.label} value={idx}>{c.label}</option>
            ))}
          </select>
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-medium text-zinc-500">Graphics Card (GPU)</label>
          <select
            value={gpuIdx}
            onChange={(e) => setGpuIdx(Number(e.target.value))}
            className="w-full h-11 px-3 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 text-sm"
          >
            {GPU_LIST.map((g, idx) => (
              <option key={g.label} value={idx}>{g.label}</option>
            ))}
          </select>
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-medium text-zinc-500">System Memory (RAM)</label>
          <select
            value={ramGb}
            onChange={(e) => setRamGb(Number(e.target.value))}
            className="w-full h-11 px-3 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 text-sm"
          >
            <option value={8}>8 GB</option>
            <option value={16}>16 GB</option>
            <option value={32}>32 GB</option>
            <option value={64}>64 GB</option>
          </select>
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-medium text-zinc-500">Drive Type</label>
          <select
            value={storage}
            onChange={(e) => setStorage(e.target.value as 'hdd' | 'sata' | 'nvme')}
            className="w-full h-11 px-3 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 text-sm"
          >
            <option value="nvme">PCIe Gen4 / Gen3 NVMe SSD</option>
            <option value="sata">2.5&quot; SATA SSD</option>
            <option value="hdd">Mechanical Hard Drive (HDD)</option>
          </select>
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-medium text-zinc-500">Target Resolution</label>
          <div className="grid grid-cols-3 gap-2">
            {(['1080p', '1440p', '4k'] as const).map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setTargetRes(r)}
                className={`h-11 rounded-lg text-xs font-semibold uppercase ${
                  targetRes === r
                    ? 'bg-gradient-to-r from-pink-500 to-cyan-500 text-white'
                    : 'border border-zinc-300 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300'
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="rounded-xl border border-zinc-200 dark:border-[#27272A] bg-white dark:bg-[#18181B] p-6 space-y-2">
          <div className="text-xs text-zinc-500">Compatibility Score</div>
          <div className="text-4xl font-bold font-mono-tabular bg-gradient-to-r from-pink-500 to-cyan-500 bg-clip-text text-transparent">
            {analysis.weighted} / 100
          </div>
          <div className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">{analysis.tier}</div>
        </div>

        <div className="lg:col-span-2 rounded-xl border border-zinc-200 dark:border-[#27272A] bg-white dark:bg-[#18181B] p-6 space-y-3">
          <h3 className="text-sm font-semibold text-zinc-950 dark:text-white">Upgrade &amp; Tuning Assessment</h3>
          <ul className="space-y-2.5">
            {analysis.recommendations.map((rec) => (
              <li key={rec} className="flex items-start gap-2.5 text-sm text-zinc-600 dark:text-zinc-300">
                {rec.startsWith('Balanced') ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                ) : (
                  <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                )}
                <span>{rec}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 6. FPS ESTIMATOR
// ============================================================================
export function FpsEstimatorTool() {
  const [gpuIdx, setGpuIdx] = useState(3);
  const [cpuIdx, setCpuIdx] = useState(2);
  const [res, setRes] = useState<'1080p' | '1440p' | '4k'>('1440p');
  const [preset, setPreset] = useState<'Medium' | 'High' | 'Ultra' | 'Ultra + RT'>('High');
  const [upscale, setUpscale] = useState<'Native' | 'DLSS/FSR Quality' | 'DLSS/FSR Perf' | 'Frame Gen'>('DLSS/FSR Quality');

  const estimate = useMemo(() => {
    const gpu = GPU_LIST[gpuIdx];
    const cpu = CPU_LIST[cpuIdx];

    const resFactor = res === '4k' ? 0.52 : res === '1440p' ? 0.78 : 1.05;
    const presetFactor = preset === 'Ultra + RT' ? 0.68 : preset === 'Ultra' ? 0.82 : preset === 'High' ? 1.0 : 1.22;
    const upscaleFactor =
      upscale === 'Frame Gen' ? 1.58 : upscale === 'DLSS/FSR Perf' ? 1.38 : upscale === 'DLSS/FSR Quality' ? 1.24 : 1.0;

    const rawGpuFps = gpu.score * 1.15 * resFactor * presetFactor * upscaleFactor;
    const cpuCap = cpu.score * 1.35 * (upscale === 'Frame Gen' ? 1.45 : 1);
    const avgFps = Math.max(24, Math.min(185, Math.round(Math.min(rawGpuFps, cpuCap))));
    const onePctLow = Math.max(18, Math.round(avgFps * (cpu.score < 70 ? 0.66 : 0.77)));

    const vramEst =
      (res === '4k' ? 11.4 : res === '1440p' ? 8.9 : 7.1) +
      (preset === 'Ultra + RT' ? 2.4 : preset === 'Ultra' ? 1.2 : 0);

    const bottleneck =
      cpuCap < rawGpuFps - 12
        ? 'CPU-Bound in dense traffic'
        : (gpu.vram ?? 8) < vramEst
        ? 'VRAM-Bound (reduce texture pool or RT)'
        : 'Balanced GPU-bound scaling';

    return { avgFps, onePctLow, vramEst: vramEst.toFixed(1), bottleneck, gpuVram: gpu.vram ?? 8 };
  }, [gpuIdx, cpuIdx, res, preset, upscale]);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 rounded-xl border border-zinc-200 dark:border-[#27272A] bg-white dark:bg-[#18181B] p-6">
        <div className="space-y-1.5">
          <label className="text-xs font-medium text-zinc-500">GPU</label>
          <select
            value={gpuIdx}
            onChange={(e) => setGpuIdx(Number(e.target.value))}
            className="w-full h-11 px-3 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 text-sm"
          >
            {GPU_LIST.map((g, i) => (
              <option key={g.label} value={i}>{g.label}</option>
            ))}
          </select>
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-medium text-zinc-500">CPU</label>
          <select
            value={cpuIdx}
            onChange={(e) => setCpuIdx(Number(e.target.value))}
            className="w-full h-11 px-3 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 text-sm"
          >
            {CPU_LIST.map((c, i) => (
              <option key={c.label} value={i}>{c.label}</option>
            ))}
          </select>
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-medium text-zinc-500">Resolution</label>
          <select
            value={res}
            onChange={(e) => setRes(e.target.value as '1080p' | '1440p' | '4k')}
            className="w-full h-11 px-3 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 text-sm"
          >
            <option value="1080p">1920 × 1080 (1080p)</option>
            <option value="1440p">2560 × 1440 (1440p)</option>
            <option value="4k">3840 × 2160 (4K UHD)</option>
          </select>
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-medium text-zinc-500">Graphics Preset</label>
          <select
            value={preset}
            onChange={(e) => setPreset(e.target.value as 'Medium' | 'High' | 'Ultra' | 'Ultra + RT')}
            className="w-full h-11 px-3 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 text-sm"
          >
            <option value="Medium">Medium</option>
            <option value="High">High</option>
            <option value="Ultra">Ultra</option>
            <option value="Ultra + RT">Ultra + Ray Tracing</option>
          </select>
        </div>

        <div className="space-y-1.5 md:col-span-2">
          <label className="text-xs font-medium text-zinc-500">Upscaling &amp; Frame Generation</label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {(['Native', 'DLSS/FSR Quality', 'DLSS/FSR Perf', 'Frame Gen'] as const).map((u) => (
              <button
                key={u}
                type="button"
                onClick={() => setUpscale(u)}
                className={`h-11 px-2 rounded-lg text-xs font-medium ${
                  upscale === u
                    ? 'bg-gradient-to-r from-pink-500 to-cyan-500 text-white'
                    : 'border border-zinc-300 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300'
                }`}
              >
                {u}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-xl border border-zinc-200 dark:border-[#27272A] bg-white dark:bg-[#18181B] p-6">
          <div className="text-xs text-zinc-500">Estimated Average FPS</div>
          <div className="text-4xl font-bold font-mono-tabular text-cyan-500 mt-1">
            {estimate.avgFps} FPS
          </div>
          <div className="text-xs text-zinc-500 mt-1 font-mono-tabular">
            1% Low: ~{estimate.onePctLow} FPS
          </div>
        </div>

        <div className="rounded-xl border border-zinc-200 dark:border-[#27272A] bg-white dark:bg-[#18181B] p-6">
          <div className="text-xs text-zinc-500">Projected VRAM Usage</div>
          <div className="text-3xl font-bold font-mono-tabular text-zinc-950 dark:text-white mt-1">
            {estimate.vramEst} GB
          </div>
          <div className="text-xs text-zinc-500 mt-1 font-mono-tabular">
            Selected GPU VRAM: {estimate.gpuVram} GB
          </div>
        </div>

        <div className="rounded-xl border border-zinc-200 dark:border-[#27272A] bg-white dark:bg-[#18181B] p-6">
          <div className="text-xs text-zinc-500">Bottleneck Analysis</div>
          <div className="text-base font-semibold text-zinc-950 dark:text-white mt-2">
            {estimate.bottleneck}
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 7. DOWNLOAD & STORAGE CALCULATOR
// ============================================================================
export function DownloadStorageCalculatorTool() {
  const [speedMbps, setSpeedMbps] = useState(250);
  const [sizeGb, setSizeGb] = useState(185);
  const [driveType, setDriveType] = useState<'gen4' | 'gen3' | 'sata'>('gen4');

  const result = useMemo(() => {
    const megabytesPerSec = (speedMbps * 0.9) / 8; // 90% real-world overhead factor
    const totalMb = sizeGb * 1024;
    const downloadSeconds = Math.round(totalMb / Math.max(0.5, megabytesPerSec));

    const unpackRateMbSec = driveType === 'gen4' ? 950 : driveType === 'gen3' ? 550 : 240;
    const unpackMinutes = Math.max(2, Math.round(totalMb / unpackRateMbSec / 60));

    const recommendedFreeGb = Math.round(sizeGb * 1.45);
    const hours = Math.floor(downloadSeconds / 3600);
    const mins = Math.floor((downloadSeconds % 3600) / 60);

    return {
      formattedTime: hours > 0 ? `${hours}h ${mins}m` : `${mins} min`,
      realSpeedMb: megabytesPerSec.toFixed(1),
      unpackMinutes,
      recommendedFreeGb,
    };
  }, [speedMbps, sizeGb, driveType]);

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-zinc-200 dark:border-[#27272A] bg-white dark:bg-[#18181B] p-6 space-y-6">
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <label htmlFor="dl-speed" className="font-medium text-zinc-900 dark:text-zinc-100">
              Internet Speed (Mbps)
            </label>
            <span className="font-mono-tabular font-bold text-cyan-500">{speedMbps} Mbps</span>
          </div>
          <input
            id="dl-speed"
            type="range"
            min={15}
            max={2000}
            step={5}
            value={speedMbps}
            onChange={(e) => setSpeedMbps(Number(e.target.value))}
            className="w-full accent-pink-500"
          />
          <div className="flex flex-wrap gap-2 pt-1">
            {[25, 100, 300, 500, 1000].map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => setSpeedMbps(preset)}
                className="px-3 py-1.5 rounded-lg text-xs font-mono-tabular border border-zinc-200 dark:border-zinc-700 hover:border-pink-500"
              >
                {preset} Mbps
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-zinc-500">Estimated Download Size (GB)</label>
            <select
              value={sizeGb}
              onChange={(e) => setSizeGb(Number(e.target.value))}
              className="w-full h-11 px-3 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 text-sm"
            >
              <option value={155}>Console Standard (~155 GB)</option>
              <option value={185}>Console + Day-One Patch (~185 GB)</option>
              <option value={220}>PC High-Res Texture Pack (~220 GB)</option>
            </select>
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-zinc-500">SSD Unpacking Tier</label>
            <select
              value={driveType}
              onChange={(e) => setDriveType(e.target.value as 'gen4' | 'gen3' | 'sata')}
              className="w-full h-11 px-3 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 text-sm"
            >
              <option value="gen4">PCIe Gen4 NVMe (PS5 / Modern PC)</option>
              <option value="gen3">PCIe Gen3 NVMe</option>
              <option value="sata">SATA SSD</option>
            </select>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-xl border border-zinc-200 dark:border-[#27272A] bg-white dark:bg-[#18181B] p-6">
          <div className="text-xs text-zinc-500">Estimated Download Time</div>
          <div className="text-3xl font-bold font-mono-tabular text-pink-500 mt-1">{result.formattedTime}</div>
          <div className="text-xs text-zinc-500 mt-1 font-mono-tabular">~{result.realSpeedMb} MB/s sustained</div>
        </div>
        <div className="rounded-xl border border-zinc-200 dark:border-[#27272A] bg-white dark:bg-[#18181B] p-6">
          <div className="text-xs text-zinc-500">Pre-Load Unpacking Time</div>
          <div className="text-3xl font-bold font-mono-tabular text-cyan-500 mt-1">{result.unpackMinutes} min</div>
          <div className="text-xs text-zinc-500 mt-1">Encrypted archive decryption</div>
        </div>
        <div className="rounded-xl border border-zinc-200 dark:border-[#27272A] bg-white dark:bg-[#18181B] p-6">
          <div className="text-xs text-zinc-500">Recommended Free SSD Space</div>
          <div className="text-3xl font-bold font-mono-tabular text-zinc-950 dark:text-white mt-1">
            {result.recommendedFreeGb} GB
          </div>
          <div className="text-xs text-zinc-500 mt-1">Includes unpacking staging buffer</div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 8. CONTROLLER SENSITIVITY CONVERTER
// ============================================================================
export function ControllerSensitivityConverterTool() {
  const [sourceGame, setSourceGame] = useState<'gtav' | 'cod' | 'apex' | 'fortnite'>('gtav');
  const [sensInput, setSensInput] = useState(6);
  const [deadzonePct, setDeadzonePct] = useState(7);
  const [copied, setCopied] = useState(false);

  const converted = useMemo(() => {
    const scales: Record<typeof sourceGame, number> = {
      gtav: 1.0,
      cod: 0.72,
      apex: 1.25,
      fortnite: 0.9,
    };
    const maxMap: Record<typeof sourceGame, number> = {
      gtav: 10,
      cod: 20,
      apex: 8,
      fortnite: 10,
    };
    const normalized = Math.min(1, Math.max(0.1, sensInput / maxMap[sourceGame]));
    const leonidaLook = Math.round(normalized * 10 * scales[sourceGame] * 10) / 10;
    const clampedLook = Math.min(10, Math.max(1, leonidaLook));
    const adsScale = Math.round(clampedLook * 0.78 * 10) / 10;
    const responseCurve = sourceGame === 'cod' || sourceGame === 'apex' ? 'Dynamic / S-Curve' : 'Standard Linear';

    return { clampedLook, adsScale, deadzonePct, responseCurve };
  }, [sourceGame, sensInput, deadzonePct]);

  const copySettings = () => {
    const text = `Leonida Baseline -> Look: ${converted.clampedLook}/10 | ADS: ${converted.adsScale}/10 | Deadzone: ${converted.deadzonePct}% | Curve: ${converted.responseCurve}`;
    navigator.clipboard?.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 rounded-xl border border-zinc-200 dark:border-[#27272A] bg-white dark:bg-[#18181B] p-6">
        <div className="space-y-1.5">
          <label className="text-xs font-medium text-zinc-500">Source Game</label>
          <select
            value={sourceGame}
            onChange={(e) => setSourceGame(e.target.value as 'gtav' | 'cod' | 'apex' | 'fortnite')}
            className="w-full h-11 px-3 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 text-sm"
          >
            <option value="gtav">GTA V / RDR2 (1–10 scale)</option>
            <option value="cod">Call of Duty (1–20 scale)</option>
            <option value="apex">Apex Legends (1–8 scale)</option>
            <option value="fortnite">Fortnite (1–10 scale)</option>
          </select>
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-medium text-zinc-500">Current Look Sensitivity</label>
          <input
            type="number"
            min={1}
            max={20}
            step={0.5}
            value={sensInput}
            onChange={(e) => setSensInput(Number(e.target.value) || 1)}
            className="w-full h-11 px-3 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 text-sm font-mono-tabular"
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-medium text-zinc-500">Stick Deadzone ({deadzonePct}%)</label>
          <input
            type="range"
            min={2}
            max={20}
            value={deadzonePct}
            onChange={(e) => setDeadzonePct(Number(e.target.value))}
            className="w-full mt-3 accent-cyan-500"
          />
        </div>
      </div>

      <div className="rounded-xl border border-zinc-200 dark:border-[#27272A] bg-white dark:bg-[#18181B] p-6 space-y-5">
        <div className="flex items-center justify-between gap-4">
          <h3 className="text-base font-semibold text-zinc-950 dark:text-white">
            Recommended Leonida Controller Profile
          </h3>
          <button
            type="button"
            onClick={copySettings}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold text-white bg-gradient-to-r from-pink-500 to-cyan-500"
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied Profile' : 'Copy Settings'}</span>
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="p-4 rounded-lg bg-zinc-100 dark:bg-zinc-900">
            <div className="text-xs text-zinc-500">Third-Person Look</div>
            <div className="text-2xl font-bold font-mono-tabular text-pink-500 mt-1">{converted.clampedLook} / 10</div>
          </div>
          <div className="p-4 rounded-lg bg-zinc-100 dark:bg-zinc-900">
            <div className="text-xs text-zinc-500">ADS Aim Sensitivity</div>
            <div className="text-2xl font-bold font-mono-tabular text-cyan-500 mt-1">{converted.adsScale} / 10</div>
          </div>
          <div className="p-4 rounded-lg bg-zinc-100 dark:bg-zinc-900">
            <div className="text-xs text-zinc-500">Inner Deadzone</div>
            <div className="text-2xl font-bold font-mono-tabular text-zinc-950 dark:text-white mt-1">{converted.deadzonePct}%</div>
          </div>
          <div className="p-4 rounded-lg bg-zinc-100 dark:bg-zinc-900">
            <div className="text-xs text-zinc-500">Response Curve</div>
            <div className="text-sm font-semibold text-zinc-950 dark:text-white mt-2">{converted.responseCurve}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
