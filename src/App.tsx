import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { MotionConfig } from 'motion/react';
import {
  Product,
  ProductCategory,
  PRODUCTS,
  getProductById,
} from './data/products';
import { CartItem, calculateCartTotals } from './utils/commerce';
import { AppRoute, Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { HomePage } from './pages/HomePage';
import { ShopPage } from './pages/ShopPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { ComparePage } from './pages/ComparePage';
import { TechnologyPage } from './pages/TechnologyPage';
import { CompatibilityPage } from './pages/CompatibilityPage';
import { AboutPage } from './pages/AboutPage';
import { JournalPage } from './pages/JournalPage';
import { CorporatePage } from './pages/CorporatePage';
import { SupportPage } from './pages/SupportPage';
import { ContactPage } from './pages/ContactPage';
import { CheckoutPage, CompletedOrder } from './pages/CheckoutPage';
import { OrderConfirmationPage } from './pages/OrderConfirmationPage';
import { LegalPage } from './pages/LegalPage';

const CART_STORAGE_KEY = 'praxoriq_cart_v1';
const ORDER_STORAGE_KEY = 'praxoriq_last_order_v1';

const VALID_ROUTES: Set<AppRoute> = new Set([
  'home',
  'shop',
  'product',
  'compare',
  'technology',
  'compatibility',
  'about',
  'journal',
  'corporate',
  'support',
  'contact',
  'checkout',
  'confirmation',
  'legal',
]);

const VALID_CATEGORIES: Set<string> = new Set([
  'All',
  'Wireless Audio',
  'Smart Desk',
  'Charging Equipment',
  'Portable Electronics',
  'Productivity Gadgets',
]);

type LegalTab = 'privacy' | 'terms' | 'shipping' | 'simulation';
const VALID_LEGAL_TABS: Set<string> = new Set(['privacy', 'terms', 'shipping', 'simulation']);

interface ParsedHashRoute {
  route: AppRoute;
  param?: string;
}

function parseHashLocation(hash: string): ParsedHashRoute {
  const cleaned = hash.replace(/^#\/?/, '').trim();
  if (!cleaned) return { route: 'home' };
  const [segment, ...rest] = cleaned.split('/');
  const routeCandidate = segment.toLowerCase() as AppRoute;
  const param = rest.length > 0 ? decodeURIComponent(rest.join('/')) : undefined;
  if (VALID_ROUTES.has(routeCandidate)) {
    return { route: routeCandidate, param };
  }
  return { route: 'home' };
}

function loadStoredCart(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is CartItem =>
        Boolean(item) &&
        typeof item.productId === 'string' &&
        typeof item.finishId === 'string' &&
        typeof item.quantity === 'number' &&
        item.quantity > 0 &&
        Boolean(getProductById(item.productId)),
    );
  } catch {
    return [];
  }
}

