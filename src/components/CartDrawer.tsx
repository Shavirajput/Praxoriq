import React, { useEffect } from 'react';
import { X, Plus, Minus, Trash2, ShieldCheck, Truck, ArrowRight } from 'lucide-react';
import { getProductById } from '../data/products';
import {
  CartItem,
  calculateCartTotals,
  formatCurrency,
  FREE_EXPRESS_SHIPPING_THRESHOLD,
} from '../utils/commerce';
import { ProductVisual } from './ProductVisual';

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (productId: string, finishId: string, delta: number) => void;
  onRemoveItem: (productId: string, finishId: string) => void;
  onToggleEngraving: (productId: string, finishId: string) => void;
  onProceedToCheckout: () => void;
  onExploreShop: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  open,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onToggleEngraving,
  onProceedToCheckout,
  onExploreShop,
}) => {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const totals = calculateCartTotals(items);
  const shippingProgress = Math.min(100, (totals.subtotal / FREE_EXPRESS_SHIPPING_THRESHOLD) * 100);

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Cart"
    >
      <button
        type="button"
        aria-label="Close shopping cart"
        onClick={onClose}
        className="fixed inset-0 bg-[#0B0F1A]/75"
      />

      <div className="relative z-10 flex h-full w-full max-w-[460px] flex-col border-l border-white/10 bg-[#0E1424] text-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
          <div>
            <h2 className="font-display text-xl font-bold tracking-tight">
              Your Selection
              <span className="ml-2 font-mono text-sm font-medium text-[#00A9FF] tabular-nums">
                ({totals.itemCount})
              </span>
            </h2>
            <p className="mt-0.5 text-xs text-[#B3BAC6]">
              Complimentary 3-Year Titanium Shield on all hardware
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close cart drawer"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-[#B3BAC6] transition-colors hover:border-white/30 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="border-b border-white/10 bg-[#12192C] px-6 py-3.5">
          <div className="flex items-center justify-between text-xs">
            <span className="inline-flex items-center gap-1.5 font-medium text-white">
              <Truck className="h-3.5 w-3.5 text-[#00A9FF]" />
              {totals.freeShippingRemaining === 0 && totals.subtotal > 0
                ? 'Complimentary Global Express Unlocked'
                : `Add ${formatCurrency(totals.freeShippingRemaining)} for free express shipping`}
            </span>
            <span className="font-mono tabular-nums text-[#B3BAC6]">
              {Math.round(shippingProgress)}%
            </span>
          </div>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
            <div
              className="praxoriq-gradient h-full rounded-full transition-all duration-300"
              style={{ width: `${shippingProgress}%` }}
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <p className="font-display text-lg font-semibold text-white">Your cart is empty</p>
              <p className="mt-2 max-w-xs text-sm text-[#B3BAC6]">
                Explore wireless audio, ergonomic smart desk gear, and GaN power equipment built for modern work.
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onExploreShop();
                }}
                className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#00A9FF] px-5 py-2.5 text-sm font-semibold text-[#0B0F1A] hover:bg-[#33BCFF]"
              >
                <span>Browse Hardware</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <ul className="space-y-4">
              {items.map((item) => {
                const product = getProductById(item.productId);
                if (!product) return null;
                return (
                  <li
                    key={`${item.productId}-${item.finishId}`}
                    className="rounded-xl border border-white/10 bg-[#141C30] p-4"
                  >
                    <div className="flex gap-4">
                      <div className="h-20 w-20 shrink-0 overflow-hidden rounded-lg border border-white/10">
                        <ProductVisual product={product} surface="light" className="h-full w-full" />
                      </div>
                      <div className="flex flex-1 flex-col">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="text-[11px] font-medium text-[#00A9FF]">{product.category}</p>
                            <h3 className="font-display text-sm font-semibold text-white">
                              {product.shortName}
                            </h3>
                            <p className="text-xs text-[#B3BAC6]">{item.finishName}</p>
                          </div>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.productId, item.finishId)}
                            aria-label={`Remove ${product.shortName} from cart`}
                            className="rounded p-1 text-[#B3BAC6] transition-colors hover:text-rose-400"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>

                        <div className="mt-3 flex items-center justify-between">
                          <div className="inline-flex items-center rounded-lg border border-white/15 bg-[#0B0F1A]">
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(item.productId, item.finishId, -1)}
                              aria-label={`Decrease quantity of ${product.shortName}`}
                              className="inline-flex h-8 w-8 items-center justify-center text-[#B3BAC6] hover:text-white"
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span className="w-8 text-center font-mono text-xs font-semibold tabular-nums">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(item.productId, item.finishId, 1)}
                              aria-label={`Increase quantity of ${product.shortName}`}
                              className="inline-flex h-8 w-8 items-center justify-center text-[#B3BAC6] hover:text-white"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>

                          <span className="font-display text-sm font-bold tabular-nums text-white">
                            {formatCurrency(product.price * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-2.5 text-xs">
                      <span className="text-[#B3BAC6]">
                        {item.laserEngraving
                          ? `Laser Etch: ${item.laserEngraving}`
                          : 'Complimentary serial laser etching'}
                      </span>
                      <button
                        type="button"
                        onClick={() => onToggleEngraving(item.productId, item.finishId)}
                        className="font-medium text-[#00A9FF] hover:underline"
                      >
                        {item.laserEngraving ? 'Remove' : 'Add Free'}
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-white/10 bg-[#0B0F1A] px-6 py-5">
            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-[#B3BAC6]">
                <span>Subtotal</span>
                <span className="font-mono tabular-nums text-white">
                  {formatCurrency(totals.subtotal)}
                </span>
              </div>
              <div className="flex justify-between text-[#B3BAC6]">
                <span>Express Logistics</span>
                <span className="font-mono tabular-nums text-[#00A9FF]">
                  {totals.shipping === 0 ? 'Complimentary' : formatCurrency(totals.shipping)}
                </span>
              </div>
              <div className="flex justify-between border-t border-white/10 pt-2.5 text-base font-bold text-white">
                <span>Estimated Total</span>
                <span className="font-display tabular-nums">
                  {formatCurrency(totals.subtotal + totals.shipping)}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={onProceedToCheckout}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-[#00A9FF] px-5 py-3.5 text-sm font-bold text-[#0B0F1A] transition-colors hover:bg-[#33BCFF]"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="h-4 w-4" />
            </button>

            <p className="mt-3 flex items-center justify-center gap-1.5 text-[11px] text-[#B3BAC6]">
              <ShieldCheck className="h-3.5 w-3.5 text-[#00A9FF]" />
              <span>30-day workspace trial · Promo codes applied at checkout</span>
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
