import React, { useState } from 'react';
import { ShoppingBag, Check, ArrowUpRight, Box } from 'lucide-react';
import { Product } from '../data/products';
import { formatCurrency } from '../utils/commerce';
import { ProductVisual } from './ProductVisual';

interface ProductCardProps {
  product: Product;
  onOpenProduct: (productId: string) => void;
  onAddToCart: (product: Product, finishId: string) => void;
  theme?: 'light' | 'dark';
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onOpenProduct,
  onAddToCart,
  theme = 'light',
}) => {
  const [selectedFinish, setSelectedFinish] = useState(product.finishes[0]?.id ?? 'midnight');
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [justAdded, setJustAdded] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - y) * 7,
      ry: (x - 0.5) * 8,
    });
  };

  const handleMouseLeave = () => setTilt({ rx: 0, ry: 0 });

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToCart(product, selectedFinish);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1400);
  };

  const isLight = theme === 'light';

  return (
    <article
      className="card-3d-stage group h-full"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div
        className={`card-3d-surface flex h-full flex-col overflow-hidden rounded-2xl border transition-colors ${
          isLight
            ? 'border-slate-200 bg-white hover:border-[#00A9FF]/50 hover:shadow-[0_20px_45px_rgba(11,15,26,0.09)]'
            : 'border-white/10 bg-[#121827] hover:border-[#00A9FF]/50 hover:shadow-[0_20px_50px_rgba(0,169,255,0.12)]'
        }`}
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateZ(0)`,
        }}
      >
        <button
          type="button"
          onClick={() => onOpenProduct(product.id)}
          aria-label={`View ${product.name}`}
          className="relative aspect-square w-full overflow-hidden text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00A9FF]"
        >
          <ProductVisual product={product} surface={isLight ? 'light' : 'dark'} className="h-full w-full" />

          <div className="pointer-events-none absolute inset-x-4 top-3.5 flex items-center justify-between text-[11px] font-medium tracking-wide">
            <span className={isLight ? 'text-slate-600' : 'text-[#B3BAC6]'}>
              {product.highlightLabel || product.category}
            </span>
            {product.threeModel && (
              <span
                className={`inline-flex items-center gap-1 ${
                  isLight ? 'text-[#0077B6]' : 'text-[#00A9FF]'
                }`}
              >
                <Box className="h-3.5 w-3.5" />
                <span>3D</span>
              </span>
            )}
          </div>
        </button>

        <div className="flex flex-1 flex-col p-5">
          <div className="mb-3 flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              {product.finishes.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setSelectedFinish(f.id)}
                  aria-label={`${product.shortName} ${f.name} finish`}
                  aria-pressed={selectedFinish === f.id}
                  className={`h-4 w-4 rounded-full border transition-transform ${
                    selectedFinish === f.id
                      ? 'scale-110 border-[#00A9FF] ring-2 ring-[#00A9FF]/30'
                      : isLight
                        ? 'border-slate-300'
                        : 'border-white/25'
                  }`}
                  style={{ backgroundColor: f.hex }}
                />
              ))}
            </div>
            <span
              className={`truncate font-mono text-[11px] tabular-nums ${
                isLight ? 'text-slate-500' : 'text-[#B3BAC6]'
              }`}
            >
              {product.keyMetric}
            </span>
          </div>

          <button
            type="button"
            onClick={() => onOpenProduct(product.id)}
            className="text-left focus-visible:outline-none focus-visible:underline"
          >
            <h3
              className={`font-display text-lg font-semibold leading-snug transition-colors group-hover:text-[#00A9FF] ${
                isLight ? 'text-[#0B0F1A]' : 'text-white'
              }`}
            >
              {product.shortName}
            </h3>
          </button>

          <p
            className={`mt-1.5 line-clamp-2 text-sm leading-relaxed ${
              isLight ? 'text-slate-600' : 'text-[#B3BAC6]'
            }`}
          >
            {product.tagline}
          </p>

          <div
            className={`mt-auto flex items-center justify-between gap-3 border-t pt-4 mt-5 ${
              isLight ? 'border-slate-100' : 'border-white/10'
            }`}
          >
            <div>
              <div className="flex items-baseline gap-2">
                <span
                  className={`font-display text-lg font-bold tabular-nums ${
                    isLight ? 'text-[#0B0F1A]' : 'text-white'
                  }`}
                >
                  {formatCurrency(product.price)}
                </span>
                {product.compareAtPrice && (
                  <span className="text-xs text-slate-400 line-through tabular-nums">
                    {formatCurrency(product.compareAtPrice)}
                  </span>
                )}
              </div>
              <span
                className={`text-[11px] ${
                  product.inStock
                    ? isLight
                      ? 'text-emerald-700'
                      : 'text-emerald-400'
                    : isLight
                      ? 'text-amber-700'
                      : 'text-amber-400'
                }`}
              >
                {product.inStock ? 'In stock · Ships in 24h' : 'Pre-order · Next batch'}
              </span>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => onOpenProduct(product.id)}
                aria-label={`Inspect ${product.shortName}`}
                className={`inline-flex h-10 w-10 items-center justify-center rounded-lg border transition-colors ${
                  isLight
                    ? 'border-slate-200 text-slate-700 hover:border-[#0B0F1A] hover:text-[#0B0F1A]'
                    : 'border-white/15 text-[#B3BAC6] hover:border-white/40 hover:text-white'
                }`}
              >
                <ArrowUpRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={handleQuickAdd}
                aria-label={`Add ${product.shortName} to cart`}
                className={`inline-flex h-10 items-center gap-1.5 rounded-lg px-3.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  justAdded
                    ? 'bg-emerald-500 text-white'
                    : 'bg-[#00A9FF] text-[#0B0F1A] hover:bg-[#33BCFF]'
                }`}
              >
                {justAdded ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    <span>Added</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="h-3.5 w-3.5" />
                    <span>Add</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
};
