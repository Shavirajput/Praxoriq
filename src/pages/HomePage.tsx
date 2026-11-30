import React, { Suspense, lazy, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Sliders,
  Layers,
  Cpu,
  ShieldCheck,
  Sparkles,
  Check,
  ShoppingBag,
} from 'lucide-react';
import {
  BRAND_ASSETS,
  CATEGORIES,
  Product,
  ProductCategory,
  PRODUCTS,
  REMOTE_WORK_BUNDLE,
  getProductById,
} from '../data/products';
import { FinderPreferences, formatCurrency, recommendSetup } from '../utils/commerce';
import { ProductCard } from '../components/ProductCard';
import { AppRoute } from '../components/Navbar';
import { ThreeFinishId } from '../components/ThreeProductStage';

const ThreeProductStage = lazy(() => import('../components/ThreeProductStage'));

interface HomePageProps {
  onNavigate: (route: AppRoute, param?: string) => void;
  onOpenProduct: (productId: string) => void;
  onAddToCart: (product: Product, finishId?: string) => void;
  onAddBundle: (productIds: string[]) => void;
}

const ARCHITECTURE_LAYERS = [
  {
    id: '01',
    title: 'Cooling Memory-Foam Cushions',
    spec: 'Magnetic quick-swap acoustic seal',
    detail:
      'Micro-perforated acoustic leather engineered for pressure-neutral comfort across 12-hour deep work sessions.',
  },
  {
    id: '02',
    title: '50mm Carbon-Graphene Drivers',
    spec: '< 0.02% THD · 5 Hz – 45 kHz',
    detail:
      'Ultra-stiff carbon-graphene diaphragm eliminates harmonic breakup for uncolored studio mastering accuracy.',
  },
  {
    id: '03',
    title: 'Quad-Helmholtz Chambers',
    spec: '86% lower internal earcup pressure',
    detail:
      'Micro-vented acoustic resonators balance air pressure in 1.2 milliseconds to prevent listening fatigue.',
  },
  {
    id: '04',
    title: 'Adaptive Hybrid ANC Array',
    spec: '-48 dB real-time attenuation',
    detail:
      'Eight internal and external MEMS microphones sample ambient sound 40,000 times per second to erase cabin and office noise.',
  },
  {
    id: '05',
    title: 'Grade 5 Titanium Yokes',
    spec: '0.05 mm CNC machining tolerance',
    detail:
      'Cold-forged titanium frame retains calibrated clamping geometry across 10,000+ torsion cycles without creaking.',
  },
  {
    id: '06',
    title: 'Tactile Anodized Rotary Control',
    spec: 'Magnetic micro-stepped detents',
    detail:
      'Solid-billet aluminum encoder provides instant blind volume and ANC adjustment without accidental touch swipes.',
  },
];

