import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { CATEGORY_TILES, PRODUCTS } from '../data/products';
import ProductCard from '../components/ProductCard';
import ProductVisual from '../components/ProductVisual';

const HERO_SLIDES = [
  {
    id: 'slide-obsidian',
    eyebrow: 'Heavyweight Supima Cotton · Edition 01',
    title: 'NEW SEASON. TIMELESS ESSENTIALS.',
    subtitle:
      'Discover all 20 signature AURA IMPORTS luxury T-shirts—precision-cut in 260–280gsm combed cotton across Obsidian, Alabaster, Sandstone, and Olive editions.',
    ctaLabel: 'SHOP NEW ARRIVALS',
    ctaTo: '/new-arrivals',
    image: '/assets/tshirts/tee_04.jpg',
    imageAlt: 'AURA IMPORTS Obsidian Gold Pocket-Logo Tee',
  },
  {
    id: 'slide-alabaster',
    eyebrow: 'Drop-Shoulder Heavy Jersey · 280gsm',
    title: 'ALABASTER. ARCHITECTURAL DRAPE.',
    subtitle:
      'Crisp organic alabaster tees anchored by bold centered AURA IMPORTS typography and bespoke monochrome back graphics.',
    ctaLabel: 'EXPLORE ALABASTER',
    ctaTo: '/shop?category=Alabaster',
    image: '/assets/tshirts/tee_02.jpg',
    imageAlt: 'AURA IMPORTS Alabaster Oversized Wordmark Tee',
  },
  {
    id: 'slide-olive',
    eyebrow: 'Earth-Toned Capsule · Gold Piping',
    title: 'OLIVE. METALLIC HORIZON TRIM.',
    subtitle:
      'Deep olive heavyweight cotton finished with subtle horizontal gold chest lines and tailored metallic cuff piping.',
    ctaLabel: 'EXPLORE OLIVE',
    ctaTo: '/shop?category=Olive',
    image: '/assets/tshirts/tee_06.jpg',
    imageAlt: 'AURA IMPORTS Olive Horizon Line Tee',
  },
  {
    id: 'slide-sandstone',
    eyebrow: 'Enzyme-Washed Finish · Soft Handfeel',
    title: 'SANDSTONE. QUIET REFINEMENT.',
    subtitle:
      'Warm sandstone and cream editions featuring sleeve-crest monograms and reinforced double-ribbed necklines.',
    ctaLabel: 'EXPLORE SANDSTONE',
    ctaTo: '/shop?category=Sandstone',
    image: '/assets/tshirts/tee_10.jpg',
    imageAlt: 'AURA IMPORTS Desert Sand Sleeve-Crest Tee',
  },
];

const slideVariants = {
  enter: (direction: number) => ({
    x: direction >= 0 ? '8%' : '-8%',
    opacity: 0,
  }),
  center: {
    x: '0%',
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction >= 0 ? '-8%' : '8%',
    opacity: 0,
  }),
};

