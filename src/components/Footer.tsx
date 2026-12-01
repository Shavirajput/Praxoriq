import React, { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { AppRoute } from './Navbar';

interface FooterProps {
  onNavigate: (route: AppRoute, param?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="border-t border-white/10 bg-[#0B0F1A] text-[#B3BAC6]">
      {/* Newsletter Strip */}
      <div className="border-b border-white/10">
        <div className="mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-6 px-4 py-10 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#00A9FF] uppercase">
              Berlin Hardware Dispatch
            </p>
            <h2 className="mt-1 font-display text-2xl font-semibold text-white">
              Receive firmware updates and new release notes.
            </h2>
          </div>

          <form onSubmit={handleSubscribe} className="flex w-full max-w-md items-center gap-2 sm:gap-2.5">
            <label htmlFor="footer-newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="footer-newsletter-email"
              type="email"
              required
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (subscribed) setSubscribed(false);
              }}
              placeholder="name@studio.com"
              className="h-11 min-w-0 flex-1 rounded-lg border border-white/15 bg-[#121827] px-3.5 text-sm text-white placeholder-[#B3BAC6]/50 focus:border-[#00A9FF] focus:outline-none sm:px-4"
            />
            <button
              type="submit"
              className="inline-flex h-11 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#00A9FF] px-4 text-sm font-semibold text-[#0B0F1A] transition-colors hover:bg-[#33BCFF] sm:px-5"
            >
              {subscribed ? (
                <>
                  <Check className="h-4 w-4" />
                  <span>Subscribed</span>
                </>
              ) : (
                <>
                  <span>Subscribe</span>
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>
          </form>
        </div>
      </div>

      {/* Main Navigation Columns */}
      <div className="mx-auto grid max-w-[1280px] gap-10 px-4 py-14 sm:px-6 md:grid-cols-4 lg:px-8">
        <div>
          <div className="inline-flex items-center gap-2.5">
            <svg
              width="28"
              height="24"
              viewBox="0 0 36 30"
              fill="none"
              aria-hidden="true"
              className="shrink-0"
            >
              <defs>
                <linearGradient id="prx-foot-top" x1="2" y1="2" x2="34" y2="18" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#FFFFFF" />
                  <stop offset="1" stopColor="#8FD4FF" />
                </linearGradient>
                <linearGradient id="prx-foot-leg" x1="4" y1="28" x2="18" y2="12" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#00A9FF" />
                  <stop offset="1" stopColor="#6B5BFF" />
                </linearGradient>
              </defs>
              <path d="M9 3H28L34 10.5L26.5 18H13.5L18.5 12.5H25L27 10.2L24.5 7.5H5.5L9 3Z" fill="url(#prx-foot-top)" />
              <path d="M11 12.5H19L10.5 27H3L11 12.5Z" fill="url(#prx-foot-leg)" />
            </svg>
            <span className="font-display text-lg font-bold tracking-[0.18em] text-white">
              PRAXORIQ
            </span>
          </div>
          <p className="mt-1 font-mono text-[10px] tracking-[0.22em] text-[#00A9FF] uppercase">
            Productivity Technology
          </p>
          <p className="mt-4 text-sm leading-relaxed text-[#B3BAC6]">
            Work better. Stay connected. Move freely. Accessible-premium productivity technology conceptualized in Berlin for Europe and the United States.
          </p>
        </div>

        <div>
          <h3 className="font-display text-sm font-semibold text-white">Hardware Ecosystem</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {[
              { label: 'All Products', cat: 'All' },
              { label: 'Wireless Audio', cat: 'Wireless Audio' },
              { label: 'Smart Desk', cat: 'Smart Desk' },
              { label: 'Charging Equipment', cat: 'Charging Equipment' },
              { label: 'Portable Electronics', cat: 'Portable Electronics' },
              { label: 'Productivity Gadgets', cat: 'Productivity Gadgets' },
            ].map((item) => (
              <li key={item.label}>
                <a
                  href="#/shop"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('shop', item.cat);
                  }}
                  className="transition-colors hover:text-white"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-semibold text-white">Company &amp; Innovation</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {[
              { label: 'About Praxoriq', route: 'about' as AppRoute },
              { label: 'Technology & Materials', route: 'technology' as AppRoute },
              { label: 'Journal & Field Notes', route: 'journal' as AppRoute },
              { label: 'Corporate Solutions', route: 'corporate' as AppRoute },
              { label: 'Compare & Tech Finder', route: 'compare' as AppRoute },
            ].map((item) => (
              <li key={item.label}>
                <a
                  href={`#/${item.route}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(item.route);
                  }}
                  className="transition-colors hover:text-white"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-semibold text-white">Customer Care &amp; Legal</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {[
              { label: 'Support Centre & Manuals', route: 'support' as AppRoute },
              { label: 'Device Compatibility Guide', route: 'compatibility' as AppRoute },
              { label: 'Contact Engineering Desk', route: 'contact' as AppRoute },
              { label: 'Privacy & Terms (Simulation)', route: 'legal' as AppRoute },
            ].map((item) => (
              <li key={item.label}>
                <a
                  href={`#/${item.route}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(item.route);
                  }}
                  className="transition-colors hover:text-white"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom Legal & Simulation Disclosure */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-3 px-4 py-6 text-xs text-[#B3BAC6]/80 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div className="flex flex-wrap items-center gap-4">
            <span>© 2026 PRAXORIQ · Concept Studio Berlin</span>
            <a
              href="#/legal"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('legal', 'privacy');
              }}
              className="hover:text-white"
            >
              Privacy
            </a>
            <a
              href="#/legal"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('legal', 'terms');
              }}
              className="hover:text-white"
            >
              Terms
            </a>
            <a
              href="#/legal"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('legal', 'shipping');
              }}
              className="hover:text-white"
            >
              Shipping &amp; Returns
            </a>
          </div>
          <p className="max-w-xl lg:text-right">
            Concept Notice: Praxoriq is an independent fictional productivity technology brand. Products, prices, specs, reviews, and company history are illustrative concepts and not verified real-world claims.
          </p>
        </div>
      </div>
    </footer>
  );
};
