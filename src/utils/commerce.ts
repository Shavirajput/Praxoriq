import { Product, ProductCategory, PRODUCTS } from '../data/products';

export interface CartItem {
  productId: string;
  finishId: string;
  finishName: string;
  quantity: number;
  laserEngraving?: string;
}

export interface PromoCodeRule {
  code: string;
  type: 'percent' | 'fixed';
  value: number;
  label: string;
}

export const FREE_EXPRESS_SHIPPING_THRESHOLD = 250;
export const EXPRESS_SHIPPING_FEE = 18;
export const CRITICAL_COURIER_SURCHARGE = 25;
export const ESTIMATED_TAX_RATE = 0.08;

export const PROMO_CODES: Record<string, PromoCodeRule> = {
  PRAXORIQ10: {
    code: 'PRAXORIQ10',
    type: 'percent',
    value: 10,
    label: '10% Studio Ecosystem Savings',
  },
  BERLIN25: {
    code: 'BERLIN25',
    type: 'fixed',
    value: 25,
    label: '$25 Berlin Concept Launch Credit',
  },
};

export interface CartTotals {
  itemCount: number;
  subtotal: number;
  discount: number;
  shipping: number;
  freeShippingRemaining: number;
  tax: number;
  total: number;
  appliedPromo: PromoCodeRule | null;
}

export function calculateCartTotals(
  items: CartItem[],
  products: Product[] = PRODUCTS,
  options?: {
    promoCode?: string;
    shippingMethod?: 'standard' | 'critical';
  },
): CartTotals {
  const productMap = new Map(products.map((p) => [p.id, p]));
  let itemCount = 0;
  let subtotal = 0;

  for (const item of items) {
    const product = productMap.get(item.productId);
    if (!product || item.quantity <= 0) continue;
    itemCount += item.quantity;
    subtotal += product.price * item.quantity;
  }

  const normalizedCode = options?.promoCode?.trim().toUpperCase() ?? '';
  const appliedPromo = normalizedCode && PROMO_CODES[normalizedCode] ? PROMO_CODES[normalizedCode] : null;

  let discount = 0;
  if (appliedPromo && subtotal > 0) {
    discount =
      appliedPromo.type === 'percent'
        ? Math.round((subtotal * appliedPromo.value) / 100 * 100) / 100
        : Math.min(subtotal, appliedPromo.value);
  }

  const discountedSubtotal = Math.max(0, subtotal - discount);
  const freeShippingRemaining = Math.max(0, FREE_EXPRESS_SHIPPING_THRESHOLD - subtotal);

  let shipping = 0;
  if (subtotal > 0) {
    const baseShipping = subtotal >= FREE_EXPRESS_SHIPPING_THRESHOLD ? 0 : EXPRESS_SHIPPING_FEE;
    shipping = options?.shippingMethod === 'critical' ? baseShipping + CRITICAL_COURIER_SURCHARGE : baseShipping;
  }

  const tax = Math.round(discountedSubtotal * ESTIMATED_TAX_RATE * 100) / 100;
  const total = Math.round((discountedSubtotal + shipping + tax) * 100) / 100;

  return {
    itemCount,
    subtotal,
    discount,
    shipping,
    freeShippingRemaining,
    tax,
    total,
    appliedPromo,
  };
}

export interface ProductFilterOptions {
  category: ProductCategory | 'All';
  search: string;
  priceRange: 'all' | 'under-100' | '100-250' | 'over-250';
  inStockOnly: boolean;
  sortBy: 'featured' | 'price-asc' | 'price-desc' | 'rating';
}

export function filterAndSortProducts(
  products: Product[],
  filters: ProductFilterOptions,
): Product[] {
  const query = filters.search.trim().toLowerCase();

  const filtered = products.filter((p) => {
    if (filters.category !== 'All' && p.category !== filters.category) return false;
    if (filters.inStockOnly && !p.inStock) return false;

    if (filters.priceRange === 'under-100' && p.price >= 100) return false;
    if (filters.priceRange === '100-250' && (p.price < 100 || p.price > 250)) return false;
    if (filters.priceRange === 'over-250' && p.price <= 250) return false;

    if (query) {
      const searchable = `${p.name} ${p.tagline} ${p.category} ${p.keyMetric} ${p.protocolTags.join(' ')}`.toLowerCase();
      if (!searchable.includes(query)) return false;
    }

    return true;
  });

  const sorted = [...filtered];
  if (filters.sortBy === 'price-asc') {
    sorted.sort((a, b) => a.price - b.price);
  } else if (filters.sortBy === 'price-desc') {
    sorted.sort((a, b) => b.price - a.price);
  } else if (filters.sortBy === 'rating') {
    sorted.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
  } else {
    sorted.sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
  }

  return sorted;
}

export function rowHasDifferences(values: string[]): boolean {
  if (values.length <= 1) return false;
  const first = values[0].trim().toLowerCase();
  return values.some((v) => v.trim().toLowerCase() !== first);
}

export interface FinderPreferences {
  focus: 'acoustic' | 'desk' | 'travel';
  workstation: 'macbook' | 'multi-monitor' | 'mobile-rig';
  budget: 'essential' | 'advanced' | 'flagship';
}

export interface FinderRecommendation {
  title: string;
  rationale: string;
  confidence: number;
  productIds: string[];
  bundleDiscount: number;
}

