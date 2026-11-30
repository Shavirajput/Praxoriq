import React from 'react';
import { ArrowRight, Compass, Cpu, Recycle, ShieldCheck } from 'lucide-react';
import { BRAND_ASSETS } from '../data/products';
import { AppRoute } from '../components/Navbar';

interface AboutPageProps {
  onNavigate: (route: AppRoute, param?: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  return (
    <div className="bg-[#0B0F1A] text-white">
      {/* 1. Manifesto Hero */}
      <section className="border-b border-white/10 py-16 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-[0.18em] text-[#00A9FF] uppercase">
            Concept Studio Berlin · Europe &amp; United States
          </p>
          <h1 className="mt-3 max-w-4xl font-display text-4xl font-bold leading-[1.06] sm:text-5xl lg:text-6xl">
            Engineered for the <span className="praxoriq-text-gradient">relentless creator.</span>
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#B3BAC6] sm:text-lg">
            Work better. Stay connected. Move freely. Consumer electronics became disposable, noisy, and needlessly complex. Praxoriq constructs tactile, dependable instruments that quiet ambient chaos and elevate everyday work.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onNavigate('shop')}
              className="inline-flex h-12 items-center gap-2 rounded-xl bg-[#00A9FF] px-6 text-sm font-bold text-[#0B0F1A] hover:bg-[#33BCFF]"
            >
              <span>Explore Hardware Catalog</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('technology')}
              className="inline-flex h-12 items-center gap-2 rounded-xl border border-white/20 px-6 text-sm font-semibold text-white hover:border-[#00A9FF] hover:text-[#00A9FF]"
            >
              <span>Inspect Engineering Architecture</span>
            </button>
          </div>
        </div>
      </section>

