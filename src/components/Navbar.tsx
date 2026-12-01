import React, { useEffect, useState } from 'react';
import { ShoppingBag, Search, Menu, X } from 'lucide-react';

export type AppRoute =
  | 'home'
  | 'shop'
  | 'product'
  | 'compare'
  | 'technology'
  | 'compatibility'
  | 'about'
  | 'journal'
  | 'corporate'
  | 'support'
  | 'contact'
  | 'checkout'
  | 'confirmation'
  | 'legal';

interface NavbarProps {
  activeRoute: AppRoute;
  cartCount: number;
  onNavigate: (route: AppRoute, param?: string) => void;
  onOpenCart: () => void;
  onQuickSearch: (query: string) => void;
}

const PRIMARY_NAV: { id: AppRoute; label: string }[] = [
  { id: 'shop', label: 'Shop' },
  { id: 'compare', label: 'Compare' },
  { id: 'technology', label: 'Technology' },
  { id: 'journal', label: 'Journal' },
  { id: 'support', label: 'Support' },
];

const MOBILE_ALL_NAV: { id: AppRoute; label: string }[] = [
  { id: 'shop', label: 'Shop Ecosystem' },
  { id: 'compare', label: 'Compare & Finder' },
  { id: 'technology', label: 'Technology' },
  { id: 'compatibility', label: 'Compatibility Guide' },
  { id: 'about', label: 'About Praxoriq' },
  { id: 'journal', label: 'Journal' },
  { id: 'corporate', label: 'Corporate Solutions' },
  { id: 'support', label: 'Support Centre' },
  { id: 'contact', label: 'Contact' },
];

