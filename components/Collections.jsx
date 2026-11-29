'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const collectionsData = [
  {
    id: 'wooden',
    categoryParam: 'Basins',
    title: 'Wooden Basins',
    tagline: 'Our signature wooden basins celebrate the beauty of natural grain and organic forms.',
    image: '/images/col_wood_exact_match.jpg',
    fallback: '/images/col_wood_hires.jpg',
  },
  {
    id: 'copper',
    categoryParam: 'Basins',
    title: 'Designer Basins',
    tagline: 'Chosen for their striking silhouettes and contemporary elegance.',
    image: '/images/col_copper_exact_match.jpg',
    fallback: '/images/col_copper_box.jpg',
  },
  {
    id: 'statement',
    categoryParam: 'Basins',
    title: 'Sculptural Basins',
    tagline: 'Sculptural by Nature. Bringing warmth and individuality to every space.',
    image: '/images/col_statement_exact_match.jpg',
    fallback: '/images/col_statement_box.jpg',
  },
  {
    id: 'tapware',
    categoryParam: 'Taps',
    title: 'Taps',
    tagline: 'Distinctive in Every Detail. Elegant proportions, expressive forms and refined finishes.',
    image: '/images/col_tapware_exact_match.jpg',
    fallback: '/images/col_tapware_exact.jpg',
  },
];