export function recommendSetup(prefs: FinderPreferences): FinderRecommendation {
  if (prefs.focus === 'acoustic') {
    if (prefs.budget === 'essential') {
      return {
        title: 'Agile Focus Audio Pair',
        rationale:
          'Pulse Earbuds Pro paired with the ultra-compact Volt 65W GaN adapter keeps calls crisp and devices charged in any workspace.',
        confidence: 94,
        productIds: ['pulse-earbuds-pro', 'volt-65w-adapter'],
        bundleDiscount: 20,
      };
    }
    if (prefs.workstation === 'multi-monitor' || prefs.budget === 'flagship') {
      return {
        title: 'SoundStage One + Apex 140W Studio Setup',
        rationale:
          'Maximum -48dB hybrid isolation paired with continuous 4-port 140W GaN desktop power and a 240W braided cable for deep creative sprints.',
        confidence: 98,
        productIds: ['soundstage-one', 'apex-140w-gan-hub', 'titanium-usbc-cable'],
        bundleDiscount: 55,
      };
    }
    return {
      title: 'SoundStage One + Aero Desk Focus Pair',
      rationale:
        'Flagship studio headphones combined with our CNC aluminum laptop stand elevate both acoustics and posture.',
      confidence: 96,
      productIds: ['soundstage-one', 'aero-laptop-stand'],
      bundleDiscount: 40,
    };
  }

  if (prefs.focus === 'desk') {
    if (prefs.budget === 'essential') {
      return {
        title: 'Clean Desk Foundation',
        rationale:
          'Aero Billet Laptop Stand and MagDesk 3-in-1 Wireless Station eliminate wire clutter and improve laptop cooling immediately.',
        confidence: 95,
        productIds: ['aero-laptop-stand', 'magdesk-charging-station'],
        bundleDiscount: 25,
      };
    }
    if (prefs.budget === 'flagship' || prefs.workstation === 'multi-monitor') {
      return {
        title: 'Complete Pure Desk Architecture',
        rationale:
          'Single-cable Thunderbolt 4 docking, circadian CRI 98+ desk lighting, tactile mechanical input, and billet aluminum ergonomics.',
        confidence: 99,
        productIds: ['omnihub-usbc-dock', 'lumen-smart-lamp', 'tactile-key-pro', 'glide-ergo-mouse'],
        bundleDiscount: 75,
      };
    }
    return {
      title: 'Smart Studio Desk Trio',
      rationale:
        'Balanced circadian desk lighting, billet aluminum elevation, and quiet precision typing tailored for remote professionals.',
      confidence: 96,
      productIds: ['aero-laptop-stand', 'lumen-smart-lamp', 'tactile-key-pro'],
      bundleDiscount: 45,
    };
  }

  // focus === 'travel'
  if (prefs.budget === 'essential') {
    return {
      title: 'Light Carry Nomad Duo',
      rationale:
        'Compact international power with our Glide Universal Adapter and airline-safe MagPower 20K battery bank.',
      confidence: 95,
      productIds: ['glide-travel-adapter', 'magpower-20k-bank'],
      bundleDiscount: 20,
    };
  }
  if (prefs.budget === 'flagship') {
    return {
      title: 'Global Nomad Mobile Studio',
      rationale:
        'A backpackable 4K OLED dual-screen studio backed by 100W off-grid power, global charging, and pocketable ANC earbuds.',
      confidence: 98,
      productIds: ['horizon-15-monitor', 'magpower-20k-bank', 'nomad-travel-kit', 'pulse-earbuds-pro'],
      bundleDiscount: 80,
    };
  }
  return {
    title: 'Transcontinental Transit Pack',
    rationale:
      'Airline-compliant 100W power bank, structured global charging kit, and compact wireless earbuds built for airport-to-studio flow.',
    confidence: 97,
    productIds: ['nomad-travel-kit', 'magpower-20k-bank', 'pulse-earbuds-pro'],
    bundleDiscount: 50,
  };
}

export interface CheckoutFormInput {
  email: string;
  firstName: string;
  lastName: string;
  address: string;
  city: string;
  postalCode: string;
  country: string;
  paymentMethod: 'card' | 'klarna' | 'sepa';
  cardNumber: string;
  cardExpiry: string;
  cardCvc: string;
}

export type CheckoutValidationErrors = Partial<Record<keyof CheckoutFormInput, string>>;

export function validateCheckoutForm(input: CheckoutFormInput): CheckoutValidationErrors {
  const errors: CheckoutValidationErrors = {};

  if (!input.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email.trim())) {
    errors.email = 'Enter a valid email address for order tracking.';
  }
  if (!input.firstName.trim()) {
    errors.firstName = 'First name is required.';
  }
  if (!input.lastName.trim()) {
    errors.lastName = 'Last name is required.';
  }
  if (!input.address.trim() || input.address.trim().length < 5) {
    errors.address = 'Enter a complete street address.';
  }
  if (!input.city.trim()) {
    errors.city = 'City is required.';
  }
  if (!input.postalCode.trim() || input.postalCode.trim().length < 3) {
    errors.postalCode = 'Enter a valid postal or ZIP code.';
  }
  if (!input.country.trim()) {
    errors.country = 'Select a destination country.';
  }

  if (input.paymentMethod === 'card') {
    const digits = input.cardNumber.replace(/\D/g, '');
    if (digits.length < 13 || digits.length > 19) {
      errors.cardNumber = 'Enter a valid 16-digit card number (simulated checkout).';
    }
    if (!/^(0[1-9]|1[0-2])\s*\/\s*\d{2}$/.test(input.cardExpiry.trim())) {
      errors.cardExpiry = 'Use MM / YY format.';
    }
    if (!/^\d{3,4}$/.test(input.cardCvc.trim())) {
      errors.cardCvc = 'Enter a 3 or 4 digit security code.';
    }
  }

  return errors;
}

export function generateOrderCode(seedTimestamp: number = Date.now()): string {
  const suffix = String(seedTimestamp % 1000000).padStart(6, '0');
  return `PRX-${suffix}`;
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: amount % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(amount);
}