export default function HomePage() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPaused, setIsPaused] = useState(false);

  const sliderTrackRef = useRef<HTMLDivElement | null>(null);

  const featuredTees = PRODUCTS.slice(0, 8);
  const current = HERO_SLIDES[activeSlide];

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setDirection(1);
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const goToSlide = (nextIndex: number) => {
    const wrapped = (nextIndex + HERO_SLIDES.length) % HERO_SLIDES.length;
    setDirection(wrapped >= activeSlide ? 1 : -1);
    setActiveSlide(wrapped);
  };

  const scrollLookbook = (dir: -1 | 1) => {
    const el = sliderTrackRef.current;
    if (!el) return;
    const step = Math.max(280, Math.floor(el.clientWidth * 0.78));
    el.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="bg-[#F9F9F6]">
        {/* 1. Smooth Editorial Hero Slider */}
        <section
          className="relative bg-[#0A0A0A] text-white overflow-hidden"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          aria-roledescription="carousel"
          aria-label="Featured T-Shirt Editions"
        >
          <div className="relative min-h-[520px] lg:min-h-[600px] max-w-[1440px] mx-auto">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={current.id}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  duration: 0.65,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="grid grid-cols-1 lg:grid-cols-12 items-center min-h-[520px] lg:min-h-[600px]"
              >
                {/* Hero Copy */}
                <div className="relative z-10 lg:col-span-6 px-6 sm:px-12 lg:px-16 py-14 lg:py-20">
                  <p className="text-xs uppercase tracking-[0.22em] text-white/75 mb-4">
                    {current.eyebrow}
                  </p>
                  <h1 className="font-serif text-3xl sm:text-5xl lg:text-[52px] font-bold uppercase tracking-[1px] leading-[1.12] text-[#D4AF37] text-balance">
                    {current.title}
                  </h1>
                  <p className="mt-5 text-base sm:text-lg text-white/90 leading-relaxed max-w-lg font-normal">
                    {current.subtitle}
                  </p>
                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <Link
                      to={current.ctaTo}
                      className="inline-flex items-center gap-3 px-7 py-4 bg-[#D4AF37] hover:bg-[#B8952F] text-[#0A0A0A] text-xs font-semibold uppercase tracking-[0.14em] transition-colors whitespace-nowrap"
                    >
                      <span>{current.ctaLabel}</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                    <Link
                      to="/shop"
                      className="inline-flex items-center px-6 py-4 border border-white/30 hover:border-[#D4AF37] text-white hover:text-[#D4AF37] text-xs font-medium uppercase tracking-[0.14em] transition-colors whitespace-nowrap"
                    >
                      Shop All 20 Tees
                    </Link>
                  </div>
                </div>

                {/* Right Hero T-Shirt Showcase */}
                <div className="lg:col-span-6 relative h-full min-h-[340px] lg:min-h-[600px] overflow-hidden">
                  <img
                    src={current.image}
                    alt={current.imageAlt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A] via-[#0A0A0A]/30 to-transparent lg:block hidden"
                    aria-hidden="true"
                  />
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Slider Controls & Indicators */}
            <div className="relative lg:absolute lg:bottom-6 lg:inset-x-0 z-20 px-6 sm:px-12 lg:px-16 pb-6 lg:pb-0 flex items-center justify-between gap-4 pointer-events-none">
              <div className="flex items-center gap-2.5 pointer-events-auto">
                {HERO_SLIDES.map((s, idx) => {
                  const active = idx === activeSlide;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => goToSlide(idx)}
                      aria-label={`Go to slide ${idx + 1}: ${s.title}`}
                      className={`h-1 transition-all duration-300 cursor-pointer ${
                        active
                          ? 'w-10 bg-[#D4AF37]'
                          : 'w-5 bg-white/30 hover:bg-white/60'
                      }`}
                    />
                  );
                })}
              </div>

              <div className="flex items-center gap-2 pointer-events-auto">
                <button
                  type="button"
                  onClick={() => goToSlide(activeSlide - 1)}
                  aria-label="Previous slide"
                  className="w-10 h-10 flex items-center justify-center bg-black/70 border border-white/20 text-white hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => goToSlide(activeSlide + 1)}
                  aria-label="Next slide"
                  className="w-10 h-10 flex items-center justify-center bg-black/70 border border-white/20 text-white hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Brand Promise Strip */}
        <section className="bg-white border-b border-[#E5E5E5]">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-4 text-center">
            <p className="text-xs sm:text-[13px] tracking-[0.1em] uppercase text-[#2C2C2C] font-medium">
              Free shipping above ₹999 &nbsp;•&nbsp; 7-day easy exchange &nbsp;•&nbsp; Secure payments
            </p>
          </div>
        </section>

        {/* 2. Category Tiles */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-[1440px] mx-auto px-4 sm:px-8 py-16 lg:py-20"
        >
          <div className="flex items-end justify-between gap-4 mb-8 sm:mb-10">
            <div>
              <p className="text-xs uppercase tracking-[0.16em] text-[#B8952F] font-medium">
                T-Shirt Editions
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold uppercase tracking-[1px] text-[#0A0A0A] mt-1">
                Curated Colorways
              </h2>
            </div>
            <Link
              to="/shop"
              className="text-xs uppercase tracking-[0.12em] text-[#0A0A0A] hover:text-[#B8952F] border-b border-[#0A0A0A] hover:border-[#B8952F] pb-0.5 transition-colors whitespace-nowrap shrink-0"
            >
              View All 20
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {CATEGORY_TILES.map((cat) => (
              <Link
                key={cat.id}
                to={`/shop?category=${encodeURIComponent(cat.id)}`}
                className="group relative aspect-[5/4] overflow-hidden bg-[#141414] border border-[#E5E5E5] block"
              >
                <div className="w-full h-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105">
                  <ProductVisual
                    src={cat.image}
                    alt={`${cat.title} T-Shirt collection`}
                    category={cat.title}
                    title={cat.subtitle}
                  />
                </div>
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/85 via-[#0A0A0A]/25 to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 flex items-end justify-between">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.14em] text-[#D4AF37]">
                      {cat.subtitle}
                    </p>
                    <h3 className="font-serif text-xl sm:text-2xl font-bold uppercase tracking-[1px] text-white mt-0.5">
                      {cat.title}
                    </h3>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#D4AF37] transition-transform duration-200 group-hover:translate-x-1 shrink-0" />
                </div>
              </Link>
            ))}
          </div>
        </motion.section>

        {/* 3. Smooth Horizontal Sliding Lookbook (New Arrivals) */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="bg-white border-y border-[#E5E5E5] py-16 lg:py-20"
        >
          <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
            <div className="flex items-end justify-between gap-4 mb-8 sm:mb-10">
              <div>
                <p className="text-xs uppercase tracking-[0.16em] text-[#B8952F] font-medium">
                  Seasonal Release · Swipe or Slide
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold uppercase tracking-[1px] text-[#0A0A0A] mt-1">
                  New Arrivals
                </h2>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => scrollLookbook(-1)}
                    aria-label="Slide left"
                    className="w-9 h-9 flex items-center justify-center border border-[#E5E5E5] bg-[#F9F9F6] text-[#0A0A0A] hover:border-[#D4AF37] hover:text-[#B8952F] transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollLookbook(1)}
                    aria-label="Slide right"
                    className="w-9 h-9 flex items-center justify-center border border-[#E5E5E5] bg-[#F9F9F6] text-[#0A0A0A] hover:border-[#D4AF37] hover:text-[#B8952F] transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                <Link
                  to="/new-arrivals"
                  className="hidden sm:inline-block text-xs uppercase tracking-[0.12em] text-[#0A0A0A] hover:text-[#B8952F] border-b border-[#0A0A0A] hover:border-[#B8952F] pb-0.5 transition-colors whitespace-nowrap shrink-0 ml-2"
                >
                  Shop New Arrivals
                </Link>
              </div>
            </div>

            <div
              ref={sliderTrackRef}
              className="flex gap-4 sm:gap-6 overflow-x-auto scroll-smooth snap-x snap-mandatory no-scrollbar pb-2"
            >
              {featuredTees.map((product) => (
                <div
                  key={product.id}
                  className="w-[72%] sm:w-[46%] lg:w-[23.5%] shrink-0 snap-start"
                >
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* 4. Complete 20-Piece T-Shirt Lookbook Showcase */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-[1440px] mx-auto px-4 sm:px-8 py-16 lg:py-20"
        >
          <div className="flex items-end justify-between gap-4 mb-8 sm:mb-10">
            <div>
              <p className="text-xs uppercase tracking-[0.16em] text-[#B8952F] font-medium">
                Complete Archive
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold uppercase tracking-[1px] text-[#0A0A0A] mt-1">
                The 20 Signature Tees
              </h2>
            </div>
            <Link
              to="/shop"
              className="text-xs uppercase tracking-[0.12em] text-[#0A0A0A] hover:text-[#B8952F] border-b border-[#0A0A0A] hover:border-[#B8952F] pb-0.5 transition-colors whitespace-nowrap shrink-0"
            >
              Filter &amp; Sort All
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {PRODUCTS.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </motion.section>
      </div>
    </MotionConfig>
  );
}
