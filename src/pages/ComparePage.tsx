import React, { useState } from 'react';
import { ArrowRight, Check, ShoppingBag, Sliders, Table2 } from 'lucide-react';
import { getProductById, Product, PRODUCTS } from '../data/products';
import {
  FinderPreferences,
  formatCurrency,
  recommendSetup,
  rowHasDifferences,
} from '../utils/commerce';
import { ProductVisual } from '../components/ProductVisual';

interface ComparePageProps {
  initialMode?: 'matrix' | 'finder';
  onOpenProduct: (productId: string) => void;
  onAddToCart: (product: Product, finishId?: string) => void;
  onAddBundle: (productIds: string[]) => void;
}

const SPEC_ROWS: {
  key: keyof Product['comparisonSpecs'];
  label: string;
}[] = [
  { key: 'primaryUse', label: 'Primary Use Case' },
  { key: 'architecture', label: 'Hardware Architecture' },
  { key: 'keyFeature', label: 'Signature Capability' },
  { key: 'batteryOrPower', label: 'Battery / Power Output' },
  { key: 'connectivity', label: 'Connectivity & Protocols' },
  { key: 'chassis', label: 'Chassis & Materials' },
  { key: 'weight', label: 'Weight' },
  { key: 'warranty', label: 'Warranty Coverage' },
];

