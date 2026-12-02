import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import ProductCard from '../components/ProductCard';

const DEPT_TABS = ['All', 'Obsidian', 'Alabaster', 'Sandstone', 'Olive'];
const SIZE_TABS = ['S', 'M', 'L', 'XL'];

export default function NewArrivalsPage() {
  const [selectedDept, setSelectedDept] = useState('All');
  const [selectedSize, setSelectedSize] = useState('');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc'>('featured');

  const newArrivals = useMemo(() => {
    let list = PRODUCTS.filter((p) => p.isNewArrival);
    if (selectedDept !== 'All') {
      list = list.filter((p) => p.category === selectedDept);
    }
    if (selectedSize) {
      list = list.filter((p) => p.sizes.includes(selectedSize));
    }
    if (sortBy === 'price-asc') {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      list = [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [selectedDept, selectedSize, sortBy]);

  return (
    <div className="bg-[#F9F9F6] min-h-screen">
      {/* Editorial Page Banner */}
      <section className="bg-[#0A0A0A] text-white border-b border-white/10">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-14 sm:py-20 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.2em] text-[#D4AF37] font-medium">
              Seasonal Release
            </p>
            <h1 className="font-serif text-3xl sm:text-5xl font-bold uppercase tracking-[1px] text-white mt-2">
              New Arrivals
            </h1>
            <p className="mt-4 text-sm sm:text-base text-white/80 leading-relaxed">
              First-run luxury T-shirts from our Autumn/Winter capsule—cut in small batches from 260–280gsm combed Supima and Egyptian cotton.
            </p>
          </div>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-[#D4AF37] hover:text-white border-b border-[#D4AF37] pb-1 transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
          >
            <span>Browse Full Collection</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Filter Tabs & Sort Bar */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-8 lg:py-12">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-[#E5E5E5]">
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex flex-wrap items-center gap-2">
              {DEPT_TABS.map((dept) => {
                const active = selectedDept === dept;
                return (
                  <button
                    key={dept}
                    type="button"
                    onClick={() => setSelectedDept(dept)}
                    className={`px-4 py-2 text-xs font-medium uppercase tracking-[0.12em] border transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-[#0A0A0A] text-[#D4AF37] border-[#0A0A0A]'
                        : 'bg-white text-[#2C2C2C] border-[#E5E5E5] hover:border-[#0A0A0A]'
                    }`}
                  >
                    {dept}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-1.5 border-l border-[#E5E5E5] pl-4">
              <span className="text-[11px] uppercase tracking-[0.1em] text-[#2C2C2C]/70 mr-1">
                Size:
              </span>
              {SIZE_TABS.map((sz) => {
                const active = selectedSize === sz;
                return (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => setSelectedSize((prev) => (prev === sz ? '' : sz))}
                    className={`w-9 h-8 text-xs font-medium border transition-colors cursor-pointer ${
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
          </div>

          <div className="flex items-center gap-4">
            <span className="text-xs sm:text-sm text-[#2C2C2C] tabular-nums">
              <strong className="text-[#0A0A0A]">{newArrivals.length}</strong>{' '}
              {newArrivals.length === 1 ? 'piece' : 'pieces'}
            </span>
            <select
              value={sortBy}
              onChange={(e) =>
                setSortBy(e.target.value as 'featured' | 'price-asc' | 'price-desc')
              }
              aria-label="Sort new arrivals"
              className="bg-white border border-[#E5E5E5] px-3.5 py-2 text-xs sm:text-sm text-[#0A0A0A] focus:outline-none focus:border-[#D4AF37] cursor-pointer"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-7">
          {newArrivals.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              selectedSize={selectedSize}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
