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
    id: 'basins',
    categoryParam: 'Basins',
    title: 'Basins',
    subtitle: 'Sculptural by Nature.',
    tagline:
      'Our signature wooden basins celebrate the beauty of natural grain and organic forms, bringing warmth and individuality to every space.',
    image: '/images/col_wood_exact_match.jpg',
    fallback: '/images/col_wood_hires.jpg',
  },
  {
    id: 'taps',
    categoryParam: 'Taps',
    title: 'Taps',
    subtitle: 'Distinctive in Every Detail.',
    tagline:
      'Elegant proportions, expressive forms and refined finishes. Our designer taps are selected to complement beautiful basins and bring a unique character to the bathroom.',
    image: '/images/col_taps_category.jpg',
    fallback: '/images/col_tapware_exact_match.jpg',
  },
  {
    id: 'accessories',
    categoryParam: 'Accessories',
    title: 'Accessories',
    subtitle: 'The Finishing Touch.',
    tagline:
      'A curated selection of refined bathroom accessories, coordinated basin wastes and complementary fittings that bring harmony to every detail.',
    image: '/images/col_accessories_category.jpg',
    fallback: '/images/products/acc_classical_towel_rail.jpg',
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
      const stackRotations = [0, 3.5, -3.5];
      const stackScales = [1.28, 1.21, 1.14];
      const stackYs = [-10, 14, 38];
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
            start: 'top top',
            end: '+=900',
            pin: true,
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

          {/* 3 Columns Grid — Bigger Cards */}
          <div
            ref={gridRef}
            className="grid grid-cols-1 md:grid-cols-3 gap-7 sm:gap-8 lg:gap-10 relative z-10"
          >
            {collectionsData.map((item, index) => (
              <div
                key={item.id}
                onClick={() => router.push(`/shop?category=${encodeURIComponent(item.categoryParam)}`)}
                style={{ zIndex: 30 - index * 10 }}
                className="collection-col-item group cursor-pointer flex flex-col p-6 sm:p-8 rounded-xl bg-[#0e0d0b] border border-white/[0.08] hover:border-gold-400/35 hover:bg-[#141210] transition-colors duration-500 shadow-[0_24px_60px_rgba(0,0,0,0.9)] hover:shadow-[0_0_35px_rgba(200,169,110,0.16)] will-change-transform"
              >
                {/* Full-width Image Container */}
                <div className="relative w-full aspect-[1.2/1] overflow-hidden bg-[#0d0c0b] rounded-[4px] mb-6 shadow-md">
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
                <div className="flex flex-col flex-grow justify-between">
                  <div>
                    <h3 className="font-serif text-2xl sm:text-3xl lg:text-[32px] text-white group-hover:text-gold-300 transition-colors font-normal tracking-wide leading-tight mb-1.5">
                      {item.title}
                    </h3>
                    <p className="text-xs uppercase tracking-[0.2em] text-[#d5be9b] font-medium mb-3">
                      {item.subtitle}
                    </p>
                    <p className="text-xs sm:text-sm text-stone-400 font-light leading-relaxed mb-5">
                      {item.tagline}
                    </p>
                  </div>
                  <div>
                    <span className="inline-block text-stone-400 group-hover:text-gold-400 group-hover:translate-x-1.5 transition-all duration-300 text-base">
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
