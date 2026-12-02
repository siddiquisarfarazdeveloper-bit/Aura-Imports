import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { X, Plus, Minus, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatINR } from '../data/products';
import ProductVisual from './ProductVisual';

export default function CartDrawer() {
  const { items, isCartOpen, closeCart, updateQuantity, removeFromCart, subtotal, cartCount } =
    useCart();
  const navigate = useNavigate();

  if (!isCartOpen) return null;

  const freeShippingThreshold = 999;
  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - subtotal);

  const handleCheckout = () => {
    closeCart();
    navigate('/checkout');
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/55 transition-opacity"
        onClick={closeCart}
        aria-hidden="true"
      />

      {/* Slide-out Panel */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Shopping Bag"
        className="relative z-10 w-full max-w-md bg-[#F9F9F6] h-full flex flex-col border-l border-[#E5E5E5] shadow-2xl"
      >
        {/* Drawer Header */}
        <div className="px-6 py-5 bg-[#0A0A0A] text-white flex items-center justify-between border-b border-white/10">
          <div>
            <h2 className="font-serif text-lg font-semibold tracking-[1px] uppercase text-[#D4AF37]">
              Your Bag
            </h2>
            <p className="text-xs text-white/65 mt-0.5 tabular-nums">
              {cartCount} {cartCount === 1 ? 'piece' : 'pieces'} selected
            </p>
          </div>
          <button
            type="button"
            onClick={closeCart}
            className="p-2 text-white/80 hover:text-[#D4AF37] transition-colors cursor-pointer"
            aria-label="Close bag"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free Shipping Notice */}
        {items.length > 0 && (
          <div className="px-6 py-2.5 bg-white border-b border-[#E5E5E5] text-xs text-[#2C2C2C]">
            {remainingForFreeShipping === 0 ? (
              <span>Complimentary insured shipping unlocked on your order.</span>
            ) : (
              <span>
                Add <strong className="tabular-nums">{formatINR(remainingForFreeShipping)}</strong> more for complimentary shipping.
              </span>
            )}
          </div>
        )}

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-14 h-14 flex items-center justify-center border border-[#E5E5E5] bg-white mb-4">
                <ShoppingBag className="w-6 h-6 text-[#2C2C2C]" />
              </div>
              <p className="font-serif text-xl font-semibold text-[#0A0A0A]">
                Your shopping bag is empty
              </p>
              <p className="text-sm text-[#2C2C2C] mt-2 max-w-xs leading-relaxed">
                Explore our seasonal tailoring, mulberry silk ensembles, and artisanal accessories.
              </p>
              <Link
                to="/shop"
                onClick={closeCart}
                className="mt-6 px-6 py-3 bg-[#D4AF37] hover:bg-[#B8952F] text-[#0A0A0A] text-xs font-semibold uppercase tracking-[0.12em] transition-colors"
              >
                Explore Collection
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-[#E5E5E5]">
              {items.map((item) => (
                <li key={item.key} className="py-5 first:pt-0 flex gap-4">
                  <Link
                    to={`/product/${item.id}`}
                    onClick={closeCart}
                    className="w-20 h-26 shrink-0 bg-white border border-[#E5E5E5] overflow-hidden"
                  >
                    <ProductVisual
                      src={item.image}
                      alt={item.name}
                      category={item.category}
                      title={item.name}
                    />
                  </Link>

                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <Link
                          to={`/product/${item.id}`}
                          onClick={closeCart}
                          className="font-serif text-sm font-semibold text-[#0A0A0A] hover:text-[#B8952F] transition-colors block truncate"
                        >
                          {item.name}
                        </Link>
                        <p className="text-xs text-[#2C2C2C]/75 mt-1">
                          Size {item.size} · {item.color}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeFromCart(item.key)}
                        className="p-1 text-[#2C2C2C]/60 hover:text-[#0A0A0A] cursor-pointer shrink-0"
                        aria-label={`Remove ${item.name}`}
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between mt-3">
                      <div className="inline-flex items-center border border-[#E5E5E5] bg-white">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.key, -1)}
                          className="w-8 h-8 flex items-center justify-center text-[#0A0A0A] hover:bg-[#F9F9F6] cursor-pointer"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-8 text-center text-xs font-medium tabular-nums text-[#0A0A0A]">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.key, 1)}
                          className="w-8 h-8 flex items-center justify-center text-[#0A0A0A] hover:bg-[#F9F9F6] cursor-pointer"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <span className="text-sm font-medium tabular-nums text-[#0A0A0A]">
                        {formatINR(item.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Drawer Footer */}
        {items.length > 0 && (
          <div className="p-6 bg-white border-t border-[#E5E5E5] space-y-4">
            <div className="flex items-center justify-between text-sm">
              <span className="uppercase tracking-[0.08em] text-[#2C2C2C]">Subtotal</span>
              <span className="font-semibold text-base tabular-nums text-[#0A0A0A]">
                {formatINR(subtotal)}
              </span>
            </div>
            <p className="text-xs text-[#2C2C2C]/70">
              Taxes included. Shipping calculated at checkout.
            </p>
            <button
              type="button"
              onClick={handleCheckout}
              className="w-full py-3.5 bg-[#D4AF37] hover:bg-[#B8952F] text-[#0A0A0A] text-xs font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer"
            >
              PROCEED TO CHECKOUT
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
