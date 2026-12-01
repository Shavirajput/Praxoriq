import React, { Suspense, lazy, useState } from 'react';
import { ArrowRight, FileText, X } from 'lucide-react';
import { BRAND_ASSETS } from '../data/products';
import { AppRoute } from '../components/Navbar';
import { ThreeFinishId } from '../components/ThreeProductStage';

const ThreeProductStage = lazy(() => import('../components/ThreeProductStage'));

interface TechnologyPageProps {
  onNavigate: (route: AppRoute, param?: string) => void;
  onOpenProduct: (productId: string) => void;
}

type AcousticProfile = 'reference' | 'cinematic' | 'vocal';

const PROFILES: Record<
  AcousticProfile,
  { label: string; width: number; damping: number; latency: string; note: string; fieldDepth: string }
> = {
  reference: {
    label: 'Studio Reference',
    width: 100,
    damping: 0.71,
    latency: '1.2 ms',
    fieldDepth: '1.84 m',
    note: 'Neutral mastering profile with flat phase response and uncolored transient accuracy for critical studio editing.',
  },
  cinematic: {
    label: 'Spatial Wide',
    width: 138,
    damping: 0.58,
    latency: '1.8 ms',
    fieldDepth: '2.95 m',
    note: 'Expanded psychoacoustic stage with subtle sub-bass warmth calibrated for long-haul flights and immersive media.',
  },
  vocal: {
    label: 'Vocal Focus',
    width: 78,
    damping: 0.86,
    latency: '0.9 ms',
    fieldDepth: '1.20 m',
    note: 'Tightly damped 300 Hz–3.4 kHz midrange clarity optimized for engineering standups and executive calls.',
  },
};

const WHITEPAPERS = [
  {
    id: 'WP-01',
    code: 'PUB-2025-GAN5',
    title: 'GaN-V High-Density Power Delivery & Vapor Chamber Dissipation',
    pages: '14 Pages · 4.2 MB',
    summary:
      'Analysis of planar transformer efficiency curves reaching 94.8% conversion inside a compact passive-cooled anodized aluminum chassis without acoustic fan noise.',
    keyTakeaways: [
      'Micro-etched copper vapor chamber reduces surface hot spots by 18°C under sustained 140W load.',
      'Real-time per-port PPS arbitration prevents laptop disconnect renegotiations when plugging a second phone.',
      'Zero-load idle power draw kept below 0.08W.',
    ],
  },
  {
    id: 'WP-02',
    code: 'PUB-2025-MP4',
    title: 'Deterministic 4-Device Wireless Multipoint Arbitration',
    pages: '22 Pages · 5.6 MB',
    summary:
      'Hardware-level packet scheduling allowing seamless transitions between macOS, Windows, iOS, and Android hosts with sub-8ms handoff latency.',
    keyTakeaways: [
      'Priority rules elevate incoming voice calls above background media without Bluetooth reconnection delays.',
      'Dedicated low-jitter clock maintains 24-bit/96kHz fidelity over USB-C wired DAC mode.',
    ],
  },
  {
    id: 'WP-03',
    code: 'PUB-2025-ANC8',
    title: 'Barometric Pressure Equalization in Quad-Helmholtz Chambers',
    pages: '19 Pages · 4.8 MB',
    summary:
      'How four micro-vented pressure relief ports eliminate the classic cabin-suction sensation common in high-attenuation ANC headphones.',
    keyTakeaways: [
      'Reduces internal earcup backpressure by 86% compared to sealed plastic shells.',
      'Sustains -48 dB hybrid cancellation across 40 Hz–800 Hz turbine and HVAC bands.',
    ],
  },
];