export const ComparePage: React.FC<ComparePageProps> = ({
  initialMode = 'matrix',
  onOpenProduct,
  onAddToCart,
  onAddBundle,
}) => {
  const [mode, setMode] = useState<'matrix' | 'finder'>(initialMode);
  const [slotIds, setSlotIds] = useState<[string, string, string]>([
    'soundstage-one',
    'pulse-earbuds-pro',
    'apex-140w-gan-hub',
  ]);
  const [highlightDifferences, setHighlightDifferences] = useState(false);

  const [finderPrefs, setFinderPrefs] = useState<FinderPreferences>({
    focus: 'acoustic',
    workstation: 'macbook',
    budget: 'advanced',
  });
  const [addedFinder, setAddedFinder] = useState(false);

  const selectedProducts = slotIds.map((id) => getProductById(id) ?? PRODUCTS[0]);
  const recommendation = recommendSetup(finderPrefs);
  const recProducts = recommendation.productIds
    .map((id) => getProductById(id))
    .filter((p): p is Product => Boolean(p));
  const recRegular = recProducts.reduce((sum, p) => sum + p.price, 0);
  const recFinal = Math.max(0, recRegular - recommendation.bundleDiscount);

  const updateSlot = (slotIdx: number, productId: string) => {
    setSlotIds((prev) => {
      const next = [...prev] as [string, string, string];
      next[slotIdx] = productId;
      return next;
    });
  };

  return (
    <div>
      {/* Dark Header */}
      <section className="border-b border-white/10 bg-[#0B0F1A] py-14 text-white">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.16em] text-[#00A9FF] uppercase">
                Specification Engine &amp; Guided Configurator
              </p>
              <h1 className="mt-2 font-display text-4xl font-bold tracking-tight sm:text-5xl">
                Compare &amp; Find <span className="praxoriq-text-gradient">Your Setup</span>
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#B3BAC6] sm:text-base">
                Evaluate hardware specifications across our 18-product lineup or let our 3-step product finder match a bundle to your workspace.
              </p>
            </div>

            <div className="inline-flex shrink-0 rounded-xl border border-white/15 bg-[#121827] p-1">
              <button
                type="button"
                onClick={() => setMode('matrix')}
                aria-pressed={mode === 'matrix'}
                className={`inline-flex h-10 items-center gap-2 rounded-lg px-4 text-xs font-semibold transition-colors whitespace-nowrap ${
                  mode === 'matrix'
                    ? 'bg-[#00A9FF] text-[#0B0F1A]'
                    : 'text-[#B3BAC6] hover:text-white'
                }`}
              >
                <Table2 className="h-4 w-4" />
                <span>Specification Matrix</span>
              </button>
              <button
                type="button"
                onClick={() => setMode('finder')}
                aria-pressed={mode === 'finder'}
                className={`inline-flex h-10 items-center gap-2 rounded-lg px-4 text-xs font-semibold transition-colors whitespace-nowrap ${
                  mode === 'finder'
                    ? 'bg-[#00A9FF] text-[#0B0F1A]'
                    : 'text-[#B3BAC6] hover:text-white'
                }`}
              >
                <Sliders className="h-4 w-4" />
                <span>3-Step Product Finder</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {mode === 'matrix' ? (
        /* Light Commerce Comparison Matrix */
        <section className="bg-[#F5F7FA] py-14 text-[#0B0F1A]">
          <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
            {/* Quick Presets & Highlight Toggle */}
            <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="font-semibold text-slate-600">Quick Presets:</span>
                <button
                  type="button"
                  onClick={() =>
                    setSlotIds(['soundstage-one', 'pulse-earbuds-pro', 'echo-monolith-speaker'])
                  }
                  className="rounded-lg border border-slate-200 px-3 py-1.5 font-medium text-[#0B0F1A] hover:border-[#00A9FF]"
                >
                  Wireless Audio
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setSlotIds(['apex-140w-gan-hub', 'volt-100w-adapter', 'volt-65w-adapter'])
                  }
                  className="rounded-lg border border-slate-200 px-3 py-1.5 font-medium text-[#0B0F1A] hover:border-[#00A9FF]"
                >
                  GaN Charging
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setSlotIds(['aero-laptop-stand', 'lumen-smart-lamp', 'horizon-15-monitor'])
                  }
                  className="rounded-lg border border-slate-200 px-3 py-1.5 font-medium text-[#0B0F1A] hover:border-[#00A9FF]"
                >
                  Smart Desk
                </button>
              </div>

              <label className="inline-flex cursor-pointer items-center gap-2.5 text-xs font-semibold text-[#0B0F1A]">
                <input
                  type="checkbox"
                  checked={highlightDifferences}
                  onChange={(e) => setHighlightDifferences(e.target.checked)}
                  className="h-4 w-4 accent-[#00A9FF]"
                />
                <span>Highlight differences only</span>
              </label>
            </div>

            {/* Product Slot Selectors + Header Cards */}
            <div className="mt-6 grid gap-5 md:grid-cols-3">
              {selectedProducts.map((product, idx) => (
                <div
                  key={`${idx}-${product.id}`}
                  className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
                >
                  <label className="mb-3 block">
                    <span className="text-[11px] font-semibold text-slate-500 uppercase">
                      Comparison Slot 0{idx + 1}
                    </span>
                    <select
                      aria-label={`Select product for comparison slot ${idx + 1}`}
                      value={slotIds[idx]}
                      onChange={(e) => updateSlot(idx, e.target.value)}
                      className="mt-1 h-10 w-full rounded-lg border border-slate-200 bg-[#F5F7FA] px-3 text-sm font-semibold text-[#0B0F1A] focus:border-[#00A9FF] focus:outline-none"
                    >
                      {PRODUCTS.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.shortName} — {formatCurrency(p.price)}
                        </option>
                      ))}
                    </select>
                  </label>

                  <button
                    type="button"
                    aria-label={`Inspect ${product.name}`}
                    onClick={() => onOpenProduct(product.id)}
                    className="aspect-[4/3] w-full overflow-hidden rounded-xl border border-slate-100"
                  >
                    <ProductVisual product={product} surface="light" className="h-full w-full" />
                  </button>

                  <p className="mt-4 text-xs font-medium text-[#0077B6]">{product.category}</p>
                  <h2 className="mt-0.5 font-display text-lg font-bold text-[#0B0F1A]">
                    {product.shortName}
                  </h2>
                  <p className="mt-1 line-clamp-2 text-xs text-slate-600">{product.tagline}</p>

                  <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4">
                    <span className="font-display text-xl font-bold tabular-nums text-[#0B0F1A]">
                      {formatCurrency(product.price)}
                    </span>
                    <button
                      type="button"
                      onClick={() => onAddToCart(product)}
                      className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-[#00A9FF] px-4 text-xs font-bold text-[#0B0F1A] hover:bg-[#33BCFF]"
                    >
                      <ShoppingBag className="h-3.5 w-3.5" />
                      <span>Add to Cart</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Specification Comparison Table */}
            <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[720px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 bg-[#0B0F1A] text-xs text-[#B3BAC6] uppercase">
                      <th className="w-1/4 px-6 py-4 font-semibold">Technical Metric</th>
                      {selectedProducts.map((p, idx) => (
                        <th key={`${idx}-${p.id}`} className="w-1/4 px-6 py-4 font-semibold text-white">
                          {p.shortName}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {SPEC_ROWS.map((row) => {
                      const values = selectedProducts.map((p) => p.comparisonSpecs[row.key]);
                      const hasDiff = rowHasDifferences(values);
                      if (highlightDifferences && !hasDiff) return null;
                      return (
                        <tr
                          key={row.key}
                          className={
                            highlightDifferences && hasDiff
                              ? 'bg-[#00A9FF]/[0.06]'
                              : 'hover:bg-slate-50/70'
                          }
                        >
                          <td className="px-6 py-4 font-semibold text-slate-700">{row.label}</td>
                          {values.map((val, idx) => (
                            <td
                              key={`${row.key}-${idx}`}
                              className="px-6 py-4 tabular-nums text-[#0B0F1A]"
                            >
                              {val}
                            </td>
                          ))}
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>
      ) : (
        /* Interactive 3-Step Product Finder */
        <section className="bg-[#0D1220] py-16 text-white">
          <div className="mx-auto grid max-w-[1280px] gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div className="space-y-8 lg:col-span-7">
              <div>
                <h2 className="font-display text-2xl font-bold text-white">
                  1. What is your primary daily priority?
                </h2>
                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  {(
                    [
                      { id: 'acoustic', title: 'Acoustic Focus', desc: 'Block office and cabin noise' },
                      { id: 'desk', title: 'Clean Workstation', desc: 'Ergonomics, light & cable order' },
                      { id: 'travel', title: 'Global Mobility', desc: 'Lightweight off-grid power' },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setFinderPrefs((p) => ({ ...p, focus: opt.id }))}
                      aria-pressed={finderPrefs.focus === opt.id}
                      className={`rounded-xl border p-4 text-left transition-colors ${
                        finderPrefs.focus === opt.id
                          ? 'border-[#00A9FF] bg-[#00A9FF]/15 text-white'
                          : 'border-white/10 bg-[#121827] text-[#B3BAC6] hover:border-white/25'
                      }`}
                    >
                      <div className="font-display text-base font-semibold">{opt.title}</div>
                      <div className="mt-1 text-xs opacity-80">{opt.desc}</div>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="font-display text-2xl font-bold text-white">
                  2. How is your workspace configured?
                </h2>
                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  {(
                    [
                      { id: 'macbook', title: 'Single Laptop', desc: 'Clean USB-C ultrabook desk' },
                      { id: 'multi-monitor', title: 'Multi-Monitor Studio', desc: 'High-wattage docking' },
                      { id: 'mobile-rig', title: 'Mobile Carry', desc: 'Backpack & remote spaces' },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setFinderPrefs((p) => ({ ...p, workstation: opt.id }))}
                      aria-pressed={finderPrefs.workstation === opt.id}
                      className={`rounded-xl border p-4 text-left transition-colors ${
                        finderPrefs.workstation === opt.id
                          ? 'border-[#00A9FF] bg-[#00A9FF]/15 text-white'
                          : 'border-white/10 bg-[#121827] text-[#B3BAC6] hover:border-white/25'
                      }`}
                    >
                      <div className="font-display text-base font-semibold">{opt.title}</div>
                      <div className="mt-1 text-xs opacity-80">{opt.desc}</div>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="font-display text-2xl font-bold text-white">
                  3. Select your target investment range
                </h2>
                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  {(
                    [
                      { id: 'essential', title: 'Essential Setup', desc: '$180 – $320' },
                      { id: 'advanced', title: 'Advanced Studio', desc: '$350 – $560' },
                      { id: 'flagship', title: 'Flagship Ecosystem', desc: '$600+' },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setFinderPrefs((p) => ({ ...p, budget: opt.id }))}
                      aria-pressed={finderPrefs.budget === opt.id}
                      className={`rounded-xl border p-4 text-left transition-colors ${
                        finderPrefs.budget === opt.id
                          ? 'border-[#00A9FF] bg-[#00A9FF]/15 text-white'
                          : 'border-white/10 bg-[#121827] text-[#B3BAC6] hover:border-white/25'
                      }`}
                    >
                      <div className="font-display text-base font-semibold">{opt.title}</div>
                      <div className="mt-1 text-xs opacity-80">{opt.desc}</div>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Live Recommendation Panel */}
            <div className="rounded-2xl border border-[#00A9FF]/40 bg-[#121827] p-7 lg:col-span-5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-[#00A9FF] uppercase">Recommended Kit</span>
                <span className="font-mono text-[#B3BAC6] tabular-nums">
                  {recommendation.confidence}% match
                </span>
              </div>
              <h3 className="mt-2 font-display text-2xl font-bold text-white">
                {recommendation.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#B3BAC6]">
                {recommendation.rationale}
              </p>

              <ul className="mt-6 space-y-3 border-y border-white/10 py-5">
                {recProducts.map((item) => (
                  <li key={item.id} className="flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => onOpenProduct(item.id)}
                      className="text-left text-sm font-semibold text-white hover:text-[#00A9FF]"
                    >
                      {item.shortName}
                    </button>
                    <span className="font-mono text-xs text-[#B3BAC6] tabular-nums">
                      {formatCurrency(item.price)}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex items-baseline justify-between">
                <div>
                  <span className="text-xs text-[#B3BAC6]">Bundle Total</span>
                  <div className="flex items-baseline gap-2">
                    <span className="font-display text-2xl font-bold tabular-nums text-white">
                      {formatCurrency(recFinal)}
                    </span>
                    <span className="text-sm text-[#B3BAC6] line-through tabular-nums">
                      {formatCurrency(recRegular)}
                    </span>
                  </div>
                </div>
                <span className="font-mono text-xs font-semibold text-emerald-400">
                  Save {formatCurrency(recommendation.bundleDiscount)}
                </span>
              </div>

              <button
                type="button"
                onClick={() => {
                  onAddBundle(recommendation.productIds);
                  setAddedFinder(true);
                  window.setTimeout(() => setAddedFinder(false), 1800);
                }}
                className={`mt-6 flex h-12 w-full items-center justify-center gap-2 rounded-xl text-sm font-bold transition-colors ${
                  addedFinder
                    ? 'bg-emerald-500 text-white'
                    : 'bg-[#00A9FF] text-[#0B0F1A] hover:bg-[#33BCFF]'
                }`}
              >
                {addedFinder ? (
                  <>
                    <Check className="h-4 w-4" />
                    <span>Recommended Kit Added</span>
                  </>
                ) : (
                  <>
                    <span>Add Entire Kit to Cart</span>
                    <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </button>
            </div>
          </div>
        </section>
      )}
    </div>
  );
};
