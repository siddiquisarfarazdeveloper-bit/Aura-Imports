import React, { useState, useEffect } from 'react';
import { useParams, useSearchParams, Link } from 'react-router-dom';
import { ChevronDown, Plus, Minus, X, ArrowLeft } from 'lucide-react';
import { PRODUCTS, formatINR } from '../data/products';
import { useCart } from '../context/CartContext';
import ProductVisual from '../components/ProductVisual';

const ALL_SIZES = ['S', 'M', 'L', 'XL'];
const SIZE_NAME_MAP: Record<string, string> = {
  S: 'Small (S)',
  M: 'Medium (M)',
  L: 'Large (L)',
  XL: 'Extra Large (XL)',
};

const SIZE_CHART = [
  { size: 'S', chest: '38"', waist: '31"', length: '28.5"' },
  { size: 'M', chest: '40"', waist: '33"', length: '29.5"' },
  { size: 'L', chest: '42"', waist: '35"', length: '30.5"' },
  { size: 'XL', chest: '44"', waist: '37"', length: '31.5"' },
];

export default function ProductDetailPage() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const paramSize = searchParams.get('size') || '';
  const { addToCart } = useCart();

  const product = PRODUCTS.find((p) => p.id === id);

  const [activeView, setActiveView] = useState<'front' | 'back'>('front');
  const [selectedSize, setSelectedSize] = useState('M');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [openAccordion, setOpenAccordion] = useState<'fabric' | 'care' | 'delivery' | null>(
    'fabric'
  );

  useEffect(() => {
    if (product) {
      // If product's primary image is a back view (like Alpine Mountain Back-Graphic), start on back or show both clearly
      setActiveView(product.images[0]?.includes('image_0003ec56') || product.images[0]?.includes('tee_07') || product.images[0]?.includes('tee_19') ? 'back' : 'front');
      const initialSize =
        paramSize && product.sizes.includes(paramSize)
          ? paramSize
          : product.sizes[1] || product.sizes[0] || 'M';
      setSelectedSize(initialSize);
      setSelectedColor(product.colors[0]?.name || '');
      setQuantity(1);
      window.scrollTo(0, 0);
    }
  }, [id, paramSize, product]);

  if (!product) {
    return (
      <div className="bg-[#F9F9F6] min-h-[70vh] flex flex-col items-center justify-center px-4 text-center">
        <h1 className="font-serif text-3xl font-bold text-[#0A0A0A]">Piece Not Found</h1>
        <p className="text-sm text-[#2C2C2C] mt-2">
          The requested garment is no longer available in this seasonal archive.
        </p>
        <Link
          to="/shop"
          className="mt-6 px-6 py-3 bg-[#D4AF37] hover:bg-[#B8952F] text-[#0A0A0A] text-xs font-semibold uppercase tracking-[0.12em]"
        >
          Return to Collection
        </Link>
      </div>
    );
  }

  const activeColorObj =
    product.colors.find((c) => c.name === selectedColor) || product.colors[0];

  const frontImage = activeColorObj?.front || product.images[0];
  const backImage = activeColorObj?.back || product.images[1] || product.images[0];
  const currentDisplayedImage = activeView === 'front' ? frontImage : backImage;

  const hasDiscount =
    typeof product.compareAtPrice === 'number' &&
    product.compareAtPrice > product.price;

  const handleAddToCart = () => {
    addToCart(
      {
        ...product,
        images: [currentDisplayedImage],
      },
      {
        size: selectedSize,
        color: activeColorObj?.name || selectedColor,
        quantity,
      }
    );
  };

  const toggleAccordion = (section: 'fabric' | 'care' | 'delivery') => {
    setOpenAccordion((prev) => (prev === section ? null : section));
  };

  return (
    <div className="bg-[#F9F9F6] py-8 sm:py-12 lg:py-16">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.12em] text-[#2C2C2C] hover:text-[#B8952F] transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Shop</span>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Front & Back Image Gallery */}
          <div className="lg:col-span-7 space-y-4">
            <div className="relative aspect-[5/4] w-full bg-white border border-[#E5E5E5] overflow-hidden">
              <ProductVisual
                src={currentDisplayedImage}
                alt={`${product.name} - ${activeColorObj?.name} (${activeView} view)`}
                category={product.category}
                title={product.name}
              />

              {/* Front / Back View Switcher */}
              <div className="absolute bottom-4 left-4 z-20 inline-flex bg-[#0A0A0A]/90 border border-white/15 p-1">
                <button
                  type="button"
                  onClick={() => setActiveView('front')}
                  className={`px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors cursor-pointer ${
                    activeView === 'front'
                      ? 'bg-[#D4AF37] text-[#0A0A0A]'
                      : 'text-white/80 hover:text-white'
                  }`}
                >
                  Front
                </button>
                <button
                  type="button"
                  onClick={() => setActiveView('back')}
                  className={`px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors cursor-pointer ${
                    activeView === 'back'
                      ? 'bg-[#D4AF37] text-[#0A0A0A]'
                      : 'text-white/80 hover:text-white'
                  }`}
                >
                  Back
                </button>
              </div>
            </div>

            {/* Front & Back Thumbnails */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
              <button
                type="button"
                onClick={() => setActiveView('front')}
                className={`relative aspect-[5/4] overflow-hidden bg-white border transition-colors cursor-pointer ${
                  activeView === 'front'
                    ? 'border-[#D4AF37] ring-1 ring-[#D4AF37]'
                    : 'border-[#E5E5E5] hover:border-[#0A0A0A]'
                }`}
                aria-label={`Front view of ${product.name}`}
              >
                <ProductVisual
                  src={frontImage}
                  alt={`${product.name} Front view`}
                  category={product.category}
                  title="Front"
                />
                <span className="absolute bottom-1.5 left-1.5 px-2 py-0.5 bg-black/75 text-white text-[10px] uppercase tracking-[0.1em]">
                  Front
                </span>
              </button>

              <button
                type="button"
                onClick={() => setActiveView('back')}
                className={`relative aspect-[5/4] overflow-hidden bg-white border transition-colors cursor-pointer ${
                  activeView === 'back'
                    ? 'border-[#D4AF37] ring-1 ring-[#D4AF37]'
                    : 'border-[#E5E5E5] hover:border-[#0A0A0A]'
                }`}
                aria-label={`Back view of ${product.name}`}
              >
                <ProductVisual
                  src={backImage}
                  alt={`${product.name} Back view`}
                  category={product.category}
                  title="Back"
                />
                <span className="absolute bottom-1.5 left-1.5 px-2 py-0.5 bg-black/75 text-white text-[10px] uppercase tracking-[0.1em]">
                  Back
                </span>
              </button>
            </div>
          </div>

          {/* Right Column: Purchase Module */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 bg-white border border-[#E5E5E5] p-6 sm:p-8">
            <p className="text-xs uppercase tracking-[0.16em] text-[#B8952F] font-medium">
              {product.category} Edition
            </p>
            <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#0A0A0A] mt-2 leading-snug">
              {product.name}
            </h1>

            <div className="mt-4 flex items-baseline gap-3 tabular-nums">
              <span className="text-2xl font-semibold text-[#D4AF37]">
                {formatINR(product.price)}
              </span>
              {hasDiscount && product.compareAtPrice && (
                <span className="text-sm text-[#2C2C2C]/55 line-through">
                  {formatINR(product.compareAtPrice)}
                </span>
              )}
              <span className="text-xs text-[#2C2C2C]/70">Incl. of all taxes</span>
            </div>

            <p className="mt-5 text-sm text-[#2C2C2C] leading-relaxed">
              {product.description}
            </p>

            {/* 3 Color Swatches */}
            <div className="mt-7 pt-6 border-t border-[#E5E5E5]">
              <div className="flex items-center justify-between text-xs uppercase tracking-[0.1em]">
                <span className="text-[#2C2C2C]">Color (3 Editions)</span>
                <span className="font-medium text-[#0A0A0A]">
                  {activeColorObj?.name}
                </span>
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-3">
                {product.colors.map((color) => {
                  const active = activeColorObj?.name === color.name;
                  return (
                    <button
                      key={color.name}
                      type="button"
                      onClick={() => setSelectedColor(color.name)}
                      title={color.name}
                      aria-label={`Select color ${color.name}`}
                      className={`flex items-center gap-2 px-3 py-1.5 border text-xs transition-colors cursor-pointer ${
                        active
                          ? 'border-[#D4AF37] bg-[#F9F9F6] text-[#0A0A0A] font-medium'
                          : 'border-[#E5E5E5] bg-white text-[#2C2C2C] hover:border-[#0A0A0A]'
                      }`}
                    >
                      <span
                        className="w-4 h-4 rounded-full border border-black/20 shrink-0"
                        style={{ backgroundColor: color.hex }}
                      />
                      <span>{color.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Size Selector + Size Guide */}
            <div className="mt-6">
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-[0.1em] text-[#2C2C2C]">
                  Size:{' '}
                  <span className="font-semibold text-[#0A0A0A]">
                    {SIZE_NAME_MAP[selectedSize] || selectedSize}
                  </span>
                </span>
                <button
                  type="button"
                  onClick={() => setSizeGuideOpen(true)}
                  className="text-xs uppercase tracking-[0.08em] text-[#B8952F] hover:text-[#0A0A0A] underline underline-offset-4 cursor-pointer"
                >
                  Size Guide
                </button>
              </div>
              <div className="mt-3 grid grid-cols-4 gap-2.5">
                {ALL_SIZES.map((size) => {
                  const available = product.sizes.includes(size);
                  const active = selectedSize === size && available;
                  return (
                    <button
                      key={size}
                      type="button"
                      disabled={!available}
                      onClick={() => available && setSelectedSize(size)}
                      title={available ? SIZE_NAME_MAP[size] : `${SIZE_NAME_MAP[size]} unavailable`}
                      className={`py-3 text-xs font-semibold uppercase tracking-[0.1em] border transition-colors ${
                        !available
                          ? 'bg-[#F9F9F6] text-[#2C2C2C]/35 border-[#E5E5E5] line-through cursor-not-allowed'
                          : active
                          ? 'bg-[#0A0A0A] text-[#D4AF37] border-[#0A0A0A] cursor-pointer'
                          : 'bg-[#F9F9F6] text-[#0A0A0A] border-[#E5E5E5] hover:border-[#0A0A0A] cursor-pointer'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity & Add to Cart */}
            <div className="mt-7 flex items-stretch gap-3">
              <div className="inline-flex items-center border border-[#E5E5E5] bg-[#F9F9F6]">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="w-11 h-12 flex items-center justify-center text-[#0A0A0A] hover:bg-white cursor-pointer"
                  aria-label="Decrease quantity"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-10 text-center text-sm font-medium tabular-nums text-[#0A0A0A]">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  className="w-11 h-12 flex items-center justify-center text-[#0A0A0A] hover:bg-white cursor-pointer"
                  aria-label="Increase quantity"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAddToCart}
                className="flex-1 py-3.5 px-6 bg-[#D4AF37] hover:bg-[#B8952F] text-[#0A0A0A] text-xs font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer"
              >
                ADD TO CART
              </button>
            </div>

            {/* Accordions */}
            <div className="mt-8 border-t border-[#E5E5E5] divide-y divide-[#E5E5E5]">
              {/* Fabric Details */}
              <div>
                <button
                  type="button"
                  onClick={() => toggleAccordion('fabric')}
                  className="w-full py-4 flex items-center justify-between text-left cursor-pointer"
                  aria-expanded={openAccordion === 'fabric'}
                >
                  <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#0A0A0A]">
                    Fabric Details
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#2C2C2C] transition-transform duration-200 ${
                      openAccordion === 'fabric' ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openAccordion === 'fabric' && (
                  <p className="pb-4 text-sm text-[#2C2C2C] leading-relaxed">
                    {product.fabric}
                  </p>
                )}
              </div>

              {/* Care Instructions */}
              <div>
                <button
                  type="button"
                  onClick={() => toggleAccordion('care')}
                  className="w-full py-4 flex items-center justify-between text-left cursor-pointer"
                  aria-expanded={openAccordion === 'care'}
                >
                  <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#0A0A0A]">
                    Care Instructions
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#2C2C2C] transition-transform duration-200 ${
                      openAccordion === 'care' ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openAccordion === 'care' && (
                  <p className="pb-4 text-sm text-[#2C2C2C] leading-relaxed">
                    {product.careInstructions}
                  </p>
                )}
              </div>

              {/* Delivery Info */}
              <div>
                <button
                  type="button"
                  onClick={() => toggleAccordion('delivery')}
                  className="w-full py-4 flex items-center justify-between text-left cursor-pointer"
                  aria-expanded={openAccordion === 'delivery'}
                >
                  <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#0A0A0A]">
                    Delivery Info
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#2C2C2C] transition-transform duration-200 ${
                      openAccordion === 'delivery' ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openAccordion === 'delivery' && (
                  <p className="pb-4 text-sm text-[#2C2C2C] leading-relaxed">
                    Dispatched within 2–3 business days in breathable archival garment covers. Free shipping across India on orders above ₹999 (Metro cities: 3–5 days; other PIN codes: 5–7 days).
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Size Guide Modal */}
      {sizeGuideOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4"
          onClick={() => setSizeGuideOpen(false)}
        >
          <div
            className="w-full max-w-lg bg-[#F9F9F6] border border-[#E5E5E5] p-6 sm:p-8 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSizeGuideOpen(false)}
              className="absolute top-5 right-5 p-1 text-[#2C2C2C] hover:text-[#0A0A0A] cursor-pointer"
              aria-label="Close size guide"
            >
              <X className="w-5 h-5" />
            </button>

            <p className="text-[11px] uppercase tracking-[0.16em] text-[#B8952F] font-medium">
              Atelier Measurements
            </p>
            <h2 className="font-serif text-2xl font-bold text-[#0A0A0A] mt-1">
              Size Guide
            </h2>
            <p className="text-xs text-[#2C2C2C] mt-1.5">
              Garment measurements are listed in inches. Select one size up for a relaxed layered silhouette.
            </p>

            <div className="mt-6 overflow-x-auto bg-white border border-[#E5E5E5]">
              <table className="w-full text-left border-collapse text-sm tabular-nums">
                <thead>
                  <tr className="bg-[#0A0A0A] text-[#D4AF37] text-xs uppercase tracking-[0.1em]">
                    <th className="py-3 px-4 font-semibold">Size</th>
                    <th className="py-3 px-4 font-semibold">Chest</th>
                    <th className="py-3 px-4 font-semibold">Waist</th>
                    <th className="py-3 px-4 font-semibold">Length</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5E5E5] text-[#2C2C2C]">
                  {SIZE_CHART.map((row) => (
                    <tr key={row.size} className="hover:bg-[#F9F9F6]">
                      <td className="py-3 px-4 font-semibold text-[#0A0A0A]">
                        {row.size}
                      </td>
                      <td className="py-3 px-4">{row.chest}</td>
                      <td className="py-3 px-4">{row.waist}</td>
                      <td className="py-3 px-4">{row.length}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
