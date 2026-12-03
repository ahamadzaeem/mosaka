'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useCart } from '../context/CartContext';
import { Search, ShoppingBag, ChevronDown, Menu, X, Download } from 'lucide-react';

export default function Navbar() {
  const { cartCount, setIsCartOpen, setIsSearchOpen, openEnquiry } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [collectionsOpen, setCollectionsOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  const isHome = pathname === '/';

  useEffect(() => {
    if (!isHome) {
      setScrolled(true);
      return;
    }

    const handleScroll = () => {
      const collectionsEl = document.getElementById('collections');
      if (collectionsEl) {
        const rect = collectionsEl.getBoundingClientRect();
        setScrolled(rect.top <= 80);
      } else {
        setScrolled(window.scrollY > 150);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isHome]);

  const handleNavClick = (targetId) => {
    setMobileMenuOpen(false);
    setCollectionsOpen(false);
    if (isHome) {
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      router.push(`/#${targetId}`);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 pointer-events-none">
      {/* Top White Outline Border (Present in hero, smoothly hides when scrolled) */}
      <div
        className={`w-full transition-all duration-300 ${
          scrolled ? 'h-0 opacity-0' : 'h-2 sm:h-2.5 bg-white opacity-100'
        }`}
      />

      {/* Main Nav Container */}
      <div
        className={`w-full pointer-events-auto transition-all duration-300 h-14 sm:h-16 flex items-center justify-between px-6 sm:px-10 lg:px-14 relative ${
          scrolled
            ? 'bg-[#0a0a09]/95 backdrop-blur-xl border-b border-white/10 shadow-2xl'
            : 'bg-transparent'
        }`}
      >
        {/* Menu toggle (Left on all screen sizes) */}
        <div className="flex items-center z-10">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-white hover:text-gold-300 transition-colors drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* ============================================================== */}
        {/* CENTER WHITE NOTCH: Bleeds directly from the top white border  */}
        {/* ============================================================== */}
        <div className="absolute left-1/2 -translate-x-1/2 top-0 z-20 w-[180px] sm:w-[270px] md:w-[300px] h-14 sm:h-16">
          <svg
            viewBox="0 0 220 56"
            preserveAspectRatio="none"
            className="w-full h-full drop-shadow-[0_4px_16px_rgba(0,0,0,0.25)]"
          >
            <path
              d="M 0,0 L 20,46 Q 25,56 36,56 L 184,56 Q 195,56 200,46 L 220,0 Z"
              fill="#ffffff"
            />
          </svg>

          {/* Official Brand Logo */}
          <Link
            href="/"
            className="absolute inset-0 flex items-center justify-center pb-0.5 px-3 cursor-pointer group"
          >
            <img
              src="/images/mosaka_logo.png"
              alt="MOSAKA BATHWARE"
              className="h-11 sm:h-12 md:h-[52px] w-auto max-w-[94%] object-contain group-hover:opacity-75 transition-opacity drop-shadow-sm"
            />
          </Link>
        </div>

        {/* Right Wings: Navigation Links & Actions */}
        <div className="flex items-center gap-5 sm:gap-7 lg:gap-8 z-10">
          {/* Icons: Catalogue Download & Search */}
          <div className="flex items-center gap-3 sm:gap-4">
            <a
              href="/mosaka-catalogue.pdf"
              download="MOSAKA-Catalogue.pdf"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-white/25 hover:border-gold-300 text-stone-200 hover:text-gold-300 text-[10px] sm:text-xs uppercase tracking-[0.18em] font-medium transition-colors drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]"
              title="Download Catalogue"
              aria-label="Download Catalogue"
            >
              <Download className="w-3.5 h-3.5 stroke-[2]" />
              <span className="hidden sm:inline">Catalogue</span>
            </a>

            <button
              onClick={() => setIsSearchOpen(true)}
              className="p-1.5 text-stone-200 hover:text-white transition-colors drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]"
              title="Search"
              aria-label="Search"
            >
              <Search className="w-6 h-6 stroke-[1.8]" />
            </button>
          </div>
        </div>
      </div>

      {/* Menu Drawer */}
      {mobileMenuOpen && (
        <div className="pointer-events-auto w-full sm:w-72 bg-[#0a0a09]/95 backdrop-blur-xl border-b sm:border-r border-white/10 sm:rounded-br-xl px-6 sm:px-10 py-8 shadow-2xl animate-fade-in">
          <nav className="flex flex-col gap-5 text-sm uppercase tracking-[0.2em]">
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className="text-left text-white hover:text-gold-300 py-1"
            >
              Home
            </Link>
            <Link
              href="/shop"
              onClick={() => setMobileMenuOpen(false)}
              className="text-left text-gold-300 hover:text-gold-200 py-1 font-semibold"
            >
              Shop
            </Link>
            <Link
              href="/about"
              onClick={() => setMobileMenuOpen(false)}
              className="text-left text-stone-300 hover:text-gold-300 py-1"
            >
              About
            </Link>
            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="text-left text-stone-300 hover:text-gold-300 py-1"
            >
              Contact
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