export default function Collections() {
  const sectionRef = useRef(null);
  const gridRef = useRef(null);
  const router = useRouter();

  useEffect(() => {
    if (typeof window === 'undefined' || !sectionRef.current || !gridRef.current) return;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray('.collection-col-item');
      const stackRotations = [0, 3.5, -3.5, 5];
      const stackScales = [1.38, 1.31, 1.24, 1.17];
      const stackYs = [-10, 14, 38, 62];
      const mm = gsap.matchMedia();

      // 1. Header Reveal
      gsap.fromTo(
        '.col-header-anim',
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
          },
        }
      );

      // 2. Desktop: Pin full section -> Bigger Stacked Deck -> Shrink & Deal to 4-Column Spots
      mm.add('(min-width: 1024px)', () => {
        const gridRect = gridRef.current.getBoundingClientRect();
        const gridCenterX = gridRect.left + gridRect.width / 2;

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 20%',
            end: 'top -35%',
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });

        cards.forEach((card, index) => {
          const cardRect = card.getBoundingClientRect();
          const cardCenterX = cardRect.left + cardRect.width / 2;
          const deltaX = gridCenterX - cardCenterX;

          tl.fromTo(
            card,
            {
              x: deltaX,
              y: stackYs[index],
              scale: stackScales[index],
              rotation: stackRotations[index],
              zIndex: 40 - index * 10,
            },
            {
              x: 0,
              y: 0,
              scale: 1,
              rotation: 0,
              zIndex: 40 - index * 10,
              duration: 0.85,
              ease: 'power2.inOut',
            },
            0
          );
        });

        tl.fromTo(
          '.col-img-inner',
          { scale: 1.08 },
          { scale: 1, duration: 0.85, ease: 'none' },
          0
        );

        tl.fromTo(
          '.root-line-glow-track',
          { opacity: 0, scaleX: 0.15 },
          { opacity: 1, scaleX: 1, duration: 0.5, ease: 'power2.out' },
          0.4
        );

        // Brief hold at final 4-column state before unpinning
        tl.to({}, { duration: 0.15 });
      });

      // 3. Tablet / Mobile: Stacked -> Unstack into places on scroll
      mm.add('(max-width: 1023px)', () => {
        const firstCard = cards[0];
        if (!firstCard) return;
        const firstRect = firstCard.getBoundingClientRect();

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 25%',
            end: 'center 25%',
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });

        cards.forEach((card, index) => {
          const cardRect = card.getBoundingClientRect();
          const deltaX =
            firstRect.left + firstRect.width / 2 - (cardRect.left + cardRect.width / 2);
          const deltaY = firstRect.top - cardRect.top;

          tl.fromTo(
            card,
            {
              x: deltaX,
              y: deltaY + index * 12,
              scale: 1.12 - index * 0.04,
              rotation: stackRotations[index] * 0.7,
              zIndex: 40 - index * 10,
            },
            {
              x: 0,
              y: 0,
              scale: 1,
              rotation: 0,
              zIndex: 40 - index * 10,
              duration: 0.85,
              ease: 'power2.inOut',
            },
            0
          );
        });

        tl.to({}, { duration: 0.15 });
      });

      // Subtle pulse along the root nodes
      gsap.to('.root-line-node', {
        scale: 1.35,
        opacity: 0.95,
        duration: 2.2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        stagger: 0.4,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="collections"
      ref={sectionRef}
      className="min-h-screen flex flex-col justify-center pt-24 pb-20 sm:py-24 bg-[#0a0a09] bg-fabric-texture relative overflow-hidden"
    >
      <div className="w-full max-w-[1536px] mx-auto px-6 sm:px-10 lg:px-14 xl:px-16 relative">
        {/* Section Header */}
        <div className="col-header-anim flex items-center justify-between pb-6 mb-12 sm:mb-16">
          <h2 className="text-xs sm:text-[13px] font-medium uppercase tracking-[0.28em] text-white/90">
            THE COLLECTIONS
          </h2>
          <Link
            href="/shop"
            className="group flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-stone-400 hover:text-gold-300 transition-colors"
          >
            <span>EXPLORE ALL COLLECTIONS</span>
            <span className="group-hover:translate-x-1.5 transition-transform text-stone-400 group-hover:text-gold-300">
              →
            </span>
          </Link>
        </div>

        {/* ========================================================================= */}
        {/* GOLDEN ROOT LINE & 4 STACKED->UNSTACKED CARDS CONTAINER                   */}
        {/* ========================================================================= */}
        <div className="relative">
          {/* Desktop/Tablet Glowing Root Spline */}
          <div className="hidden md:block absolute left-[-4%] right-[-4%] top-[58%] -translate-y-1/2 pointer-events-none z-0 root-line-glow-track">
            <svg
              width="100%"
              height="80"
              viewBox="0 0 1200 80"
              preserveAspectRatio="none"
              className="w-full h-20 overflow-visible"
            >
              <defs>
                <linearGradient id="root-line-glow-h" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#C8A96E" stopOpacity="0" />
                  <stop offset="8%" stopColor="#C8A96E" stopOpacity="0.85" />
                  <stop offset="25%" stopColor="#E5C583" stopOpacity="1" />
                  <stop offset="50%" stopColor="#FFF2D6" stopOpacity="1" />
                  <stop offset="75%" stopColor="#E5C583" stopOpacity="1" />
                  <stop offset="92%" stopColor="#C8A96E" stopOpacity="0.85" />
                  <stop offset="100%" stopColor="#C8A96E" stopOpacity="0" />
                </linearGradient>

                <filter id="root-glow-heavy" x="-20%" y="-100%" width="140%" height="300%">
                  <feGaussianBlur stdDeviation="7" result="blur1" />
                  <feGaussianBlur stdDeviation="3" result="blur2" />
                  <feMerge>
                    <feMergeNode in="blur1" />
                    <feMergeNode in="blur2" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>

                <filter id="root-glow-medium" x="-20%" y="-100%" width="140%" height="300%">
                  <feGaussianBlur stdDeviation="2.5" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              <path
                d="M 0,40 C 200,46 400,34 600,40 C 800,46 1000,34 1200,40"
                stroke="#C8A96E"
                strokeWidth="10"
                fill="none"
                opacity="0.3"
                filter="url(#root-glow-heavy)"
              />
              <path
                d="M 0,40 C 200,46 400,34 600,40 C 800,46 1000,34 1200,40"
                stroke="#E5C583"
                strokeWidth="3.5"
                fill="none"
                opacity="0.8"
                filter="url(#root-glow-medium)"
              />
              <path
                d="M 0,40 C 200,46 400,34 600,40 C 800,46 1000,34 1200,40"
                stroke="url(#root-line-glow-h)"
                strokeWidth="1.3"
                fill="none"
                opacity="0.95"
                className="root-line-main-path"
              />

              <g stroke="url(#root-line-glow-h)" strokeWidth="1.2" fill="none" filter="url(#root-glow-medium)">
                <path d="M 300,40 Q 320,62 335,65" />
                <path d="M 320,62 Q 338,54 350,56" strokeWidth="0.75" />
                <path d="M 600,40 Q 620,18 635,15" />
                <path d="M 620,18 Q 638,26 650,24" strokeWidth="0.75" />
                <path d="M 900,40 Q 920,62 935,65" />
                <path d="M 920,62 Q 938,54 950,56" strokeWidth="0.75" />
              </g>

              <g fill="#E5C583" filter="url(#root-glow-medium)">
                <circle cx="335" cy="65" r="2.5" className="root-line-node" />
                <circle cx="350" cy="56" r="1.8" className="root-line-node" />
                <circle cx="635" cy="15" r="2.5" className="root-line-node" />
                <circle cx="650" cy="24" r="1.8" className="root-line-node" />
                <circle cx="935" cy="65" r="2.5" className="root-line-node" />
                <circle cx="950" cy="56" r="1.8" className="root-line-node" />
              </g>
            </svg>
          </div>

          {/* 4 Columns Grid — Opaque Dark Card Surface so Stacked Deck looks Crisp */}
          <div
            ref={gridRef}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-7 lg:gap-8 relative z-10"
          >
            {collectionsData.map((item, index) => (
              <div
                key={item.id}
                onClick={() => router.push(`/shop`)}
                style={{ zIndex: 40 - index * 10 }}
                className="collection-col-item group cursor-pointer flex flex-col p-4 rounded-xl bg-[#0e0d0b] border border-white/[0.08] hover:border-gold-400/35 hover:bg-[#141210] transition-colors duration-500 shadow-[0_24px_60px_rgba(0,0,0,0.9)] hover:shadow-[0_0_35px_rgba(200,169,110,0.16)] will-change-transform"
              >
                {/* Full-width Image Container */}
                <div className="relative w-full aspect-[1.51/1] overflow-hidden bg-[#0d0c0b] rounded-[4px] mb-5 sm:mb-6 shadow-md">
                  <img
                    src={item.image}
                    alt={item.title}
                    onError={(e) => {
                      if (item.fallback) {
                        e.currentTarget.src = item.fallback;
                      }
                    }}
                    className="col-img-inner w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                </div>

                {/* Clean Editorial Typography */}
                <div className="flex flex-col">
                  <h3 className="font-serif text-2xl lg:text-[26px] text-white group-hover:text-gold-300 transition-colors font-normal tracking-wide leading-tight mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-stone-400 font-light leading-relaxed mb-3.5">
                    {item.tagline}
                  </p>
                  <div>
                    <span className="inline-block text-stone-400 group-hover:text-gold-400 group-hover:translate-x-1.5 transition-all duration-300 text-sm">
                      →
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
