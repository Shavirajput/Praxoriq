import React, { useState } from 'react';
import { Building2, Check, ShieldCheck, Layers, Truck } from 'lucide-react';
import { REMOTE_WORK_BUNDLE } from '../data/products';
import { formatCurrency } from '../utils/commerce';

export const CorporatePage: React.FC = () => {
  const [seatCount, setSeatCount] = useState(25);
  const [companyName, setCompanyName] = useState('');
  const [workEmail, setWorkEmail] = useState('');
  const [region, setRegion] = useState('Europe (EU)');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submittedQuote, setSubmittedQuote] = useState<{
    reference: string;
    seats: number;
    total: number;
  } | null>(null);

  const discountPct = seatCount >= 100 ? 22 : seatCount >= 50 ? 16 : seatCount >= 20 ? 12 : 8;
  const perSeatPrice = Math.round(REMOTE_WORK_BUNDLE.bundlePrice * (1 - discountPct / 100));
  const totalEstimate = perSeatPrice * seatCount;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!companyName.trim() || !workEmail.trim() || !workEmail.includes('@')) {
      setError('Please enter your company name and a valid work email address.');
      return;
    }
    setError('');
    setSubmittedQuote({
      reference: `PRX-B2B-${String(Date.now() % 100000).padStart(5, '0')}`,
      seats: seatCount,
      total: totalEstimate,
    });
  };

  return (
    <div>
      {/* Dark Hero */}
      <section className="border-b border-white/10 bg-[#0B0F1A] py-16 text-white">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-[0.16em] text-[#00A9FF] uppercase">
            Enterprise &amp; Hybrid Team Procurement
          </p>
          <h1 className="mt-2 max-w-3xl font-display text-4xl font-bold sm:text-5xl">
            Equip every remote engineer and creative <span className="praxoriq-text-gradient">at scale.</span>
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#B3BAC6] sm:text-base">
            Standardize distributed teams across Europe and the United States with unified acoustic headsets, 140W GaN desk power, and ergonomic kits shipped directly to employee homes.
          </p>

          <div className="mt-10 grid gap-5 sm:grid-cols-3">
            {[
              {
                icon: Layers,
                title: 'Volume Tier Pricing',
                copy: 'Automatic savings from 8% to 22% starting at 10 workstations.',
              },
              {
                icon: Truck,
                title: 'Direct-to-Home Fulfillment',
                copy: 'Pre-configured onboarding kits delivered across EU & US addresses.',
              },
              {
                icon: ShieldCheck,
                title: 'Hot-Swap SLA & Engraving',
                copy: 'Optional asset-tag laser engraving and 48-hour warranty dispatch.',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-white/10 bg-[#121827] p-6"
                >
                  <Icon className="h-5 w-5 text-[#00A9FF]" />
                  <h2 className="mt-3 font-display text-base font-bold text-white">{item.title}</h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#B3BAC6]">{item.copy}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Light Interactive Volume Estimator + Proposal Request Form */}
      <section className="bg-[#F5F7FA] py-16 text-[#0B0F1A]">
        <div className="mx-auto grid max-w-[1280px] gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Interactive Seat Estimator */}
          <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-xs lg:col-span-5">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#0077B6] uppercase">
              <Building2 className="h-4 w-4" />
              <span>Team Kit Estimator</span>
            </div>
            <h2 className="mt-2 font-display text-2xl font-bold text-[#0B0F1A]">
              Berlin Remote Work Kit Fleet
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Includes SoundStage One, Aero Billet Stand, Apex 140W GaN Hub, and Titanium 240W Cable per seat.
            </p>

            <div className="mt-6">
              <div className="flex items-center justify-between text-sm">
                <label htmlFor="corporate-seats-slider" className="font-semibold text-[#0B0F1A]">
                  Team Size (Workstations)
                </label>
                <span className="font-mono text-lg font-bold tabular-nums text-[#0077B6]">
                  {seatCount} seats
                </span>
              </div>
              <input
                id="corporate-seats-slider"
                type="range"
                min={10}
                max={200}
                step={5}
                value={seatCount}
                onChange={(e) => setSeatCount(Number(e.target.value))}
                className="mt-3 w-full cursor-pointer accent-[#00A9FF]"
              />
            </div>

            <dl className="mt-6 space-y-3 border-t border-slate-100 pt-5 text-sm">
              <div className="flex justify-between">
                <dt className="text-slate-600">Volume Tier Discount</dt>
                <dd className="font-mono font-semibold text-emerald-700 tabular-nums">
                  {discountPct}% off bundle
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-600">Unit Cost per Employee</dt>
                <dd className="font-mono font-semibold text-[#0B0F1A] tabular-nums">
                  {formatCurrency(perSeatPrice)}
                </dd>
              </div>
              <div className="flex justify-between border-t border-slate-200 pt-3 text-base font-bold">
                <dt>Estimated Total</dt>
                <dd className="font-display text-xl tabular-nums text-[#0B0F1A]">
                  {formatCurrency(totalEstimate)}
                </dd>
              </div>
            </dl>
          </div>

          {/* Validated Enterprise Proposal Form */}
          <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-xs lg:col-span-7">
            {submittedQuote ? (
              <div className="flex h-full flex-col justify-center py-8 text-center">
                <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                  <Check className="h-6 w-6" />
                </div>
                <h2 className="mt-4 font-display text-2xl font-bold text-[#0B0F1A]">
                  Procurement Request Logged
                </h2>
                <p className="mt-2 text-sm text-slate-600">
                  Reference <strong className="font-mono text-[#0B0F1A]">{submittedQuote.reference}</strong> for{' '}
                  <strong>{submittedQuote.seats} workstations</strong> ({formatCurrency(submittedQuote.total)} illustrative estimate).
                </p>
                <button
                  type="button"
                  onClick={() => setSubmittedQuote(null)}
                  className="mx-auto mt-6 rounded-lg border border-slate-300 px-5 py-2.5 text-xs font-semibold text-[#0B0F1A] hover:border-[#00A9FF]"
                >
                  Configure Another Quote
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <h2 className="font-display text-2xl font-bold text-[#0B0F1A]">
                  Request Commercial Proposal
                </h2>
                <p className="text-sm text-slate-600">
                  Receive a tailored quote, evaluation kit availability, and asset engraving specs.
                </p>

                {error && (
                  <p role="alert" className="rounded-lg border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs font-medium text-rose-700">
                    {error}
                  </p>
                )}

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="corp-company" className="block text-xs font-semibold text-slate-700">
                      Company / Organization *
                    </label>
                    <input
                      id="corp-company"
                      type="text"
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      placeholder="Nordic Systems GmbH"
                      className="mt-1.5 h-11 w-full rounded-lg border border-slate-200 bg-[#F5F7FA] px-3.5 text-sm focus:border-[#00A9FF] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="corp-email" className="block text-xs font-semibold text-slate-700">
                      Work Email *
                    </label>
                    <input
                      id="corp-email"
                      type="email"
                      value={workEmail}
                      onChange={(e) => setWorkEmail(e.target.value)}
                      placeholder="procurement@company.com"
                      className="mt-1.5 h-11 w-full rounded-lg border border-slate-200 bg-[#F5F7FA] px-3.5 text-sm focus:border-[#00A9FF] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="corp-region" className="block text-xs font-semibold text-slate-700">
                    Primary Deployment Region
                  </label>
                  <select
                    id="corp-region"
                    value={region}
                    onChange={(e) => setRegion(e.target.value)}
                    className="mt-1.5 h-11 w-full rounded-lg border border-slate-200 bg-[#F5F7FA] px-3.5 text-sm focus:border-[#00A9FF] focus:bg-white focus:outline-none"
                  >
                    <option>Europe (EU)</option>
                    <option>United States</option>
                    <option>Combined EU &amp; US Hybrid Fleet</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="corp-notes" className="block text-xs font-semibold text-slate-700">
                    Deployment Requirements (Optional)
                  </label>
                  <textarea
                    id="corp-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Custom laser engraving, evaluation units, regional AC plug mix..."
                    className="mt-1.5 w-full rounded-lg border border-slate-200 bg-[#F5F7FA] p-3.5 text-sm focus:border-[#00A9FF] focus:bg-white focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="h-12 w-full rounded-xl bg-[#00A9FF] text-sm font-bold text-[#0B0F1A] transition-colors hover:bg-[#33BCFF]"
                >
                  Request Proposal for {seatCount} Seats ({formatCurrency(totalEstimate)})
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
