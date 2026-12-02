import React, { useState } from 'react';
import { CheckCircle, Mail, Phone, MapPin, Clock } from 'lucide-react';
import LegalPageLayout from '../components/LegalPageLayout';

export default function ContactPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    mobile: '',
    orderId: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return;
    setSubmitted(true);
    setForm({
      name: '',
      email: '',
      mobile: '',
      orderId: '',
      subject: '',
      message: '',
    });
  };

  return (
    <LegalPageLayout title="Contact Us" subtitle="Client Concierge">
      <p className="text-[#2C2C2C]">
        Our Mumbai atelier concierge assists with sizing guidance, bespoke tailoring requests, order updates, and exchange arrangements.
      </p>

      {submitted ? (
        <div className="bg-white border border-[#D4AF37] p-8 text-center">
          <CheckCircle className="w-8 h-8 text-[#B8952F] mx-auto mb-3" />
          <h2 className="font-serif text-2xl font-semibold text-[#0A0A0A]">
            Inquiry Received
          </h2>
          <p className="text-sm text-[#2C2C2C] mt-2">
            Thank you for reaching out to AURA IMPORTS. A dedicated concierge specialist will reply within one business day.
          </p>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="mt-6 px-6 py-2.5 bg-[#D4AF37] hover:bg-[#B8952F] text-[#0A0A0A] text-xs font-semibold uppercase tracking-[0.12em] cursor-pointer"
          >
            Send Another Message
          </button>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="bg-white border border-[#E5E5E5] p-6 sm:p-8 space-y-5"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label
                htmlFor="contact-name"
                className="block text-xs uppercase tracking-[0.1em] text-[#2C2C2C] mb-1.5"
              >
                Name *
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                required
                value={form.name}
                onChange={handleChange}
                placeholder="Your full name"
                className="w-full px-3.5 py-2.5 bg-[#F9F9F6] border border-[#E5E5E5] text-sm text-[#0A0A0A] focus:outline-none focus:border-[#D4AF37]"
              />
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="block text-xs uppercase tracking-[0.1em] text-[#2C2C2C] mb-1.5"
              >
                Email *
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                required
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className="w-full px-3.5 py-2.5 bg-[#F9F9F6] border border-[#E5E5E5] text-sm text-[#0A0A0A] focus:outline-none focus:border-[#D4AF37]"
              />
            </div>

            <div>
              <label
                htmlFor="contact-mobile"
                className="block text-xs uppercase tracking-[0.1em] text-[#2C2C2C] mb-1.5"
              >
                Mobile
              </label>
              <input
                id="contact-mobile"
                name="mobile"
                type="tel"
                value={form.mobile}
                onChange={handleChange}
                placeholder="+91 98765 43210"
                className="w-full px-3.5 py-2.5 bg-[#F9F9F6] border border-[#E5E5E5] text-sm text-[#0A0A0A] focus:outline-none focus:border-[#D4AF37]"
              />
            </div>

            <div>
              <label
                htmlFor="contact-order"
                className="block text-xs uppercase tracking-[0.1em] text-[#2C2C2C] mb-1.5"
              >
                Order ID (Optional)
              </label>
              <input
                id="contact-order"
                name="orderId"
                type="text"
                value={form.orderId}
                onChange={handleChange}
                placeholder="AURA-104200"
                className="w-full px-3.5 py-2.5 bg-[#F9F9F6] border border-[#E5E5E5] text-sm text-[#0A0A0A] focus:outline-none focus:border-[#D4AF37]"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="contact-subject"
              className="block text-xs uppercase tracking-[0.1em] text-[#2C2C2C] mb-1.5"
            >
              Subject
            </label>
            <input
              id="contact-subject"
              name="subject"
              type="text"
              value={form.subject}
              onChange={handleChange}
              placeholder="Sizing assistance, return request, or bespoke inquiry"
              className="w-full px-3.5 py-2.5 bg-[#F9F9F6] border border-[#E5E5E5] text-sm text-[#0A0A0A] focus:outline-none focus:border-[#D4AF37]"
            />
          </div>

          <div>
            <label
              htmlFor="contact-message"
              className="block text-xs uppercase tracking-[0.1em] text-[#2C2C2C] mb-1.5"
            >
              Message *
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={5}
              required
              value={form.message}
              onChange={handleChange}
              placeholder="How may our concierge assist you?"
              className="w-full px-3.5 py-2.5 bg-[#F9F9F6] border border-[#E5E5E5] text-sm text-[#0A0A0A] focus:outline-none focus:border-[#D4AF37]"
            />
          </div>

          <button
            type="submit"
            className="px-8 py-3.5 bg-[#D4AF37] hover:bg-[#B8952F] text-[#0A0A0A] text-xs font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer"
          >
            Submit Inquiry
          </button>
        </form>
      )}

      {/* Direct Support Details */}
      <div className="bg-white border border-[#E5E5E5] p-6 sm:p-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="flex items-start gap-3">
          <Mail className="w-4 h-4 text-[#B8952F] mt-1 shrink-0" />
          <div>
            <p className="text-xs uppercase tracking-[0.1em] text-[#2C2C2C]/70">Email</p>
            <p className="text-sm font-medium text-[#0A0A0A] mt-0.5">
              support@auraimports.com
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <Phone className="w-4 h-4 text-[#B8952F] mt-1 shrink-0" />
          <div>
            <p className="text-xs uppercase tracking-[0.1em] text-[#2C2C2C]/70">Phone</p>
            <p className="text-sm font-medium text-[#0A0A0A] mt-0.5 tabular-nums">
              +91 98765 43210
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <MapPin className="w-4 h-4 text-[#B8952F] mt-1 shrink-0" />
          <div>
            <p className="text-xs uppercase tracking-[0.1em] text-[#2C2C2C]/70">Address</p>
            <p className="text-sm font-medium text-[#0A0A0A] mt-0.5">Mumbai, India</p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <Clock className="w-4 h-4 text-[#B8952F] mt-1 shrink-0" />
          <div>
            <p className="text-xs uppercase tracking-[0.1em] text-[#2C2C2C]/70">
              Support Hours
            </p>
            <p className="text-sm font-medium text-[#0A0A0A] mt-0.5">
              Mon–Sat, 10 AM – 6 PM
            </p>
          </div>
        </div>
      </div>
    </LegalPageLayout>
  );
}
