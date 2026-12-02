import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, X } from 'lucide-react';
import { PRODUCTS, formatINR } from '../data/products';
import ProductCard from '../components/ProductCard';

const CATEGORIES = ['All', 'Obsidian', 'Alabaster', 'Sandstone', 'Olive'];
const SIZES = ['S', 'M', 'L', 'XL'];
const SIZE_LABELS: Record<string, string> = {
  S: 'Small (S)',
  M: 'Medium (M)',
  L: 'Large (L)',
  XL: 'Extra Large (XL)',
};
const MAX_PRICE_LIMIT = 1200;

export default function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  const initialCategory = searchParams.get('category') || 'All';
  const initialSize = searchParams.get('size') || '';
  const initialFilter = searchParams.get('filter') || '';
  const initialQuery = searchParams.get('q') || '';

  const [selectedCategory, setSelectedCategory] = useState(
    CATEGORIES.includes(initialCategory) ? initialCategory : 'All'
  );
  const [selectedSize, setSelectedSize] = useState<string>(
    SIZES.includes(initialSize) ? initialSize : ''
  );
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [maxPrice, setMaxPrice] = useState<number>(MAX_PRICE_LIMIT);
  const [sortBy, setSortBy] = useState<'newest' | 'price-asc' | 'price-desc'>('newest');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  useEffect(() => {
    const paramCat = searchParams.get('category') || 'All';
    const paramSize = searchParams.get('size') || '';
    setSelectedCategory(CATEGORIES.includes(paramCat) ? paramCat : 'All');
    setSelectedSize(SIZES.includes(paramSize) ? paramSize : '');
  }, [searchParams]);

  // Unique color palette derived from products
  const allColors = useMemo(() => {
    const map = new Map<string, string>();
    PRODUCTS.forEach((p) => {
      p.colors.forEach((c) => {
        if (!map.has(c.name)) {
          map.set(c.name, c.hex);
        }
      });
    });
    return Array.from(map.entries()).map(([name, hex]) => ({ name, hex }));
  }, []);

  const handleSizeChange = (size: string) => {
    const nextSize = selectedSize === size ? '' : size;
    setSelectedSize(nextSize);
    const next = new URLSearchParams(searchParams);
    if (!nextSize) {
      next.delete('size');
    } else {
      next.set('size', nextSize);
    }
    setSearchParams(next, { replace: true });
  };

  const handleCategoryChange = (cat: string) => {
    setSelectedCategory(cat);
    const next = new URLSearchParams(searchParams);
    if (cat === 'All') {
      next.delete('category');
    } else {
      next.set('category', cat);
    }
    setSearchParams(next, { replace: true });
  };

  const clearAllFilters = () => {
    setSelectedCategory('All');
    setSelectedSize('');
    setSelectedColor('');
    setMaxPrice(MAX_PRICE_LIMIT);
    setSortBy('newest');
    setSearchParams({}, { replace: true });
  };

  const filteredProducts = useMemo(() => {
    let list = [...PRODUCTS];

    if (initialFilter === 'new') {
      list = list.filter((p) => p.isNewArrival);
    }

    if (initialQuery.trim()) {
      const q = initialQuery.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.fabric.toLowerCase().includes(q)
      );
    }

    if (selectedCategory !== 'All') {
      list = list.filter((p) => p.category === selectedCategory);
    }

    if (selectedSize) {
      list = list.filter((p) => p.sizes.includes(selectedSize));
    }

    if (selectedColor) {
      list = list.filter((p) =>
        p.colors.some((c) => c.name === selectedColor)
      );
    }

    list = list.filter((p) => p.price <= maxPrice);

    if (sortBy === 'price-asc') {
      list.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      list.sort((a, b) => b.price - a.price);
    } else {
      list.sort((a, b) => Number(b.isNewArrival) - Number(a.isNewArrival));
    }

    return list;
  }, [
    initialFilter,
    initialQuery,
    selectedCategory,
    selectedSize,
    selectedColor,
    maxPrice,
    sortBy,
  ]);

  const filterSidebarContent = (
    <div className="space-y-8">
      {/* Category */}
      <div>
        <h3 className="font-serif text-sm font-semibold uppercase tracking-[1px] text-[#0A0A0A] pb-3 border-b border-[#E5E5E5]">
          Category
        </h3>
        <ul className="mt-3 space-y-2">
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <li key={cat}>
                <button
                  type="button"
                  onClick={() => handleCategoryChange(cat)}
                  className={`w-full text-left py-1 text-sm transition-colors cursor-pointer flex items-center justify-between ${
                    active
                      ? 'text-[#B8952F] font-semibold'
                      : 'text-[#2C2C2C] hover:text-[#0A0A0A]'
                  }`}
                >
                  <span>{cat}</span>
                  {active && <span className="w-1.5 h-1.5 bg-[#D4AF37]" />}
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Size */}
      <div>
        <h3 className="font-serif text-sm font-semibold uppercase tracking-[1px] text-[#0A0A0A] pb-3 border-b border-[#E5E5E5]">
          Size
        </h3>
        <div className="mt-4 grid grid-cols-4 gap-2">
          {SIZES.map((sz) => {
            const active = selectedSize === sz;
            return (
              <button
                key={sz}
                type="button"
                onClick={() => handleSizeChange(sz)}
                aria-pressed={active}
                className={`py-2 text-xs font-medium border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#0A0A0A] text-[#D4AF37] border-[#0A0A0A]'
                    : 'bg-white text-[#2C2C2C] border-[#E5E5E5] hover:border-[#0A0A0A]'
                }`}
              >
                {sz}
              </button>
            );
          })}
        </div>
        {selectedSize && (
          <p className="mt-2.5 text-xs text-[#2C2C2C]">
            Selected: <span className="font-medium text-[#0A0A0A]">{SIZE_LABELS[selectedSize] || selectedSize}</span>
          </p>
        )}
      </div>

      {/* Color */}
      <div>
        <h3 className="font-serif text-sm font-semibold uppercase tracking-[1px] text-[#0A0A0A] pb-3 border-b border-[#E5E5E5]">
          Color
        </h3>
        <div className="mt-4 flex flex-wrap gap-2.5">
          {allColors.map((col) => {
            const active = selectedColor === col.name;
            return (
              <button
                key={col.name}
                type="button"
                title={col.name}
                aria-label={`Filter by ${col.name}`}
                onClick={() =>
                  setSelectedColor((prev) => (prev === col.name ? '' : col.name))
                }
                className={`w-7 h-7 border transition-transform cursor-pointer ${
                  active
                    ? 'ring-2 ring-[#D4AF37] ring-offset-2 ring-offset-[#F9F9F6] scale-105 border-[#0A0A0A]'
                    : 'border-[#E5E5E5] hover:scale-105'
                }`}
                style={{ backgroundColor: col.hex }}
              />
            );
          })}
        </div>
        {selectedColor && (
          <p className="mt-2.5 text-xs text-[#2C2C2C]">
            Selected: <span className="font-medium text-[#0A0A0A]">{selectedColor}</span>
          </p>
        )}
      </div>

      {/* Price Range Slider */}
      <div>
        <div className="flex items-center justify-between pb-3 border-b border-[#E5E5E5]">
          <h3 className="font-serif text-sm font-semibold uppercase tracking-[1px] text-[#0A0A0A]">
            Price Range
          </h3>
          <span className="text-xs font-medium tabular-nums text-[#B8952F]">
            Up to {formatINR(maxPrice)}
          </span>
        </div>
        <div className="mt-5">
          <input
            type="range"
            min={700}
            max={MAX_PRICE_LIMIT}
            step={50}
            value={maxPrice}
            onChange={(e) => setMaxPrice(Number(e.target.value))}
            aria-label="Maximum price filter"
            className="w-full aura-slider"
          />
          <div className="flex justify-between text-[11px] text-[#2C2C2C]/70 tabular-nums mt-2">
            <span>₹700</span>
            <span>₹1,200</span>
          </div>
        </div>
      </div>

      {/* Reset Filters */}
      <button
        type="button"
        onClick={clearAllFilters}
        className="w-full py-2.5 border border-[#0A0A0A] text-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-white text-xs font-medium uppercase tracking-[0.12em] transition-colors cursor-pointer"
      >
        Reset All Filters
      </button>
    </div>
  );

  return (
    <div className="bg-[#F9F9F6] min-h-screen">
      {/* Page Title Header */}
      <div className="bg-white border-b border-[#E5E5E5]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-10 sm:py-12">
          <p className="text-xs uppercase tracking-[0.18em] text-[#B8952F] font-medium">
            AURA IMPORTS Catalog
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold uppercase tracking-[1px] text-[#0A0A0A] mt-1">
            {initialFilter === 'new'
              ? 'New Arrivals'
              : selectedCategory === 'All'
              ? 'The Collection'
              : selectedCategory}
          </h1>
          {initialQuery && (
            <p className="mt-2 text-sm text-[#2C2C2C]">
              Search results for “<span className="font-medium text-[#0A0A0A]">{initialQuery}</span>”
            </p>
          )}
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-8 lg:py-12">
        {/* Top Bar: Mobile Filter Button + Count + Sort */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-[#E5E5E5]">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(true)}
              className="lg:hidden inline-flex items-center gap-2 px-4 py-2.5 bg-white border border-[#E5E5E5] text-xs font-medium uppercase tracking-[0.1em] text-[#0A0A0A] hover:border-[#0A0A0A] cursor-pointer"
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span>Filters</span>
            </button>

            <p className="text-xs sm:text-sm text-[#2C2C2C] tabular-nums">
              Showing <span className="font-semibold text-[#0A0A0A]">{filteredProducts.length}</span>{' '}
              {filteredProducts.length === 1 ? 'piece' : 'pieces'}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <label
              htmlFor="sort-select"
              className="text-xs uppercase tracking-[0.1em] text-[#2C2C2C]/80 hidden sm:inline"
            >
              Sort by
            </label>
            <select
              id="sort-select"
              value={sortBy}
              onChange={(e) =>
                setSortBy(e.target.value as 'newest' | 'price-asc' | 'price-desc')
              }
              className="bg-white border border-[#E5E5E5] px-3.5 py-2 text-xs sm:text-sm text-[#0A0A0A] focus:outline-none focus:border-[#D4AF37] cursor-pointer"
            >
              <option value="newest">Newest</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Desktop Left Sidebar */}
          <aside className="hidden lg:block lg:col-span-3">
            <div className="sticky top-24">{filterSidebarContent}</div>
          </aside>

          {/* Main Product Grid */}
          <main className="lg:col-span-9">
            {filteredProducts.length === 0 ? (
              <div className="bg-white border border-[#E5E5E5] p-12 text-center">
                <h2 className="font-serif text-2xl font-semibold text-[#0A0A0A]">
                  No pieces match your current filters
                </h2>
                <p className="text-sm text-[#2C2C2C] mt-2 max-w-md mx-auto">
                  Adjust your selected category, size, color, or price ceiling to explore our full seasonal collection.
                </p>
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="mt-6 px-6 py-3 bg-[#D4AF37] hover:bg-[#B8952F] text-[#0A0A0A] text-xs font-semibold uppercase tracking-[0.12em] transition-colors cursor-pointer"
                >
                  Clear Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-7">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    highlightDiscountGold={true}
                    selectedSize={selectedSize}
                  />
                ))}
              </div>
            )}
          </main>
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/55"
            onClick={() => setMobileFiltersOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-80 max-w-[85vw] bg-[#F9F9F6] h-full flex flex-col border-r border-[#E5E5E5]">
            <div className="px-6 py-4 bg-[#0A0A0A] text-white flex items-center justify-between">
              <h2 className="font-serif text-base font-semibold uppercase tracking-[1px] text-[#D4AF37]">
                Filter Collection
              </h2>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="p-1 text-white/80 hover:text-[#D4AF37] cursor-pointer"
                aria-label="Close filters"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-6">{filterSidebarContent}</div>
            <div className="p-4 bg-white border-t border-[#E5E5E5]">
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="w-full py-3 bg-[#D4AF37] hover:bg-[#B8952F] text-[#0A0A0A] text-xs font-semibold uppercase tracking-[0.12em] cursor-pointer"
              >
                Show {filteredProducts.length} Pieces
              </button>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
