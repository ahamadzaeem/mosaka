'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useCart } from '../context/CartContext';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const materialSwatches = [
  {
    id: 'umber-teak',
    title: 'Roasted Umber Teak',
    subtitle: 'Deep Smoked Shade',
    image: '/images/mat_1_large.jpg',
    fallback: '/images/mat_wood_exact_ref.jpg',
    video: '/videos/teak_umber.mp4',
  },
  {
    id: 'emerald-teak',
    title: 'Emerald Moss Teak',
    subtitle: 'Botanical Green Shade',
    image: '/images/mat_2_large.jpg',
    fallback: '/images/mat_2_large.jpg',
    video: '/videos/teak_emerald.mp4',
  },
  {
    id: 'honey-teak',
    title: 'Golden Honey Teak',
    subtitle: 'Natural Amber Shade',
    image: '/images/mat_3_large.jpg',
    fallback: '/images/mat_3_large.jpg',
    video: '/videos/teak_honey.mp4',
  },
];

export default function AboutSection() {
  const sectionRef = useRef(null);
  const videoRefs = useRef({});
  const [hoveredId, setHoveredId] = useState(null);
  const { setNotification } = useCart();

  useEffect(() => {
    if (typeof window === 'undefined' || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      // 1. Masked Line-by-Line Slide Up for Headlines
      gsap.fromTo(
        '.about-headline-line',
        { yPercent: 110, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          stagger: 0.15,
          duration: 1.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
          },
        }
      );

      // 2. Left Subtitle and Description Fade-in
      gsap.fromTo(
        '.about-text-fade',
        { opacity: 0, y: 25 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.12,
          duration: 0.9,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
          },
        }
      );

      // 3. Right Swatches Staggered Elevation & Scale Settle
      gsap.fromTo(
        '.about-swatch-item',
        { opacity: 0, y: 70, scale: 0.93 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          stagger: 0.15,
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const showMaterial = (title) => {
    setNotification(`Material: ${title}`);
    setTimeout(() => setNotification(null), 3200);
  };

  const handleMouseEnter = (id) => {
    setHoveredId(id);
    const vid = videoRefs.current[id];
    if (vid) {
      vid.currentTime = 0;
      const playPromise = vid.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {});
      }
    }
  };

  const handleMouseLeave = (id) => {
    setHoveredId(null);
    const vid = videoRefs.current[id];
    if (vid) {
      vid.pause();
    }
  };

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-20 sm:py-24 lg:py-32 bg-[#0a0a09] bg-fabric-texture relative"
    >
      <div className="w-full max-w-[1680px] mx-auto px-6 sm:px-10 lg:px-14 xl:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left: Brand Statement (~42% width) */}
          <div className="lg:col-span-5">
            <span className="about-text-fade text-xs sm:text-sm uppercase tracking-[0.3em] text-white/90 font-medium block mb-5">
              FOR THE SPACES YOU ENVISION
            </span>

            {/* Editorial Masked Headline Lines */}
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl xl:text-[62px] text-white font-normal leading-[1.08] mb-7">
              <span className="block overflow-hidden">
                <span className="about-headline-line block">Spaces That Deserve</span>
              </span>
              <span className="block overflow-hidden">
                <span className="about-headline-line block">Something Exceptional.</span>
              </span>
            </h2>

            <p className="about-text-fade text-stone-300 text-sm sm:text-base lg:text-lg font-light leading-relaxed mb-9 max-w-lg">
              From private residences and luxury villas to boutique hotels and design-led interiors, MOSAKA offers distinctive bathroom pieces for spaces that deserve something exceptional. We welcome collaborations with architects, interior designers, developers and homeowners.
            </p>

            <Link
              href="/about"
              className="about-text-fade group inline-flex items-center gap-2.5 text-xs sm:text-sm uppercase tracking-[0.24em] text-stone-200 hover:text-gold-300 transition-colors"
            >
              <span>OUR STORY</span>
              <span className="text-stone-300 group-hover:text-gold-300 group-hover:translate-x-1.5 transition-transform duration-300">
                →
              </span>
            </Link>
          </div>

          {/* Right: 3 Large Teak Shade Swatches with Hover-Only Video */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 sm:gap-6 lg:gap-7">
              {materialSwatches.map((item) => {
                const isHovered = hoveredId === item.id;
                return (
                  <div
                    key={item.id}
                    onClick={() => showMaterial(item.title)}
                    onMouseEnter={() => handleMouseEnter(item.id)}
                    onMouseLeave={() => handleMouseLeave(item.id)}
                    className="about-swatch-item cursor-pointer group flex flex-col"
                  >
                    <div className="aspect-square bg-[#0d0c0b] rounded-[2px] overflow-hidden relative shadow-2xl mb-4 border border-white/[0.06] group-hover:border-gold-400/40 transition-colors duration-300">
                      {/* Static Teak Image */}
                      <img
                        src={item.image}
                        alt={item.title}
                        onError={(e) => {
                          if (item.fallback) {
                            e.currentTarget.src = item.fallback;
                          }
                        }}
                        className={`w-full h-full object-cover object-center transition-all duration-500 ease-out ${
                          isHovered ? 'scale-105 opacity-0' : 'scale-100 opacity-100'
                        }`}
                      />

                      {/* Hover-Only Video Layer */}
                      <video
                        ref={(el) => {
                          if (el) videoRefs.current[item.id] = el;
                        }}
                        src={item.video}
                        muted
                        loop
                        playsInline
                        preload="metadata"
                        className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-500 pointer-events-none ${
                          isHovered ? 'opacity-100' : 'opacity-0'
                        }`}
                      />

                      <div className="absolute inset-0 bg-black/15 group-hover:bg-transparent transition-colors duration-300 pointer-events-none" />
                    </div>

                    <h3 className="font-serif text-lg sm:text-xl lg:text-2xl text-white group-hover:text-gold-300 transition-colors font-normal leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs uppercase tracking-[0.18em] text-stone-400 font-light mt-1">
                      {item.subtitle}
                    </p>
                  </div>
                );
              })}
            </div>

            <p className="about-text-fade mt-7 pt-5 border-t border-white/10 text-sm sm:text-[15px] text-stone-400 font-light leading-relaxed">
              <span className="text-[#d5be9b] uppercase tracking-[0.22em] text-xs font-medium mr-2">
                Sculptural by Nature •
              </span>
              Our signature wooden basins celebrate the beauty of natural grain and organic forms, bringing warmth and individuality to every space.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
