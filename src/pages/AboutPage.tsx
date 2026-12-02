import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import ProductVisual from '../components/ProductVisual';

export default function AboutPage() {
  return (
    <div className="bg-[#F9F9F6] min-h-screen">
      {/* Hero Banner */}
      <section className="bg-[#0A0A0A] text-white">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-16 sm:py-24">
          <p className="text-xs uppercase tracking-[0.2em] text-[#D4AF37] font-medium">
            The Maison
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold uppercase tracking-[1px] text-white mt-2 max-w-3xl text-balance">
            Crafted for Permanence, Not Seasons.
          </h1>
          <p className="mt-5 text-base sm:text-lg text-white/80 leading-relaxed max-w-2xl">
            AURA IMPORTS is dedicated to architectural luxury T-shirts—milled from heavyweight 260–280gsm Supima and long-staple combed cotton with enduring structure.
          </p>
        </div>
      </section>

      {/* Story Split */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-8 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-5 text-[15px] text-[#2C2C2C] leading-[1.8]">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold uppercase tracking-[1px] text-[#0A0A0A]">
              20 Signature Silhouettes in Pure Cotton
            </h2>
            <p>
              Founded in Mumbai, AURA IMPORTS set out to elevate the everyday T-shirt to an architectural wardrobe anchor. Each of our 20 signature designs is knit from compact-spun 260–280gsm cotton jersey that holds its collar structure wash after wash.
            </p>
            <p>
              From subtle gold chest crests and calligraphic script on deep Obsidian black to monochrome alpine back engravings on crisp Alabaster white, warm Sandstone ecru, and Earth Olive editions, every piece is inspected individually before dispatch.
            </p>

            <div className="pt-6 border-t border-[#E5E5E5] grid grid-cols-3 gap-6 tabular-nums">
              <div>
                <p className="font-serif text-2xl font-bold text-[#0A0A0A]">260–280gsm</p>
                <p className="text-xs uppercase tracking-[0.1em] text-[#2C2C2C]/75 mt-1">
                  Heavyweight Cotton
                </p>
              </div>
              <div>
                <p className="font-serif text-2xl font-bold text-[#0A0A0A]">7 Days</p>
                <p className="text-xs uppercase tracking-[0.1em] text-[#2C2C2C]/75 mt-1">
                  Easy Exchange
                </p>
              </div>
              <div>
                <p className="font-serif text-2xl font-bold text-[#0A0A0A]">Pan-India</p>
                <p className="text-xs uppercase tracking-[0.1em] text-[#2C2C2C]/75 mt-1">
                  Insured Courier
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <div className="aspect-[5/4] border border-[#E5E5E5] overflow-hidden bg-white">
              <ProductVisual
                src="/assets/tshirts/tee_07.jpg"
                alt="Obsidian Gold Spine-Stripe Back Tee"
                category="Obsidian"
                title="Spine Stripe Edition"
              />
            </div>
            <div className="aspect-[5/4] border border-[#E5E5E5] overflow-hidden bg-white mt-8">
              <ProductVisual
                src="/assets/tshirts/tee_10.jpg"
                alt="Desert Sand Sleeve-Crest Tee"
                category="Sandstone"
                title="Sandstone Edition"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Three Pillars */}
      <section className="bg-white border-y border-[#E5E5E5] py-16">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-6 border border-[#E5E5E5] bg-[#F9F9F6]">
            <p className="text-xs uppercase tracking-[0.16em] text-[#B8952F] font-medium">
              01. Fibre Integrity
            </p>
            <h3 className="font-serif text-xl font-semibold text-[#0A0A0A] mt-2">
              100% Combed Supima Cotton
            </h3>
            <p className="text-sm text-[#2C2C2C] mt-3 leading-relaxed">
              Long-staple yarns ensure zero pilling, breathable drape, and rich matte saturation across black, white, sandstone, and olive colourways.
            </p>
          </div>

          <div className="p-6 border border-[#E5E5E5] bg-[#F9F9F6]">
            <p className="text-xs uppercase tracking-[0.16em] text-[#B8952F] font-medium">
              02. Precision Finishing
            </p>
            <h3 className="font-serif text-xl font-semibold text-[#0A0A0A] mt-2">
              Double-Ribbed Necklines
            </h3>
            <p className="text-sm text-[#2C2C2C] mt-3 leading-relaxed">
              Reinforced collar binding, clean shoulder seams, and metallic gold or high-density prints built for crisp everyday wear.
            </p>
          </div>

          <div className="p-6 border border-[#E5E5E5] bg-[#F9F9F6]">
            <p className="text-xs uppercase tracking-[0.16em] text-[#B8952F] font-medium">
              03. Client Concierge
            </p>
            <h3 className="font-serif text-xl font-semibold text-[#0A0A0A] mt-2">
              Pan-India Dispatch
            </h3>
            <p className="text-sm text-[#2C2C2C] mt-3 leading-relaxed">
              Enjoy free shipping above ₹999, 7-day effortless exchanges, and direct concierge support Monday through Saturday.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Strip */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-8 py-14 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div>
          <h2 className="font-serif text-2xl font-bold text-[#0A0A0A]">
            Explore All 20 Signature T-Shirts
          </h2>
          <p className="text-sm text-[#2C2C2C] mt-1">
            Available in S, M, L, and XL with complimentary shipping above ₹999.
          </p>
        </div>
        <div className="flex items-center gap-4">
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#D4AF37] hover:bg-[#B8952F] text-[#0A0A0A] text-xs font-semibold uppercase tracking-[0.14em] transition-colors whitespace-nowrap"
          >
            <span>Shop Collection</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            to="/contact"
            className="px-6 py-3.5 border border-[#0A0A0A] text-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-white text-xs font-medium uppercase tracking-[0.14em] transition-colors whitespace-nowrap"
          >
            Contact Us
          </Link>
        </div>
      </section>
    </div>
  );
}
