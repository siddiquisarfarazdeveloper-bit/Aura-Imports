import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, X, Lock } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatINR } from '../data/products';
import ProductVisual from '../components/ProductVisual';

export default function CheckoutPage() {
  const { items, subtotal, clearCart } = useCart();

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [razorpayModalOpen, setRazorpayModalOpen] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'card' | 'netbanking'>('upi');
  const [confirmedOrder, setConfirmedOrder] = useState<{
    orderId: string;
    total: number;
    email: string;
    name: string;
  } | null>(null);

  const shippingCost = subtotal === 0 || subtotal >= 999 ? 0 : 149;
  const totalAmount = subtotal + shippingCost;

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (!formData.name.trim()) nextErrors.name = 'Full name is required';
    if (!/^\+?[\d\s-]{8,15}$/.test(formData.phone.trim()))
      nextErrors.phone = 'Enter a valid phone number';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim()))
      nextErrors.email = 'Enter a valid email address';
    if (!formData.address.trim()) nextErrors.address = 'Street address is required';
    if (!formData.city.trim()) nextErrors.city = 'City is required';
    if (!formData.state.trim()) nextErrors.state = 'State is required';
    if (!/^\d{6}$/.test(formData.pincode.trim()))
      nextErrors.pincode = 'Enter a 6-digit PIN code';

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleProceedPayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;
    if (!validate()) return;
    setRazorpayModalOpen(true);
  };

  const handleCompleteRazorpay = () => {
    const orderNumber = `AURA-${Math.floor(100000 + Math.random() * 900000)}`;
    setConfirmedOrder({
      orderId: orderNumber,
      total: totalAmount,
      email: formData.email,
      name: formData.name,
    });
    setRazorpayModalOpen(false);
    clearCart();
  };

  if (confirmedOrder) {
    return (
      <div className="bg-[#F9F9F6] min-h-[75vh] py-16 px-4">
        <div className="max-w-xl mx-auto bg-white border border-[#E5E5E5] p-8 sm:p-12 text-center">
          <div className="w-14 h-14 mx-auto flex items-center justify-center bg-[#0A0A0A] text-[#D4AF37] mb-6">
            <CheckCircle className="w-7 h-7" />
          </div>
          <p className="text-xs uppercase tracking-[0.18em] text-[#B8952F] font-medium">
            Order Confirmed
          </p>
          <h1 className="font-serif text-3xl font-bold text-[#0A0A0A] mt-2">
            Thank you, {confirmedOrder.name}
          </h1>
          <p className="text-sm text-[#2C2C2C] mt-3 leading-relaxed">
            Order <strong className="text-[#0A0A0A] tabular-nums">#{confirmedOrder.orderId}</strong> has been received and is being prepared in our Mumbai atelier. Confirmation sent to{' '}
            <span className="font-medium text-[#0A0A0A]">{confirmedOrder.email}</span>.
          </p>
          <div className="mt-6 py-4 px-5 bg-[#F9F9F6] border border-[#E5E5E5] flex items-center justify-between text-sm">
            <span className="uppercase tracking-[0.08em] text-[#2C2C2C]">Amount Paid</span>
            <span className="font-semibold text-[#0A0A0A] tabular-nums">
              {formatINR(confirmedOrder.total)}
            </span>
          </div>
          <Link
            to="/shop"
            className="mt-8 inline-block px-8 py-3.5 bg-[#D4AF37] hover:bg-[#B8952F] text-[#0A0A0A] text-xs font-semibold uppercase tracking-[0.14em] transition-colors"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#F9F9F6] min-h-[75vh] py-10 sm:py-14">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        <header className="pb-8 border-b border-[#E5E5E5] mb-10">
          <p className="text-xs uppercase tracking-[0.18em] text-[#B8952F] font-medium">
            Insured Pan-India Dispatch
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold uppercase tracking-[1px] text-[#0A0A0A] mt-1">
            Checkout
          </h1>
        </header>

        {items.length === 0 ? (
          <div className="bg-white border border-[#E5E5E5] p-12 text-center">
            <h2 className="font-serif text-2xl font-semibold text-[#0A0A0A]">
              Your shopping bag is empty
            </h2>
            <p className="text-sm text-[#2C2C2C] mt-2">
              Add pieces to your bag before proceeding to checkout.
            </p>
            <Link
              to="/shop"
              className="mt-6 inline-block px-6 py-3 bg-[#D4AF37] hover:bg-[#B8952F] text-[#0A0A0A] text-xs font-semibold uppercase tracking-[0.12em]"
            >
              Browse Collection
            </Link>
          </div>
        ) : (
          <form
            onSubmit={handleProceedPayment}
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start"
          >
            {/* Left Column: Shipping Address Form */}
            <div className="lg:col-span-7 bg-white border border-[#E5E5E5] p-6 sm:p-8">
              <h2 className="font-serif text-xl font-semibold uppercase tracking-[1px] text-[#0A0A0A] pb-4 border-b border-[#E5E5E5]">
                Delivery Details
              </h2>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="sm:col-span-2">
                  <label
                    htmlFor="name"
                    className="block text-xs uppercase tracking-[0.1em] text-[#2C2C2C] mb-1.5"
                  >
                    Full Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Aarav Mehta"
                    className="w-full px-3.5 py-2.5 bg-[#F9F9F6] border border-[#E5E5E5] text-sm text-[#0A0A0A] focus:outline-none focus:border-[#D4AF37]"
                  />
                  {errors.name && (
                    <p className="text-xs text-red-700 mt-1">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="block text-xs uppercase tracking-[0.1em] text-[#2C2C2C] mb-1.5"
                  >
                    Phone Number
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91 98765 43210"
                    className="w-full px-3.5 py-2.5 bg-[#F9F9F6] border border-[#E5E5E5] text-sm text-[#0A0A0A] focus:outline-none focus:border-[#D4AF37]"
                  />
                  {errors.phone && (
                    <p className="text-xs text-red-700 mt-1">{errors.phone}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-xs uppercase tracking-[0.1em] text-[#2C2C2C] mb-1.5"
                  >
                    Email Address
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="aarav@example.com"
                    className="w-full px-3.5 py-2.5 bg-[#F9F9F6] border border-[#E5E5E5] text-sm text-[#0A0A0A] focus:outline-none focus:border-[#D4AF37]"
                  />
                  {errors.email && (
                    <p className="text-xs text-red-700 mt-1">{errors.email}</p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="address"
                    className="block text-xs uppercase tracking-[0.1em] text-[#2C2C2C] mb-1.5"
                  >
                    Street Address / Apartment
                  </label>
                  <input
                    id="address"
                    name="address"
                    type="text"
                    value={formData.address}
                    onChange={handleChange}
                    placeholder="42 Altamount Road, Kemps Corner"
                    className="w-full px-3.5 py-2.5 bg-[#F9F9F6] border border-[#E5E5E5] text-sm text-[#0A0A0A] focus:outline-none focus:border-[#D4AF37]"
                  />
                  {errors.address && (
                    <p className="text-xs text-red-700 mt-1">{errors.address}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="city"
                    className="block text-xs uppercase tracking-[0.1em] text-[#2C2C2C] mb-1.5"
                  >
                    City
                  </label>
                  <input
                    id="city"
                    name="city"
                    type="text"
                    value={formData.city}
                    onChange={handleChange}
                    placeholder="Mumbai"
                    className="w-full px-3.5 py-2.5 bg-[#F9F9F6] border border-[#E5E5E5] text-sm text-[#0A0A0A] focus:outline-none focus:border-[#D4AF37]"
                  />
                  {errors.city && (
                    <p className="text-xs text-red-700 mt-1">{errors.city}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="state"
                    className="block text-xs uppercase tracking-[0.1em] text-[#2C2C2C] mb-1.5"
                  >
                    State
                  </label>
                  <input
                    id="state"
                    name="state"
                    type="text"
                    value={formData.state}
                    onChange={handleChange}
                    placeholder="Maharashtra"
                    className="w-full px-3.5 py-2.5 bg-[#F9F9F6] border border-[#E5E5E5] text-sm text-[#0A0A0A] focus:outline-none focus:border-[#D4AF37]"
                  />
                  {errors.state && (
                    <p className="text-xs text-red-700 mt-1">{errors.state}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="pincode"
                    className="block text-xs uppercase tracking-[0.1em] text-[#2C2C2C] mb-1.5"
                  >
                    Pincode
                  </label>
                  <input
                    id="pincode"
                    name="pincode"
                    type="text"
                    maxLength={6}
                    value={formData.pincode}
                    onChange={handleChange}
                    placeholder="400026"
                    className="w-full px-3.5 py-2.5 bg-[#F9F9F6] border border-[#E5E5E5] text-sm text-[#0A0A0A] tabular-nums focus:outline-none focus:border-[#D4AF37]"
                  />
                  {errors.pincode && (
                    <p className="text-xs text-red-700 mt-1">{errors.pincode}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Right Column: Order Summary */}
            <div className="lg:col-span-5 bg-white border border-[#E5E5E5] p-6 sm:p-8 lg:sticky lg:top-24">
              <h2 className="font-serif text-xl font-semibold uppercase tracking-[1px] text-[#0A0A0A] pb-4 border-b border-[#E5E5E5]">
                Order Summary
              </h2>

              <ul className="divide-y divide-[#E5E5E5] max-h-80 overflow-y-auto mt-2">
                {items.map((item) => (
                  <li key={item.key} className="py-4 flex items-center gap-4">
                    <div className="w-16 h-20 bg-[#F9F9F6] border border-[#E5E5E5] shrink-0 overflow-hidden">
                      <ProductVisual
                        src={item.image}
                        alt={item.name}
                        category={item.category}
                        title={item.name}
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-serif text-sm font-semibold text-[#0A0A0A] truncate">
                        {item.name}
                      </p>
                      <p className="text-xs text-[#2C2C2C]/75 mt-0.5 tabular-nums">
                        Size {item.size} · {item.color} · Qty {item.quantity}
                      </p>
                    </div>
                    <span className="text-sm font-medium tabular-nums text-[#0A0A0A] shrink-0">
                      {formatINR(item.price * item.quantity)}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-4 pt-4 border-t border-[#E5E5E5] space-y-2.5 text-sm">
                <div className="flex justify-between text-[#2C2C2C]">
                  <span>Subtotal</span>
                  <span className="tabular-nums font-medium text-[#0A0A0A]">
                    {formatINR(subtotal)}
                  </span>
                </div>
                <div className="flex justify-between text-[#2C2C2C]">
                  <span>Shipping</span>
                  <span className="tabular-nums font-medium text-[#0A0A0A]">
                    {shippingCost === 0 ? 'Complimentary' : formatINR(shippingCost)}
                  </span>
                </div>
                <div className="pt-3 border-t border-[#E5E5E5] flex justify-between items-baseline">
                  <span className="font-serif text-base font-semibold uppercase tracking-[1px] text-[#0A0A0A]">
                    Total
                  </span>
                  <span className="text-xl font-semibold tabular-nums text-[#0A0A0A]">
                    {formatINR(totalAmount)}
                  </span>
                </div>
              </div>

              <button
                type="submit"
                className="mt-6 w-full py-4 bg-[#D4AF37] hover:bg-[#B8952F] text-[#0A0A0A] text-xs font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer"
              >
                PAY WITH RAZORPAY
              </button>

              <p className="mt-3 flex items-center justify-center gap-1.5 text-[11px] text-[#2C2C2C]/75">
                <Lock className="w-3.5 h-3.5 text-[#B8952F]" />
                <span>256-bit encrypted checkout · UPI, Cards &amp; Netbanking</span>
              </p>
            </div>
          </form>
        )}
      </div>

      {/* Razorpay Checkout Modal */}
      {razorpayModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4"
          onClick={() => setRazorpayModalOpen(false)}
        >
          <div
            className="w-full max-w-md bg-white border border-[#E5E5E5] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-5 bg-[#0A0A0A] text-white flex items-center justify-between">
              <div>
                <p className="text-[11px] uppercase tracking-[0.16em] text-[#D4AF37]">
                  Razorpay Secure
                </p>
                <p className="font-serif text-lg font-semibold mt-0.5">
                  AURA IMPORTS
                </p>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-base font-semibold tabular-nums text-[#D4AF37]">
                  {formatINR(totalAmount)}
                </span>
                <button
                  type="button"
                  onClick={() => setRazorpayModalOpen(false)}
                  className="text-white/70 hover:text-white cursor-pointer"
                  aria-label="Close payment window"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="p-6 space-y-4">
              <p className="text-xs uppercase tracking-[0.1em] text-[#2C2C2C]">
                Select Payment Method
              </p>

              <div className="space-y-2.5">
                {[
                  { id: 'upi', label: 'UPI / QR (GPay, PhonePe, Paytm)' },
                  { id: 'card', label: 'Credit / Debit Card (Visa, Mastercard, RuPay)' },
                  { id: 'netbanking', label: 'Netbanking (HDFC, ICICI, SBI, Axis)' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() =>
                      setPaymentMethod(opt.id as 'upi' | 'card' | 'netbanking')
                    }
                    className={`w-full text-left px-4 py-3 border text-sm transition-colors cursor-pointer ${
                      paymentMethod === opt.id
                        ? 'border-[#D4AF37] bg-[#F9F9F6] font-medium text-[#0A0A0A]'
                        : 'border-[#E5E5E5] text-[#2C2C2C] hover:border-[#0A0A0A]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={handleCompleteRazorpay}
                className="mt-4 w-full py-3.5 bg-[#D4AF37] hover:bg-[#B8952F] text-[#0A0A0A] text-xs font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer"
              >
                Confirm &amp; Pay {formatINR(totalAmount)}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
