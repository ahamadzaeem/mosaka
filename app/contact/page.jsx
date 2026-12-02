'use client';

import React, { useState } from 'react';
import { MapPin, Phone, Mail, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { CartProvider } from '../../context/CartContext';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import CartDrawer from '../../components/CartDrawer';
import SearchModal from '../../components/SearchModal';

function ContactContent() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    role: 'Homeowner',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg('');

    try {
      const payload = new FormData();
      payload.append('access_key', '8c9b2644-cb82-4fa6-859d-174badc0dcc6');
      payload.append('name', formData.name);
      payload.append('email', formData.email);
      payload.append('phone', formData.phone);
      payload.append('role', formData.role);
      payload.append('message', formData.message);

      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: payload,
      });
      const data = await res.json();

      if (data.success) {
        setSubmitted(true);
      } else {
        setErrorMsg(data.message || 'Something went wrong. Please try again.');
      }
    } catch {
      setErrorMsg('Network error. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a09] text-stone-200 flex flex-col">
      <Navbar />
      <CartDrawer />
      <SearchModal />

      <main className="flex-1 pt-32 pb-24 px-6 sm:px-10 lg:px-14 max-w-[1400px] w-full mx-auto">
        {/* Header */}
        <div className="mb-14 lg:mb-20 border-b border-white/10 pb-10">
          <p className="text-[11px] uppercase tracking-[0.28em] text-gold-400 font-medium mb-4">
            Contact Us
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-white font-normal tracking-tight leading-[1.1] max-w-3xl">
            Let&apos;s shape something{' '}
            <span className="italic text-gold-300">extraordinary.</span>
          </h1>
          <p className="mt-5 text-sm sm:text-base text-stone-400 font-light max-w-2xl leading-relaxed">
            From private residences and luxury villas to boutique hotels and design-led interiors,
            we welcome collaborations with architects, interior designers, developers, and homeowners.
          </p>
        </div>

        {/* Two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left: Direct Contact Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 sm:p-8 rounded-xl bg-[#11100e] border border-white/[0.08] space-y-6">
              <div className="flex items-start gap-4">
                <div className="p-2.5 rounded-lg bg-gold-400/10 text-gold-300 shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-stone-400 mb-1">
                    MOSAKA FZE LLC
                  </p>
                  <p className="text-base text-white font-light leading-relaxed">
                    BC-895126, 26th Floor<br />
                    Amber Gem Tower<br />
                    Ajman, United Arab Emirates
                  </p>
                </div>
              </div>

              <div className="h-px bg-white/[0.07]" />

              <div className="flex items-start gap-4">
                <div className="p-2.5 rounded-lg bg-gold-400/10 text-gold-300 shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-stone-400 mb-1">
                    Telephone
                  </p>
                  <a
                    href="tel:+971504383675"
                    className="text-base text-white hover:text-gold-300 transition-colors font-light"
                  >
                    +971 50 438 3675
                  </a>
                </div>
              </div>

              <div className="h-px bg-white/[0.07]" />

              <div className="flex items-start gap-4">
                <div className="p-2.5 rounded-lg bg-gold-400/10 text-gold-300 shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-stone-400 mb-1">
                    Email
                  </p>
                  <a
                    href="mailto:info@mosaka.ae"
                    className="text-base text-white hover:text-gold-300 transition-colors font-light"
                  >
                    info@mosaka.ae
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Enquiry Form */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-10 rounded-xl bg-[#11100e] border border-white/[0.08]">
              {submitted ? (
                <div className="py-12 text-center space-y-4">
                  <CheckCircle2 className="w-12 h-12 text-gold-400 mx-auto" />
                  <h2 className="font-serif text-2xl sm:text-3xl text-white">
                    Thank you for reaching out.
                  </h2>
                  <p className="text-sm text-stone-400 max-w-md mx-auto leading-relaxed">
                    We have received your enquiry and our team will respond shortly.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        name: '',
                        email: '',
                        phone: '',
                        role: 'Homeowner',
                        message: '',
                      });
                    }}
                    className="mt-4 inline-flex items-center gap-2 px-6 py-2.5 border border-gold-400/40 text-gold-300 text-xs uppercase tracking-[0.2em] hover:bg-gold-400/10 transition-colors rounded"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-[11px] uppercase tracking-[0.2em] text-stone-400 mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Your name"
                        className="w-full bg-[#0a0a09] border border-white/10 rounded px-4 py-3 text-sm text-white placeholder-stone-600 focus:outline-none focus:border-gold-400/60 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] uppercase tracking-[0.2em] text-stone-400 mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="you@example.com"
                        className="w-full bg-[#0a0a09] border border-white/10 rounded px-4 py-3 text-sm text-white placeholder-stone-600 focus:outline-none focus:border-gold-400/60 transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-[11px] uppercase tracking-[0.2em] text-stone-400 mb-2">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+971 50 000 0000"
                        className="w-full bg-[#0a0a09] border border-white/10 rounded px-4 py-3 text-sm text-white placeholder-stone-600 focus:outline-none focus:border-gold-400/60 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] uppercase tracking-[0.2em] text-stone-400 mb-2">
                        I Am A
                      </label>
                      <select
                        value={formData.role}
                        onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                        className="w-full bg-[#0a0a09] border border-white/10 rounded px-4 py-3 text-sm text-white focus:outline-none focus:border-gold-400/60 transition-colors"
                      >
                        <option value="Homeowner">Homeowner</option>
                        <option value="Architect">Architect</option>
                        <option value="Interior Designer">Interior Designer</option>
                        <option value="Developer">Developer</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] uppercase tracking-[0.2em] text-stone-400 mb-2">
                      Message / Project Details *
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Tell us about your space, timeline, or the pieces you are interested in..."
                      className="w-full bg-[#0a0a09] border border-white/10 rounded px-4 py-3 text-sm text-white placeholder-stone-600 focus:outline-none focus:border-gold-400/60 transition-colors resize-none"
                    />
                  </div>

                  {errorMsg && (
                    <p className="text-xs text-red-400">{errorMsg}</p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 bg-gold-400 hover:bg-gold-300 text-stone-950 font-semibold text-xs uppercase tracking-[0.2em] rounded transition-colors disabled:opacity-50"
                  >
                    <span>{submitting ? 'Sending...' : 'Send Enquiry'}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default function ContactPage() {
  return (
    <CartProvider>
      <ContactContent />
    </CartProvider>
  );
}