export const TechnologyPage: React.FC<TechnologyPageProps> = ({
  onNavigate,
  onOpenProduct,
}) => {
  const [stageModel, setStageModel] = useState<'headphones' | 'gan-hub'>('headphones');
  const [stageFinish, setStageFinish] = useState<ThreeFinishId>('titanium');
  const [profile, setProfile] = useState<AcousticProfile>('reference');
  const [customWidth, setCustomWidth] = useState(PROFILES.reference.width);
  const [customDamping, setCustomDamping] = useState(PROFILES.reference.damping);
  const [openPaper, setOpenPaper] = useState<(typeof WHITEPAPERS)[number] | null>(null);

  const selectProfile = (next: AcousticProfile) => {
    setProfile(next);
    setCustomWidth(PROFILES[next].width);
    setCustomDamping(PROFILES[next].damping);
  };

  // Compute dynamic soundfield polygon radii from interactive controls
  const rBase = 48 + (customWidth - 60) * 0.42;
  const rTilt = Math.max(24, rBase * (1 - (customDamping - 0.5) * 0.25));

  return (
    <div className="bg-[#0B0F1A] text-white">
      {/* 1. Engineering Hero with Interactive 3D Hardware Inspector */}
      <section className="border-b border-white/10 py-16">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-[0.16em] text-[#00A9FF] uppercase">
                Hardware Architecture &amp; Research
              </p>
              <h1 className="mt-2 font-display text-4xl font-bold leading-tight sm:text-5xl">
                Precision at the <span className="praxoriq-text-gradient">atomic scale.</span>
              </h1>
              <p className="mt-4 text-sm leading-relaxed text-[#B3BAC6] sm:text-base">
                Explore the acoustic physics, Grade 5 titanium metallurgy, and GaN-V thermal architectures behind Praxoriq instruments. Use the interactive 3D inspector to separate internal layers.
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setStageModel('headphones')}
                  aria-pressed={stageModel === 'headphones'}
                  className={`h-10 rounded-lg px-4 text-xs font-semibold transition-colors ${
                    stageModel === 'headphones'
                      ? 'bg-[#00A9FF] text-[#0B0F1A]'
                      : 'border border-white/15 bg-[#121827] text-[#B3BAC6] hover:text-white'
                  }`}
                >
                  50mm Acoustic Driver
                </button>
                <button
                  type="button"
                  onClick={() => setStageModel('gan-hub')}
                  aria-pressed={stageModel === 'gan-hub'}
                  className={`h-10 rounded-lg px-4 text-xs font-semibold transition-colors ${
                    stageModel === 'gan-hub'
                      ? 'bg-[#00A9FF] text-[#0B0F1A]'
                      : 'border border-white/15 bg-[#121827] text-[#B3BAC6] hover:text-white'
                  }`}
                >
                  140W GaN Vapor Core
                </button>
              </div>

              <dl className="mt-8 grid grid-cols-2 gap-4 border-t border-white/10 pt-6">
                <div>
                  <dt className="text-xs text-[#B3BAC6]">Harmonic Purity</dt>
                  <dd className="mt-1 font-display text-2xl font-bold tabular-nums text-white">
                    0.02% THD
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#B3BAC6]">CNC Tolerance</dt>
                  <dd className="mt-1 font-display text-2xl font-bold tabular-nums text-[#00A9FF]">
                    ±0.05 mm
                  </dd>
                </div>
              </dl>
            </div>

            <div className="lg:col-span-7">
              <Suspense
                fallback={
                  <div className="flex h-[460px] items-center justify-center rounded-2xl border border-white/10 bg-[#121827] text-sm text-[#B3BAC6]">
                    Initializing 3D Engineering Stage...
                  </div>
                }
              >
                <ThreeProductStage
                  modelType={stageModel}
                  finish={stageFinish}
                  onFinishChange={setStageFinish}
                  initialExploded={0.45}
                  fallbackImage={BRAND_ASSETS.craftsmanshipMacro}
                  heightClass="h-[440px] lg:h-[490px]"
                  caption={
                    stageModel === 'headphones'
                      ? 'SoundStage One · Exploded Acoustic Architecture'
                      : 'Apex 140W Hub · Exploded GaN Vapor Core'
                  }
                />
              </Suspense>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Acoustic Frequency Linearity Chart */}
      <section className="border-b border-white/10 bg-[#0D1220] py-16">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.16em] text-[#00A9FF] uppercase">
                01. Acoustic Physics &amp; Carbon Graphene
              </p>
              <h2 className="mt-1 font-display text-3xl font-bold text-white">
                Flat studio linearity without artificial bass bloom.
              </h2>
            </div>
            <div className="flex items-center gap-5 text-xs text-[#B3BAC6]">
              <span className="inline-flex items-center gap-2">
                <span className="h-0.5 w-5 bg-[#00A9FF]" />
                <span>Praxoriq Flat Studio Curve</span>
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="h-0.5 w-5 bg-slate-500" />
                <span>Typical Consumer V-Shape</span>
              </span>
            </div>
          </div>

          <div className="mt-8 rounded-2xl border border-white/10 bg-[#0B0F1A] p-6">
            <svg viewBox="0 0 900 260" className="h-56 w-full" role="img" aria-label="Frequency response benchmark graph">
              {/* Horizontal reference grid */}
              {[40, 90, 140, 190].map((y) => (
                <line
                  key={y}
                  x1="40"
                  y1={y}
                  x2="870"
                  y2={y}
                  stroke="rgba(179,186,198,0.12)"
                  strokeDasharray="4 4"
                />
              ))}
              {/* Consumer V-shape curve */}
              <path
                d="M40 165 C140 70, 250 185, 430 188 C580 190, 680 80, 770 112 C815 128, 845 170, 870 195"
                fill="none"
                stroke="#64748B"
                strokeWidth="2.5"
                strokeDasharray="6 4"
              />
              {/* Praxoriq studio reference curve */}
              <path
                d="M40 144 C150 132, 300 134, 460 136 C610 138, 720 128, 870 142"
                fill="none"
                stroke="#00A9FF"
                strokeWidth="3.5"
              />
              {/* Labels */}
              {[
                { x: 40, label: '20 Hz (Sub)' },
                { x: 210, label: '100 Hz (Bass)' },
                { x: 410, label: '1 kHz (Mid)' },
                { x: 615, label: '5 kHz (Presence)' },
                { x: 785, label: '20 kHz (Air)' },
              ].map((tick) => (
                <text
                  key={tick.label}
                  x={tick.x}
                  y="238"
                  fill="#B3BAC6"
                  fontFamily="JetBrains Mono, monospace"
                  fontSize="11"
                >
                  {tick.label}
                </text>
              ))}
            </svg>
          </div>
        </div>
      </section>

      {/* 3. Light Surface: Material Performance Matrix */}
      <section className="bg-[#F5F7FA] py-16 text-[#0B0F1A]">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-[0.16em] text-[#0077B6] uppercase">
                02. Titanium Metallurgy &amp; GaN-V Thermal
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-[#0B0F1A]">
                Material performance under sustained load.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Cold-forged Ti-6Al-4V structural yokes paired with copper vapor-chamber power shells deliver aerospace strength-to-weight ratios without plastic creak or thermal throttling.
              </p>
            </div>
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs lg:col-span-7">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[540px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50 text-xs text-slate-500 uppercase">
                      <th className="px-5 py-3.5 font-semibold">Material Formulation</th>
                      <th className="px-5 py-3.5 font-semibold">Tensile Strength</th>
                      <th className="px-5 py-3.5 font-semibold">Strength / Weight</th>
                      <th className="px-5 py-3.5 font-semibold">Thermal Drift</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr className="bg-[#00A9FF]/[0.07] font-semibold">
                      <td className="px-5 py-4 text-[#0077B6]">Praxoriq Grade 5 Titanium</td>
                      <td className="px-5 py-4 font-mono tabular-nums">950 MPa</td>
                      <td className="px-5 py-4 font-mono tabular-nums text-[#0077B6]">214 (High)</td>
                      <td className="px-5 py-4 font-mono tabular-nums">8.6 ppm/K</td>
                    </tr>
                    <tr>
                      <td className="px-5 py-4 text-slate-700">6061-T6 Aircraft Aluminum</td>
                      <td className="px-5 py-4 font-mono tabular-nums text-slate-600">310 MPa</td>
                      <td className="px-5 py-4 font-mono tabular-nums text-slate-600">115</td>
                      <td className="px-5 py-4 font-mono tabular-nums text-slate-600">23.2 ppm/K</td>
                    </tr>
                    <tr>
                      <td className="px-5 py-4 text-slate-700">Magnesium Alloy (AZ91D)</td>
                      <td className="px-5 py-4 font-mono tabular-nums text-slate-600">230 MPa</td>
                      <td className="px-5 py-4 font-mono tabular-nums text-slate-600">127</td>
                      <td className="px-5 py-4 font-mono tabular-nums text-slate-600">26.0 ppm/K</td>
                    </tr>
                    <tr>
                      <td className="px-5 py-4 text-slate-700">Polycarbonate / ABS Composite</td>
                      <td className="px-5 py-4 font-mono tabular-nums text-slate-600">65 MPa</td>
                      <td className="px-5 py-4 font-mono tabular-nums text-slate-600">52</td>
                      <td className="px-5 py-4 font-mono tabular-nums text-rose-600">70.0 ppm/K</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Interactive Acoustic Lab Bench */}
      <section className="border-t border-white/10 bg-[#0B0F1A] py-16">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#00A9FF] uppercase">
              Interactive Hardware Simulator
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
              Acoustic Lab Bench
            </h2>
            <p className="mx-auto mt-2 max-w-xl text-sm text-[#B3BAC6]">
              Switch DSP profiles and adjust spatial dispersion or graphene damping to inspect soundfield coherence in real time.
            </p>
          </div>

          <div className="mt-10 grid items-center gap-8 rounded-2xl border border-white/10 bg-[#121827] p-6 sm:p-8 lg:grid-cols-12">
            {/* Live 360° Soundfield Visualizer */}
            <div className="flex flex-col items-center justify-center rounded-xl border border-white/10 bg-[#0B0F1A] p-6 lg:col-span-7">
              <svg
                viewBox="0 0 360 280"
                className="h-64 w-full max-w-[360px]"
                role="img"
                aria-label="Interactive 360 degree soundfield dispersion visualization"
              >
                {[38, 74, 110].map((r) => (
                  <circle
                    key={r}
                    cx="180"
                    cy="140"
                    r={r}
                    fill="none"
                    stroke="rgba(179,186,198,0.16)"
                    strokeDasharray="4 4"
                  />
                ))}
                <polygon
                  points={`180,${140 - rBase} ${180 + rTilt},${140 - rTilt * 0.4} ${180 + rBase * 0.9},${140 + rTilt * 0.72} 180,${140 + rTilt * 0.95} ${180 - rBase * 0.9},${140 + rTilt * 0.72} ${180 - rTilt},${140 - rTilt * 0.4}`}
                  fill="rgba(0, 169, 255, 0.16)"
                  stroke="#00A9FF"
                  strokeWidth="2.5"
                />
                <circle cx="180" cy="140" r="14" fill="#182238" stroke="#6B5BFF" strokeWidth="2" />
                <circle cx="180" cy="140" r="4" fill="#00A9FF" />
              </svg>
              <div className="mt-2 flex w-full justify-between border-t border-white/10 pt-3 font-mono text-[11px] text-[#B3BAC6] tabular-nums">
                <span>Field Depth: {PROFILES[profile].fieldDepth}</span>
                <span>Coherence: {(97.5 + customDamping * 2.4).toFixed(1)}%</span>
                <span>Latency: {PROFILES[profile].latency}</span>
              </div>
            </div>

            {/* Calibration Controls */}
            <div className="space-y-6 lg:col-span-5">
              <div>
                <p className="text-xs font-semibold text-[#B3BAC6] uppercase">
                  Acoustic Calibration Profile
                </p>
                <div className="mt-2.5 grid grid-cols-3 gap-2">
                  {(['reference', 'cinematic', 'vocal'] as AcousticProfile[]).map((key) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => selectProfile(key)}
                      aria-pressed={profile === key}
                      className={`h-10 rounded-lg text-xs font-semibold transition-colors ${
                        profile === key
                          ? 'bg-[#00A9FF] text-[#0B0F1A]'
                          : 'border border-white/15 bg-[#0B0F1A] text-[#B3BAC6] hover:text-white'
                      }`}
                    >
                      {PROFILES[key].label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs">
                  <label htmlFor="lab-width-slider" className="text-[#B3BAC6]">
                    Acoustic Width Expansion
                  </label>
                  <span className="font-mono text-[#00A9FF] tabular-nums">{customWidth}%</span>
                </div>
                <input
                  id="lab-width-slider"
                  type="range"
                  min={65}
                  max={150}
                  value={customWidth}
                  onChange={(e) => setCustomWidth(Number(e.target.value))}
                  className="mt-2 w-full cursor-pointer accent-[#00A9FF]"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs">
                  <label htmlFor="lab-damping-slider" className="text-[#B3BAC6]">
                    Graphene Transient Damping (Q)
                  </label>
                  <span className="font-mono text-[#00A9FF] tabular-nums">
                    {customDamping.toFixed(2)} Q
                  </span>
                </div>
                <input
                  id="lab-damping-slider"
                  type="range"
                  min={0.45}
                  max={0.95}
                  step={0.01}
                  value={customDamping}
                  onChange={(e) => setCustomDamping(Number(e.target.value))}
                  className="mt-2 w-full cursor-pointer accent-[#6B5BFF]"
                />
              </div>

              <div className="rounded-xl border border-white/10 bg-[#0B0F1A] p-4">
                <p className="text-[11px] font-semibold text-[#00A9FF] uppercase">Architecture Note</p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#B3BAC6]">
                  {PROFILES[profile].note}
                </p>
              </div>
            </div>
          </div>

          {/* Technical Whitepapers */}
          <div className="mt-16">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-semibold tracking-[0.16em] text-[#00A9FF] uppercase">
                  Open Engineering Documentation
                </p>
                <h2 className="mt-1 font-display text-2xl font-bold text-white">
                  Technical briefs &amp; whitepapers
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('compatibility')}
                className="text-sm font-semibold text-[#00A9FF] hover:underline"
              >
                View Device Compatibility Guide →
              </button>
            </div>

            <div className="mt-6 grid gap-6 md:grid-cols-3">
              {WHITEPAPERS.map((wp) => (
                <div
                  key={wp.id}
                  className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#121827] p-6"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-mono text-[#00A9FF]">{wp.code}</span>
                      <FileText className="h-4 w-4 text-[#B3BAC6]" />
                    </div>
                    <h3 className="mt-3 font-display text-base font-bold text-white">{wp.title}</h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#B3BAC6]">{wp.summary}</p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4 text-xs">
                    <span className="text-[#B3BAC6]">{wp.pages}</span>
                    <button
                      type="button"
                      onClick={() => setOpenPaper(wp)}
                      className="font-semibold text-[#00A9FF] hover:underline"
                    >
                      Read Brief →
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Flagship Product Links */}
          <div className="mt-14 grid gap-4 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => onOpenProduct('soundstage-one')}
              className="flex items-center justify-between rounded-2xl border border-white/10 bg-[#121827] p-6 text-left transition-colors hover:border-[#00A9FF]"
            >
              <div>
                <p className="text-xs font-semibold text-[#00A9FF] uppercase">Acoustic Flagship</p>
                <p className="mt-1 font-display text-xl font-bold text-white">SoundStage One</p>
                <p className="text-xs text-[#B3BAC6]">Grade 5 Titanium · 50mm Carbon-Graphene · 60h</p>
              </div>
              <ArrowRight className="h-5 w-5 text-[#00A9FF]" />
            </button>
            <button
              type="button"
              onClick={() => onOpenProduct('apex-140w-gan-hub')}
              className="flex items-center justify-between rounded-2xl border border-white/10 bg-[#121827] p-6 text-left transition-colors hover:border-[#00A9FF]"
            >
              <div>
                <p className="text-xs font-semibold text-[#6B5BFF] uppercase">Power Architecture</p>
                <p className="mt-1 font-display text-xl font-bold text-white">Apex 140W GaN Hub</p>
                <p className="text-xs text-[#B3BAC6]">Copper Vapor Chamber · 4× USB-C PD 3.1</p>
              </div>
              <ArrowRight className="h-5 w-5 text-[#00A9FF]" />
            </button>
          </div>
        </div>
      </section>

      {/* Whitepaper Reader Modal */}
      {openPaper && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={openPaper.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0F1A]/85 p-4"
        >
          <div className="w-full max-w-xl rounded-2xl border border-white/15 bg-[#121827] p-7 text-white shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-xs text-[#00A9FF]">{openPaper.code}</p>
                <h3 className="mt-1 font-display text-xl font-bold">{openPaper.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setOpenPaper(null)}
                aria-label="Close whitepaper brief"
                className="rounded-lg border border-white/15 p-2 text-[#B3BAC6] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[#B3BAC6]">{openPaper.summary}</p>
            <h4 className="mt-5 font-display text-xs font-semibold tracking-wider text-white uppercase">
              Key Conceptual Findings (Praxoriq Engineering Brief)
            </h4>
            <ul className="mt-3 space-y-2 text-sm text-[#D8DEE9]">
              {openPaper.keyTakeaways.map((point) => (
                <li key={point} className="flex gap-2">
                  <span className="text-[#00A9FF]">•</span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setOpenPaper(null)}
                className="rounded-lg bg-[#00A9FF] px-5 py-2.5 text-xs font-bold text-[#0B0F1A]"
              >
                Close Brief
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