const CATEGORY_CARDS: {
  category: ProductCategory;
  subtitle: string;
  image: string;
  count: number;
}[] = [
  {
    category: 'Wireless Audio',
    subtitle: 'SoundStage One, Pulse Earbuds Pro, and Echo Monolith Speaker.',
    image: BRAND_ASSETS.headphonesStudio,
    count: PRODUCTS.filter((p) => p.category === 'Wireless Audio').length,
  },
  {
    category: 'Smart Desk',
    subtitle: 'Aero Billet Stand, Lumen Circadian Lamp, Horizon 4K Monitor, and MagDesk.',
    image: BRAND_ASSETS.deskEcosystemStudio,
    count: PRODUCTS.filter((p) => p.category === 'Smart Desk').length,
  },
  {
    category: 'Charging Equipment',
    subtitle: 'Apex 140W GaN Hub, Volt 100W/65W bricks, and 240W Titanium cables.',
    image: BRAND_ASSETS.ganHubStudio,
    count: PRODUCTS.filter((p) => p.category === 'Charging Equipment').length,
  },
  {
    category: 'Portable Electronics',
    subtitle: 'OmniHub Thunderbolt 4 Dock, MagPower 20K Bank, and Nomad Travel Kit.',
    image: BRAND_ASSETS.earbudsStudio,
    count: PRODUCTS.filter((p) => p.category === 'Portable Electronics').length,
  },
  {
    category: 'Productivity Gadgets',
    subtitle: 'Tactile Key Pro 75% aluminum keyboard and Glide glass-tracking mouse.',
    image: BRAND_ASSETS.craftsmanshipMacro,
    count: PRODUCTS.filter((p) => p.category === 'Productivity Gadgets').length,
  },
];

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onOpenProduct,
  onAddToCart,
  onAddBundle,
}) => {
  const [heroFinish, setHeroFinish] = useState<ThreeFinishId>('midnight');
  const [activeLayer, setActiveLayer] = useState(0);
  const [finderPrefs, setFinderPrefs] = useState<FinderPreferences>({
    focus: 'acoustic',
    workstation: 'macbook',
    budget: 'flagship',
  });
  const [bundleClaimed, setBundleClaimed] = useState(false);

  const featuredProducts = PRODUCTS.filter((p) => p.featured).slice(0, 4);
  const recommendation = recommendSetup(finderPrefs);
  const recommendedProducts = recommendation.productIds
    .map((id) => getProductById(id))
    .filter((p): p is Product => Boolean(p));
  const recommendedRegularPrice = recommendedProducts.reduce((sum, p) => sum + p.price, 0);
  const recommendedBundlePrice = Math.max(0, recommendedRegularPrice - recommendation.bundleDiscount);

  const handleClaimSetup = () => {
    onAddBundle(recommendation.productIds);
    setBundleClaimed(true);
    window.setTimeout(() => setBundleClaimed(false), 1800);
  };

  return (
    <div className="overflow-x-clip bg-[#0B0F1A] text-white">
      {/* 1. CINEMATIC 3D HERO (Dark Section) */}
      <section className="relative overflow-hidden border-b border-white/10">
        <div aria-hidden="true" className="praxoriq-hero-glow pointer-events-none absolute inset-0" />
        <div aria-hidden="true" className="praxoriq-grid-bg pointer-events-none absolute inset-0 opacity-40" />

        <div className="relative mx-auto grid max-w-[1280px] items-center gap-12 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:py-20 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <p className="text-xs font-semibold tracking-[0.18em] text-[#00A9FF] uppercase">
              Berlin Concept Studio · Flagship Hardware
            </p>
            <h1 className="mt-4 font-display text-4xl font-bold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-[3.5rem]">
              Technology that moves you <span className="praxoriq-text-gradient">forward.</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#B3BAC6] sm:text-lg">
              Work better. Stay connected. Move freely. Precision-engineered audio, smart desk architecture, and GaN power designed to remove friction from every workspace.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => onNavigate('shop')}
                className="inline-flex h-12 items-center gap-2 rounded-xl bg-[#00A9FF] px-6 text-sm font-bold text-[#0B0F1A] transition-colors hover:bg-[#33BCFF] whitespace-nowrap"
              >
                <span>Explore Ecosystem</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onOpenProduct('soundstage-one')}
                className="inline-flex h-12 items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-6 text-sm font-semibold text-white transition-colors hover:border-[#00A9FF] hover:text-[#00A9FF] whitespace-nowrap"
              >
                <span>Inspect SoundStage One</span>
              </button>
            </div>

            {/* Key Hardware Telemetry Row */}
            <dl className="mt-10 grid grid-cols-3 gap-6 border-t border-white/10 pt-6">
              <div>
                <dt className="text-xs text-[#B3BAC6]">Noise Isolation</dt>
                <dd className="mt-1 font-display text-xl font-bold tabular-nums text-white sm:text-2xl">
                  -48 dB
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#B3BAC6]">Endurance</dt>
                <dd className="mt-1 font-display text-xl font-bold tabular-nums text-white sm:text-2xl">
                  60 Hours
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#B3BAC6]">GaN Output</dt>
                <dd className="mt-1 font-display text-xl font-bold tabular-nums text-white sm:text-2xl">
                  140W PD
                </dd>
              </div>
            </dl>
          </motion.div>

          {/* Right: Interactive Three.js PBR 3D Stage */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="lg:col-span-6"
          >
            <Suspense
              fallback={
                <div className="relative h-[440px] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#121827] lg:h-[500px]">
                  <img
                    src={BRAND_ASSETS.headphonesStudio}
                    alt="SoundStage One Wireless Headphones"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>
              }
            >
              <ThreeProductStage
                modelType="headphones"
                finish={heroFinish}
                onFinishChange={setHeroFinish}
                fallbackImage={BRAND_ASSETS.headphonesStudio}
                heightClass="h-[430px] lg:h-[500px]"
                caption="SoundStage One · Interactive 3D Studio"
              />
            </Suspense>
          </motion.div>
        </div>
      </section>

      {/* 2. INTERNAL ARCHITECTURE BREAKDOWN (Dark Section) */}
      <section className="border-b border-white/10 bg-[#0D1220] py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.16em] text-[#00A9FF] uppercase">
                Internal Architecture
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Engineered to perfection.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#B3BAC6]">
              Every micron calibrated for acoustic dominance, tactile resilience, and frictionless all-day creative flow.
            </p>
          </div>

          <div className="mt-10 grid items-stretch gap-8 lg:grid-cols-12">
            {/* Editorial Visual Panel */}
            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0B0F1A] lg:col-span-7">
              <img
                src={BRAND_ASSETS.craftsmanshipMacro}
                alt="CNC-machined titanium hardware and acoustic micro-perforated mesh"
                referrerPolicy="no-referrer"
                className="h-full min-h-[340px] w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0B0F1A] via-[#0B0F1A]/45 to-transparent"
              />
              <div className="absolute inset-x-6 bottom-6">
                <p className="font-mono text-xs text-[#00A9FF]">
                  Layer {ARCHITECTURE_LAYERS[activeLayer].id} · {ARCHITECTURE_LAYERS[activeLayer].spec}
                </p>
                <h3 className="mt-1 font-display text-2xl font-bold text-white">
                  {ARCHITECTURE_LAYERS[activeLayer].title}
                </h3>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#B3BAC6]">
                  {ARCHITECTURE_LAYERS[activeLayer].detail}
                </p>
              </div>
            </div>

            {/* Interactive 6-Layer Selector */}
            <div className="flex flex-col justify-between gap-2.5 lg:col-span-5">
              {ARCHITECTURE_LAYERS.map((layer, index) => {
                const isSelected = activeLayer === index;
                return (
                  <button
                    key={layer.id}
                    type="button"
                    onClick={() => setActiveLayer(index)}
                    aria-pressed={isSelected}
                    className={`w-full rounded-xl border p-4 text-left transition-colors ${
                      isSelected
                        ? 'border-[#00A9FF] bg-[#141E36]'
                        : 'border-white/10 bg-[#101726] hover:border-white/25'
                    }`}
                  >
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
                      <span className="font-display text-sm font-semibold text-white">
                        {layer.id}. {layer.title}
                      </span>
                      <span className="font-mono text-[11px] text-[#00A9FF] sm:whitespace-nowrap">
                        {layer.spec}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 3. SPATIAL CONTINUITY & WORKSPACE STORYTELLING (Dark Editorial Section) */}
      <section className="border-b border-white/10 py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-2xl border border-white/10">
            <img
              src={BRAND_ASSETS.heroWorkspace}
              alt="Praxoriq wireless headphones, aluminum laptop stand, desk lamp, and GaN charger on a dark architectural desk"
              referrerPolicy="no-referrer"
              className="h-[360px] w-full object-cover sm:h-[440px]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-[#0B0F1A]/95 via-[#0B0F1A]/65 to-transparent"
            />
            <div className="absolute inset-0 flex flex-col justify-center p-8 sm:p-12 lg:max-w-xl">
              <p className="text-xs font-semibold tracking-[0.16em] text-[#00A9FF] uppercase">
                Spatial Continuity
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
                Technology that moves with you.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#B3BAC6] sm:text-base">
                Transition seamlessly between intense studio sessions, Berlin-to-New-York flights, and remote coffee-shop sprints without re-pairing or hunting for adapters.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('technology')}
                  className="inline-flex h-11 items-center gap-2 rounded-lg bg-[#00A9FF] px-5 text-sm font-semibold text-[#0B0F1A] hover:bg-[#33BCFF]"
                >
                  <span>Explore Our Technology</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="inline-flex h-11 items-center gap-2 rounded-lg border border-white/25 bg-[#0B0F1A]/60 px-5 text-sm font-semibold text-white hover:border-white/50"
                >
                  <span>Our Philosophy</span>
                </button>
              </div>
            </div>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {[
              {
                icon: Layers,
                title: 'Zero-Switch Multi-Point',
                metric: '4 Active Endpoints',
                copy: 'Connect simultaneously to laptop, studio desktop, phone, and tablet with deterministic audio priority.',
              },
              {
                icon: Cpu,
                title: 'GaN-V Vapor Thermal Core',
                metric: '-18°C Cooler vs Aluminum',
                copy: 'Micro-etched copper heat channels sustain 140W continuous multi-device power without throttling.',
              },
              {
                icon: ShieldCheck,
                title: 'Anti-Obsolescence Craft',
                metric: '3-Year Titanium Shield',
                copy: 'Serviceable fasteners, magnetic replaceable ear cushions, and 0.05mm CNC tolerances built to outlast device cycles.',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-white/10 bg-[#121827] p-6"
                >
                  <Icon className="h-5 w-5 text-[#00A9FF]" />
                  <h3 className="mt-4 font-display text-lg font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#B3BAC6]">{item.copy}</p>
                  <p className="mt-4 font-mono text-xs text-[#00A9FF]">{item.metric}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. DISCOVER THE ECOSYSTEM (5 Categories, Dark Section) */}
      <section className="border-b border-white/10 bg-[#0D1220] py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.16em] text-[#00A9FF] uppercase">
                Complete Workspace Integration
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
                Discover the ecosystem.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('shop')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#00A9FF] hover:underline"
            >
              <span>View all {PRODUCTS.length} products</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-6">
            {CATEGORY_CARDS.map((card, idx) => (
              <button
                key={card.category}
                type="button"
                onClick={() => onNavigate('shop', card.category)}
                className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-[#121827] text-left transition-colors hover:border-[#00A9FF]/60 ${
                  idx < 2 ? 'md:col-span-3 h-[280px]' : 'md:col-span-2 h-[250px]'
                }`}
              >
                <img
                  src={card.image}
                  alt={card.category}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover opacity-55 transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0B0F1A] via-[#0B0F1A]/65 to-[#0B0F1A]/20"
                />
                <div className="absolute inset-0 flex flex-col justify-between p-6">
                  <span className="font-mono text-xs text-[#00A9FF]">
                    0{idx + 1} · {card.count} Products
                  </span>
                  <div>
                    <h3 className="font-display text-2xl font-bold text-white group-hover:text-[#00A9FF] transition-colors">
                      {card.category}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-sm text-[#B3BAC6]">{card.subtitle}</p>
                    <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-white">
                      <span>Explore Collection</span>
                      <ArrowRight className="h-3.5 w-3.5 text-[#00A9FF]" />
                    </span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 5. LIGHT COMMERCE SECTION: FLAGSHIP HARDWARE + TIER COMPARISON (~30% Light Balance) */}
      <section className="bg-[#F5F7FA] py-20 text-[#0B0F1A]">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.16em] text-[#0077B6] uppercase">
                Flagship Hardware
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B0F1A] sm:text-4xl">
                Built for daily velocity.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('shop')}
              className="inline-flex h-11 items-center gap-2 rounded-lg bg-[#0B0F1A] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#182238] whitespace-nowrap"
            >
              <span>Shop All {PRODUCTS.length} Products</span>
              <ArrowRight className="h-4 w-4 text-[#00A9FF]" />
            </button>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                theme="light"
                onOpenProduct={onOpenProduct}
                onAddToCart={(p, finishId) => onAddToCart(p, finishId)}
              />
            ))}
          </div>

          {/* Transparent Specification Comparison Table (Light Surface) */}
          <div className="mt-16 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
            <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 md:flex-row md:items-end">
              <div>
                <p className="text-xs font-semibold tracking-[0.16em] text-[#0077B6] uppercase">
                  Transparent Specifications
                </p>
                <h3 className="mt-1 font-display text-2xl font-bold text-[#0B0F1A]">
                  Compare our flagship pillars side by side.
                </h3>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('compare')}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0077B6] hover:underline"
              >
                <span>Open Full Comparison Matrix</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-6 overflow-x-auto">
              <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-xs text-slate-500 uppercase">
                    <th className="py-3 pr-4 font-semibold">Metric</th>
                    <th className="px-4 py-3 font-semibold text-[#0B0F1A]">SoundStage One</th>
                    <th className="px-4 py-3 font-semibold text-[#0B0F1A]">Pulse Earbuds Pro</th>
                    <th className="px-4 py-3 font-semibold text-[#0B0F1A]">Apex 140W GaN Hub</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {[
                    ['Primary Role', 'Studio & Long-Haul Focus', 'Agile Commute & Calls', '4-Port Desktop Power'],
                    ['Core Architecture', '50mm Carbon-Graphene', '11mm Dual Coaxial', 'GaN V Vapor Chamber'],
                    ['Endurance / Power', '60 Hours (ANC On)', '36 Hours + Qi2 Case', '140W PD 3.1 Continuous'],
                    ['Chassis Material', 'Grade 5 Titanium & Alloy', 'Brushed Titanium Case', 'CNC Anodized Aluminum'],
                    ['Weight', '265 g', '5.2 g / 46 g case', '340 g'],
                    ['Price', '$429', '$249', '$189'],
                  ].map(([label, c1, c2, c3]) => (
                    <tr key={label} className="hover:bg-slate-50/80">
                      <td className="py-3.5 pr-4 font-medium text-slate-600">{label}</td>
                      <td className="px-4 py-3.5 font-medium tabular-nums text-[#0B0F1A]">{c1}</td>
                      <td className="px-4 py-3.5 tabular-nums text-slate-700">{c2}</td>
                      <td className="px-4 py-3.5 tabular-nums text-slate-700">{c3}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* 6. INTELLIGENT RECOMMENDER + REMOTE WORK KIT (Dark Section) */}
      <section className="border-y border-white/10 bg-[#0B0F1A] py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-10 lg:grid-cols-12">
            {/* Interactive 3-Step Configurator */}
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-[0.16em] text-[#00A9FF] uppercase">
                Interactive Setup Finder
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
                Find your tailored Praxoriq kit.
              </h2>
              <p className="mt-2 text-sm text-[#B3BAC6]">
                Configure your daily environment parameters to generate a matched hardware pairing.
              </p>

              <div className="mt-8 space-y-6">
                {/* Step 1 */}
                <div>
                  <p className="mb-2.5 text-xs font-semibold text-[#B3BAC6]">
                    01. Primary daily focus
                  </p>
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                    {(
                      [
                        { id: 'acoustic', label: 'Acoustic Focus', sub: 'Noise isolation' },
                        { id: 'desk', label: 'Desk Ergonomics', sub: 'Clean workstation' },
                        { id: 'travel', label: 'Mobility & Travel', sub: 'Global nomad' },
                      ] as const
                    ).map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setFinderPrefs((p) => ({ ...p, focus: opt.id }))}
                        aria-pressed={finderPrefs.focus === opt.id}
                        className={`rounded-xl border p-3.5 text-left transition-colors ${
                          finderPrefs.focus === opt.id
                            ? 'border-[#00A9FF] bg-[#00A9FF]/12 text-white'
                            : 'border-white/10 bg-[#121827] text-[#B3BAC6] hover:border-white/25'
                        }`}
                      >
                        <div className="font-display text-sm font-semibold">{opt.label}</div>
                        <div className="mt-0.5 text-[11px] opacity-75">{opt.sub}</div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Step 2 */}
                <div>
                  <p className="mb-2.5 text-xs font-semibold text-[#B3BAC6]">
                    02. Workstation configuration
                  </p>
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                    {(
                      [
                        { id: 'macbook', label: 'Single Laptop', sub: 'USB-C workflow' },
                        { id: 'multi-monitor', label: 'Multi-Monitor Desk', sub: 'High-power studio' },
                        { id: 'mobile-rig', label: 'Mobile Carry', sub: 'Backpack office' },
                      ] as const
                    ).map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setFinderPrefs((p) => ({ ...p, workstation: opt.id }))}
                        aria-pressed={finderPrefs.workstation === opt.id}
                        className={`rounded-xl border p-3.5 text-left transition-colors ${
                          finderPrefs.workstation === opt.id
                            ? 'border-[#00A9FF] bg-[#00A9FF]/12 text-white'
                            : 'border-white/10 bg-[#121827] text-[#B3BAC6] hover:border-white/25'
                        }`}
                      >
                        <div className="font-display text-sm font-semibold">{opt.label}</div>
                        <div className="mt-0.5 text-[11px] opacity-75">{opt.sub}</div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Step 3 */}
                <div>
                  <p className="mb-2.5 text-xs font-semibold text-[#B3BAC6]">
                    03. Investment tier
                  </p>
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                    {(
                      [
                        { id: 'essential', label: 'Essential', sub: '$180 – $320' },
                        { id: 'advanced', label: 'Advanced', sub: '$350 – $560' },
                        { id: 'flagship', label: 'Flagship', sub: '$600+' },
                      ] as const
                    ).map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setFinderPrefs((p) => ({ ...p, budget: opt.id }))}
                        aria-pressed={finderPrefs.budget === opt.id}
                        className={`rounded-xl border p-3.5 text-left transition-colors ${
                          finderPrefs.budget === opt.id
                            ? 'border-[#00A9FF] bg-[#00A9FF]/12 text-white'
                            : 'border-white/10 bg-[#121827] text-[#B3BAC6] hover:border-white/25'
                        }`}
                      >
                        <div className="font-display text-sm font-semibold">{opt.label}</div>
                        <div className="mt-0.5 text-[11px] opacity-75">{opt.sub}</div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Live Recommended Setup Card */}
            <div className="rounded-2xl border border-[#00A9FF]/40 bg-[#121827] p-7 lg:col-span-5">
              <div className="flex items-center justify-between text-xs">
                <span className="inline-flex items-center gap-1.5 font-semibold text-[#00A9FF]">
                  <Sliders className="h-3.5 w-3.5" />
                  <span>Tailored Ecosystem Result</span>
                </span>
                <span className="font-mono text-[#B3BAC6] tabular-nums">
                  {recommendation.confidence}% match
                </span>
              </div>

              <h3 className="mt-3 font-display text-2xl font-bold text-white">
                {recommendation.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#B3BAC6]">
                {recommendation.rationale}
              </p>

              <ul className="mt-5 space-y-2.5 border-y border-white/10 py-4">
                {recommendedProducts.map((item) => (
                  <li key={item.id} className="flex items-center justify-between text-sm">
                    <button
                      type="button"
                      onClick={() => onOpenProduct(item.id)}
                      className="text-left font-medium text-white hover:text-[#00A9FF]"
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
                  <span className="text-xs text-[#B3BAC6]">Bundle Investment</span>
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-display text-2xl font-bold tabular-nums text-white">
                      {formatCurrency(recommendedBundlePrice)}
                    </span>
                    <span className="text-sm text-[#B3BAC6] line-through tabular-nums">
                      {formatCurrency(recommendedRegularPrice)}
                    </span>
                  </div>
                </div>
                <span className="font-mono text-xs font-semibold text-emerald-400">
                  Save {formatCurrency(recommendation.bundleDiscount)}
                </span>
              </div>

              <button
                type="button"
                onClick={handleClaimSetup}
                className={`mt-6 flex h-12 w-full items-center justify-center gap-2 rounded-xl text-sm font-bold transition-colors ${
                  bundleClaimed
                    ? 'bg-emerald-500 text-white'
                    : 'bg-[#00A9FF] text-[#0B0F1A] hover:bg-[#33BCFF]'
                }`}
              >
                {bundleClaimed ? (
                  <>
                    <Check className="h-4 w-4" />
                    <span>Bundle Added to Cart</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="h-4 w-4" />
                    <span>Add Tailored Setup to Cart</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => onAddBundle(REMOTE_WORK_BUNDLE.productIds)}
                className="mt-3 flex h-10 w-full items-center justify-center gap-1.5 rounded-lg border border-white/15 text-xs font-medium text-[#B3BAC6] transition-colors hover:border-[#00A9FF] hover:text-white"
              >
                <Sparkles className="h-3.5 w-3.5 text-[#6B5BFF]" />
                <span>Or add the 4-piece Berlin Remote Work Kit ({formatCurrency(REMOTE_WORK_BUNDLE.bundlePrice)})</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 7. ILLUSTRATIVE PORTFOLIO ACCLAIM & CLOSING CTA */}
      <section className="bg-[#0D1220] py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.16em] text-[#00A9FF] uppercase">
                Illustrative Concept Reception
              </p>
              <h2 className="mt-1 font-display text-3xl font-bold text-white">
                Designed for relentless clarity.
              </h2>
            </div>
            <p className="text-xs text-[#B3BAC6]">
              Illustrative TSM Nexus portfolio quotes (fictional simulation)
            </p>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {[
              {
                quote:
                  'Replacing three tangled chargers and a noisy headset with the Apex 140W Hub and SoundStage One changed how my remote desk feels every morning.',
                author: 'Lukas Meyer',
                role: 'Principal Product Designer · Berlin',
              },
              {
                quote:
                  'Zero-switch multipoint across my MacBook Studio and phone means I never scramble before a client presentation.',
                author: 'Hannah Lindqvist',
                role: 'Engineering Lead · Amsterdam',
              },
              {
                quote:
                  'The Horizon 4K portable monitor and MagPower 20K bank fit in a slim 18L backpack and give me a full studio setup in any airport lounge.',
                author: 'Devon Patel',
                role: 'Independent Consultant · Austin',
              },
            ].map((item) => (
              <blockquote
                key={item.author}
                className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#121827] p-6"
              >
                <p className="text-sm leading-relaxed text-[#E2E8F0]">“{item.quote}”</p>
                <footer className="mt-5 border-t border-white/10 pt-4">
                  <div className="font-display text-sm font-semibold text-white">{item.author}</div>
                  <div className="text-xs text-[#B3BAC6]">{item.role}</div>
                </footer>
              </blockquote>
            ))}
          </div>

          {/* Closing Banner */}
          <div className="mt-16 rounded-2xl border border-white/10 bg-[#0B0F1A] p-8 text-center sm:p-12">
            <p className="text-xs font-semibold tracking-[0.18em] text-[#00A9FF] uppercase">
              Work Better · Stay Connected · Move Freely
            </p>
            <h2 className="mx-auto mt-3 max-w-2xl font-display text-3xl font-bold text-white sm:text-4xl">
              Make every workspace calmer and more productive.
            </h2>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
              <button
                type="button"
                onClick={() => onNavigate('shop')}
                className="inline-flex h-12 items-center gap-2 rounded-xl bg-[#00A9FF] px-6 text-sm font-bold text-[#0B0F1A] hover:bg-[#33BCFF]"
              >
                <span>Shop All Hardware</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('corporate')}
                className="inline-flex h-12 items-center gap-2 rounded-xl border border-white/20 px-6 text-sm font-semibold text-white hover:border-[#00A9FF] hover:text-[#00A9FF]"
              >
                <span>Corporate &amp; Team Procurement</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
