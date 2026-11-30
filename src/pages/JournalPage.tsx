import React, { useState } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { BRAND_ASSETS } from '../data/products';

interface JournalArticle {
  id: string;
  category: 'Acoustics' | 'Workspace Design' | 'Power Engineering' | 'Mobility';
  date: string;
  readTime: string;
  title: string;
  excerpt: string;
  image: string;
  body: string[];
}

const ARTICLES: JournalArticle[] = [
  {
    id: 'quiet-desk-architecture',
    category: 'Workspace Design',
    date: 'November 2026',
    readTime: '5 min read',
    title: 'Designing a Cable-Invisible Remote Desk for Deep Cognitive Flow',
    excerpt:
      'Visual clutter competes directly with working memory. Here is how consolidating power, elevation, and asymmetric lighting transforms a 120cm desk.',
    image: BRAND_ASSETS.heroWorkspace,
    body: [
      'Most modern workspaces accumulate friction slowly: an OEM laptop brick on the floor, a phone charger tangled near the mouse, a harsh overhead lamp creating monitor glare. None of these issues break a workflow individually, yet together they subtly raise daily fatigue.',
      'When we conceptualized the Berlin Remote Work Kit, we started by reducing every workstation to three physical anchors: ergonomic eye-level elevation with passive cooling (Aero Stand), a single thermally managed 140W GaN power hub (Apex Hub), and asymmetric CRI 98+ desk optics (Lumen Lamp).',
      'With a single braided 240W USB4 cable routing into the back of the laptop stand, your desk stays clear enough to think and simple enough to pack in 90 seconds before a flight.',
    ],
  },
  {
    id: 'graphene-acoustic-linearity',
    category: 'Acoustics',
    date: 'October 2026',
    readTime: '6 min read',
    title: 'Why Carbon-Graphene Diaphragms Outperform Heavy Bass Boosting',
    excerpt:
      'Many consumer headphones mask driver distortion with exaggerated low-end peaks. Studio-flat acoustic linearity keeps 8-hour work sessions fatigue-free.',
    image: BRAND_ASSETS.craftsmanshipMacro,
    body: [
      'Listening fatigue during long remote workdays rarely comes from volume alone. It comes from phase smear and internal earcup air pressure caused by overly stiff sealed cavities and resonant plastic drivers.',
      'By pairing a 50mm carbon-graphene diaphragm with four micro-vented Helmholtz pressure relief chambers, SoundStage One maintains linear excursion even during deep sub-bass passages while reducing inner-ear pressure buildup by 86%.',
      'The result is an acoustic instrument you can wear from morning architecture reviews through late-evening focus blocks without needing to pull the earcups off every hour.',
    ],
  },
  {
    id: 'gan-v-thermal-dissipation',
    category: 'Power Engineering',
    date: 'September 2026',
    readTime: '4 min read',
    title: 'Inside Fifth-Generation GaN: Sustaining 140W Without a Cooling Fan',
    excerpt:
      'High-wattage adapters often throttle after 20 minutes. Micro-etched copper vapor chambers move heat evenly across an anodized aluminum body.',
    image: BRAND_ASSETS.ganHubStudio,
    body: [
      'A desktop charging hub sits right beside your microphone and notebook. Putting a noisy miniature fan inside a charger solves thermal buildup at the cost of acoustic peace.',
      'Our Apex 140W GaN architecture uses planar high-frequency switching paired with a flat copper vapor chamber bonded to the anodized aluminum shell, lowering peak hot spots by 18°C while staying completely silent.',
    ],
  },
  {
    id: 'one-bag-transatlantic-kit',
    category: 'Mobility',
    date: 'August 2026',
    readTime: '5 min read',
    title: 'The 1.4 kg Transatlantic Studio: Working Between Berlin and Austin',
    excerpt:
      'How digital nomads and traveling founders pack dual-screen 4K OLED clarity, 100W battery endurance, and global power in a single backpack.',
    image: BRAND_ASSETS.deskEcosystemStudio,
    body: [
      'Working effectively from trains, client offices, and boutique hotels requires hardware that never makes you hunt for wall sockets or loose regional plug adapters.',
      'Pairing the 710g Horizon 15.6" 4K OLED portable monitor with our airline-compliant MagPower 20K bank and Glide Universal Adapter delivers a full dual-screen studio anywhere in the world.',
    ],
  },
];

export const JournalPage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<'All' | JournalArticle['category']>('All');
  const [selectedArticle, setSelectedArticle] = useState<JournalArticle | null>(null);

  const visibleArticles =
    activeCategory === 'All'
      ? ARTICLES
      : ARTICLES.filter((a) => a.category === activeCategory);

  return (
    <div>
      {/* Dark Header */}
      <section className="border-b border-white/10 bg-[#0B0F1A] py-14 text-white">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-[0.16em] text-[#00A9FF] uppercase">
            Engineering Notes &amp; Workspace Essays
          </p>
          <h1 className="mt-2 font-display text-4xl font-bold sm:text-5xl">
            The Praxoriq <span className="praxoriq-text-gradient">Journal</span>
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#B3BAC6] sm:text-base">
            Perspectives on acoustic physics, thermal power design, tactile ergonomics, and calmer remote work habits.
          </p>

          <div className="mt-8 flex flex-wrap gap-2">
            {(['All', 'Workspace Design', 'Acoustics', 'Power Engineering', 'Mobility'] as const).map(
              (cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  aria-pressed={activeCategory === cat}
                  className={`h-9 rounded-lg px-4 text-xs font-semibold transition-colors ${
                    activeCategory === cat
                      ? 'bg-[#00A9FF] text-[#0B0F1A]'
                      : 'border border-white/15 bg-[#121827] text-[#B3BAC6] hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ),
            )}
          </div>
        </div>
      </section>

      {/* Light Editorial Articles Grid */}
      <section className="bg-[#F5F7FA] py-14 text-[#0B0F1A]">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2">
            {visibleArticles.map((article) => (
              <article
                key={article.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition-shadow hover:shadow-lg"
              >
                <div className="aspect-[16/9] overflow-hidden bg-[#0B0F1A]">
                  <img
                    src={article.image}
                    alt={article.title}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <span className="font-semibold text-[#0077B6]">{article.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.date}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.readTime}</span>
                  </div>
                  <h2 className="mt-2.5 font-display text-2xl font-bold leading-snug text-[#0B0F1A]">
                    {article.title}
                  </h2>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600">
                    {article.excerpt}
                  </p>
                  <div className="mt-5 pt-4 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => setSelectedArticle(article)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0077B6] hover:underline"
                    >
                      <span>Read Full Essay</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Article Reader Modal */}
      {selectedArticle && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedArticle.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0F1A]/85 p-4"
        >
          <div className="max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/15 bg-[#0E1424] text-white shadow-2xl">
            <div className="relative h-56 w-full">
              <img
                src={selectedArticle.image}
                alt={selectedArticle.title}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
              <button
                type="button"
                onClick={() => setSelectedArticle(null)}
                aria-label="Close article"
                className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#0B0F1A]/90 text-white hover:bg-[#00A9FF] hover:text-[#0B0F1A]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="p-7 sm:p-8">
              <div className="flex items-center gap-2 text-xs text-[#00A9FF]">
                <span>{selectedArticle.category}</span>
                <span>·</span>
                <span>{selectedArticle.date}</span>
                <span>·</span>
                <span>{selectedArticle.readTime}</span>
              </div>
              <h2 className="mt-2 font-display text-2xl font-bold sm:text-3xl">
                {selectedArticle.title}
              </h2>
              <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#D8DEE9]">
                {selectedArticle.body.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
