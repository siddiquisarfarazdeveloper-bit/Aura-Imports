import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="bg-[#0A0A0A] text-white border-t border-white/10">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Column 1: Brand Info */}
          <div>
            <Link
              to="/"
              aria-label="AURA IMPORTS Home"
              className="inline-block overflow-hidden h-32 sm:h-36"
            >
              <img
                src="/assets/aistudio/Aura_Imports_Gold_Monogram_b92282a8.png"
                alt="AURA IMPORTS"
                className="h-full w-auto object-contain scale-[1.24] origin-center mix-blend-lighten brightness-110 contrast-115"
              />
            </Link>
            <p className="mt-4 text-sm text-white/70 leading-relaxed max-w-xs">
              Architectural heavyweight Supima cotton T-shirts finished with quiet gold and monochrome atelier detailing.
            </p>
            <p className="mt-4 text-xs text-white/50 tracking-[0.06em] uppercase">
              Mumbai · New Delhi · Milan
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="font-serif text-sm font-semibold uppercase tracking-[1px] text-[#D4AF37] mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm text-white/75">
              <li>
                <Link to="/" className="hover:text-[#D4AF37] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/shop" className="hover:text-[#D4AF37] transition-colors">
                  Shop All Tees
                </Link>
              </li>
              <li>
                <Link to="/new-arrivals" className="hover:text-[#D4AF37] transition-colors">
                  New Arrivals
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#D4AF37] transition-colors">
                  About the Maison
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#D4AF37] transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Customer Service */}
          <div>
            <h3 className="font-serif text-sm font-semibold uppercase tracking-[1px] text-[#D4AF37] mb-4">
              Customer Service
            </h3>
            <ul className="space-y-2.5 text-sm text-white/75">
              <li>
                <Link to="/shipping" className="hover:text-[#D4AF37] transition-colors">
                  Shipping &amp; Delivery
                </Link>
              </li>
              <li>
                <Link to="/returns" className="hover:text-[#D4AF37] transition-colors">
                  Return &amp; Refund Policy
                </Link>
              </li>
              <li>
                <Link to="/exchange" className="hover:text-[#D4AF37] transition-colors">
                  Exchange Policy
                </Link>
              </li>
              <li>
                <Link to="/cancellation" className="hover:text-[#D4AF37] transition-colors">
                  Cancellation Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Legal & Newsletter */}
          <div>
            <h3 className="font-serif text-sm font-semibold uppercase tracking-[1px] text-[#D4AF37] mb-4">
              Legal &amp; Atelier Dispatch
            </h3>
            <ul className="space-y-2.5 text-sm text-white/75 mb-6">
              <li>
                <Link to="/privacy" className="hover:text-[#D4AF37] transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-[#D4AF37] transition-colors">
                  Terms &amp; Conditions
                </Link>
              </li>
            </ul>

            <p className="text-xs text-white/70 mb-3">
              Receive private seasonal previews and capsule releases.
            </p>

            {subscribed ? (
              <div className="flex items-center gap-2 text-xs text-[#D4AF37] py-2.5 px-3 border border-[#D4AF37]/40 bg-white/5">
                <CheckCircle className="w-4 h-4 shrink-0" />
                <span>Thank you. You are on the private list.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email address"
                  aria-label="Newsletter email address"
                  className="flex-1 min-w-0 px-3 py-2.5 bg-white/5 border border-white/20 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-[#D4AF37]"
                />
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-[#D4AF37] hover:bg-[#B8952F] text-[#0A0A0A] text-xs font-semibold uppercase tracking-[0.1em] whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                >
                  SUBSCRIBE
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/55">
          <p>© 2025 AURA IMPORTS. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
