import React, { useEffect, useState } from 'react';
import { Search, SlidersHorizontal, ShieldCheck, Truck, RotateCcw, Building2, ShoppingBag, Check } from 'lucide-react';
import {
  CATEGORIES,
  Product,
  ProductCategory,
  PRODUCTS,
  REMOTE_WORK_BUNDLE,
} from '../data/products';
import { filterAndSortProducts, formatCurrency, ProductFilterOptions } from '../utils/commerce';
import { ProductCard } from '../components/ProductCard';

interface ShopPageProps {
  initialCategory?: ProductCategory | 'All';
  initialSearch?: string;
  onOpenProduct: (productId: string) => void;
  onAddToCart: (product: Product, finishId?: string) => void;
  onAddBundle: (productIds: string[]) => void;
}

export const ShopPage: React.FC<ShopPageProps> = ({
  initialCategory = 'All',
  initialSearch = '',
  onOpenProduct,
  onAddToCart,
  onAddBundle,
}) => {
  const [filters, setFilters] = useState<ProductFilterOptions>({
    category: initialCategory,
    search: initialSearch,
    priceRange: 'all',
    inStockOnly: false,
    sortBy: 'featured',
  });
  const [kitAdded, setKitAdded] = useState(false);

  useEffect(() => {
    setFilters((prev) => ({
      ...prev,
      category: initialCategory,
      search: initialSearch,
    }));
  }, [initialCategory, initialSearch]);

  const filteredProducts = filterAndSortProducts(PRODUCTS, filters);
  const firstBatch = filteredProducts.slice(0, 6);
  const remainingBatch = filteredProducts.slice(6);

  const handleAddRemoteKit = () => {
    onAddBundle(REMOTE_WORK_BUNDLE.productIds);
    setKitAdded(true);
    window.setTimeout(() => setKitAdded(false), 1800);
  };

  return (
    <div>
      {/* Dark Editorial Header */}
      <section className="border-b border-white/10 bg-[#0B0F1A] py-14 text-white">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.16em] text-[#00A9FF] uppercase">
                Complete Hardware Ecosystem
              </p>
              <h1 className="mt-2 font-display text-4xl font-bold tracking-tight sm:text-5xl">
                The Productivity <span className="praxoriq-text-gradient">Ecosystem</span>
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#B3BAC6] sm:text-base">
                Intelligent accessories engineered to remove friction, harmonize workflows, and amplify clarity across studio, home office, and transit environments.
              </p>
            </div>

            <dl className="grid grid-cols-3 gap-6 border-t border-white/10 pt-5 lg:border-t-0 lg:pt-0">
              <div>
                <dt className="text-xs text-[#B3BAC6]">Active SKUs</dt>
                <dd className="font-display text-2xl font-bold tabular-nums text-white">
                  {PRODUCTS.length}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#B3BAC6]">Alloy Spec</dt>
                <dd className="font-display text-2xl font-bold text-[#00A9FF]">Ti-6Al-4V</dd>
              </div>
              <div>
                <dt className="text-xs text-[#B3BAC6]">Dispatch</dt>
                <dd className="font-display text-2xl font-bold text-white">24 Hours</dd>
              </div>
            </dl>
          </div>

          {/* Category Filter Tabs */}
          <div className="mt-8 flex flex-wrap items-center gap-2">
            {(['All', ...CATEGORIES] as const).map((cat) => {
              const active = filters.category === cat;
              const count =
                cat === 'All'
                  ? PRODUCTS.length
                  : PRODUCTS.filter((p) => p.category === cat).length;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilters((prev) => ({ ...prev, category: cat }))}
                  aria-pressed={active}
                  className={`inline-flex h-10 items-center gap-2 rounded-lg px-4 text-xs font-semibold transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-[#00A9FF] text-[#0B0F1A]'
                      : 'border border-white/15 bg-[#121827] text-[#B3BAC6] hover:border-white/30 hover:text-white'
                  }`}
                >
                  <span>{cat === 'All' ? 'All Products' : cat}</span>
                  <span className="font-mono text-[11px] opacity-80 tabular-nums">{count}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Light Commerce Filter Bar & Catalogue Grid */}
      <section className="bg-[#F5F7FA] py-12 text-[#0B0F1A]">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          {/* Controls Bar */}
          <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs lg:flex-row lg:items-center lg:justify-between">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <label htmlFor="shop-search-input" className="sr-only">
                Search hardware catalogue
              </label>
              <input
                id="shop-search-input"
                type="search"
                value={filters.search}
                onChange={(e) => setFilters((prev) => ({ ...prev, search: e.target.value }))}
                placeholder="Search by product name, protocol (GaN, Qi2, Thunderbolt 4)..."
                className="h-11 w-full rounded-lg border border-slate-200 bg-[#F5F7FA] pl-10 pr-4 text-sm text-[#0B0F1A] placeholder-slate-400 focus:border-[#00A9FF] focus:bg-white focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <label className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700">
                <SlidersHorizontal className="h-3.5 w-3.5 text-slate-400" />
                <span className="sr-only">Price range</span>
                <select
                  aria-label="Filter by price range"
                  value={filters.priceRange}
                  onChange={(e) =>
                    setFilters((prev) => ({
                      ...prev,
                      priceRange: e.target.value as ProductFilterOptions['priceRange'],
                    }))
                  }
                  className="bg-transparent font-medium text-[#0B0F1A] focus:outline-none"
                >
                  <option value="all">All Prices</option>
                  <option value="under-100">Under $100</option>
                  <option value="100-250">$100 – $250</option>
                  <option value="over-250">Over $250</option>
                </select>
              </label>

              <label className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-slate-700">
                <input
                  type="checkbox"
                  checked={filters.inStockOnly}
                  onChange={(e) =>
                    setFilters((prev) => ({ ...prev, inStockOnly: e.target.checked }))
                  }
                  className="h-4 w-4 accent-[#00A9FF]"
                />
                <span>In Stock Only</span>
              </label>

              <label className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700">
                <span>Sort:</span>
                <select
                  aria-label="Sort products"
                  value={filters.sortBy}
                  onChange={(e) =>
                    setFilters((prev) => ({
                      ...prev,
                      sortBy: e.target.value as ProductFilterOptions['sortBy'],
                    }))
                  }
                  className="bg-transparent font-semibold text-[#0B0F1A] focus:outline-none"
                >
                  <option value="featured">Featured Curations</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                </select>
              </label>
            </div>
          </div>

          {/* Results Count */}
          <div className="mt-6 flex items-center justify-between text-xs text-slate-600">
            <p data-testid="shop-results-count">
              Showing <strong className="font-semibold text-[#0B0F1A]">{filteredProducts.length}</strong>{' '}
              of {PRODUCTS.length} products
              {filters.category !== 'All' ? ` in ${filters.category}` : ''}
            </p>
            {(filters.category !== 'All' ||
              filters.search ||
              filters.priceRange !== 'all' ||
              filters.inStockOnly) && (
              <button
                type="button"
                onClick={() =>
                  setFilters({
                    category: 'All',
                    search: '',
                    priceRange: 'all',
                    inStockOnly: false,
                    sortBy: 'featured',
                  })
                }
                className="font-semibold text-[#0077B6] hover:underline"
              >
                Reset all filters
              </button>
            )}
          </div>

          {filteredProducts.length === 0 ? (
            <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-14 text-center">
              <h2 className="font-display text-xl font-bold text-[#0B0F1A]">
                No matching hardware found
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Try clearing your search query or switching to All Products.
              </p>
              <button
                type="button"
                onClick={() =>
                  setFilters({
                    category: 'All',
                    search: '',
                    priceRange: 'all',
                    inStockOnly: false,
                    sortBy: 'featured',
                  })
                }
                className="mt-5 rounded-lg bg-[#00A9FF] px-5 py-2.5 text-sm font-semibold text-[#0B0F1A]"
              >
                Show All Hardware
              </button>
            </div>
          ) : (
            <>
              {/* First 6 products */}
              <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {firstBatch.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    theme="light"
                    onOpenProduct={onOpenProduct}
                    onAddToCart={(p, finishId) => onAddToCart(p, finishId)}
                  />
                ))}
              </div>

              {/* Mid-Grid Dark Editorial Bundle Feature: The Berlin Remote Work Kit */}
              <div className="my-12 overflow-hidden rounded-2xl border border-white/10 bg-[#0B0F1A] text-white">
                <div className="grid items-stretch lg:grid-cols-12">
                  <div className="flex flex-col justify-center p-8 sm:p-10 lg:col-span-6">
                    <p className="text-xs font-semibold tracking-[0.16em] text-[#00A9FF] uppercase">
                      Curated Bundle · Save {formatCurrency(REMOTE_WORK_BUNDLE.regularPrice - REMOTE_WORK_BUNDLE.bundlePrice)}
                    </p>
                    <h2 className="mt-2 font-display text-3xl font-bold text-white">
                      {REMOTE_WORK_BUNDLE.name}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-[#B3BAC6]">
                      {REMOTE_WORK_BUNDLE.description}
                    </p>
                    <div className="mt-6 flex flex-wrap items-center gap-4">
                      <div>
                        <span className="font-display text-2xl font-bold tabular-nums text-white">
                          {formatCurrency(REMOTE_WORK_BUNDLE.bundlePrice)}
                        </span>
                        <span className="ml-2 text-sm text-[#B3BAC6] line-through tabular-nums">
                          {formatCurrency(REMOTE_WORK_BUNDLE.regularPrice)}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={handleAddRemoteKit}
                        className={`inline-flex h-11 items-center gap-2 rounded-lg px-5 text-sm font-bold transition-colors ${
                          kitAdded
                            ? 'bg-emerald-500 text-white'
                            : 'bg-[#00A9FF] text-[#0B0F1A] hover:bg-[#33BCFF]'
                        }`}
                      >
                        {kitAdded ? (
                          <>
                            <Check className="h-4 w-4" />
                            <span>Kit Added to Cart</span>
                          </>
                        ) : (
                          <>
                            <ShoppingBag className="h-4 w-4" />
                            <span>Add Complete 4-Piece Kit</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                  <div className="relative min-h-[260px] lg:col-span-6">
                    <img
                      src={REMOTE_WORK_BUNDLE.image}
                      alt={REMOTE_WORK_BUNDLE.name}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
              </div>

              {/* Remaining products */}
              {remainingBatch.length > 0 && (
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {remainingBatch.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      theme="light"
                      onOpenProduct={onOpenProduct}
                      onAddToCart={(p, finishId) => onAddToCart(p, finishId)}
                    />
                  ))}
                </div>
              )}
            </>
          )}

          {/* Commerce Trust Row */}
          <div className="mt-14 grid gap-4 rounded-2xl border border-slate-200 bg-white p-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Truck,
                title: 'Carbon-Neutral Dispatch',
                copy: 'Express EU & US air courier, complimentary over $250.',
              },
              {
                icon: ShieldCheck,
                title: '3-Year Titanium Shield',
                copy: 'Direct mechanical & electronic replacement coverage.',
              },
              {
                icon: RotateCcw,
                title: '30-Day Workspace Trial',
                copy: 'Test in your real studio with pre-paid return logistics.',
              },
              {
                icon: Building2,
                title: 'Enterprise Procurement',
                copy: 'Tiered volume pricing and laser engraving for teams.',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="flex items-start gap-3">
                  <Icon className="mt-0.5 h-5 w-5 shrink-0 text-[#0077B6]" />
                  <div>
                    <h3 className="font-display text-sm font-semibold text-[#0B0F1A]">
                      {item.title}
                    </h3>
                    <p className="mt-0.5 text-xs leading-relaxed text-slate-600">{item.copy}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