function loadStoredOrder(): CompletedOrder | null {
  try {
    const raw = window.localStorage.getItem(ORDER_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<CompletedOrder>;
    if (
      parsed &&
      typeof parsed.orderCode === 'string' &&
      typeof parsed.createdAt === 'string' &&
      parsed.customer &&
      typeof parsed.customer.firstName === 'string' &&
      typeof parsed.customer.email === 'string' &&
      Array.isArray(parsed.items) &&
      parsed.totals &&
      typeof parsed.totals.total === 'number'
    ) {
      return parsed as CompletedOrder;
    }
    return null;
  } catch {
    return null;
  }
}

export default function App() {
  const initialHash = parseHashLocation(typeof window !== 'undefined' ? window.location.hash : '');

  const [activeRoute, setActiveRoute] = useState<AppRoute>(initialHash.route);
  const [activeProductId, setActiveProductId] = useState<string>(
    initialHash.route === 'product' && initialHash.param && getProductById(initialHash.param)
      ? initialHash.param
      : 'soundstage-one',
  );
  const [shopCategory, setShopCategory] = useState<ProductCategory | 'All'>(
    initialHash.route === 'shop' && initialHash.param && VALID_CATEGORIES.has(initialHash.param)
      ? (initialHash.param as ProductCategory | 'All')
      : 'All',
  );
  const [shopSearch, setShopSearch] = useState<string>('');
  const [compareMode, setCompareMode] = useState<'matrix' | 'finder'>(
    initialHash.route === 'compare' && initialHash.param === 'finder' ? 'finder' : 'matrix',
  );
  const [legalTab, setLegalTab] = useState<LegalTab>(
    initialHash.route === 'legal' && initialHash.param && VALID_LEGAL_TABS.has(initialHash.param)
      ? (initialHash.param as LegalTab)
      : 'simulation',
  );

  const [cartItems, setCartItems] = useState<CartItem[]>(loadStoredCart);
  const [cartOpen, setCartOpen] = useState(false);
  const [lastOrder, setLastOrder] = useState<CompletedOrder | null>(loadStoredOrder);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage quota errors in private contexts
    }
  }, [cartItems]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2800);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  useEffect(() => {
    const activeProduct = activeRoute === 'product' ? getProductById(activeProductId) : undefined;
    const routeMeta: Record<AppRoute, { title: string; description: string }> = {
      home: {
        title: 'PRAXORIQ — Productivity Technology',
        description:
          'Accessible-premium productivity technology and consumer electronics designed in Berlin. Work better. Stay connected. Move freely.',
      },
      shop: {
        title:
          shopCategory === 'All'
            ? 'Shop Hardware Ecosystem — PRAXORIQ'
            : `${shopCategory} — PRAXORIQ Shop`,
        description:
          'Explore 18 precision wireless audio, smart desk, GaN charging, and portable productivity devices.',
      },
      product: {
        title: activeProduct
          ? `${activeProduct.name} — PRAXORIQ`
          : 'Product Details — PRAXORIQ',
        description: activeProduct
          ? `${activeProduct.tagline} ${activeProduct.description}`
          : 'Detailed hardware specifications, interactive 3D inspection, and studio gallery.',
      },
      compare: {
        title:
          compareMode === 'finder'
            ? 'Interactive Product Finder — PRAXORIQ'
            : 'Compare Hardware Specs — PRAXORIQ',
        description:
          'Compare Praxoriq audio, desk, charging, and portable devices side by side or build a tailored kit.',
      },
      technology: {
        title: 'Hardware Architecture & Innovation — PRAXORIQ',
        description:
          'Discover Praxoriq GaN power architecture, graphene acoustic drivers, and anodized aluminium craftsmanship.',
      },
      compatibility: {
        title: 'Compatibility & Power Matrix — PRAXORIQ',
        description:
          'Verify USB-C PD 3.1, Thunderbolt 4, macOS, Windows, iOS, and Android compatibility across Praxoriq hardware.',
      },
      about: {
        title: 'About PRAXORIQ — Berlin Industrial Design',
        description:
          'Learn about Praxoriq design philosophy, sustainable aluminium engineering, and our Berlin concept studio.',
      },
      journal: {
        title: 'Engineering Journal — PRAXORIQ',
        description:
          'Essays and technical notes on quiet focus, GaN thermal efficiency, and ergonomic mobile workspaces.',
      },
      corporate: {
        title: 'Corporate & Team Hardware — PRAXORIQ',
        description:
          'Equip distributed teams across Europe and the United States with unified desk, audio, and charging kits.',
      },
      support: {
        title: 'Support Centre & Manuals — PRAXORIQ',
        description:
          'Download hardware quick-start guides, check warranty coverage, or open a support ticket with Praxoriq.',
      },
      contact: {
        title: 'Contact PRAXORIQ — Berlin & US Support',
        description:
          'Reach the Praxoriq product specialists, press desk, or enterprise team for orders and enquiries.',
      },
      checkout: {
        title: 'Secure Checkout — PRAXORIQ',
        description:
          'Review your Praxoriq hardware selection, shipping method, and order summary in this simulated checkout.',
      },
      confirmation: {
        title: 'Order Confirmation — PRAXORIQ',
        description:
          'View your simulated Praxoriq order receipt, dispatch timeline, and hardware registration details.',
      },
      legal: {
        title: 'Legal, Shipping & Brand Notice — PRAXORIQ',
        description:
          'Read Praxoriq privacy, terms, shipping policies, and independent fictional brand disclosure.',
      },
    };

    const meta = routeMeta[activeRoute];
    document.title = meta.title;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', meta.description);
    const ogTitleEl = document.querySelector('meta[property="og:title"]');
    if (ogTitleEl) ogTitleEl.setAttribute('content', meta.title);
    const ogDescEl = document.querySelector('meta[property="og:description"]');
    if (ogDescEl) ogDescEl.setAttribute('content', meta.description);
  }, [activeRoute, activeProductId, shopCategory, compareMode]);

  const applyRouteState = useCallback((route: AppRoute, param?: string) => {
    setActiveRoute(route);
    if (route === 'product' && param && getProductById(param)) {
      setActiveProductId(param);
    } else if (route === 'shop') {
      if (param && VALID_CATEGORIES.has(param)) {
        setShopCategory(param as ProductCategory | 'All');
        setShopSearch('');
      } else if (!param) {
        setShopCategory('All');
      }
    } else if (route === 'compare') {
      setCompareMode(param === 'finder' ? 'finder' : 'matrix');
    } else if (route === 'legal' && param && VALID_LEGAL_TABS.has(param)) {
      setLegalTab(param as LegalTab);
    }
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      const parsed = parseHashLocation(window.location.hash);
      applyRouteState(parsed.route, parsed.param);
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, [applyRouteState]);

  const navigate = useCallback(
    (route: AppRoute, param?: string) => {
      applyRouteState(route, param);
      const nextHash =
        route === 'home'
          ? '#/'
          : param
            ? `#/${route}/${encodeURIComponent(param)}`
            : `#/${route}`;
      if (window.location.hash !== nextHash) {
        window.history.pushState(null, '', nextHash);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [applyRouteState],
  );

  const handleOpenProduct = useCallback(
    (productId: string) => {
      navigate('product', productId);
    },
    [navigate],
  );

  const handleQuickSearch = useCallback(
    (query: string) => {
      setShopCategory('All');
      setShopSearch(query);
      setActiveRoute('shop');
      if (window.location.hash !== '#/shop') {
        window.history.pushState(null, '', '#/shop');
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [],
  );

  const handleAddToCart = useCallback(
    (product: Product, finishId?: string, quantity: number = 1) => {
      const targetFinish =
        product.finishes.find((f) => f.id === finishId) ?? product.finishes[0];
      setCartItems((prev) => {
        const existingIndex = prev.findIndex(
          (item) => item.productId === product.id && item.finishId === targetFinish.id,
        );
        if (existingIndex >= 0) {
          const next = [...prev];
          next[existingIndex] = {
            ...next[existingIndex],
            quantity: next[existingIndex].quantity + quantity,
          };
          return next;
        }
        return [
          ...prev,
          {
            productId: product.id,
            finishId: targetFinish.id,
            finishName: targetFinish.name,
            quantity,
          },
        ];
      });
      setToastMessage(`Added ${product.shortName} (${targetFinish.name}) to cart`);
    },
    [],
  );

  const handleAddBundle = useCallback((productIds: string[]) => {
    const validProducts = productIds
      .map((id) => getProductById(id))
      .filter((p): p is Product => Boolean(p));
    if (validProducts.length === 0) return;

    setCartItems((prev) => {
      const next = [...prev];
      for (const product of validProducts) {
        const defaultFinish = product.finishes[0];
        const idx = next.findIndex(
          (item) => item.productId === product.id && item.finishId === defaultFinish.id,
        );
        if (idx >= 0) {
          next[idx] = { ...next[idx], quantity: next[idx].quantity + 1 };
        } else {
          next.push({
            productId: product.id,
            finishId: defaultFinish.id,
            finishName: defaultFinish.name,
            quantity: 1,
          });
        }
      }
      return next;
    });
    setCartOpen(true);
  }, []);

  const handleInstantBuy = useCallback(
    (product: Product, finishId: string, quantity: number) => {
      handleAddToCart(product, finishId, quantity);
      setCartOpen(false);
      navigate('checkout');
    },
    [handleAddToCart, navigate],
  );

  const handleUpdateQuantity = useCallback(
    (productId: string, finishId: string, delta: number) => {
      setCartItems((prev) =>
        prev
          .map((item) =>
            item.productId === productId && item.finishId === finishId
              ? { ...item, quantity: item.quantity + delta }
              : item,
          )
          .filter((item) => item.quantity > 0),
      );
    },
    [],
  );

  const handleRemoveItem = useCallback((productId: string, finishId: string) => {
    setCartItems((prev) =>
      prev.filter((item) => !(item.productId === productId && item.finishId === finishId)),
    );
  }, []);

  const handleToggleEngraving = useCallback((productId: string, finishId: string) => {
    setCartItems((prev) =>
      prev.map((item) => {
        if (item.productId !== productId || item.finishId !== finishId) return item;
        const product = getProductById(productId);
        const etchCode = product ? `${product.sku}-BERLIN` : 'PRX-BERLIN';
        return {
          ...item,
          laserEngraving: item.laserEngraving ? undefined : etchCode,
        };
      }),
    );
  }, []);

  const handleCompleteOrder = useCallback(
    (order: CompletedOrder) => {
      setLastOrder(order);
      try {
        window.localStorage.setItem(ORDER_STORAGE_KEY, JSON.stringify(order));
      } catch {
        // Ignore storage errors
      }
      setCartItems([]);
      setCartOpen(false);
      setToastMessage(null);
      navigate('confirmation');
    },
    [navigate],
  );

  const cartTotals = useMemo(() => calculateCartTotals(cartItems, PRODUCTS), [cartItems]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen flex-col bg-[#0B0F1A] text-white selection:bg-[#00A9FF] selection:text-[#0B0F1A]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-lg focus:bg-[#00A9FF] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-[#0B0F1A] focus:shadow-lg"
        >
          Skip to main content
        </a>
        <Navbar
          activeRoute={activeRoute}
          cartCount={cartTotals.itemCount}
          onNavigate={navigate}
          onOpenCart={() => {
            setToastMessage(null);
            setCartOpen(true);
          }}
          onQuickSearch={handleQuickSearch}
        />

        <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none" data-route={activeRoute}>
        {activeRoute === 'home' && (
          <HomePage
            onNavigate={navigate}
            onOpenProduct={handleOpenProduct}
            onAddToCart={(product, finishId) => handleAddToCart(product, finishId, 1)}
            onAddBundle={handleAddBundle}
          />
        )}

        {activeRoute === 'shop' && (
          <ShopPage
            key={`shop-${shopCategory}-${shopSearch}`}
            initialCategory={shopCategory}
            initialSearch={shopSearch}
            onOpenProduct={handleOpenProduct}
            onAddToCart={(product, finishId) => handleAddToCart(product, finishId, 1)}
            onAddBundle={handleAddBundle}
          />
        )}

        {activeRoute === 'product' && (
          <ProductDetailPage
            key={`pdp-${activeProductId}`}
            productId={activeProductId}
            onNavigate={navigate}
            onOpenProduct={handleOpenProduct}
            onAddToCart={handleAddToCart}
            onAddBundle={handleAddBundle}
            onInstantBuy={handleInstantBuy}
          />
        )}

        {activeRoute === 'compare' && (
          <ComparePage
            key={`compare-${compareMode}`}
            initialMode={compareMode}
            onOpenProduct={handleOpenProduct}
            onAddToCart={(product, finishId) => handleAddToCart(product, finishId, 1)}
            onAddBundle={handleAddBundle}
          />
        )}

        {activeRoute === 'technology' && (
          <TechnologyPage onNavigate={navigate} onOpenProduct={handleOpenProduct} />
        )}

        {activeRoute === 'compatibility' && (
          <CompatibilityPage onOpenProduct={handleOpenProduct} />
        )}

        {activeRoute === 'about' && <AboutPage onNavigate={navigate} />}

        {activeRoute === 'journal' && <JournalPage />}

        {activeRoute === 'corporate' && <CorporatePage />}

        {activeRoute === 'support' && <SupportPage onNavigate={navigate} />}

        {activeRoute === 'contact' && <ContactPage />}

        {activeRoute === 'checkout' && (
          <CheckoutPage
            items={cartItems}
            onBackToShop={() => navigate('shop')}
            onOpenCart={() => setCartOpen(true)}
            onCompleteOrder={handleCompleteOrder}
          />
        )}

        {activeRoute === 'confirmation' && (
          <OrderConfirmationPage order={lastOrder} onNavigate={navigate} />
        )}

        {activeRoute === 'legal' && <LegalPage initialTab={legalTab} />}
      </main>

      <Footer onNavigate={navigate} />

      <CartDrawer
        open={cartOpen}
        items={cartItems}
        onClose={() => setCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onToggleEngraving={handleToggleEngraving}
        onProceedToCheckout={() => {
          setCartOpen(false);
          navigate('checkout');
        }}
        onExploreShop={() => navigate('shop')}
      />

      {/* Non-intrusive Add-to-Cart Toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed right-5 bottom-5 z-50 flex items-center gap-3 rounded-xl border border-[#00A9FF]/40 bg-[#0E1424] px-4 py-3 text-sm text-white shadow-2xl"
        >
          <span className="h-2 w-2 rounded-full bg-[#00A9FF]" aria-hidden="true" />
          <span>{toastMessage}</span>
          <button
            type="button"
            onClick={() => {
              setToastMessage(null);
              setCartOpen(true);
            }}
            className="ml-2 font-semibold text-[#00A9FF] hover:underline"
          >
            View Cart
          </button>
        </div>
      )}
      </div>
    </MotionConfig>
  );
}
