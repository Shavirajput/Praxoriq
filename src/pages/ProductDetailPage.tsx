import React, { Suspense, lazy, useEffect, useState } from 'react';
import {
  ArrowLeft,
  Box,
  Check,
  ChevronDown,
  Image as ImageIcon,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
  ZoomIn,
  X,
} from 'lucide-react';
import {
  EXECUTIVE_AUDIO_BUNDLE,
  getProductById,
  Product,
  PRODUCTS,
} from '../data/products';
import { formatCurrency } from '../utils/commerce';
import { ProductVisual } from '../components/ProductVisual';
import { ProductCard } from '../components/ProductCard';
import { ThreeFinishId } from '../components/ThreeProductStage';
import { AppRoute } from '../components/Navbar';

const ThreeProductStage = lazy(() => import('../components/ThreeProductStage'));

interface ProductDetailPageProps {
  productId: string;
  onNavigate: (route: AppRoute, param?: string) => void;
  onOpenProduct: (productId: string) => void;
  onAddToCart: (product: Product, finishId: string, quantity?: number) => void;
  onAddBundle: (productIds: string[]) => void;
  onInstantBuy: (product: Product, finishId: string, quantity: number) => void;
}

const PDP_FAQS = [
  {
    q: 'How does the 3-Year Titanium Shield warranty work?',
    a: 'Every Praxoriq device is covered for 36 months against manufacturing, acoustic, and battery degradation defects with expedited door-to-door replacement.',
  },
  {
    q: 'What is included in the 30-day workspace trial?',
    a: 'Use the hardware in your daily remote or studio routine for 30 days. If it does not improve your workflow, return it with a pre-paid courier label for a full refund.',
  },
  {
    q: 'Is Praxoriq hardware compatible with macOS, Windows 11, Linux, and mobile?',
    a: 'Yes. All audio, USB-C hub, keyboard, mouse, and GaN power equipment follows open USB-IF, USB4, and Bluetooth 5.4 standards without mandatory background bloatware.',
  },
];

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({
  productId,
  onNavigate,
  onOpenProduct,
  onAddToCart,
  onAddBundle,
  onInstantBuy,
}) => {
  const product = getProductById(productId) ?? PRODUCTS[0];

  const [selectedFinish, setSelectedFinish] = useState<ThreeFinishId>(
    (product.finishes[0]?.id as ThreeFinishId) ?? 'midnight',
  );
  const [quantity, setQuantity] = useState(1);
  const [viewMode, setViewMode] = useState<'gallery' | '3d'>(product.threeModel ? '3d' : 'gallery');
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);
  const [zoomOpen, setZoomOpen] = useState(false);
  const [specTab, setSpecTab] = useState<'specs' | 'box'>('specs');
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [addedFeedback, setAddedFeedback] = useState(false);

  useEffect(() => {
    setSelectedFinish((product.finishes[0]?.id as ThreeFinishId) ?? 'midnight');
    setQuantity(1);
    setViewMode(product.threeModel ? '3d' : 'gallery');
    setActivePhotoIndex(0);
    setZoomOpen(false);
  }, [product.id, product.threeModel, product.finishes]);

  useEffect(() => {
    if (!zoomOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoomOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [zoomOpen]);

  const galleryImages = product.gallery && product.gallery.length > 0 ? product.gallery : [];
  const activeFinishObj =
    product.finishes.find((f) => f.id === selectedFinish) ?? product.finishes[0];
  const relatedProducts = PRODUCTS.filter(
    (p) => p.category === product.category && p.id !== product.id,
  ).slice(0, 3);

  const handleAdd = () => {
    onAddToCart(product, selectedFinish, quantity);
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1500);
  };

  return (
    <div>
      {/* Dark Product Hero Showcase & Contiguous Purchase Module */}
      <section className="border-b border-white/10 bg-[#0B0F1A] py-10 text-white lg:py-14">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          {/* Breadcrumbs */}
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 text-xs text-[#B3BAC6]">
            <button
              type="button"
              onClick={() => onNavigate('shop', product.category)}
              className="inline-flex items-center gap-1.5 font-medium hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-[#00A9FF]" />
              <span>Back to {product.category}</span>
            </button>
            <span className="font-mono">SKU: {product.sku}</span>
          </div>

          <div className="grid items-start gap-10 lg:grid-cols-12">
            {/* Left: Interactive 3D / Studio Gallery Stage */}
            <div className="lg:col-span-7">
              {product.threeModel && (
                <div className="mb-3 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setViewMode('3d')}
                    aria-pressed={viewMode === '3d'}
                    className={`inline-flex h-9 items-center gap-1.5 rounded-lg px-3.5 text-xs font-semibold transition-colors ${
                      viewMode === '3d'
                        ? 'bg-[#00A9FF] text-[#0B0F1A]'
                        : 'border border-white/15 bg-[#121827] text-[#B3BAC6] hover:text-white'
                    }`}
                  >
                    <Box className="h-3.5 w-3.5" />
                    <span>Interactive 360° 3D</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('gallery')}
                    aria-pressed={viewMode === 'gallery'}
                    className={`inline-flex h-9 items-center gap-1.5 rounded-lg px-3.5 text-xs font-semibold transition-colors ${
                      viewMode === 'gallery'
                        ? 'bg-[#00A9FF] text-[#0B0F1A]'
                        : 'border border-white/15 bg-[#121827] text-[#B3BAC6] hover:text-white'
                    }`}
                  >
                    <ImageIcon className="h-3.5 w-3.5" />
                    <span>Studio Gallery</span>
                  </button>
                </div>
              )}

              {viewMode === '3d' && product.threeModel ? (
                <Suspense
                  fallback={
                    <div className="flex h-[460px] items-center justify-center rounded-2xl border border-white/10 bg-[#121827] text-sm text-[#B3BAC6]">
                      Loading 3D studio hardware stage...
                    </div>
                  }
                >
                  <ThreeProductStage
                    modelType={product.threeModel}
                    finish={selectedFinish}
                    onFinishChange={setSelectedFinish}
                    fallbackImage={product.image}
                    heightClass="h-[440px] lg:h-[520px]"
                    caption={`${product.shortName} · ${activeFinishObj?.name ?? 'Midnight'}`}
                  />
                </Suspense>
              ) : (
                <div className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#F5F7FA]">
                  <div className="aspect-[4/3] w-full">
                    {galleryImages.length > 0 ? (
                      <img
                        src={galleryImages[activePhotoIndex]}
                        alt={`${product.name} view ${activePhotoIndex + 1}`}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <ProductVisual product={product} surface="light" className="h-full w-full" />
                    )}
                  </div>
                  {galleryImages.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setZoomOpen(true)}
                      aria-label="Zoom product image"
                      className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-lg bg-[#0B0F1A]/90 px-3 py-2 text-xs font-medium text-white transition-colors hover:bg-[#00A9FF] hover:text-[#0B0F1A]"
                    >
                      <ZoomIn className="h-4 w-4" />
                      <span>Zoom</span>
                    </button>
                  )}
                </div>
              )}

              {/* Gallery Thumbnails */}
              {galleryImages.length > 1 && (
                <div className="mt-3 grid grid-cols-4 gap-3">
                  {galleryImages.map((imgUrl, idx) => (
                    <button
                      key={imgUrl}
                      type="button"
                      aria-label={`View ${product.shortName} studio photo ${idx + 1}`}
                      aria-pressed={viewMode === 'gallery' && activePhotoIndex === idx}
                      onClick={() => {
                        setViewMode('gallery');
                        setActivePhotoIndex(idx);
                      }}
                      className={`aspect-square overflow-hidden rounded-xl border transition-all ${
                        viewMode === 'gallery' && activePhotoIndex === idx
                          ? 'border-[#00A9FF] ring-2 ring-[#00A9FF]/40'
                          : 'border-white/10 opacity-75 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={imgUrl}
                        alt={`${product.shortName} thumbnail ${idx + 1}`}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Right: Contiguous Purchase Module */}
            <div className="rounded-2xl border border-white/10 bg-[#121827] p-6 sm:p-8 lg:sticky lg:top-28 lg:col-span-5">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-semibold tracking-wider text-[#00A9FF] uppercase">
                  {product.category}
                </span>
                <span className="inline-flex items-center gap-1 font-mono text-[#B3BAC6]">
                  <Star className="h-3.5 w-3.5 fill-[#00A9FF] text-[#00A9FF]" />
                  <span>{product.rating}</span>
                  <span>({product.reviewCount})</span>
                </span>
              </div>

              <h1 className="mt-2 font-display text-3xl font-bold text-white">{product.name}</h1>
              <p className="mt-2.5 text-sm leading-relaxed text-[#B3BAC6]">{product.description}</p>

              {/* Price */}
              <div className="mt-5 flex items-baseline gap-3 border-b border-white/10 pb-5">
                <span className="font-display text-3xl font-bold tabular-nums text-white">
                  {formatCurrency(product.price)}
                </span>
                {product.compareAtPrice && (
                  <>
                    <span className="text-base text-[#B3BAC6] line-through tabular-nums">
                      {formatCurrency(product.compareAtPrice)}
                    </span>
                    <span className="font-mono text-xs font-semibold text-emerald-400">
                      Save {formatCurrency(product.compareAtPrice - product.price)}
                    </span>
                  </>
                )}
              </div>

              {/* Finish Selector */}
              <div className="mt-5">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[#B3BAC6]">
                    Finish: <strong className="text-white">{activeFinishObj?.name}</strong>
                  </span>
                  <span className="font-mono text-[#00A9FF]">{product.keyMetric}</span>
                </div>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {product.finishes.map((f) => {
                    const active = selectedFinish === f.id;
                    return (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => setSelectedFinish(f.id as ThreeFinishId)}
                        aria-pressed={active}
                        className={`inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors ${
                          active
                            ? 'border-[#00A9FF] bg-[#00A9FF]/15 text-white'
                            : 'border-white/15 bg-[#0B0F1A] text-[#B3BAC6] hover:border-white/30'
                        }`}
                      >
                        <span
                          className="h-3.5 w-3.5 rounded-full border border-white/30"
                          style={{ backgroundColor: f.hex }}
                        />
                        <span>{f.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Highlights */}
              <ul className="mt-5 space-y-2 text-xs leading-relaxed text-[#D8DEE9]">
                {product.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#00A9FF]" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              {/* Quantity & Purchase Controls */}
              <div className="mt-6 flex items-center gap-3">
                <div className="inline-flex h-12 items-center rounded-xl border border-white/15 bg-[#0B0F1A]">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="inline-flex h-full w-10 items-center justify-center text-[#B3BAC6] hover:text-white"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="w-8 text-center font-mono text-sm font-semibold tabular-nums">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    aria-label="Increase quantity"
                    className="inline-flex h-full w-10 items-center justify-center text-[#B3BAC6] hover:text-white"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleAdd}
                  className={`flex h-12 flex-1 items-center justify-center gap-2 rounded-xl text-sm font-bold transition-colors ${
                    addedFeedback
                      ? 'bg-emerald-500 text-white'
                      : 'bg-[#00A9FF] text-[#0B0F1A] hover:bg-[#33BCFF]'
                  }`}
                >
                  {addedFeedback ? (
                    <>
                      <Check className="h-4 w-4" />
                      <span>Added to Cart</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="h-4 w-4" />
                      <span>Add to Cart · {formatCurrency(product.price * quantity)}</span>
                    </>
                  )}
                </button>
              </div>

              <button
                type="button"
                onClick={() => onInstantBuy(product, selectedFinish, quantity)}
                className="mt-3 flex h-11 w-full items-center justify-center rounded-xl border border-white/20 bg-white text-sm font-bold text-[#0B0F1A] transition-colors hover:bg-[#F5F7FA]"
              >
                Express Checkout Now
              </button>

              <div className="mt-5 grid grid-cols-2 gap-3 border-t border-white/10 pt-4 text-[11px] text-[#B3BAC6]">
                <span className="inline-flex items-center gap-1.5">
                  <Truck className="h-3.5 w-3.5 text-[#00A9FF]" />
                  <span>{product.inStock ? 'Ships within 24h' : 'Pre-order batch'}</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#00A9FF]" />
                  <span>3-Year Shield Warranty</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Light Commerce Specifications & In-The-Box Section */}
      <section className="bg-[#F5F7FA] py-16 text-[#0B0F1A]">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.16em] text-[#0077B6] uppercase">
                Engineering Matrix
              </p>
              <h2 className="mt-1 font-display text-3xl font-bold text-[#0B0F1A]">
                Technical specifications
              </h2>
            </div>

            <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1">
              <button
                type="button"
                onClick={() => setSpecTab('specs')}
                aria-pressed={specTab === 'specs'}
                className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
                  specTab === 'specs'
                    ? 'bg-[#0B0F1A] text-white'
                    : 'text-slate-600 hover:text-[#0B0F1A]'
                }`}
              >
                Complete Specs
              </button>
              <button
                type="button"
                onClick={() => setSpecTab('box')}
                aria-pressed={specTab === 'box'}
                className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
                  specTab === 'box'
                    ? 'bg-[#0B0F1A] text-white'
                    : 'text-slate-600 hover:text-[#0B0F1A]'
                }`}
              >
                In The Box ({product.inTheBox.length})
              </button>
            </div>
          </div>

          {specTab === 'specs' ? (
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {product.specs.map((group) => (
                <div
                  key={group.category}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
                >
                  <h3 className="font-display text-base font-bold text-[#0B0F1A]">
                    {group.category}
                  </h3>
                  <dl className="mt-4 divide-y divide-slate-100 text-sm">
                    {group.rows.map((row) => (
                      <div key={row.label} className="flex items-start justify-between gap-4 py-3">
                        <dt className="text-slate-500">{row.label}</dt>
                        <dd className="text-right font-medium tabular-nums text-[#0B0F1A]">
                          {row.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              ))}
            </div>
          ) : (
            <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-8">
              <h3 className="font-display text-lg font-bold text-[#0B0F1A]">
                Included with {product.name}
              </h3>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {product.inTheBox.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 rounded-xl border border-slate-100 bg-[#F5F7FA] px-4 py-3 text-sm font-medium text-[#0B0F1A]"
                  >
                    <Check className="h-4 w-4 shrink-0 text-[#0077B6]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Compatibility Strip */}
          <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-6">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
              <h3 className="font-display text-base font-bold text-[#0B0F1A]">
                Universal Ecosystem Continuity
              </h3>
              <button
                type="button"
                onClick={() => onNavigate('compatibility')}
                className="text-xs font-semibold text-[#0077B6] hover:underline"
              >
                Open Full Compatibility Matrix →
              </button>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
              {[
                ['macOS', 'Native USB-C & Spatial'],
                ['Windows 11', 'Swift Pair & PD 3.1'],
                ['iOS / iPadOS', 'Instant Plug & Play'],
                ['Android', 'Fast Pair & LDAC'],
                ['Linux', 'Open UVC / PipeWire'],
                ['USB-C DAC', '24-bit Lossless Direct'],
              ].map(([os, detail]) => (
                <div
                  key={os}
                  className="rounded-xl border border-slate-100 bg-[#F5F7FA] p-3 text-center"
                >
                  <div className="font-display text-sm font-semibold text-[#0B0F1A]">{os}</div>
                  <div className="mt-0.5 text-[11px] text-slate-600">{detail}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Dark FAQ + Executive Bundle + Related */}
      <section className="border-t border-white/10 bg-[#0B0F1A] py-16 text-white">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          {/* Executive Bundle Card */}
          <div className="mb-16 rounded-2xl border border-[#00A9FF]/35 bg-[#121827] p-6 sm:p-8">
            <div className="grid items-center gap-6 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="text-xs font-semibold tracking-wider text-[#00A9FF] uppercase">
                  Recommended Executive Bundle · Save $50
                </p>
                <h2 className="mt-1 font-display text-2xl font-bold text-white">
                  {EXECUTIVE_AUDIO_BUNDLE.name}
                </h2>
                <p className="mt-2 text-sm text-[#B3BAC6]">{EXECUTIVE_AUDIO_BUNDLE.description}</p>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-4 lg:col-span-5 lg:justify-end">
                <div className="text-left lg:text-right">
                  <div className="font-display text-2xl font-bold tabular-nums text-white">
                    {formatCurrency(EXECUTIVE_AUDIO_BUNDLE.bundlePrice)}
                  </div>
                  <div className="text-xs text-[#B3BAC6] line-through tabular-nums">
                    {formatCurrency(EXECUTIVE_AUDIO_BUNDLE.regularPrice)}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onAddBundle(EXECUTIVE_AUDIO_BUNDLE.productIds)}
                  className="inline-flex h-12 items-center gap-2 rounded-xl bg-[#00A9FF] px-5 text-sm font-bold text-[#0B0F1A] hover:bg-[#33BCFF]"
                >
                  <ShoppingBag className="h-4 w-4" />
                  <span>Add Bundle · {formatCurrency(EXECUTIVE_AUDIO_BUNDLE.bundlePrice)}</span>
                </button>
              </div>
            </div>
          </div>

          {/* FAQ Accordion */}
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="text-xs font-semibold tracking-wider text-[#00A9FF] uppercase">
                Support &amp; Answers
              </p>
              <h2 className="mt-1 font-display text-2xl font-bold text-white">
                Frequently asked questions
              </h2>
              <button
                type="button"
                onClick={() => onNavigate('support')}
                className="mt-4 text-sm font-semibold text-[#00A9FF] hover:underline"
              >
                Visit Support Centre →
              </button>
            </div>
            <div className="space-y-3 lg:col-span-8">
              {PDP_FAQS.map((item, idx) => {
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

          {/* Related Products */}
          {relatedProducts.length > 0 && (
            <div className="mt-16 border-t border-white/10 pt-14">
              <h2 className="font-display text-2xl font-bold text-white">
                More from {product.category}
              </h2>
              <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {relatedProducts.map((rel) => (
                  <ProductCard
                    key={rel.id}
                    product={rel}
                    theme="dark"
                    onOpenProduct={onOpenProduct}
                    onAddToCart={(p, finishId) => onAddToCart(p, finishId)}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Lightbox Zoom Modal */}
      {zoomOpen && galleryImages[activePhotoIndex] && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Zoomed product photograph"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0F1A]/92 p-4"
        >
          <button
            type="button"
            onClick={() => setZoomOpen(false)}
            aria-label="Close zoom viewer"
            className="absolute right-6 top-6 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/20 bg-[#121827] text-white hover:border-[#00A9FF]"
          >
            <X className="h-5 w-5" />
          </button>
          <img
            src={galleryImages[activePhotoIndex]}
            alt={`${product.name} zoomed view`}
            referrerPolicy="no-referrer"
            className="max-h-[86vh] max-w-[90vw] rounded-2xl border border-white/15 object-contain"
          />
        </div>
      )}
    </div>
  );
};
