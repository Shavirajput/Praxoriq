import React, { useState } from 'react';
import {
  BookOpen,
  ChevronDown,
  FileText,
  Search,
  ShieldCheck,
  Wrench,
  X,
  Check,
} from 'lucide-react';
import { AppRoute } from '../components/Navbar';

interface SupportPageProps {
  onNavigate: (route: AppRoute, param?: string) => void;
}

interface ManualDoc {
  id: string;
  device: 'SoundStage One' | 'Pulse Earbuds Pro' | 'Apex 140W Hub' | 'OmniHub Dock';
  title: string;
  version: string;
  size: string;
  highlights: string[];
}

const MANUALS: ManualDoc[] = [
  {
    id: 'm1',
    device: 'SoundStage One',
    title: 'SoundStage One — Acoustic Quick Start & Multipoint Pairing',
    version: 'Rev 2.4 · Firmware 2.1.4',
    size: '4.1 MB',
    highlights: [
      'Hold rotary dial for 3 seconds to enter 4-device multipoint pairing mode.',
      'Single press rotary crown toggles Adaptive ANC (-48dB), Transparency, and Studio Neutral.',
      'Connect via braided USB-C cable for direct 24-bit/96kHz lossless DAC mode.',
    ],
  },
  {
    id: 'm2',
    device: 'Pulse Earbuds Pro',
    title: 'Pulse Earbuds Pro — Ear Tip Seal Calibration & Qi2 Care',
    version: 'Rev 1.9 · Firmware 1.4.2',
    size: '2.8 MB',
    highlights: [
      'Use included liquid silicone or memory foam tips for optimal -42dB low-frequency attenuation.',
      'Place brushed titanium case directly on MagDesk or any Qi2 magnetic charger.',
      'Double-tap left stem during calls to enable bone-conduction wind suppression.',
    ],
  },
  {
    id: 'm3',
    device: 'Apex 140W Hub',
    title: 'Apex 140W GaN Hub — Port Arbitration & Power Table',
    version: 'Rev 2.1 · PD 3.1 Spec',
    size: '3.2 MB',
    highlights: [
      'C1 or C2 single-port use delivers up to 140W (28V/5A) EPR with our 240W braided cable.',
      'Dual-laptop load automatically balances 100W + 40W or 70W + 70W without power dropouts.',
      'Allow 2cm clearance around anodized rear thermal fins for silent passive cooling.',
    ],
  },
  {
    id: 'm4',
    device: 'OmniHub Dock',
    title: 'OmniHub 12-in-1 Thunderbolt 4 — Dual 4K Display Setup',
    version: 'Rev 1.6 · TB4 Cert',
    size: '3.9 MB',
    highlights: [
      'Connect host port using the included certified 0.8m Thunderbolt 4 cable for 96W charging.',
      'macOS M1/M2/M3/M4 Pro & Max support dual 4K 60Hz; base Apple Silicon supports single external display.',
      'UHS-II SD 4.0 and microSD slots operate concurrently up to 312 MB/s.',
    ],
  },
];

const SUPPORT_FAQS = [
  {
    q: 'How do I activate 4-device multipoint on SoundStage One?',
    a: 'Pair your first device normally, then hold the anodized rotary dial for 3 seconds until the blue ring pulses gently. Pair devices 2, 3, and 4 — the headphones remember and arbitrate audio priority automatically.',
  },
  {
    q: 'Why does my Apex 140W Hub show 100W instead of 140W on my laptop?',
    a: '140W Extended Power Range (EPR) requires both a PD 3.1 compatible laptop (such as a 16-inch workstation) and a 240W E-Marker cable like the included Titanium Braided USB-C Cable.',
  },
  {
    q: 'How do I submit a 3-Year Titanium Shield warranty claim?',
    a: 'Use the Warranty & Diagnostics form below with your order code or serial number. Approved replacements dispatch from our Berlin or Austin logistics centers within 24 hours.',
  },
  {
    q: 'Are replacement memory-foam ear cushions available?',
    a: 'Yes. SoundStage One cushions attach magnetically with zero glue and can be swapped in five seconds.',
  },
];

