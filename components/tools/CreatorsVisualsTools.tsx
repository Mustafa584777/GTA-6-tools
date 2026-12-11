'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Download, RotateCcw, Upload, Check, Copy } from 'lucide-react';

// ============================================================================
// 14. LEONIDA LICENSE PLATE GENERATOR (HTML5 CANVAS -> PNG)
// ============================================================================
interface PlateTheme {
  id: string;
  label: string;
  bgStart: string;
  bgEnd: string;
  textColor: string;
  headerColor: string;
  borderColor: string;
}

const PLATE_THEMES: PlateTheme[] = [
  { id: 'sunshine', label: 'Sunshine Leonida', bgStart: '#FFFDF7', bgEnd: '#FFE4E6', textColor: '#0F172A', headerColor: '#EC4899', borderColor: '#06B6D4' },
  { id: 'sunset', label: 'Vice Sunset Neon', bgStart: '#18181B', bgEnd: '#3B0764', textColor: '#F8FAFC', headerColor: '#EC4899', borderColor: '#06B6D4' },
  { id: 'carbon', label: 'Midnight Carbon', bgStart: '#09090B', bgEnd: '#18181B', textColor: '#22D3EE', headerColor: '#A1A1AA', borderColor: '#EC4899' },
  { id: 'ocean', label: 'Ocean Drive Palm', bgStart: '#ECFEFF', bgEnd: '#CCFBF1', textColor: '#0F172A', headerColor: '#0891B2', borderColor: '#0D9488' },
];

