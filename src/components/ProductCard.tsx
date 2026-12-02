import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { formatINR } from '../data/products';
import ProductVisual from './ProductVisual';

interface ColorVariant {
  name: string;
  hex: string;
  front?: string;
  back?: string;
}

interface ProductCardProps {
  product: {
    id: string;
    name: string;
    category: string;
    price: number;
    compareAtPrice: number | null;
    sizes: string[];
    colors: ColorVariant[];
    images: string[];
  };
  highlightDiscountGold?: boolean;
  selectedSize?: string;
}

export default function ProductCard({
  product,
  highlightDiscountGold = true,
  selectedSize = '',
}: ProductCardProps) {
  const { addToCart } = useCart();
  const [hovered, setHovered] = useState(false);
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);

  const hasDiscount =
    typeof product.compareAtPrice === 'number' &&
    product.compareAtPrice > product.price;

  const activeColor = product.colors[selectedColorIdx] || product.colors[0];
  const primaryImage =
    selectedColorIdx === 0
      ? product.images[0]
      : activeColor?.front || product.images[0];
  const backImage =
    selectedColorIdx === 0
      ? product.images[1] || activeColor?.back || primaryImage
      : activeColor?.back || primaryImage;

  const resolvedSize =
    selectedSize && product.sizes.includes(selectedSize)
      ? selectedSize
      : product.sizes[1] || product.sizes[0] || 'M';

  const productHref = selectedSize
    ? `/product/${product.id}?size=${encodeURIComponent(resolvedSize)}`
    : `/product/${product.id}`;

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(
      {
        ...product,
        images: [primaryImage, backImage],
      },
      {
        size: resolvedSize,
        color: activeColor?.name,
        quantity: 1,
      }
    );
  };

  return (
    <article
      className="group flex flex-col bg-white border border-[#E5E5E5] transition-transform duration-200 hover:-translate-y-0.5"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <Link
        to={productHref}
        className="relative aspect-[5/4] w-full overflow-hidden bg-[#F2EFE8] block"
      >
        <div
          className={`w-full h-full transition-opacity duration-300 ${
            hovered && backImage !== primaryImage ? 'opacity-0' : 'opacity-100'
          }`}
        >
          <ProductVisual
            src={primaryImage}
            alt={`${product.name} - ${activeColor?.name || ''}`}
            category={product.category}
            title={product.name}
          />
        </div>

        {backImage !== primaryImage && (
          <div
            className={`absolute inset-0 transition-opacity duration-300 ${
              hovered ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <ProductVisual
              src={backImage}
              alt={`${product.name} alternate view`}
              category={product.category}
              title={product.name}
            />
          </div>
        )}

        {/* Quick Add Button */}
        <button
          type="button"
          onClick={handleQuickAdd}
          className="absolute inset-x-3 bottom-3 py-2.5 bg-[#0A0A0A]/90 hover:bg-[#D4AF37] text-white hover:text-[#0A0A0A] text-[11px] font-semibold uppercase tracking-[0.14em] transition-all duration-200 opacity-100 md:opacity-0 md:group-hover:opacity-100 cursor-pointer"
        >
          {selectedSize ? `QUICK ADD · ${resolvedSize}` : 'QUICK ADD'}
        </button>
      </Link>

      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-2">
            <p className="text-[11px] uppercase tracking-[0.12em] text-[#2C2C2C]/70">
              {product.category} · {selectedSize ? `Size ${resolvedSize}` : 'Front & Back'}
            </p>
            <div className="flex items-center gap-1.5">
              {product.colors.slice(0, 3).map((col, idx) => {
                const isSelected = idx === selectedColorIdx;
                return (
                  <button
                    key={col.name}
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      setSelectedColorIdx(idx);
                    }}
                    title={col.name}
                    aria-label={`Select ${col.name} color`}
                    className={`w-3.5 h-3.5 rounded-full border transition-transform cursor-pointer ${
                      isSelected
                        ? 'ring-1 ring-[#D4AF37] ring-offset-1 border-[#0A0A0A] scale-110'
                        : 'border-black/25 hover:scale-110'
                    }`}
                    style={{ backgroundColor: col.hex }}
                  />
                );
              })}
            </div>
          </div>

          <Link to={productHref} className="block mt-1.5">
            <h3 className="font-serif text-base font-semibold text-[#0A0A0A] group-hover:text-[#B8952F] transition-colors leading-snug line-clamp-2">
              {product.name}
            </h3>
          </Link>
        </div>

        <div className="mt-3 flex items-center justify-between gap-2 tabular-nums">
          <div className="flex items-baseline gap-2.5">
            <span
              className={`text-[15px] font-medium ${
                hasDiscount && highlightDiscountGold ? 'text-[#B8952F]' : 'text-[#0A0A0A]'
              }`}
            >
              {formatINR(product.price)}
            </span>
            {hasDiscount && product.compareAtPrice && (
              <span className="text-xs text-[#2C2C2C]/55 line-through">
                {formatINR(product.compareAtPrice)}
              </span>
            )}
          </div>
          <span className="text-[10px] uppercase tracking-[0.08em] text-[#2C2C2C]/65">
            {product.sizes.join(' · ')}
          </span>
        </div>
      </div>
    </article>
  );
}
