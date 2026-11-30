import React, { useState } from 'react';
import { Check, Laptop, Smartphone, Monitor, Terminal } from 'lucide-react';
import { PRODUCTS } from '../data/products';

interface CompatibilityPageProps {
  onOpenProduct: (productId: string) => void;
}

type PlatformKey = 'macos' | 'windows' | 'linux' | 'ios' | 'android';

const PLATFORMS: {
  id: PlatformKey;
  label: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
  notes: string[];
}[] = [
  {
    id: 'macos',
    label: 'macOS (Apple Silicon & Intel)',
    subtitle: 'MacBook Pro, MacBook Air, Mac Studio',
    icon: Laptop,
    notes: [
      'Full 140W USB-C PD 3.1 charging with Apex 140W GaN Hub and Titanium 240W Cable.',
      'Dual 4K 60Hz output via OmniHub Thunderbolt 4 Dock (M1 Pro/Max, M2/M3/M4 Pro & Max).',
      'Native CoreAudio 24-bit/96kHz USB-C DAC support on SoundStage One with zero driver installs.',
      'Dedicated macOS command/option keycaps included in box with Tactile Key Pro.',
    ],
  },
  {
    id: 'windows',
    label: 'Windows 11 / 10 Workstations',
    subtitle: 'ThinkPad, Dell XPS, Surface, HP ZBook',
    icon: Monitor,
    notes: [
      'Microsoft Swift Pair + aptX Lossless wireless audio across SoundStage One and Pulse Earbuds Pro.',
      'Full Thunderbolt 4 / USB4 single-cable docking with 96W sustained host power.',
      'Plug-and-play UVC 4K HDR video on Clarity Webcam across Microsoft Teams and Zoom.',
    ],
  },
  {
    id: 'linux',
    label: 'Linux (Ubuntu, Fedora, Arch)',
    subtitle: 'Kernel 6.2+ PipeWire & UVC Ready',
    icon: Terminal,
    notes: [
      'Zero proprietary companion daemon required — 100% class-compliant USB Audio, HID, and UVC.',
      'QMK/VIA web configurator works directly in Chromium/Firefox for Tactile Key Pro remapping.',
      'Native 2.5GbE RTL8156B Ethernet and DisplayPort Alt-Mode support on OmniHub.',
    ],
  },
  {
    id: 'ios',
    label: 'iPhone & iPad (USB-C / Qi2)',
    subtitle: 'iPhone 15/16 Series, iPad Pro & Air',
    icon: Smartphone,
    notes: [
      'Certified 15W Qi2 magnetic snap-on charging on MagDesk 3-in-1 Station and MagPower 20K.',
      'Single-cable external 4K OLED display output on Horizon 15.6" Monitor with iPad Pro.',
      'Instant multipoint switching between iPhone calls and Mac audio on SoundStage One.',
    ],
  },
  {
    id: 'android',
    label: 'Android Flagships & Tablets',
    subtitle: 'Pixel, Galaxy S/Fold, OnePlus',
    icon: Smartphone,
    notes: [
      'LDAC 990kbps and aptX Adaptive high-resolution wireless audio codecs supported natively.',
      'PPS fast charging negotiation on Apex 140W Hub, Volt 100W, and Volt 65W adapters.',
      'Desktop mode (Samsung DeX / Android Display Out) works over single USB-C on Horizon 15".',
    ],
  },
];

export const CompatibilityPage: React.FC<CompatibilityPageProps> = ({ onOpenProduct }) => {
  const [selectedPlatform, setSelectedPlatform] = useState<PlatformKey>('macos');
  const activePlatform = PLATFORMS.find((p) => p.id === selectedPlatform) ?? PLATFORMS[0];

  return (
    <div>
      {/* Dark Header */}
      <section className="border-b border-white/10 bg-[#0B0F1A] py-14 text-white">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-[0.16em] text-[#00A9FF] uppercase">
            Open Standards · Zero Lock-In
          </p>
          <h1 className="mt-2 font-display text-4xl font-bold sm:text-5xl">
            Device Compatibility <span className="praxoriq-text-gradient">Guide</span>
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#B3BAC6] sm:text-base">
            Every Praxoriq product is engineered around open USB-IF, USB4, Qi2, and Bluetooth 5.4 standards so your gear works seamlessly across operating systems without bloatware.
          </p>

          {/* Platform Selector Tabs */}
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {PLATFORMS.map((plat) => {
              const Icon = plat.icon;
              const active = selectedPlatform === plat.id;
              return (
                <button
                  key={plat.id}
                  type="button"
                  onClick={() => setSelectedPlatform(plat.id)}
                  aria-pressed={active}
                  className={`rounded-xl border p-4 text-left transition-colors ${
                    active
                      ? 'border-[#00A9FF] bg-[#00A9FF]/15 text-white'
                      : 'border-white/10 bg-[#121827] text-[#B3BAC6] hover:border-white/25'
                  }`}
                >
                  <Icon className={`h-5 w-5 ${active ? 'text-[#00A9FF]' : 'text-[#B3BAC6]'}`} />
                  <div className="mt-3 font-display text-sm font-semibold text-white">
                    {plat.label.split(' ')[0]}
                  </div>
                  <div className="mt-0.5 line-clamp-1 text-[11px] opacity-80">{plat.subtitle}</div>
                </button>
              );
            })}
          </div>

          {/* Active Platform Details */}
          <div className="mt-6 rounded-2xl border border-white/10 bg-[#121827] p-6 sm:p-8">
            <h2 className="font-display text-xl font-bold text-white">{activePlatform.label}</h2>
            <p className="mt-1 text-xs text-[#00A9FF]">{activePlatform.subtitle}</p>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {activePlatform.notes.map((note) => (
                <li
                  key={note}
                  className="flex items-start gap-2.5 rounded-xl border border-white/10 bg-[#0B0F1A] p-4 text-sm text-[#D8DEE9]"
                >
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#00A9FF]" />
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Light Reference Matrix for All 18 Products */}
      <section className="bg-[#F5F7FA] py-14 text-[#0B0F1A]">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-bold text-[#0B0F1A]">
            Complete Ecosystem Protocol Matrix
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Click any product to inspect detailed mechanical and electrical specifications.
          </p>

          <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-xs text-slate-500 uppercase">
                    <th className="px-5 py-3.5 font-semibold">Product</th>
                    <th className="px-5 py-3.5 font-semibold">Category</th>
                    <th className="px-5 py-3.5 font-semibold">Protocols / Standards</th>
                    <th className="px-5 py-3.5 font-semibold">Power / Endurance</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {PRODUCTS.map((product) => (
                    <tr key={product.id} className="hover:bg-slate-50/80">
                      <td className="px-5 py-3.5">
                        <button
                          type="button"
                          onClick={() => onOpenProduct(product.id)}
                          className="font-display font-semibold text-[#0B0F1A] hover:text-[#0077B6] hover:underline"
                        >
                          {product.shortName}
                        </button>
                      </td>
                      <td className="px-5 py-3.5 text-slate-600">{product.category}</td>
                      <td className="px-5 py-3.5 font-mono text-xs text-slate-700">
                        {product.protocolTags.join(' · ')}
                      </td>
                      <td className="px-5 py-3.5 tabular-nums text-slate-700">
                        {product.comparisonSpecs.batteryOrPower}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