export function LicensePlateGeneratorTool() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [plateText, setPlateText] = useState('VICE6');
  const [subtitle, setSubtitle] = useState('SUNSHINE STATE');
  const [themeId, setThemeId] = useState('sunset');
  const [showSticker, setShowSticker] = useState(true);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const theme = PLATE_THEMES.find((t) => t.id === themeId) || PLATE_THEMES[0];
    const w = canvas.width;
    const h = canvas.height;

    ctx.clearRect(0, 0, w, h);

    // Plate Rounded Rect
    const r = 28;
    ctx.beginPath();
    ctx.roundRect(12, 12, w - 24, h - 24, r);
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, theme.bgStart);
    grad.addColorStop(1, theme.bgEnd);
    ctx.fillStyle = grad;
    ctx.fill();

    ctx.lineWidth = 8;
    ctx.strokeStyle = theme.borderColor;
    ctx.stroke();

    // Screw holes
    [
      [70, 50],
      [w - 70, 50],
      [70, h - 50],
      [w - 70, h - 50],
    ].forEach(([sx, sy]) => {
      ctx.beginPath();
      ctx.arc(sx, sy, 10, 0, Math.PI * 2);
      ctx.fillStyle = '#52525B';
      ctx.fill();
    });

    // Header text
    ctx.fillStyle = theme.headerColor;
    ctx.font = 'bold 42px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('LEONIDA', w / 2, 76);

    // Main Plate Code
    ctx.fillStyle = theme.textColor;
    ctx.font = 'bold 148px monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText((plateText || 'LEONIDA').toUpperCase(), w / 2, h / 2 + 12);

    // Bottom Subtitle
    ctx.fillStyle = theme.headerColor;
    ctx.font = 'bold 26px sans-serif';
    ctx.textBaseline = 'alphabetic';
    ctx.fillText((subtitle || 'SUNSHINE STATE').toUpperCase(), w / 2, h - 42);

    // Registration Sticker
    if (showSticker) {
      ctx.fillStyle = '#F59E0B';
      ctx.beginPath();
      ctx.roundRect(w - 150, 34, 88, 44, 8);
      ctx.fill();
      ctx.fillStyle = '#09090B';
      ctx.font = 'bold 22px monospace';
      ctx.fillText('26', w - 106, 63);
    }
  }, [plateText, subtitle, themeId, showSticker]);

  const downloadPng = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement('a');
    link.download = `leonida-plate-${(plateText || 'custom').toLowerCase()}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 rounded-xl border border-zinc-200 dark:border-[#27272A] bg-white dark:bg-[#18181B] p-6 space-y-5">
          <div className="space-y-1.5">
            <label htmlFor="plate-code" className="text-xs font-medium text-zinc-500">
              Plate Text (Max 8 characters)
            </label>
            <input
              id="plate-code"
              type="text"
              maxLength={8}
              value={plateText}
              onChange={(e) => setPlateText(e.target.value.toUpperCase())}
              className="w-full h-11 px-3 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 font-mono-tabular text-lg tracking-widest uppercase"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="plate-sub" className="text-xs font-medium text-zinc-500">
              Bottom Motto
            </label>
            <input
              id="plate-sub"
              type="text"
              maxLength={22}
              value={subtitle}
              onChange={(e) => setSubtitle(e.target.value.toUpperCase())}
              className="w-full h-11 px-3 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 text-sm uppercase"
            />
          </div>

          <div className="space-y-2">
            <div className="text-xs font-medium text-zinc-500">Plate Style</div>
            <div className="grid grid-cols-2 gap-2">
              {PLATE_THEMES.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setThemeId(t.id)}
                  className={`px-3 py-2.5 rounded-lg text-xs font-medium border text-left ${
                    themeId === t.id
                      ? 'border-pink-500 bg-pink-500/10 text-pink-600 dark:text-pink-400'
                      : 'border-zinc-200 dark:border-zinc-700'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <label className="flex items-center gap-2.5 text-sm text-zinc-700 dark:text-zinc-300 cursor-pointer">
            <input
              type="checkbox"
              checked={showSticker}
              onChange={(e) => setShowSticker(e.target.checked)}
              className="rounded accent-pink-500"
            />
            <span>Include &apos;26 Year Decal</span>
          </label>

          <button
            type="button"
            onClick={downloadPng}
            className="w-full inline-flex items-center justify-center gap-2 h-11 rounded-lg text-sm font-semibold text-white bg-gradient-to-r from-pink-500 to-cyan-500 hover:opacity-95"
          >
            <Download className="w-4 h-4" />
            <span>Download High-Res PNG</span>
          </button>
        </div>

        <div className="lg:col-span-7 rounded-xl border border-zinc-200 dark:border-[#27272A] bg-zinc-100 dark:bg-[#18181B] p-6 flex flex-col items-center justify-center">
          <canvas
            ref={canvasRef}
            width={960}
            height={480}
            className="w-full max-w-2xl h-auto rounded-lg shadow-lg"
          />
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 15. THUMBNAIL & BANNER MAKER
// ============================================================================
export function ThumbnailBannerMakerTool() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [format, setFormat] = useState<'16:9' | '9:16'>('16:9');
  const [headline, setHeadline] = useState('ALL SAFE CODES');
  const [subline, setSubline] = useState('FASTEST 100% ROUTE IN LEONIDA');
  const [cornerTag, setCornerTag] = useState('2026 GUIDE');
  const [palette, setPalette] = useState<'pink-cyan' | 'amber-pink' | 'cyan-emerald'>('pink-cyan');

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = format === '16:9' ? 1280 : 1080;
    const h = format === '16:9' ? 720 : 1920;
    canvas.width = w;
    canvas.height = h;

    const colors =
      palette === 'pink-cyan'
        ? ['#EC4899', '#06B6D4']
        : palette === 'amber-pink'
        ? ['#F59E0B', '#EC4899']
        : ['#06B6D4', '#10B981'];

    // Background
    ctx.fillStyle = '#09090B';
    ctx.fillRect(0, 0, w, h);

    // Subtle atmospheric radial glow
    const rg = ctx.createRadialGradient(w * 0.7, h * 0.3, 40, w * 0.7, h * 0.3, w * 0.75);
    rg.addColorStop(0, `${colors[0]}55`);
    rg.addColorStop(0.5, `${colors[1]}22`);
    rg.addColorStop(1, '#09090B');
    ctx.fillStyle = rg;
    ctx.fillRect(0, 0, w, h);

    // Neon Border Frame
    const lg = ctx.createLinearGradient(0, 0, w, h);
    lg.addColorStop(0, colors[0]);
    lg.addColorStop(1, colors[1]);
    ctx.strokeStyle = lg;
    ctx.lineWidth = 18;
    ctx.strokeRect(18, 18, w - 36, h - 36);

    // Corner Tag
    if (cornerTag.trim()) {
      ctx.fillStyle = lg;
      ctx.beginPath();
      ctx.roundRect(64, 64, 300, 62, 12);
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 30px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(cornerTag.toUpperCase(), 214, 106);
    }

    // Main Headline
    ctx.textAlign = 'left';
    ctx.fillStyle = '#FFFFFF';
    const mainSize = format === '16:9' ? 112 : 108;
    ctx.font = `900 ${mainSize}px sans-serif`;
    const words = headline.toUpperCase().split(' ');
    const lines: string[] = [];
    let current = '';
    words.forEach((word) => {
      const test = current ? `${current} ${word}` : word;
      if (ctx.measureText(test).width > w - 140) {
        lines.push(current);
        current = word;
      } else {
        current = test;
      }
    });
    if (current) lines.push(current);

    const startY = format === '16:9' ? h * 0.48 : h * 0.44;
    lines.forEach((line, idx) => {
      ctx.fillText(line, 68, startY + idx * (mainSize * 1.1));
    });

    // Subheadline
    ctx.fillStyle = colors[1];
    ctx.font = 'bold 42px sans-serif';
    ctx.fillText(subline.toUpperCase(), 68, startY + lines.length * (mainSize * 1.1) + 32);
  }, [format, headline, subline, cornerTag, palette]);

  const exportPng = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement('a');
    link.download = `leonida-thumbnail-${format === '16:9' ? 'youtube' : 'shorts'}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <div className="lg:col-span-4 rounded-xl border border-zinc-200 dark:border-[#27272A] bg-white dark:bg-[#18181B] p-6 space-y-4">
        <div className="grid grid-cols-2 gap-2">
          {(['16:9', '9:16'] as const).map((fmt) => (
            <button
              key={fmt}
              type="button"
              onClick={() => setFormat(fmt)}
              className={`h-10 rounded-lg text-xs font-semibold ${
                format === fmt ? 'bg-gradient-to-r from-pink-500 to-cyan-500 text-white' : 'border border-zinc-300 dark:border-zinc-700'
              }`}
            >
              {fmt === '16:9' ? 'YouTube (16:9)' : 'Shorts (9:16)'}
            </button>
          ))}
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-medium text-zinc-500">Main Headline</label>
          <input
            type="text"
            value={headline}
            onChange={(e) => setHeadline(e.target.value)}
            className="w-full h-11 px-3 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 text-sm"
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-medium text-zinc-500">Subheadline</label>
          <input
            type="text"
            value={subline}
            onChange={(e) => setSubline(e.target.value)}
            className="w-full h-11 px-3 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 text-sm"
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-medium text-zinc-500">Top Tag</label>
          <input
            type="text"
            maxLength={14}
            value={cornerTag}
            onChange={(e) => setCornerTag(e.target.value)}
            className="w-full h-11 px-3 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 text-sm"
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-medium text-zinc-500">Neon Gradient</label>
          <select
            value={palette}
            onChange={(e) => setPalette(e.target.value as 'pink-cyan' | 'amber-pink' | 'cyan-emerald')}
            className="w-full h-11 px-3 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 text-sm"
          >
            <option value="pink-cyan">Vice Sunset (Pink → Cyan)</option>
            <option value="amber-pink">Golden Hour (Amber → Pink)</option>
            <option value="cyan-emerald">Keys Night (Cyan → Emerald)</option>
          </select>
        </div>

        <button
          type="button"
          onClick={exportPng}
          className="w-full inline-flex items-center justify-center gap-2 h-11 rounded-lg text-sm font-semibold text-white bg-gradient-to-r from-pink-500 to-cyan-500"
        >
          <Download className="w-4 h-4" />
          <span>Download PNG</span>
        </button>
      </div>

      <div className="lg:col-span-8 rounded-xl border border-zinc-200 dark:border-[#27272A] bg-zinc-100 dark:bg-[#18181B] p-6 flex items-center justify-center">
        <canvas
          ref={canvasRef}
          className={`${format === '16:9' ? 'w-full max-w-2xl' : 'max-h-[460px] w-auto'} rounded-lg shadow-lg`}
        />
      </div>
    </div>
  );
}

// ============================================================================
// 16. MEME GENERATOR
// ============================================================================
const MEME_BACKDROPS = [
  { id: 'sunset', label: 'Vice Sunset Grid', c1: '#EC4899', c2: '#09090B' },
  { id: 'wanted', label: 'Six-Star Heat', c1: '#DC2626', c2: '#18181B' },
  { id: 'keys', label: 'Leonida Keys Twilight', c1: '#06B6D4', c2: '#0F172A' },
];

export function MemeGeneratorTool() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [topText, setTopText] = useState('ME: SAVING $120K FOR A PENTHOUSE');
  const [bottomText, setBottomText] = useState('ALSO ME: SPENDS IT ALL ON TWIN-TURBO NEON');
  const [backdrop, setBackdrop] = useState(MEME_BACKDROPS[0].id);
  const [uploadedImg, setUploadedImg] = useState<HTMLImageElement | null>(null);
  const [fontSize, setFontSize] = useState(44);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = 900;
    const h = 650;
    canvas.width = w;
    canvas.height = h;

    if (uploadedImg) {
      ctx.drawImage(uploadedImg, 0, 0, w, h);
    } else {
      const theme = MEME_BACKDROPS.find((b) => b.id === backdrop) || MEME_BACKDROPS[0];
      const grad = ctx.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, theme.c1);
      grad.addColorStop(1, theme.c2);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Perspective synth grid lines
      ctx.strokeStyle = 'rgba(255,255,255,0.14)';
      ctx.lineWidth = 2;
      for (let y = h * 0.55; y < h; y += 34) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }
      for (let x = -300; x <= w + 300; x += 90) {
        ctx.beginPath();
        ctx.moveTo(w / 2, h * 0.52);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
    }

    const drawCaption = (text: string, y: number) => {
      ctx.font = `900 ${fontSize}px Impact, sans-serif`;
      ctx.textAlign = 'center';
      ctx.lineWidth = 8;
      ctx.strokeStyle = '#000000';
      ctx.fillStyle = '#FFFFFF';
      const words = text.toUpperCase().split(' ');
      const lines: string[] = [];
      let line = '';
      words.forEach((word) => {
        const test = line ? `${line} ${word}` : word;
        if (ctx.measureText(test).width > w - 64) {
          lines.push(line);
          line = word;
        } else {
          line = test;
        }
      });
      if (line) lines.push(line);
      lines.forEach((l, i) => {
        const offset = y < h / 2 ? i * (fontSize + 8) : -(lines.length - 1 - i) * (fontSize + 8);
        ctx.strokeText(l, w / 2, y + offset);
        ctx.fillText(l, w / 2, y + offset);
      });
    };

    if (topText.trim()) drawCaption(topText, 70);
    if (bottomText.trim()) drawCaption(bottomText, h - 36);
  }, [topText, bottomText, backdrop, uploadedImg, fontSize]);

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => setUploadedImg(img);
      img.src = reader.result as string;
    };
    reader.readAsDataURL(file);
  };

  const downloadMeme = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement('a');
    link.download = 'leonida-meme.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <div className="lg:col-span-5 rounded-xl border border-zinc-200 dark:border-[#27272A] bg-white dark:bg-[#18181B] p-6 space-y-4">
        <div className="space-y-1.5">
          <label className="text-xs font-medium text-zinc-500">Top Caption</label>
          <input
            type="text"
            value={topText}
            onChange={(e) => setTopText(e.target.value)}
            className="w-full h-11 px-3 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 text-sm"
          />
        </div>
        <div className="space-y-1.5">
          <label className="text-xs font-medium text-zinc-500">Bottom Caption</label>
          <input
            type="text"
            value={bottomText}
            onChange={(e) => setBottomText(e.target.value)}
            className="w-full h-11 px-3 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 text-sm"
          />
        </div>
        <div className="space-y-1.5">
          <label className="text-xs font-medium text-zinc-500">Text Size ({fontSize}px)</label>
          <input
            type="range"
            min={28}
            max={64}
            value={fontSize}
            onChange={(e) => setFontSize(Number(e.target.value))}
            className="w-full accent-pink-500"
          />
        </div>
        <div className="space-y-1.5">
          <div className="text-xs font-medium text-zinc-500">Backdrop Theme</div>
          <div className="flex flex-wrap gap-2">
            {MEME_BACKDROPS.map((b) => (
              <button
                key={b.id}
                type="button"
                onClick={() => {
                  setUploadedImg(null);
                  setBackdrop(b.id);
                }}
                className={`px-3 py-2 rounded-lg text-xs font-medium ${
                  !uploadedImg && backdrop === b.id
                    ? 'bg-gradient-to-r from-pink-500 to-cyan-500 text-white'
                    : 'border border-zinc-300 dark:border-zinc-700'
                }`}
              >
                {b.label}
              </button>
            ))}
          </div>
        </div>
        <label className="flex items-center justify-center gap-2 h-10 rounded-lg border border-dashed border-zinc-400 dark:border-zinc-600 text-xs font-medium cursor-pointer hover:border-cyan-500">
          <Upload className="w-3.5 h-3.5" />
          <span>Or Upload Screenshot</span>
          <input type="file" accept="image/*" onChange={handleUpload} className="sr-only" />
        </label>
        <button
          type="button"
          onClick={downloadMeme}
          className="w-full inline-flex items-center justify-center gap-2 h-11 rounded-lg text-sm font-semibold text-white bg-gradient-to-r from-pink-500 to-cyan-500"
        >
          <Download className="w-4 h-4" />
          <span>Download Meme PNG</span>
        </button>
      </div>

      <div className="lg:col-span-7 rounded-xl border border-zinc-200 dark:border-[#27272A] bg-zinc-100 dark:bg-[#18181B] p-6 flex items-center justify-center">
        <canvas ref={canvasRef} className="w-full max-w-xl h-auto rounded-lg shadow-lg" />
      </div>
    </div>
  );
}

// ============================================================================
// 17. WHICH CHARACTER ARCHETYPE ARE YOU? (9-QUESTION QUIZ)
// ============================================================================
interface QuizQuestion {
  q: string;
  options: { label: string; archetype: 'tactician' | 'driver' | 'mogul' | 'wildcard' }[];
}

const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    q: '1. Before hitting a downtown bank vault, what is your first move?',
    options: [
      { label: 'Map camera blind spots and guard shifts', archetype: 'tactician' },
      { label: 'Tune a twin-turbo escape car and check alleys', archetype: 'driver' },
      { label: 'Bribe the night manager for the alarm code', archetype: 'mogul' },
      { label: 'Kick the door early and improvise', archetype: 'wildcard' },
    ],
  },
  {
    q: '2. Which Leonida district feels most like home?',
    options: [
      { label: 'Downtown Vice high-rise rooftops', archetype: 'tactician' },
      { label: 'Seven-Mile Causeway at 2:00 AM', archetype: 'driver' },
      { label: 'Ocean Drive VIP clubs & marinas', archetype: 'mogul' },
      { label: 'Port Gellhorn back-alley docks', archetype: 'wildcard' },
    ],
  },
  {
    q: '3. How do you spend your first $500,000 payout?',
    options: [
      { label: 'Suppressed gear, armor, and recon tech', archetype: 'tactician' },
      { label: 'Maxed engine, brakes, and handling upgrades', archetype: 'driver' },
      { label: 'Nightclub front for passive daily cash', archetype: 'mogul' },
      { label: 'Chrome speedboat and zero savings', archetype: 'wildcard' },
    ],
  },
  {
    q: '4. Your getaway route gets blocked by a police roadblock. You:',
    options: [
      { label: 'Cut into a pre-scouted underground tunnel', archetype: 'tactician' },
      { label: 'Thread the narrow gap at 140 mph', archetype: 'driver' },
      { label: 'Swap into an unmarked valet sedan nearby', archetype: 'mogul' },
      { label: 'Launch off the nearest construction ramp', archetype: 'wildcard' },
    ],
  },
  {
    q: '5. Pick your ideal crew role:',
    options: [
      { label: 'Vault Hacker & Planner', archetype: 'tactician' },
      { label: 'Wheelman / Pilot', archetype: 'driver' },
      { label: 'Financier & Negotiator', archetype: 'mogul' },
      { label: 'Heavy Breacher & Crowd Control', archetype: 'wildcard' },
    ],
  },
  {
    q: '6. What ruins a mission faster than anything else?',
    options: [
      { label: 'Teammates ignoring the stealth timer', archetype: 'tactician' },
      { label: 'Slow acceleration in a getaway car', archetype: 'driver' },
      { label: 'Losing 20% of the take to sloppy damage', archetype: 'mogul' },
      { label: 'Overthinking instead of moving fast', archetype: 'wildcard' },
    ],
  },
  {
    q: '7. Favorite free-roam pastime between story chapters:',
    options: [
      { label: 'Cracking unmarked safes cleanly', archetype: 'tactician' },
      { label: 'Clearing all 50 stunt jumps', archetype: 'driver' },
      { label: 'Managing business fronts and safes', archetype: 'mogul' },
      { label: 'Chasing five-star heat on the water', archetype: 'wildcard' },
    ],
  },
  {
    q: '8. What is your signature ride style?',
    options: [
      { label: 'Matte-black armored sports sedan', archetype: 'tactician' },
      { label: 'Lightweight carbon coupe with slick tires', archetype: 'driver' },
      { label: 'Convertible grand tourer in pearl white', archetype: 'mogul' },
      { label: 'Lifted off-road truck or airboat', archetype: 'wildcard' },
    ],
  },
  {
    q: '9. A rival crew undercuts your territory. Your response?',
    options: [
      { label: 'Drain their supply ledger quietly', archetype: 'tactician' },
      { label: 'Outrun them for pink slips on the strip', archetype: 'driver' },
      { label: 'Buy out their supplier overnight', archetype: 'mogul' },
      { label: 'Show up unannounced at dusk', archetype: 'wildcard' },
    ],
  },
];

const ARCHETYPES = {
  tactician: {
    title: 'The Leonida Tactician',
    summary: 'Methodical, patient, and always two exits ahead. You maximize clean stealth bonuses and never trigger an alarm when a keypad code exists.',
    idealRole: 'Vault Hacker & Heist Lead',
    district: 'Downtown Vice',
  },
  driver: {
    title: 'The Sunset Wheelman',
    summary: 'Built for the Seven-Mile Causeway. Your crew relies on your clean apexes, zero-collision export deliveries, and calm exits under heavy pursuit.',
    idealRole: 'Primary Getaway Driver & Pilot',
    district: 'Leonida Keys',
  },
  mogul: {
    title: 'The Vice Beach Mogul',
    summary: 'Cashflow first, flash second. While others grind single errands, you stack passive nightclub, marina, and commercial safes effortlessly.',
    idealRole: 'Financier & Crew Strategist',
    district: 'Vice Beach',
  },
  wildcard: {
    title: 'The Port Gellhorn Wildcard',
    summary: 'Unpredictable and fearless when plans go sideways. You thrive in high-heat extractions, off-road escapes, and chaotic free-roam stunts.',
    idealRole: 'Pointman & Heavy Breacher',
    district: 'Port Gellhorn',
  },
};

export function CharacterQuizTool() {
  const [step, setStep] = useState(0);
  const [scores, setScores] = useState({ tactician: 0, driver: 0, mogul: 0, wildcard: 0 });
  const [copied, setCopied] = useState(false);

  const isDone = step >= QUIZ_QUESTIONS.length;

  const choose = (arch: 'tactician' | 'driver' | 'mogul' | 'wildcard') => {
    setScores((prev) => ({ ...prev, [arch]: prev[arch] + 1 }));
    setStep((s) => s + 1);
  };

  const reset = () => {
    setStep(0);
    setScores({ tactician: 0, driver: 0, mogul: 0, wildcard: 0 });
  };

  const winnerKey = (Object.keys(scores) as (keyof typeof scores)[]).reduce((a, b) =>
    scores[a] >= scores[b] ? a : b
  );
  const winner = ARCHETYPES[winnerKey];

  return (
    <div className="rounded-xl border border-zinc-200 dark:border-[#27272A] bg-white dark:bg-[#18181B] p-6 sm:p-8 max-w-3xl">
      {!isDone ? (
        <div className="space-y-6">
          <div className="flex items-center justify-between text-xs font-mono-tabular text-zinc-500">
            <span>Question {step + 1} of {QUIZ_QUESTIONS.length}</span>
            <span>{Math.round(((step + 1) / QUIZ_QUESTIONS.length) * 100)}%</span>
          </div>
          <div className="h-2 w-full rounded-full bg-zinc-200 dark:bg-zinc-800 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-pink-500 to-cyan-500 transition-all"
              style={{ width: `${((step + 1) / QUIZ_QUESTIONS.length) * 100}%` }}
            />
          </div>
          <h3 className="text-xl font-bold text-zinc-950 dark:text-white">{QUIZ_QUESTIONS[step].q}</h3>
          <div className="grid grid-cols-1 gap-3">
            {QUIZ_QUESTIONS[step].options.map((opt) => (
              <button
                key={opt.label}
                type="button"
                onClick={() => choose(opt.archetype)}
                className="w-full p-4 rounded-xl border border-zinc-200 dark:border-zinc-700 text-left text-sm font-medium text-zinc-800 dark:text-zinc-200 hover:border-pink-500 hover:bg-pink-500/5 transition-colors"
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="text-xs font-semibold text-cyan-500">Your Leonida Archetype</div>
          <h3 className="text-3xl font-bold text-zinc-950 dark:text-white">{winner.title}</h3>
          <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-300 leading-relaxed">{winner.summary}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-lg bg-zinc-100 dark:bg-zinc-900">
              <div className="text-xs text-zinc-500">Ideal Heist Role</div>
              <div className="text-sm font-semibold mt-1">{winner.idealRole}</div>
            </div>
            <div className="p-4 rounded-lg bg-zinc-100 dark:bg-zinc-900">
              <div className="text-xs text-zinc-500">Home District</div>
              <div className="text-sm font-semibold mt-1">{winner.district}</div>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="button"
              onClick={() => {
                navigator.clipboard?.writeText(`I got "${winner.title}" (${winner.idealRole}) on GTA 6 Tools!`);
                setCopied(true);
                setTimeout(() => setCopied(false), 1500);
              }}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold text-white bg-gradient-to-r from-pink-500 to-cyan-500"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied Result' : 'Copy Shareable Result'}</span>
            </button>
            <button
              type="button"
              onClick={reset}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-medium border border-zinc-300 dark:border-zinc-700"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Retake Quiz</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