export const SupportPage: React.FC<SupportPageProps> = ({ onNavigate }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [deviceFilter, setDeviceFilter] = useState<'All' | ManualDoc['device']>('All');
  const [activeManual, setActiveManual] = useState<ManualDoc | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Support ticket form state
  const [ticketEmail, setTicketEmail] = useState('');
  const [ticketSerial, setTicketSerial] = useState('');
  const [ticketTopic, setTicketTopic] = useState('Warranty Replacement (3-Year Shield)');
  const [ticketMessage, setTicketMessage] = useState('');
  const [ticketError, setTicketError] = useState('');
  const [ticketId, setTicketId] = useState<string | null>(null);

  const visibleManuals = MANUALS.filter((m) => {
    if (deviceFilter !== 'All' && m.device !== deviceFilter) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        m.title.toLowerCase().includes(q) ||
        m.device.toLowerCase().includes(q) ||
        m.highlights.some((h) => h.toLowerCase().includes(q))
      );
    }
    return true;
  });

  const visibleFaqs = SUPPORT_FAQS.filter((f) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return f.q.toLowerCase().includes(q) || f.a.toLowerCase().includes(q);
  });

  const handleTicketSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ticketEmail.trim() || !ticketEmail.includes('@') || !ticketMessage.trim()) {
      setTicketError('Please enter a valid email address and describe how our engineers can help.');
      return;
    }
    setTicketError('');
    setTicketId(`SUP-${String(Date.now() % 100000).padStart(5, '0')}`);
    setTicketMessage('');
  };

  return (
    <div>
      {/* Dark Diagnostic Hero */}
      <section className="border-b border-white/10 bg-[#0B0F1A] py-14 text-white">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#00A9FF] uppercase">
              Hardware Engineering Desk · Customer Care
            </p>
            <h1 className="mt-2 font-display text-4xl font-bold sm:text-5xl">
              How can we <span className="praxoriq-text-gradient">assist you?</span>
            </h1>
            <p className="mt-3 text-sm text-[#B3BAC6] sm:text-base">
              Search product manuals, firmware notes, troubleshooting guides, or file a 3-Year Titanium Shield warranty request.
            </p>

            <div className="relative mt-7">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#B3BAC6]" />
              <label htmlFor="support-search" className="sr-only">
                Search support diagnostics and manuals
              </label>
              <input
                id="support-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search multipoint pairing, 140W cable, firmware, warranty..."
                className="h-12 w-full rounded-xl border border-white/15 bg-[#121827] pl-11 pr-4 text-sm text-white placeholder-[#B3BAC6]/60 focus:border-[#00A9FF] focus:outline-none"
              />
            </div>

            {/* Direct Quick Queries */}
            <div className="mt-4 flex flex-wrap justify-center gap-2 text-xs">
              {['Multipoint', '140W', 'Warranty', 'Thunderbolt'].map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => setSearchQuery(term)}
                  className="rounded-lg border border-white/15 bg-[#121827] px-3 py-1.5 text-[#B3BAC6] hover:border-[#00A9FF] hover:text-white"
                >
                  {term}
                </button>
              ))}
            </div>
          </div>

          {/* 3 Help Directories */}
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {[
              {
                icon: BookOpen,
                title: 'Manuals & Firmware',
                copy: 'Quick-start calibration guides, USB4 power tables, and release notes.',
                action: () => setDeviceFilter('All'),
                cta: 'Browse Repository',
              },
              {
                icon: Wrench,
                title: 'Compatibility & Protocols',
                copy: 'Verify macOS, Windows 11, Linux, iOS, and Android interoperability.',
                action: () => onNavigate('compatibility'),
                cta: 'Open Compatibility Guide',
              },
              {
                icon: ShieldCheck,
                title: 'Contact Engineering Desk',
                copy: 'Reach our Berlin or Austin teams directly for corporate or order inquiries.',
                action: () => onNavigate('contact'),
                cta: 'Open Contact Page',
              },
            ].map((dir) => {
              const Icon = dir.icon;
              return (
                <div
                  key={dir.title}
                  className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#121827] p-6"
                >
                  <div>
                    <Icon className="h-5 w-5 text-[#00A9FF]" />
                    <h2 className="mt-3 font-display text-lg font-bold text-white">{dir.title}</h2>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#B3BAC6]">{dir.copy}</p>
                  </div>
                  <button
                    type="button"
                    onClick={dir.action}
                    className="mt-4 text-left text-xs font-semibold text-[#00A9FF] hover:underline"
                  >
                    {dir.cta} →
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Light Section: Interactive Manuals & Firmware Repository */}
      <section className="bg-[#F5F7FA] py-14 text-[#0B0F1A]">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.16em] text-[#0077B6] uppercase">
                Technical Documentation
              </p>
              <h2 className="mt-1 font-display text-3xl font-bold text-[#0B0F1A]">
                Product manuals &amp; firmware
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {(['All', 'SoundStage One', 'Pulse Earbuds Pro', 'Apex 140W Hub', 'OmniHub Dock'] as const).map(
                (dev) => (
                  <button
                    key={dev}
                    type="button"
                    onClick={() => setDeviceFilter(dev)}
                    aria-pressed={deviceFilter === dev}
                    className={`h-9 rounded-lg px-3.5 text-xs font-semibold transition-colors ${
                      deviceFilter === dev
                        ? 'bg-[#0B0F1A] text-white'
                        : 'border border-slate-200 bg-white text-slate-600 hover:border-[#00A9FF]'
                    }`}
                  >
                    {dev}
                  </button>
                ),
              )}
            </div>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {visibleManuals.map((doc) => (
              <div
                key={doc.id}
                className="flex items-start justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
              >
                <div className="flex items-start gap-3.5">
                  <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F5F7FA] text-[#0077B6]">
                    <FileText className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-mono text-[11px] text-[#0077B6]">{doc.version}</p>
                    <h3 className="mt-0.5 font-display text-base font-bold text-[#0B0F1A]">
                      {doc.title}
                    </h3>
                    <p className="mt-1 text-xs text-slate-500">
                      {doc.device} · {doc.size}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveManual(doc)}
                  className="shrink-0 rounded-lg border border-slate-200 px-3.5 py-2 text-xs font-semibold text-[#0B0F1A] transition-colors hover:border-[#00A9FF] hover:text-[#0077B6]"
                >
                  Open Guide
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dark FAQ + Warranty Ticket Form */}
      <section className="border-t border-white/10 bg-[#0B0F1A] py-16 text-white">
        <div className="mx-auto grid max-w-[1280px] gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#00A9FF] uppercase">
              Diagnostic FAQ
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold text-white">
              Common technical questions
            </h2>
            <div className="mt-6 space-y-3">
              {visibleFaqs.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={item.q}
                    className="rounded-xl border border-white/10 bg-[#121827] px-5 py-4"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 text-left font-display text-sm font-semibold text-white"
                    >
                      <span>{item.q}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[#00A9FF] transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <p className="mt-3 text-sm leading-relaxed text-[#B3BAC6]">{item.a}</p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#121827] p-6 sm:p-8 lg:col-span-6">
            {ticketId ? (
              <div className="flex h-full flex-col items-center justify-center py-8 text-center">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400">
                  <Check className="h-6 w-6" />
                </div>
                <h3 className="mt-4 font-display text-2xl font-bold text-white">
                  Support Ticket Registered
                </h3>
                <p className="mt-2 text-sm text-[#B3BAC6]">
                  Ticket <strong className="font-mono text-[#00A9FF]">{ticketId}</strong> has been queued for our hardware diagnostics team.
                </p>
                <button
                  type="button"
                  onClick={() => setTicketId(null)}
                  className="mt-6 rounded-lg border border-white/20 px-5 py-2.5 text-xs font-semibold text-white hover:border-[#00A9FF]"
                >
                  Submit Another Request
                </button>
              </div>
            ) : (
              <form onSubmit={handleTicketSubmit} noValidate className="space-y-4">
                <h2 className="font-display text-2xl font-bold text-white">
                  Warranty &amp; Engineering Ticket
                </h2>
                <p className="text-xs text-[#B3BAC6]">
                  Typical conceptual SLA response under 4 business hours across Berlin &amp; Austin hubs.
                </p>

                {ticketError && (
                  <p role="alert" className="rounded-lg border border-rose-500/40 bg-rose-500/10 px-4 py-2.5 text-xs text-rose-300">
                    {ticketError}
                  </p>
                )}

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="ticket-email" className="block text-xs font-medium text-[#B3BAC6]">
                      Email Address *
                    </label>
                    <input
                      id="ticket-email"
                      type="email"
                      value={ticketEmail}
                      onChange={(e) => setTicketEmail(e.target.value)}
                      placeholder="you@domain.com"
                      className="mt-1.5 h-11 w-full rounded-lg border border-white/15 bg-[#0B0F1A] px-3.5 text-sm text-white focus:border-[#00A9FF] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="ticket-serial" className="block text-xs font-medium text-[#B3BAC6]">
                      Order Code / Serial (Optional)
                    </label>
                    <input
                      id="ticket-serial"
                      type="text"
                      value={ticketSerial}
                      onChange={(e) => setTicketSerial(e.target.value)}
                      placeholder="PRX-849201"
                      className="mt-1.5 h-11 w-full rounded-lg border border-white/15 bg-[#0B0F1A] px-3.5 text-sm text-white focus:border-[#00A9FF] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="ticket-topic" className="block text-xs font-medium text-[#B3BAC6]">
                    Inquiry Category
                  </label>
                  <select
                    id="ticket-topic"
                    value={ticketTopic}
                    onChange={(e) => setTicketTopic(e.target.value)}
                    className="mt-1.5 h-11 w-full rounded-lg border border-white/15 bg-[#0B0F1A] px-3.5 text-sm text-white focus:border-[#00A9FF] focus:outline-none"
                  >
                    <option>Warranty Replacement (3-Year Shield)</option>
                    <option>Firmware &amp; Multipoint Troubleshooting</option>
                    <option>Shipping &amp; 30-Day Return Label</option>
                    <option>Spare Parts &amp; Ear Cushions</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="ticket-message" className="block text-xs font-medium text-[#B3BAC6]">
                    Issue Description *
                  </label>
                  <textarea
                    id="ticket-message"
                    rows={3}
                    value={ticketMessage}
                    onChange={(e) => setTicketMessage(e.target.value)}
                    placeholder="Describe your operating system, connected devices, and question..."
                    className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#0B0F1A] p-3.5 text-sm text-white focus:border-[#00A9FF] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="h-12 w-full rounded-xl bg-[#00A9FF] text-sm font-bold text-[#0B0F1A] hover:bg-[#33BCFF]"
                >
                  Dispatch Support Ticket
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Manual Quick-Start Modal */}
      {activeManual && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeManual.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0F1A]/85 p-4"
        >
          <div className="w-full max-w-lg rounded-2xl border border-white/15 bg-[#121827] p-7 text-white shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-xs text-[#00A9FF]">{activeManual.version}</p>
                <h3 className="mt-1 font-display text-xl font-bold">{activeManual.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveManual(null)}
                aria-label="Close manual preview"
                className="rounded-lg border border-white/15 p-2 text-[#B3BAC6] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <ul className="mt-5 space-y-3 text-sm text-[#D8DEE9]">
              {activeManual.highlights.map((line) => (
                <li key={line} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#00A9FF]" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setActiveManual(null)}
                className="rounded-lg bg-[#00A9FF] px-5 py-2.5 text-xs font-bold text-[#0B0F1A]"
              >
                Close Guide
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
