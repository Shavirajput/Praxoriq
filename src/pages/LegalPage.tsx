import React, { useEffect, useState } from 'react';

interface LegalPageProps {
  initialTab?: 'privacy' | 'terms' | 'shipping' | 'simulation';
}

export const LegalPage: React.FC<LegalPageProps> = ({ initialTab = 'simulation' }) => {
  const [tab, setTab] = useState<'privacy' | 'terms' | 'shipping' | 'simulation'>(initialTab);

  useEffect(() => {
    setTab(initialTab);
  }, [initialTab]);

  return (
    <div>
      <section className="border-b border-white/10 bg-[#0B0F1A] py-14 text-white">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-[0.16em] text-[#00A9FF] uppercase">
            Governance &amp; Policies
          </p>
          <h1 className="mt-2 font-display text-4xl font-bold sm:text-5xl">
            Legal &amp; Simulation Notice
          </h1>

          <div className="mt-8 flex flex-wrap gap-2">
            {(
              [
                { id: 'simulation', label: 'Brand Disclosure' },
                { id: 'privacy', label: 'Privacy Policy' },
                { id: 'terms', label: 'Terms of Service' },
                { id: 'shipping', label: 'Shipping & 30-Day Returns' },
              ] as const
            ).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                aria-pressed={tab === item.id}
                className={`h-10 rounded-lg px-4 text-xs font-semibold transition-colors ${
                  tab === item.id
                    ? 'bg-[#00A9FF] text-[#0B0F1A]'
                    : 'border border-white/15 bg-[#121827] text-[#B3BAC6] hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F5F7FA] py-14 text-[#0B0F1A]">
        <div className="mx-auto max-w-[920px] rounded-2xl border border-slate-200 bg-white p-8 shadow-xs sm:p-10">
          {tab === 'simulation' && (
            <div className="space-y-4 text-sm leading-relaxed text-slate-600">
              <h2 className="font-display text-2xl font-bold text-[#0B0F1A]">
                Praxoriq Independent Concept Brand Disclosure
              </h2>
              <p>
                PRAXORIQ is an independent fictional consumer electronics and productivity technology brand guided by the philosophy: Work better. Stay connected. Move freely. This web storefront demonstrates brand identity, product catalog design, interactive 3D hardware visualization, and simulated e-commerce workflows.
              </p>
              <p>
                No real payments are processed, no physical hardware is shipped, and all technical specifications, laboratory charts, warranty policies, customer quotes, and regional Berlin/Austin studio references are illustrative conceptual portfolio materials.
              </p>
            </div>
          )}

          {tab === 'privacy' && (
            <div className="space-y-4 text-sm leading-relaxed text-slate-600">
              <h2 className="font-display text-2xl font-bold text-[#0B0F1A]">Privacy Policy</h2>
              <p>
                Because this storefront operates as a client-side simulation, any cart selections, checkout form inputs, or support inquiries remain strictly within your local browser session and are not transmitted to external payment processors or advertising networks.
              </p>
              <p>
                You can clear your simulated shopping cart and local browser state at any time via your browser controls.
              </p>
            </div>
          )}

          {tab === 'terms' && (
            <div className="space-y-4 text-sm leading-relaxed text-slate-600">
              <h2 className="font-display text-2xl font-bold text-[#0B0F1A]">Terms of Service</h2>
              <p>
                All pricing displayed in US Dollars (USD), promotional codes (such as PRAXORIQ10 and BERLIN25), and product availability indicators are illustrative simulation parameters. Completing the checkout flow generates a mock order confirmation receipt for demonstration purposes only.
              </p>
            </div>
          )}

          {tab === 'shipping' && (
            <div className="space-y-4 text-sm leading-relaxed text-slate-600">
              <h2 className="font-display text-2xl font-bold text-[#0B0F1A]">
                Shipping, 30-Day Trial &amp; 3-Year Titanium Shield
              </h2>
              <p>
                Within the Praxoriq business model concept, direct-to-consumer orders exceeding $250 qualify for complimentary carbon-neutral express air courier across Europe and the United States. Orders below $250 carry a flat $18 express logistics fee, with an optional +$25 Next-Flight Critical courier tier.
              </p>
              <p>
                All hardware includes a conceptual 30-day workspace trial and 36-month Titanium Shield replacement warranty covering acoustic, power-delivery, and mechanical components.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