      {/* 2. Anti-Obsolescence Doctrine */}
      <section className="border-b border-white/10 bg-[#0D1220] py-16">
        <div className="mx-auto grid max-w-[1280px] items-stretch gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#121827] p-8 lg:col-span-5">
            <blockquote className="font-display text-2xl font-semibold leading-snug text-white sm:text-3xl">
              “Solve genuine everyday problems. Improve productivity without adding complexity. Build hardware meant to last.”
            </blockquote>
            <div className="mt-8 border-t border-white/10 pt-5 text-xs text-[#B3BAC6]">
              <div className="font-semibold text-white">Praxoriq Industrial Design Council</div>
              <div className="mt-0.5">Berlin Concept Studio · Illustrative TSM Nexus Simulation</div>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-6 lg:col-span-7">
            <div>
              <p className="text-xs font-semibold tracking-[0.16em] text-[#00A9FF] uppercase">
                01. The Anti-Obsolescence Doctrine
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
                Refusing fragile plastics and sealed waste.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#B3BAC6]">
                Accessible-premium hardware should feel unmistakable in your hand and stay reliable for years. We replace glued housings with standard fasteners, serviceable acoustic cushions, and CNC-machined alloys.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              {[
                {
                  num: '01',
                  title: 'Radical Durability',
                  copy: 'CNC-milled aluminum and Grade 5 titanium alloys with zero structural adhesives.',
                },
                {
                  num: '02',
                  title: 'Tactile Precision',
                  copy: 'Knurled rotary encoders and magnetic detents that operate cleanly by touch.',
                },
                {
                  num: '03',
                  title: 'Ergonomic Calm',
                  copy: 'Pressure-neutral acoustics and circadian lighting calibrated for 10+ hour workdays.',
                },
              ].map((item) => (
                <div
                  key={item.num}
                  className="rounded-xl border border-white/10 bg-[#121827] p-4"
                >
                  <span className="font-mono text-xs text-[#00A9FF]">{item.num}</span>
                  <h3 className="mt-1.5 font-display text-sm font-bold text-white">{item.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#B3BAC6]">{item.copy}</p>
                </div>
              ))}
            </div>

            <div className="overflow-hidden rounded-2xl border border-white/10">
              <img
                src={BRAND_ASSETS.craftsmanshipMacro}
                alt="Precision titanium machining and acoustic carbon mesh"
                referrerPolicy="no-referrer"
                className="h-52 w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Architectural Pillars & Global Hubs */}
      <section className="border-b border-white/10 py-16">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-[0.16em] text-[#00A9FF] uppercase">
            02. Core Principles
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold text-white">
            Engineered without unnecessary noise.
          </h2>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {[
              {
                icon: Compass,
                title: 'Purposeful Minimalism',
                copy: 'If a component does not heighten tactile ergonomics, thermal stability, or acoustic fidelity, it is removed from the bill of materials.',
                metric: 'Zero Bloatware Policy',
              },
              {
                icon: Cpu,
                title: 'Studio-Grade Dependability',
                copy: 'Every GaN power rail and wireless stack is stress-tested for sustained daily workstation duty across Europe and North America.',
                metric: '12+ Hour Daily Duty Rated',
              },
              {
                icon: ShieldCheck,
                title: 'Accessible-Premium Longevity',
                copy: 'Backed by our 3-Year Titanium Shield warranty with readily available replacement cushions, cables, and global adapters.',
                metric: '36-Month Shield Coverage',
              },
            ].map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#121827] p-6"
                >
                  <div>
                    <Icon className="h-5 w-5 text-[#00A9FF]" />
                    <h3 className="mt-4 font-display text-lg font-bold text-white">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#B3BAC6]">{pillar.copy}</p>
                  </div>
                  <p className="mt-5 border-t border-white/10 pt-3 font-mono text-xs text-[#00A9FF]">
                    {pillar.metric}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Concept Studios */}
          <div className="mt-16">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#00A9FF] uppercase">
              03. Concept Locations
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-white">
              Rooted in Berlin, designed for transatlantic work.
            </h2>

            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {[
                {
                  city: 'Berlin Concept Studio',
                  focus: 'Industrial Design & Ergonomics',
                  copy: 'Primary conceptual headquarters defining Praxoriq material language, acoustic comfort, and smart desk proportions.',
                },
                {
                  city: 'Munich Acoustic Lab',
                  focus: 'Transducers & Spatial Audio',
                  copy: 'Anechoic chamber concepts dedicated to carbon-graphene driver linearity and hybrid noise attenuation.',
                },
                {
                  city: 'Austin Systems Hub',
                  focus: 'US Operations & RF Firmware',
                  copy: 'North American logistics coordination, USB4 interoperability testing, and enterprise workspace partnerships.',
                },
              ].map((hub) => (
                <div
                  key={hub.city}
                  className="rounded-2xl border border-white/10 bg-[#121827] p-6"
                >
                  <p className="font-mono text-xs text-[#00A9FF]">{hub.focus}</p>
                  <h3 className="mt-2 font-display text-xl font-bold text-white">{hub.city}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#B3BAC6]">{hub.copy}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Light Section: Ecological Integrity & Simulation Transparency */}
      <section className="bg-[#F5F7FA] py-16 text-[#0B0F1A]">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-[#0077B6] uppercase">
            <Recycle className="h-4 w-4" />
            <span>Ecological Accountability</span>
          </div>
          <h2 className="mt-2 font-display text-3xl font-bold text-[#0B0F1A]">
            Circular hardware principles.
          </h2>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { value: '100%', label: 'Recycled Rare Earth Magnets', sub: 'Post-industrial neodymium streams' },
              { value: '0.0 g', label: 'Single-Use Plastics', sub: 'Molded bamboo pulp packaging' },
              { value: 'Modular', label: 'Serviceable Fasteners', sub: 'Standard Torx T5 hardware assembly' },
              { value: 'Net-0', label: 'Parcel Offset Target', sub: 'Consolidated EU & US courier hubs' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
              >
                <div className="font-display text-3xl font-bold tabular-nums text-[#0077B6]">
                  {stat.value}
                </div>
                <div className="mt-2 font-display text-sm font-bold text-[#0B0F1A]">
                  {stat.label}
                </div>
                <div className="mt-1 text-xs text-slate-600">{stat.sub}</div>
              </div>
            ))}
          </div>

          <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 text-sm leading-relaxed text-slate-600">
            <strong className="font-display text-[#0B0F1A]">TSM Nexus Business Simulation Disclosure:</strong>{' '}
            Praxoriq is a fictional consumer-electronics brand created as part of a TSM Nexus business simulation. All brand history, conceptual studios, product specifications, pricing, reviews, and sustainability targets presented across this website are illustrative simulation materials rather than verified real-world commercial claims.
          </div>
        </div>
      </section>
    </div>
  );
};
