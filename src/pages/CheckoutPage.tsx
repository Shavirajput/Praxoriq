import React, { useState } from 'react';
import {
  ArrowLeft,
  Check,
  CreditCard,
  Globe,
  Lock,
  ShieldCheck,
  Tag,
  Truck,
  Zap,
} from 'lucide-react';
import { getProductById, PRODUCTS } from '../data/products';
import {
  CartItem,
  CartTotals,
  CheckoutFormInput,
  CheckoutValidationErrors,
  CRITICAL_COURIER_SURCHARGE,
  PROMO_CODES,
  calculateCartTotals,
  formatCurrency,
  generateOrderCode,
  validateCheckoutForm,
} from '../utils/commerce';
import { ProductVisual } from '../components/ProductVisual';

export interface CompletedOrder {
  orderCode: string;
  createdAt: string;
  customer: {
    email: string;
    firstName: string;
    lastName: string;
    company?: string;
    address: string;
    city: string;
    state?: string;
    postalCode: string;
    country: string;
    phone?: string;
  };
  shippingMethod: 'standard' | 'critical';
  paymentMethod: 'card' | 'klarna' | 'sepa';
  items: CartItem[];
  totals: CartTotals;
}

interface CheckoutPageProps {
  items: CartItem[];
  onBackToShop: () => void;
  onOpenCart: () => void;
  onCompleteOrder: (order: CompletedOrder) => void;
}

const COUNTRIES = [
  'United States',
  'Germany',
  'United Kingdom',
  'France',
  'Netherlands',
  'Switzerland',
  'Sweden',
  'Austria',
  'Spain',
  'Italy',
  'Canada',
];