export const Navbar: React.FC<NavbarProps> = ({
  activeRoute,
  cartCount,
  onNavigate,
  onOpenCart,
  onQuickSearch,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const [showAnnouncement, setShowAnnouncement] = useState(true);

  useEffect(() => {
    if (!searchOpen && !mobileMenuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSearchOpen(false);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [searchOpen, mobileMenuOpen]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onQuickSearch(searchValue);
    setSearchOpen(false);
  };

  return (
    <div className="sticky top-0 z-40">
      {/* Slim dismissible announcement bar (<= 36px, hidden on mobile if dismissed) */}
      {showAnnouncement && (
        <div className="overflow-hidden border-b border-white/10 bg-[#101728] text-[#B3BAC6]">
          <div className="mx-auto flex h-9 max-w-[1280px] items-center justify-between gap-3 px-4 text-xs sm:gap-4 sm:px-6 lg:px-8">
            <p className="min-w-0 flex-1 truncate">
              Complimentary express shipping across Europe &amp; the US on orders over $250
              <span className="mx-2 text-white/30">·</span>
              <button
                type="button"
                onClick={() => onNavigate('shop')}
                className="font-medium text-[#00A9FF] hover:underline"
              >
                Use code PRAXORIQ10
              </button>
            </p>
            <button
              type="button"
              onClick={() => setShowAnnouncement(false)}
              aria-label="Dismiss announcement"
              className="shrink-0 rounded p-1 text-[#B3BAC6] hover:text-white"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}

      <header className="border-b border-white/10 bg-[#0B0F1A]/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-2 px-4 sm:gap-6 sm:px-6 lg:gap-8 lg:px-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('home');
              setMobileMenuOpen(false);
            }}
            className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00A9FF] sm:gap-2.5"
            aria-label="PRAXORIQ Home"
          >
            <svg
              width="26"
              height="22"
              viewBox="0 0 36 30"
              fill="none"
              aria-hidden="true"
              className="shrink-0 sm:h-6 sm:w-7"
            >
              <defs>
                <linearGradient id="prx-nav-top" x1="2" y1="2" x2="34" y2="18" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#FFFFFF" />
                  <stop offset="1" stopColor="#8FD4FF" />
                </linearGradient>
                <linearGradient id="prx-nav-leg" x1="4" y1="28" x2="18" y2="12" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#00A9FF" />
                  <stop offset="1" stopColor="#6B5BFF" />
                </linearGradient>
              </defs>
              <path d="M9 3H28L34 10.5L26.5 18H13.5L18.5 12.5H25L27 10.2L24.5 7.5H5.5L9 3Z" fill="url(#prx-nav-top)" />
              <path d="M11 12.5H19L10.5 27H3L11 12.5Z" fill="url(#prx-nav-leg)" />
            </svg>
            <span className="font-display text-base font-bold tracking-[0.14em] text-white sm:text-lg sm:tracking-[0.18em]">
              PRAXORIQ
            </span>
          </a>

          {/* Zone 2: 5 concise single-line text nav links */}
          <nav aria-label="Primary Navigation" className="hidden items-center gap-7 md:flex">
            {PRIMARY_NAV.map((link) => {
              const isActive =
                activeRoute === link.id ||
                (link.id === 'shop' && activeRoute === 'product') ||
                (link.id === 'technology' && activeRoute === 'compatibility') ||
                (link.id === 'journal' && (activeRoute === 'about' || activeRoute === 'corporate')) ||
                (link.id === 'support' && activeRoute === 'contact');
              return (
                <a
                  key={link.id}
                  href={`#/${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(link.id);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative shrink-0 whitespace-nowrap py-1 text-sm font-medium transition-colors ${
                    isActive ? 'text-white' : 'text-[#B3BAC6] hover:text-white'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-[19px] h-[2px] bg-[#00A9FF]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Search toggle + Primary Cart CTA */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
            <button
              type="button"
              onClick={() => setSearchOpen((v) => !v)}
              aria-label="Search products"
              aria-expanded={searchOpen}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-[#B3BAC6] transition-colors hover:bg-white/10 hover:text-white sm:h-10 sm:w-10"
            >
              <Search className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Open shopping cart with ${cartCount} items`}
              className="inline-flex h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#00A9FF] px-2.5 text-sm font-semibold text-[#0B0F1A] transition-colors hover:bg-[#33BCFF] sm:h-10 sm:gap-2 sm:px-3.5"
            >
              <ShoppingBag className="h-4 w-4" />
              <span className="hidden xs:inline sm:inline">Cart</span>
              <span
                data-testid="cart-count-badge"
                className="inline-flex min-w-[20px] items-center justify-center rounded-md bg-[#0B0F1A]/15 px-1.5 py-0.5 font-mono text-xs font-bold tabular-nums"
              >
                {cartCount}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-[#B3BAC6] hover:bg-white/10 hover:text-white md:hidden"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Expandable Search Bar */}
        {searchOpen && (
          <div className="border-t border-white/10 bg-[#121827] px-4 py-3 sm:px-6 lg:px-8">
            <form
              onSubmit={handleSearchSubmit}
              className="mx-auto flex max-w-[720px] items-center gap-2"
            >
              <label htmlFor="global-product-search" className="sr-only">
                Search Praxoriq hardware
              </label>
              <input
                id="global-product-search"
                type="search"
                autoFocus
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                placeholder="Search headphones, 140W GaN hub, laptop stand, portable monitor..."
                className="h-11 flex-1 rounded-lg border border-white/15 bg-[#0B0F1A] px-4 text-sm text-white placeholder-[#B3BAC6]/60 focus:border-[#00A9FF] focus:outline-none"
              />
              <button
                type="submit"
                className="h-11 whitespace-nowrap rounded-lg bg-[#00A9FF] px-5 text-sm font-semibold text-[#0B0F1A] hover:bg-[#33BCFF]"
              >
                Search
              </button>
            </form>
          </div>
        )}

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile Navigation"
            className="max-h-[75vh] overflow-y-auto border-t border-white/10 bg-[#0B0F1A] px-4 py-4 md:hidden"
          >
            <div className="flex flex-col gap-1">
              {MOBILE_ALL_NAV.map((link) => (
                <a
                  key={link.id}
                  href={`#/${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(link.id);
                    setMobileMenuOpen(false);
                  }}
                  aria-current={activeRoute === link.id ? 'page' : undefined}
                  className={`rounded-lg px-3 py-3 text-base font-medium transition-colors ${
                    activeRoute === link.id
                      ? 'bg-white/10 text-[#00A9FF]'
                      : 'text-[#B3BAC6] hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </nav>
        )}
      </header>
    </div>
  );
};
