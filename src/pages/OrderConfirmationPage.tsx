import React from 'react';
import {
  ArrowRight,
  CheckCircle2,
  MapPin,
  Package,
  Printer,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import { getProductById } from '../data/products';
import { formatCurrency } from '../utils/commerce';
import { ProductVisual } from '../components/ProductVisual';
import { AppRoute } from '../components/Navbar';
import { CompletedOrder } from './CheckoutPage';

interface OrderConfirmationPageProps {
  order: CompletedOrder | null;
  onNavigate: (route: AppRoute, param?: string) => void;
}

const DISPATCH_STAGES = [
  {
    step: '01',
    title: 'Order Confirmed',
    detail: 'Allocation logged and serial warranty bound',
    status: 'completed',
  },
  {
    step: '02',
    title: 'Berlin / US Hub Calibration',
    detail: 'Hardware QC inspection & laser etching queue',
    status: 'active',
  },
  {
    step: '03',
    title: 'Carbon-Neutral Express',
    detail: 'Direct air courier dispatch with live tracking',
    status: 'upcoming',
  },
  {
    step: '04',
    title: 'Workspace Delivery',
    detail: 'Signature delivery + 30-day studio trial begins',
    status: 'upcoming',
  },
];

export const OrderConfirmationPage: React.FC<OrderConfirmationPageProps> = ({
  order,
  onNavigate,
}) => {
  if (!order) {
    return (
      <section className="bg-[#0B0F1A] py-24 text-white">
        <div className="mx-auto max-w-xl px-4 text-center sm:px-6">
          <p className="text-xs font-semibold tracking-[0.18em] text-[#00A9FF] uppercase">
            Order Dispatch
          </p>
          <h1 className="mt-3 font-display text-3xl font-bold">No active order receipt found</h1>
          <p className="mt-3 text-sm leading-relaxed text-[#B3BAC6]">
            Complete a simulated checkout from your cart to generate an order allocation code and dispatch summary.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('shop')}
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-[#00A9FF] px-6 py-3 text-sm font-bold text-[#0B0F1A] transition-colors hover:bg-[#33BCFF]"
          >
            <span>Explore Hardware</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </section>
    );
  }

  const formattedDate = new Date(order.createdAt).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const etaWindow =
    order.shippingMethod === 'critical'
      ? 'Next Business Day by 10:30 AM'
      : '2–3 Business Days';

  return (
    <div className="bg-[#0B0F1A] pb-20 text-white">
      {/* Dark Flagship Confirmation Header */}
      <section className="border-b border-white/10 bg-[#0E1424] py-14">
        <div className="mx-auto max-w-[1120px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="inline-flex items-center gap-2 rounded-lg border border-emerald-400/30 bg-emerald-500/10 px-3 py-1.5 font-mono text-xs font-semibold text-emerald-300">
                <CheckCircle2 className="h-4 w-4" />
                DISPATCH ALLOCATION CONFIRMED
              </span>
              <h1 className="mt-4 font-display text-3xl font-bold tracking-tight sm:text-4xl">
                Thank you, {order.customer.firstName}. Your hardware is queued.
              </h1>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#B3BAC6]">
                A simulated confirmation summary for order{' '}
                <strong className="font-mono text-white">#{order.orderCode}</strong> has been prepared for{' '}
                <span className="text-white">{order.customer.email}</span>.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex h-11 items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 text-sm font-semibold text-white transition-colors hover:border-[#00A9FF] hover:text-[#00A9FF]"
              >
                <Printer className="h-4 w-4" />
                <span>Print Receipt</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('shop')}
                className="inline-flex h-11 items-center gap-2 rounded-xl bg-[#00A9FF] px-5 text-sm font-bold text-[#0B0F1A] transition-colors hover:bg-[#33BCFF]"
              >
                <span>Continue Exploring</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* 4-Stage Dispatch Timeline */}
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {DISPATCH_STAGES.map((stage) => (
              <div
                key={stage.step}
                className={`rounded-xl border p-4 ${
                  stage.status === 'completed'
                    ? 'border-emerald-400/40 bg-emerald-500/10'
                    : stage.status === 'active'
                      ? 'border-[#00A9FF]/50 bg-[#00A9FF]/10'
                      : 'border-white/10 bg-[#0B0F1A]'
                }`}
              >
                <div className="flex items-center justify-between font-mono text-xs">
                  <span
                    className={
                      stage.status === 'completed'
                        ? 'text-emerald-300'
                        : stage.status === 'active'
                          ? 'text-[#00A9FF]'
                          : 'text-[#B3BAC6]'
                    }
                  >
                    STAGE {stage.step}
                  </span>
                  <span className="uppercase text-[10px] text-[#B3BAC6]">{stage.status}</span>
                </div>
                <p className="mt-2 font-display text-sm font-semibold text-white">{stage.title}</p>
                <p className="mt-1 text-xs text-[#B3BAC6]">{stage.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Receipt Details */}
      <section className="mx-auto max-w-[1120px] px-4 pt-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left: Itemized Hardware List */}
          <div className="rounded-2xl border border-white/10 bg-[#111829] p-6 sm:p-8 lg:col-span-7">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-2.5">
                <Package className="h-5 w-5 text-[#00A9FF]" />
                <h2 className="font-display text-lg font-bold">Allocated Hardware</h2>
              </div>
              <span
                data-testid="order-confirmation-code"
                className="font-mono text-sm font-bold text-[#00A9FF]"
              >
                #{order.orderCode}
              </span>
            </div>

            <ul className="divide-y divide-white/10 py-2">
              {order.items.map((item) => {
                const product = getProductById(item.productId);
                if (!product) return null;
                return (
                  <li
                    key={`${item.productId}-${item.finishId}`}
                    className="flex items-center gap-4 py-4"
                  >
                    <div className="h-18 w-18 shrink-0 overflow-hidden rounded-lg border border-white/10">
                      <ProductVisual product={product} surface="light" className="h-full w-full" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-display text-sm font-semibold text-white">
                        {product.name}
                      </p>
                      <p className="mt-0.5 text-xs text-[#B3BAC6]">
                        Finish: {item.finishName} · Qty {item.quantity} · SKU {product.sku}
                      </p>
                      {item.laserEngraving && (
                        <p className="mt-1 font-mono text-[11px] text-[#00A9FF]">
                          Custom Laser Etch: {item.laserEngraving}
                        </p>
                      )}
                    </div>
                    <span className="shrink-0 font-mono text-sm font-bold text-white tabular-nums">
                      {formatCurrency(product.price * item.quantity)}
                    </span>
                  </li>
                );
              })}
            </ul>

            <div className="mt-4 space-y-2 border-t border-white/10 pt-5 text-sm">
              <div className="flex justify-between text-[#B3BAC6]">
                <span>Subtotal</span>
                <span className="font-mono tabular-nums text-white">
                  {formatCurrency(order.totals.subtotal)}
                </span>
              </div>
              {order.totals.discount > 0 && order.totals.appliedPromo && (
                <div className="flex justify-between text-emerald-400">
                  <span>Voucher ({order.totals.appliedPromo.code})</span>
                  <span className="font-mono tabular-nums">
                    -{formatCurrency(order.totals.discount)}
                  </span>
                </div>
              )}
              <div className="flex justify-between text-[#B3BAC6]">
                <span>Shipping</span>
                <span className="font-mono tabular-nums text-[#00A9FF]">
                  {order.totals.shipping === 0
                    ? 'Complimentary'
                    : formatCurrency(order.totals.shipping)}
                </span>
              </div>
              <div className="flex justify-between text-[#B3BAC6]">
                <span>Estimated Duties &amp; Tax</span>
                <span className="font-mono tabular-nums text-white">
                  {formatCurrency(order.totals.tax)}
                </span>
              </div>
              <div className="flex justify-between border-t border-white/10 pt-3 text-base font-bold text-white">
                <span>Total Paid (Simulated)</span>
                <span className="font-display text-xl text-[#00A9FF] tabular-nums">
                  {formatCurrency(order.totals.total)}
                </span>
              </div>
            </div>
          </div>

          {/* Right: Destination, Logistics & Care */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-white/10 bg-[#111829] p-6">
              <div className="flex items-center gap-2 text-sm font-semibold text-white">
                <MapPin className="h-4 w-4 text-[#00A9FF]" />
                <h2 className="font-display text-base font-bold">Delivery Destination</h2>
              </div>
              <address className="mt-4 space-y-1 text-sm not-italic text-[#B3BAC6]">
                <p className="font-semibold text-white">
                  {order.customer.firstName} {order.customer.lastName}
                </p>
                {order.customer.company && <p>{order.customer.company}</p>}
                <p>{order.customer.address}</p>
                <p>
                  {order.customer.city}
                  {order.customer.state ? `, ${order.customer.state}` : ''}{' '}
                  {order.customer.postalCode}
                </p>
                <p>{order.customer.country}</p>
                {order.customer.phone && <p className="pt-1 font-mono text-xs">{order.customer.phone}</p>}
              </address>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#111829] p-6">
              <div className="flex items-center gap-2 text-sm font-semibold text-white">
                <Truck className="h-4 w-4 text-[#00A9FF]" />
                <h2 className="font-display text-base font-bold">Courier &amp; Order Details</h2>
              </div>
              <dl className="mt-4 space-y-2.5 text-xs">
                <div className="flex justify-between">
                  <dt className="text-[#B3BAC6]">Order Date</dt>
                  <dd className="font-medium text-white">{formattedDate}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[#B3BAC6]">Service Level</dt>
                  <dd className="font-medium text-white">
                    {order.shippingMethod === 'critical'
                      ? 'Next-Flight Critical Expedited'
                      : 'Global Priority Express'}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[#B3BAC6]">Estimated Arrival</dt>
                  <dd className="font-mono font-semibold text-[#00A9FF]">{etaWindow}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[#B3BAC6]">Settlement Method</dt>
                  <dd className="font-mono uppercase text-white">{order.paymentMethod}</dd>
                </div>
              </dl>
            </div>

            <div className="rounded-2xl border border-[#00A9FF]/25 bg-[#111829] p-6">
              <div className="flex items-start gap-3">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#00A9FF]" />
                <div>
                  <h2 className="font-display text-base font-bold text-white">
                    Need manuals or firmware before arrival?
                  </h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#B3BAC6]">
                    Download quick-start schematics, check macOS/Windows compatibility, or reach our Berlin support desk.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => onNavigate('support')}
                      className="rounded-lg border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-white hover:border-[#00A9FF] hover:text-[#00A9FF]"
                    >
                      Support Centre
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate('compatibility')}
                      className="rounded-lg border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-white hover:border-[#00A9FF] hover:text-[#00A9FF]"
                    >
                      Compatibility Guide
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