export const CheckoutPage: React.FC<CheckoutPageProps> = ({
  items,
  onBackToShop,
  onOpenCart,
  onCompleteOrder,
}) => {
  const [form, setForm] = useState<CheckoutFormInput>({
    email: '',
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    postalCode: '',
    country: 'United States',
    paymentMethod: 'card',
    cardNumber: '',
    cardExpiry: '',
    cardCvc: '',
  });

  const [company, setCompany] = useState('');
  const [stateRegion, setStateRegion] = useState('');
  const [phone, setPhone] = useState('');
  const [cardholderName, setCardholderName] = useState('');
  const [firmwareOptIn, setFirmwareOptIn] = useState(true);
  const [billingSameAsShipping, setBillingSameAsShipping] = useState(true);
  const [shippingMethod, setShippingMethod] = useState<'standard' | 'critical'>('standard');

  const [promoInput, setPromoInput] = useState('');
  const [appliedPromoCode, setAppliedPromoCode] = useState('');
  const [promoStatus, setPromoStatus] = useState<{ type: 'success' | 'error'; message: string } | null>(
    null,
  );
  const [errors, setErrors] = useState<CheckoutValidationErrors>({});
  const [submitAttempted, setSubmitAttempted] = useState(false);

  const totals = calculateCartTotals(items, PRODUCTS, {
    promoCode: appliedPromoCode,
    shippingMethod,
  });

  const updateField = <K extends keyof CheckoutFormInput>(
    key: K,
    value: CheckoutFormInput[K],
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    const code = promoInput.trim().toUpperCase();
    if (!code) {
      setAppliedPromoCode('');
      setPromoStatus(null);
      return;
    }
    const rule = PROMO_CODES[code];
    if (!rule) {
      setAppliedPromoCode('');
      setPromoStatus({
        type: 'error',
        message: 'Voucher code not recognized. Try PRAXORIQ10 or BERLIN25.',
      });
      return;
    }
    setAppliedPromoCode(code);
    setPromoStatus({
      type: 'success',
      message: `${rule.code} applied — ${rule.label}.`,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitAttempted(true);
    const validationErrors = validateCheckoutForm(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const order: CompletedOrder = {
      orderCode: generateOrderCode(),
      createdAt: new Date().toISOString(),
      customer: {
        email: form.email.trim(),
        firstName: form.firstName.trim(),
        lastName: form.lastName.trim(),
        company: company.trim() || undefined,
        address: form.address.trim(),
        city: form.city.trim(),
        state: stateRegion.trim() || undefined,
        postalCode: form.postalCode.trim(),
        country: form.country,
        phone: phone.trim() || undefined,
      },
      shippingMethod,
      paymentMethod: form.paymentMethod,
      items: [...items],
      totals,
    };

    onCompleteOrder(order);
  };

  if (items.length === 0) {
    return (
      <section className="bg-[#0B0F1A] py-24 text-white">
        <div className="mx-auto max-w-xl px-4 text-center sm:px-6">
          <p className="text-xs font-semibold tracking-[0.18em] text-[#00A9FF] uppercase">
            Secure Checkout
          </p>
          <h1 className="mt-3 font-display text-3xl font-bold">Your selection is currently empty</h1>
          <p className="mt-3 text-sm leading-relaxed text-[#B3BAC6]">
            Add headphones, smart desk gear, or GaN power equipment to your cart before proceeding to checkout.
          </p>
          <button
            type="button"
            onClick={onBackToShop}
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-[#00A9FF] px-6 py-3 text-sm font-bold text-[#0B0F1A] transition-colors hover:bg-[#33BCFF]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Explore Hardware Catalogue</span>
          </button>
        </div>
      </section>
    );
  }

  return (
    <div className="bg-[#0B0F1A] pb-20 text-white">
      {/* Top Trust & Progress Strip */}
      <div className="border-b border-white/10 bg-[#0E1424]">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-[#141C30] px-2.5 py-1 font-mono text-[11px] font-medium text-[#00A9FF]">
              <Lock className="h-3 w-3" />
              256-BIT ENCRYPTED SIMULATION CHECKOUT
            </span>
            <span className="hidden text-xs text-[#B3BAC6] sm:inline">
              30-Day Studio Trial · 3-Year Titanium Shield Warranty
            </span>
          </div>

          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#00A9FF] hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Return to Cart</span>
          </button>
        </div>
      </div>

      {/* Main Two-Column Checkout Grid */}
      <div className="mx-auto max-w-[1280px] px-4 pt-10 sm:px-6 lg:px-8">
        {/* Progress Indicators */}
        <ol className="mb-10 flex flex-wrap items-center gap-4 text-xs font-semibold tracking-wider uppercase">
          <li className="inline-flex items-center gap-2 text-white">
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#00A9FF] font-mono text-[11px] font-bold text-[#0B0F1A]">
              1
            </span>
            <span>Contact &amp; Destination</span>
          </li>
          <li aria-hidden="true" className="hidden h-px w-10 bg-white/15 sm:block" />
          <li className="inline-flex items-center gap-2 text-[#B3BAC6]">
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-white/20 bg-[#141C30] font-mono text-[11px]">
              2
            </span>
            <span>Delivery Velocity</span>
          </li>
          <li aria-hidden="true" className="hidden h-px w-10 bg-white/15 sm:block" />
          <li className="inline-flex items-center gap-2 text-[#B3BAC6]">
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-white/20 bg-[#141C30] font-mono text-[11px]">
              3
            </span>
            <span>Authorize Order</span>
          </li>
        </ol>

        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Checkout Form */}
          <form onSubmit={handleSubmit} noValidate className="space-y-8 lg:col-span-7">
            {submitAttempted && Object.keys(errors).length > 0 && (
              <div
                role="alert"
                className="rounded-xl border border-rose-500/40 bg-rose-500/10 p-4 text-sm text-rose-200"
              >
                Please review the highlighted fields below before completing your order.
              </div>
            )}

            {/* 1. Contact Dispatch */}
            <section className="rounded-2xl border border-white/10 bg-[#111829] p-6 sm:p-7">
              <div className="flex items-center justify-between gap-4">
                <h1 className="font-display text-xl font-bold text-white">Contact Dispatch</h1>
                <span className="text-xs text-[#B3BAC6]">TSM Nexus Demo Checkout</span>
              </div>

              <div className="mt-5 space-y-4">
                <div>
                  <label
                    htmlFor="checkout-email"
                    className="block text-xs font-semibold tracking-wider text-[#B3BAC6] uppercase"
                  >
                    Delivery &amp; Tracking Email *
                  </label>
                  <input
                    id="checkout-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    placeholder="name@studio.com"
                    aria-invalid={Boolean(errors.email)}
                    className={`mt-1.5 h-11 w-full rounded-lg border bg-[#0B0F1A] px-4 text-sm text-white placeholder-[#B3BAC6]/40 focus:outline-none ${
                      errors.email
                        ? 'border-rose-500 focus:border-rose-400'
                        : 'border-white/15 focus:border-[#00A9FF]'
                    }`}
                  />
                  {errors.email && <p className="mt-1.5 text-xs text-rose-400">{errors.email}</p>}
                </div>

                <label className="flex cursor-pointer items-start gap-3 text-xs text-[#B3BAC6]">
                  <input
                    type="checkbox"
                    checked={firmwareOptIn}
                    onChange={(e) => setFirmwareOptIn(e.target.checked)}
                    className="mt-0.5 h-4 w-4 rounded border-white/20 bg-[#0B0F1A] accent-[#00A9FF]"
                  />
                  <span>
                    Receive acoustic firmware updates, calibration notes, and Berlin product releases.
                  </span>
                </label>
              </div>
            </section>

            {/* 2. Delivery Destination */}
            <section className="rounded-2xl border border-white/10 bg-[#111829] p-6 sm:p-7">
              <div className="flex items-center gap-2.5">
                <Truck className="h-5 w-5 text-[#00A9FF]" />
                <h2 className="font-display text-xl font-bold text-white">Delivery Destination</h2>
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label
                    htmlFor="checkout-country"
                    className="block text-xs font-semibold tracking-wider text-[#B3BAC6] uppercase"
                  >
                    Country / Region *
                  </label>
                  <select
                    id="checkout-country"
                    value={form.country}
                    onChange={(e) => updateField('country', e.target.value)}
                    className="mt-1.5 h-11 w-full rounded-lg border border-white/15 bg-[#0B0F1A] px-4 text-sm text-white focus:border-[#00A9FF] focus:outline-none"
                  >
                    {COUNTRIES.map((country) => (
                      <option key={country} value={country}>
                        {country}
                      </option>
                    ))}
                  </select>
                  {errors.country && <p className="mt-1.5 text-xs text-rose-400">{errors.country}</p>}
                </div>

                <div>
                  <label
                    htmlFor="checkout-first-name"
                    className="block text-xs font-semibold tracking-wider text-[#B3BAC6] uppercase"
                  >
                    First Name *
                  </label>
                  <input
                    id="checkout-first-name"
                    type="text"
                    autoComplete="given-name"
                    value={form.firstName}
                    onChange={(e) => updateField('firstName', e.target.value)}
                    placeholder="Elena"
                    aria-invalid={Boolean(errors.firstName)}
                    className={`mt-1.5 h-11 w-full rounded-lg border bg-[#0B0F1A] px-4 text-sm text-white placeholder-[#B3BAC6]/40 focus:outline-none ${
                      errors.firstName
                        ? 'border-rose-500 focus:border-rose-400'
                        : 'border-white/15 focus:border-[#00A9FF]'
                    }`}
                  />
                  {errors.firstName && (
                    <p className="mt-1.5 text-xs text-rose-400">{errors.firstName}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="checkout-last-name"
                    className="block text-xs font-semibold tracking-wider text-[#B3BAC6] uppercase"
                  >
                    Last Name *
                  </label>
                  <input
                    id="checkout-last-name"
                    type="text"
                    autoComplete="family-name"
                    value={form.lastName}
                    onChange={(e) => updateField('lastName', e.target.value)}
                    placeholder="Vogel"
                    aria-invalid={Boolean(errors.lastName)}
                    className={`mt-1.5 h-11 w-full rounded-lg border bg-[#0B0F1A] px-4 text-sm text-white placeholder-[#B3BAC6]/40 focus:outline-none ${
                      errors.lastName
                        ? 'border-rose-500 focus:border-rose-400'
                        : 'border-white/15 focus:border-[#00A9FF]'
                    }`}
                  />
                  {errors.lastName && (
                    <p className="mt-1.5 text-xs text-rose-400">{errors.lastName}</p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="checkout-company"
                    className="block text-xs font-semibold tracking-wider text-[#B3BAC6] uppercase"
                  >
                    Company or Studio (Optional)
                  </label>
                  <input
                    id="checkout-company"
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Signal Design Lab GmbH"
                    className="mt-1.5 h-11 w-full rounded-lg border border-white/15 bg-[#0B0F1A] px-4 text-sm text-white placeholder-[#B3BAC6]/40 focus:border-[#00A9FF] focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="checkout-address"
                    className="block text-xs font-semibold tracking-wider text-[#B3BAC6] uppercase"
                  >
                    Street Address *
                  </label>
                  <input
                    id="checkout-address"
                    type="text"
                    autoComplete="street-address"
                    value={form.address}
                    onChange={(e) => updateField('address', e.target.value)}
                    placeholder="Torstrasse 112, Floor 3"
                    aria-invalid={Boolean(errors.address)}
                    className={`mt-1.5 h-11 w-full rounded-lg border bg-[#0B0F1A] px-4 text-sm text-white placeholder-[#B3BAC6]/40 focus:outline-none ${
                      errors.address
                        ? 'border-rose-500 focus:border-rose-400'
                        : 'border-white/15 focus:border-[#00A9FF]'
                    }`}
                  />
                  {errors.address && (
                    <p className="mt-1.5 text-xs text-rose-400">{errors.address}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="checkout-city"
                    className="block text-xs font-semibold tracking-wider text-[#B3BAC6] uppercase"
                  >
                    City *
                  </label>
                  <input
                    id="checkout-city"
                    type="text"
                    autoComplete="address-level2"
                    value={form.city}
                    onChange={(e) => updateField('city', e.target.value)}
                    placeholder="Berlin"
                    aria-invalid={Boolean(errors.city)}
                    className={`mt-1.5 h-11 w-full rounded-lg border bg-[#0B0F1A] px-4 text-sm text-white placeholder-[#B3BAC6]/40 focus:outline-none ${
                      errors.city
                        ? 'border-rose-500 focus:border-rose-400'
                        : 'border-white/15 focus:border-[#00A9FF]'
                    }`}
                  />
                  {errors.city && <p className="mt-1.5 text-xs text-rose-400">{errors.city}</p>}
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="checkout-state"
                      className="block text-xs font-semibold tracking-wider text-[#B3BAC6] uppercase"
                    >
                      State / Region
                    </label>
                    <input
                      id="checkout-state"
                      type="text"
                      value={stateRegion}
                      onChange={(e) => setStateRegion(e.target.value)}
                      placeholder="BE / NY"
                      className="mt-1.5 h-11 w-full rounded-lg border border-white/15 bg-[#0B0F1A] px-3 text-sm text-white placeholder-[#B3BAC6]/40 focus:border-[#00A9FF] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="checkout-postal"
                      className="block text-xs font-semibold tracking-wider text-[#B3BAC6] uppercase"
                    >
                      Postal Code *
                    </label>
                    <input
                      id="checkout-postal"
                      type="text"
                      autoComplete="postal-code"
                      value={form.postalCode}
                      onChange={(e) => updateField('postalCode', e.target.value)}
                      placeholder="10119"
                      aria-invalid={Boolean(errors.postalCode)}
                      className={`mt-1.5 h-11 w-full rounded-lg border bg-[#0B0F1A] px-3 text-sm text-white placeholder-[#B3BAC6]/40 focus:outline-none ${
                        errors.postalCode
                          ? 'border-rose-500 focus:border-rose-400'
                          : 'border-white/15 focus:border-[#00A9FF]'
                      }`}
                    />
                    {errors.postalCode && (
                      <p className="mt-1.5 text-xs text-rose-400">{errors.postalCode}</p>
                    )}
                  </div>
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="checkout-phone"
                    className="block text-xs font-semibold tracking-wider text-[#B3BAC6] uppercase"
                  >
                    Courier SMS Phone (Optional)
                  </label>
                  <input
                    id="checkout-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+49 30 5557 8210"
                    className="mt-1.5 h-11 w-full rounded-lg border border-white/15 bg-[#0B0F1A] px-4 text-sm text-white placeholder-[#B3BAC6]/40 focus:border-[#00A9FF] focus:outline-none"
                  />
                </div>
              </div>
            </section>

            {/* 3. Dispatch Velocity */}
            <section className="rounded-2xl border border-white/10 bg-[#111829] p-6 sm:p-7">
              <div className="flex items-center gap-2.5">
                <Zap className="h-5 w-5 text-[#00A9FF]" />
                <h2 className="font-display text-xl font-bold text-white">
                  Dispatch Velocity &amp; Courier
                </h2>
              </div>

              <div className="mt-5 space-y-3" role="radiogroup" aria-label="Dispatch Velocity">
                <label
                  className={`flex cursor-pointer items-start justify-between gap-4 rounded-xl border p-4 transition-colors ${
                    shippingMethod === 'standard'
                      ? 'border-[#00A9FF] bg-[#00A9FF]/10'
                      : 'border-white/10 bg-[#0B0F1A] hover:border-white/25'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <input
                      type="radio"
                      name="shippingMethod"
                      value="standard"
                      checked={shippingMethod === 'standard'}
                      onChange={() => setShippingMethod('standard')}
                      className="mt-1 h-4 w-4 accent-[#00A9FF]"
                    />
                    <div>
                      <p className="font-display text-sm font-semibold text-white">
                        Global Priority Express Courier
                      </p>
                      <p className="mt-0.5 text-xs text-[#B3BAC6]">
                        2–3 Business Days · Carbon-Neutral Transit · Direct Signature Tracking
                      </p>
                    </div>
                  </div>
                  <span className="shrink-0 font-mono text-sm font-bold text-[#00A9FF] tabular-nums">
                    {totals.subtotal >= 250 ? 'INCLUDED' : '$18'}
                  </span>
                </label>

                <label
                  className={`flex cursor-pointer items-start justify-between gap-4 rounded-xl border p-4 transition-colors ${
                    shippingMethod === 'critical'
                      ? 'border-[#00A9FF] bg-[#00A9FF]/10'
                      : 'border-white/10 bg-[#0B0F1A] hover:border-white/25'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <input
                      type="radio"
                      name="shippingMethod"
                      value="critical"
                      checked={shippingMethod === 'critical'}
                      onChange={() => setShippingMethod('critical')}
                      className="mt-1 h-4 w-4 accent-[#00A9FF]"
                    />
                    <div>
                      <p className="font-display text-sm font-semibold text-white">
                        Next-Flight Critical Expedited
                      </p>
                      <p className="mt-0.5 text-xs text-[#B3BAC6]">
                        1 Business Day Morning Delivery · Priority Berlin / East Coast Air Dispatch
                      </p>
                    </div>
                  </div>
                  <span className="shrink-0 font-mono text-sm font-bold text-white tabular-nums">
                    +{formatCurrency(CRITICAL_COURIER_SURCHARGE)}
                  </span>
                </label>
              </div>
            </section>

            {/* 4. Payment Method */}
            <section className="rounded-2xl border border-white/10 bg-[#111829] p-6 sm:p-7">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-2.5">
                  <CreditCard className="h-5 w-5 text-[#00A9FF]" />
                  <h2 className="font-display text-xl font-bold text-white">Payment Method</h2>
                </div>
                <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#B3BAC6]">
                  <Lock className="h-3 w-3 text-[#00A9FF]" />
                  SIMULATED
                </span>
              </div>

              <div className="mt-5 space-y-3" role="radiogroup" aria-label="Payment Method">
                {/* Credit / Debit Card */}
                <div
                  className={`rounded-xl border transition-colors ${
                    form.paymentMethod === 'card'
                      ? 'border-[#00A9FF] bg-[#0B0F1A]'
                      : 'border-white/10 bg-[#0B0F1A]/60'
                  }`}
                >
                  <label className="flex cursor-pointer items-center justify-between p-4">
                    <span className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="card"
                        checked={form.paymentMethod === 'card'}
                        onChange={() => updateField('paymentMethod', 'card')}
                        className="h-4 w-4 accent-[#00A9FF]"
                      />
                      <span className="font-display text-sm font-semibold text-white">
                        Credit / Debit Card
                      </span>
                    </span>
                    <span className="font-mono text-[11px] text-[#B3BAC6]">VISA · MC · AMEX</span>
                  </label>

                  {form.paymentMethod === 'card' && (
                    <div className="grid gap-4 border-t border-white/10 p-4 sm:grid-cols-2">
                      <div className="sm:col-span-2">
                        <label
                          htmlFor="checkout-card-number"
                          className="block text-xs font-semibold tracking-wider text-[#B3BAC6] uppercase"
                        >
                          Card Number *
                        </label>
                        <input
                          id="checkout-card-number"
                          type="text"
                          inputMode="numeric"
                          value={form.cardNumber}
                          onChange={(e) => updateField('cardNumber', e.target.value)}
                          placeholder="4242 4242 4242 9018"
                          aria-invalid={Boolean(errors.cardNumber)}
                          className={`mt-1.5 h-11 w-full rounded-lg border bg-[#111829] px-4 font-mono text-sm text-white placeholder-[#B3BAC6]/40 focus:outline-none ${
                            errors.cardNumber
                              ? 'border-rose-500 focus:border-rose-400'
                              : 'border-white/15 focus:border-[#00A9FF]'
                          }`}
                        />
                        {errors.cardNumber && (
                          <p className="mt-1.5 text-xs text-rose-400">{errors.cardNumber}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="checkout-card-expiry"
                          className="block text-xs font-semibold tracking-wider text-[#B3BAC6] uppercase"
                        >
                          Expiration Date *
                        </label>
                        <input
                          id="checkout-card-expiry"
                          type="text"
                          value={form.cardExpiry}
                          onChange={(e) => updateField('cardExpiry', e.target.value)}
                          placeholder="08 / 28"
                          aria-invalid={Boolean(errors.cardExpiry)}
                          className={`mt-1.5 h-11 w-full rounded-lg border bg-[#111829] px-4 font-mono text-sm text-white placeholder-[#B3BAC6]/40 focus:outline-none ${
                            errors.cardExpiry
                              ? 'border-rose-500 focus:border-rose-400'
                              : 'border-white/15 focus:border-[#00A9FF]'
                          }`}
                        />
                        {errors.cardExpiry && (
                          <p className="mt-1.5 text-xs text-rose-400">{errors.cardExpiry}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="checkout-card-cvc"
                          className="block text-xs font-semibold tracking-wider text-[#B3BAC6] uppercase"
                        >
                          Security Code (CVC) *
                        </label>
                        <input
                          id="checkout-card-cvc"
                          type="text"
                          inputMode="numeric"
                          value={form.cardCvc}
                          onChange={(e) => updateField('cardCvc', e.target.value)}
                          placeholder="782"
                          aria-invalid={Boolean(errors.cardCvc)}
                          className={`mt-1.5 h-11 w-full rounded-lg border bg-[#111829] px-4 font-mono text-sm text-white placeholder-[#B3BAC6]/40 focus:outline-none ${
                            errors.cardCvc
                              ? 'border-rose-500 focus:border-rose-400'
                              : 'border-white/15 focus:border-[#00A9FF]'
                          }`}
                        />
                        {errors.cardCvc && (
                          <p className="mt-1.5 text-xs text-rose-400">{errors.cardCvc}</p>
                        )}
                      </div>

                      <div className="sm:col-span-2">
                        <label
                          htmlFor="checkout-cardholder"
                          className="block text-xs font-semibold tracking-wider text-[#B3BAC6] uppercase"
                        >
                          Cardholder Name
                        </label>
                        <input
                          id="checkout-cardholder"
                          type="text"
                          value={cardholderName}
                          onChange={(e) => setCardholderName(e.target.value)}
                          placeholder="ELENA VOGEL"
                          className="mt-1.5 h-11 w-full rounded-lg border border-white/15 bg-[#111829] px-4 text-sm text-white placeholder-[#B3BAC6]/40 focus:border-[#00A9FF] focus:outline-none"
                        />
                      </div>
                    </div>
                  )}
                </div>

                {/* Klarna */}
                <label
                  className={`flex cursor-pointer items-center justify-between gap-4 rounded-xl border p-4 transition-colors ${
                    form.paymentMethod === 'klarna'
                      ? 'border-[#00A9FF] bg-[#00A9FF]/10'
                      : 'border-white/10 bg-[#0B0F1A]/60 hover:border-white/25'
                  }`}
                >
                  <span className="flex items-start gap-3">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="klarna"
                      checked={form.paymentMethod === 'klarna'}
                      onChange={() => updateField('paymentMethod', 'klarna')}
                      className="mt-1 h-4 w-4 accent-[#00A9FF]"
                    />
                    <span>
                      <span className="block font-display text-sm font-semibold text-white">
                        Klarna 4 Interest-Free Installments
                      </span>
                      <span className="mt-0.5 block text-xs text-[#B3BAC6]">
                        4 bi-weekly payments of {formatCurrency(totals.total / 4)} with zero fees.
                      </span>
                    </span>
                  </span>
                  <span className="shrink-0 rounded bg-white/10 px-2 py-0.5 font-mono text-[11px] font-bold text-white">
                    KLARNA
                  </span>
                </label>

                {/* SEPA Direct */}
                <label
                  className={`flex cursor-pointer items-center justify-between gap-4 rounded-xl border p-4 transition-colors ${
                    form.paymentMethod === 'sepa'
                      ? 'border-[#00A9FF] bg-[#00A9FF]/10'
                      : 'border-white/10 bg-[#0B0F1A]/60 hover:border-white/25'
                  }`}
                >
                  <span className="flex items-start gap-3">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="sepa"
                      checked={form.paymentMethod === 'sepa'}
                      onChange={() => updateField('paymentMethod', 'sepa')}
                      className="mt-1 h-4 w-4 accent-[#00A9FF]"
                    />
                    <span>
                      <span className="block font-display text-sm font-semibold text-white">
                        SEPA Instant Transfer (Europe)
                      </span>
                      <span className="mt-0.5 block text-xs text-[#B3BAC6]">
                        Direct bank settlement for European studios and corporate expense accounts.
                      </span>
                    </span>
                  </span>
                  <span className="shrink-0 rounded bg-white/10 px-2 py-0.5 font-mono text-[11px] font-bold text-white">
                    SEPA
                  </span>
                </label>
              </div>

              <label className="mt-5 flex cursor-pointer items-center gap-3 text-xs text-[#B3BAC6]">
                <input
                  type="checkbox"
                  checked={billingSameAsShipping}
                  onChange={(e) => setBillingSameAsShipping(e.target.checked)}
                  className="h-4 w-4 rounded border-white/20 bg-[#0B0F1A] accent-[#00A9FF]"
                />
                <span>Billing address matches delivery destination</span>
              </label>

              <button
                type="submit"
                className="mt-6 flex h-13 w-full items-center justify-center gap-2 rounded-xl bg-[#00A9FF] px-6 text-sm font-bold tracking-wide text-[#0B0F1A] transition-colors hover:bg-[#33BCFF]"
              >
                <Lock className="h-4 w-4" />
                <span>Authorize &amp; Complete Order — {formatCurrency(totals.total)}</span>
              </button>

              <p className="mt-3 text-center text-[11px] text-[#B3BAC6]/80">
                Simulated TSM Nexus checkout: no real payment is processed and no card details leave your browser.
              </p>
            </section>
          </form>

          {/* Right Column: Sticky Order Dispatch Rail */}
          <aside className="lg:sticky lg:top-28 lg:col-span-5">
            <div className="rounded-2xl border border-white/10 bg-[#111829] p-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <h2 className="font-display text-lg font-bold text-white">Order Summary</h2>
                <span className="rounded-md bg-white/10 px-2.5 py-1 font-mono text-xs font-semibold text-[#00A9FF] tabular-nums">
                  {totals.itemCount} {totals.itemCount === 1 ? 'ITEM' : 'ITEMS'}
                </span>
              </div>

              {/* Line Items */}
              <ul className="divide-y divide-white/10 py-2">
                {items.map((item) => {
                  const product = getProductById(item.productId);
                  if (!product) return null;
                  return (
                    <li
                      key={`${item.productId}-${item.finishId}`}
                      className="flex items-center gap-4 py-4"
                    >
                      <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg border border-white/10">
                        <ProductVisual product={product} surface="light" className="h-full w-full" />
                        <span className="absolute -top-1 -right-1 inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#00A9FF] px-1 font-mono text-[10px] font-bold text-[#0B0F1A]">
                          {item.quantity}
                        </span>
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-display text-sm font-semibold text-white">
                          {product.shortName}
                        </p>
                        <p className="text-xs text-[#B3BAC6]">
                          {item.finishName} · {product.sku}
                        </p>
                        {item.laserEngraving && (
                          <p className="mt-0.5 font-mono text-[11px] text-[#00A9FF]">
                            Laser Etch: {item.laserEngraving}
                          </p>
                        )}
                      </div>
                      <span className="shrink-0 font-mono text-sm font-semibold text-white tabular-nums">
                        {formatCurrency(product.price * item.quantity)}
                      </span>
                    </li>
                  );
                })}
              </ul>

              {/* Promo Code Form */}
              <form
                onSubmit={handleApplyPromo}
                className="border-t border-white/10 py-4"
              >
                <label
                  htmlFor="checkout-promo-code"
                  className="mb-2 flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[#B3BAC6] uppercase"
                >
                  <Tag className="h-3.5 w-3.5 text-[#00A9FF]" />
                  <span>Voucher or Studio Pass</span>
                </label>
                <div className="flex gap-2">
                  <input
                    id="checkout-promo-code"
                    type="text"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder="PRAXORIQ10 or BERLIN25"
                    className="h-10 flex-1 rounded-lg border border-white/15 bg-[#0B0F1A] px-3.5 font-mono text-xs text-white uppercase placeholder-[#B3BAC6]/40 focus:border-[#00A9FF] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="h-10 rounded-lg border border-white/15 bg-white/10 px-4 text-xs font-semibold text-white transition-colors hover:border-[#00A9FF] hover:text-[#00A9FF]"
                  >
                    Apply
                  </button>
                </div>
                {promoStatus && (
                  <p
                    className={`mt-2 text-xs ${
                      promoStatus.type === 'success' ? 'text-emerald-400' : 'text-rose-400'
                    }`}
                  >
                    {promoStatus.message}
                  </p>
                )}
              </form>

              {/* Totals Breakdown */}
              <div className="space-y-2.5 border-t border-white/10 pt-4 text-sm">
                <div className="flex justify-between text-[#B3BAC6]">
                  <span>Cart Subtotal</span>
                  <span className="font-mono tabular-nums text-white">
                    {formatCurrency(totals.subtotal)}
                  </span>
                </div>

                {totals.discount > 0 && totals.appliedPromo && (
                  <div className="flex justify-between text-emerald-400">
                    <span>Promo ({totals.appliedPromo.code})</span>
                    <span className="font-mono tabular-nums">
                      -{formatCurrency(totals.discount)}
                    </span>
                  </div>
                )}

                <div className="flex justify-between text-[#B3BAC6]">
                  <span>
                    {shippingMethod === 'critical'
                      ? 'Next-Flight Expedited Courier'
                      : 'Priority Global Express'}
                  </span>
                  <span className="font-mono tabular-nums text-[#00A9FF]">
                    {totals.shipping === 0 ? 'COMPLIMENTARY' : formatCurrency(totals.shipping)}
                  </span>
                </div>

                <div className="flex justify-between text-[#B3BAC6]">
                  <span>Estimated Duties &amp; Tax (8%)</span>
                  <span className="font-mono tabular-nums text-white">
                    {formatCurrency(totals.tax)}
                  </span>
                </div>

                <div className="flex items-baseline justify-between border-t border-white/10 pt-3">
                  <div>
                    <p className="font-display text-sm font-bold text-white uppercase">
                      Total Investment
                    </p>
                    <p className="text-[11px] text-[#B3BAC6]">USD · Tax &amp; duties included</p>
                  </div>
                  <span
                    data-testid="checkout-total"
                    className="font-display text-2xl font-bold text-[#00A9FF] tabular-nums"
                  >
                    {formatCurrency(totals.total)}
                  </span>
                </div>
              </div>

              {/* Assurance Pillars */}
              <div className="mt-6 space-y-3 rounded-xl border border-white/10 bg-[#0B0F1A] p-4 text-xs text-[#B3BAC6]">
                <div className="flex items-start gap-2.5">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#00A9FF]" />
                  <div>
                    <p className="font-semibold text-white">3-Year Titanium Shield Warranty</p>
                    <p>Rapid mechanical and acoustic driver replacement across EU &amp; US.</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Globe className="mt-0.5 h-4 w-4 shrink-0 text-[#00A9FF]" />
                  <div>
                    <p className="font-semibold text-white">100% Carbon-Neutral Logistics</p>
                    <p>Consolidated Berlin and East Coast fulfillment with recycled packaging.</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#00A9FF]" />
                  <div>
                    <p className="font-semibold text-white">30-Day Real-Workspace Trial</p>
                    <p>Test your setup at your desk or in transit with prepaid returns.</p>
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};
