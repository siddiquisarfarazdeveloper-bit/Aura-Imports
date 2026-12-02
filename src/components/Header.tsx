import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Search, User, ShoppingBag, Menu, X, CheckCircle } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { PRODUCTS, formatINR } from '../data/products';
import ProductVisual from './ProductVisual';

export default function Header() {
  const { cartCount, openCart } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [accountOpen, setAccountOpen] = useState(false);
  const [accountEmail, setAccountEmail] = useState('');
  const [accountSaved, setAccountSaved] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    setMobileMenuOpen(false);
    setSearchOpen(false);
  }, [location.pathname, location.search]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    if (trimmed) {
      navigate(`/shop?q=${encodeURIComponent(trimmed)}`);
      setSearchOpen(false);
    } else {
      navigate('/shop');
      setSearchOpen(false);
    }
  };

  const quickResults = searchQuery.trim()
    ? PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.category.toLowerCase().includes(searchQuery.toLowerCase())
      ).slice(0, 4)
    : [];

  const handleAccountSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!accountEmail.trim()) return;
    setAccountSaved(true);
    setTimeout(() => {
      setAccountSaved(false);
      setAccountOpen(false);
      setAccountEmail('');
    }, 1600);
  };

  return (
    <>
      <header className="sticky top-0 z-40 bg-black border-b border-white/10">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 h-[76px] md:h-[96px] flex items-center justify-between gap-4 md:gap-8">
          {/* Left: Hamburger (Mobile) + Brand Logo */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="md:hidden p-2 -ml-2 text-white hover:text-[#D4AF37] transition-colors cursor-pointer"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

            <Link
              to="/"
              aria-label="AURA IMPORTS Home"
              className="flex items-center shrink-0 overflow-hidden h-[66px] md:h-[86px] focus:outline-none"
            >
              <img
                src="/assets/aistudio/Aura_Imports_Gold_Monogram_b92282a8.png"
                alt="AURA IMPORTS"
                className="h-full w-auto object-contain scale-[1.28] origin-center brightness-110 contrast-115"
              />
            </Link>
          </div>

          {/* Center: Navigation Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-3.5 lg:gap-6 xl:gap-7 text-[12px] lg:text-[13px] font-medium tracking-[0.06em] uppercase text-white/90"
          >
            <Link
              to="/"
              className={`whitespace-nowrap shrink-0 py-1 border-b transition-colors ${
                location.pathname === '/'
                  ? 'border-[#D4AF37] text-[#D4AF37]'
                  : 'border-transparent hover:border-[#D4AF37] hover:text-[#D4AF37]'
              }`}
            >
              Home
            </Link>
            <Link
              to="/shop"
              className={`whitespace-nowrap shrink-0 py-1 border-b transition-colors ${
                location.pathname === '/shop'
                  ? 'border-[#D4AF37] text-[#D4AF37]'
                  : 'border-transparent hover:border-[#D4AF37] hover:text-[#D4AF37]'
              }`}
            >
              Shop
            </Link>
            <Link
              to="/new-arrivals"
              className={`whitespace-nowrap shrink-0 py-1 border-b transition-colors ${
                location.pathname === '/new-arrivals'
                  ? 'border-[#D4AF37] text-[#D4AF37]'
                  : 'border-transparent hover:border-[#D4AF37] hover:text-[#D4AF37]'
              }`}
            >
              New Arrivals
            </Link>
            <Link
              to="/about"
              className={`whitespace-nowrap shrink-0 py-1 border-b transition-colors ${
                location.pathname === '/about'
                  ? 'border-[#D4AF37] text-[#D4AF37]'
                  : 'border-transparent hover:border-[#D4AF37] hover:text-[#D4AF37]'
              }`}
            >
              About
            </Link>
            <Link
              to="/contact"
              className={`whitespace-nowrap shrink-0 py-1 border-b transition-colors ${
                location.pathname === '/contact'
                  ? 'border-[#D4AF37] text-[#D4AF37]'
                  : 'border-transparent hover:border-[#D4AF37] hover:text-[#D4AF37]'
              }`}
            >
              Contact Us
            </Link>
          </nav>

          {/* Right: Search, User, Cart */}
          <div className="flex items-center gap-2 sm:gap-4 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen((prev) => !prev)}
              className="p-2 text-white/90 hover:text-[#D4AF37] transition-colors cursor-pointer"
              aria-label="Search catalog"
            >
              <Search className="w-[18px] h-[18px]" />
            </button>

            <button
              type="button"
              onClick={() => setAccountOpen(true)}
              className="p-2 text-white/90 hover:text-[#D4AF37] transition-colors cursor-pointer"
              aria-label="Client concierge account"
            >
              <User className="w-[18px] h-[18px]" />
            </button>

            <button
              type="button"
              onClick={openCart}
              className="relative p-2 text-white/90 hover:text-[#D4AF37] transition-colors cursor-pointer"
              aria-label={`Shopping bag with ${cartCount} items`}
            >
              <ShoppingBag className="w-[18px] h-[18px]" />
              <span
                className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 flex items-center justify-center rounded-full bg-[#D4AF37] text-[#0A0A0A] text-[10px] font-semibold tabular-nums leading-none"
                data-testid="cart-badge"
              >
                {cartCount}
              </span>
            </button>
          </div>
        </div>

        {/* Inline Search Panel */}
        {searchOpen && (
          <div className="border-t border-white/10 bg-[#0A0A0A] px-4 sm:px-8 py-4">
            <div className="max-w-3xl mx-auto">
              <form onSubmit={handleSearchSubmit} className="flex items-center gap-3">
                <Search className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search obsidian, alabaster, sandstone, olive, monogram tees..."
                  autoFocus
                  className="w-full bg-transparent text-white placeholder:text-white/40 text-sm py-1.5 border-b border-white/20 focus:border-[#D4AF37] focus:outline-none"
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#D4AF37] hover:bg-[#B8952F] text-[#0A0A0A] text-xs font-medium tracking-[0.08em] uppercase whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                >
                  Search
                </button>
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  className="p-1.5 text-white/60 hover:text-white cursor-pointer"
                  aria-label="Close search"
                >
                  <X className="w-4 h-4" />
                </button>
              </form>

              {quickResults.length > 0 && (
                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3 border-t border-white/10">
                  {quickResults.map((item) => (
                    <Link
                      key={item.id}
                      to={`/product/${item.id}`}
                      onClick={() => setSearchOpen(false)}
                      className="flex items-center gap-3 p-2 hover:bg-white/5 transition-colors"
                    >
                      <div className="w-12 h-14 shrink-0 overflow-hidden bg-[#141414]">
                        <ProductVisual
                          src={item.images[0]}
                          alt={item.name}
                          category={item.category}
                          title={item.name}
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs text-white truncate font-medium">{item.name}</p>
                        <p className="text-xs text-[#D4AF37] tabular-nums mt-0.5">
                          {formatINR(item.price)}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-white/10 bg-[#0A0A0A] px-6 py-6">
            <nav className="flex flex-col space-y-4 text-sm uppercase tracking-[0.1em] text-white">
              <Link
                to="/"
                className="py-2 border-b border-white/10 hover:text-[#D4AF37] transition-colors"
              >
                Home
              </Link>
              <Link
                to="/shop"
                className="py-2 border-b border-white/10 hover:text-[#D4AF37] transition-colors"
              >
                Shop All
              </Link>
              <Link
                to="/new-arrivals"
                className="py-2 border-b border-white/10 hover:text-[#D4AF37] transition-colors"
              >
                New Arrivals
              </Link>
              <Link
                to="/about"
                className="py-2 border-b border-white/10 hover:text-[#D4AF37] transition-colors"
              >
                About
              </Link>
              <Link
                to="/contact"
                className="py-2 text-white/80 hover:text-[#D4AF37] transition-colors"
              >
                Contact Us
              </Link>
            </nav>
          </div>
        )}
      </header>

      {/* Client Concierge / Account Modal */}
      {accountOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4"
          onClick={() => setAccountOpen(false)}
        >
          <div
            className="w-full max-w-md bg-[#F9F9F6] border border-[#E5E5E5] p-6 sm:p-8 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setAccountOpen(false)}
              className="absolute top-5 right-5 p-1 text-[#2C2C2C] hover:text-[#0A0A0A] cursor-pointer"
              aria-label="Close account modal"
            >
              <X className="w-5 h-5" />
            </button>

            <p className="text-[11px] uppercase tracking-[0.16em] text-[#B8952F] font-medium">
              Private Client Access
            </p>
            <h2 className="font-serif text-2xl font-semibold text-[#0A0A0A] mt-1">
              AURA Atelier Member
            </h2>
            <p className="text-sm text-[#2C2C2C] mt-2 leading-relaxed">
              Enter your registered email to receive bespoke wardrobe dispatch updates or inspect your recent orders.
            </p>

            {accountSaved ? (
              <div className="mt-6 p-4 border border-[#D4AF37] bg-white flex items-center gap-3 text-sm text-[#0A0A0A]">
                <CheckCircle className="w-5 h-5 text-[#B8952F] shrink-0" />
                <span>Concierge access link sent to your inbox.</span>
              </div>
            ) : (
              <form onSubmit={handleAccountSubmit} className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="atelier-email"
                    className="block text-xs uppercase tracking-[0.08em] text-[#2C2C2C] mb-1.5"
                  >
                    Email Address
                  </label>
                  <input
                    id="atelier-email"
                    type="email"
                    required
                    value={accountEmail}
                    onChange={(e) => setAccountEmail(e.target.value)}
                    placeholder="client@example.com"
                    className="w-full px-3.5 py-2.5 bg-white border border-[#E5E5E5] text-sm text-[#0A0A0A] focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3 bg-[#D4AF37] hover:bg-[#B8952F] text-[#0A0A0A] text-xs font-semibold uppercase tracking-[0.12em] transition-colors cursor-pointer"
                >
                  Request Atelier Pass
                </button>
              </form>
            )}

            <div className="mt-6 pt-4 border-t border-[#E5E5E5] flex items-center justify-between text-xs text-[#2C2C2C]">
              <Link
                to="/shipping"
                onClick={() => setAccountOpen(false)}
                className="hover:text-[#B8952F] underline underline-offset-4"
              >
                Track &amp; Shipping Info
              </Link>
              <Link
                to="/contact"
                onClick={() => setAccountOpen(false)}
                className="hover:text-[#B8952F] underline underline-offset-4"
              >
                Client Support
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
