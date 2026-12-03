'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, Mail, MessageCircle } from 'lucide-react';

export default function Hero({ isReady = true }) {
  const sectionRef = useRef(null);
  const desktopVideoRef = useRef(null);
  const mobileVideoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [inHero, setInHero] = useState(true);

  useEffect(() => {
    if (!isReady) return;
    [desktopVideoRef.current, mobileVideoRef.current].forEach((vid) => {
      if (vid) {
        vid.currentTime = 0;
        vid.play().catch(() => {});
      }
    });
    setIsPlaying(true);
  }, [isReady]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setInHero(entry.isIntersecting);
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const togglePlayPause = () => {
    const next = !isPlaying;
    setIsPlaying(next);
    [desktopVideoRef.current, mobileVideoRef.current].forEach((vid) => {
      if (!vid) return;
      if (next) {
        vid.play().catch(() => {});
      } else {
        vid.pause();
      }
    });
  };

  return (
    <>
      <section
        ref={sectionRef}
        id="hero"
        className="relative w-full h-screen overflow-hidden bg-white pt-2 px-2 sm:pt-2.5 sm:px-2.5"
      >
        {/* Framed Video Container with Rounded Top Corners */}
        <div className="relative w-full h-full overflow-hidden rounded-t-2xl sm:rounded-t-[24px] bg-[#0a0a09]">
          {/* Desktop Hero Video */}
          <video
            ref={desktopVideoRef}
            src="/hero_loop.mp4"
            muted
            loop
            playsInline
            preload="auto"
            className="hidden md:block w-full h-full object-cover pointer-events-none"
          />

          {/* Mobile Hero Video */}
          <video
            ref={mobileVideoRef}
            src="/hero_mobile.mp4"
            muted
            loop
            playsInline
            preload="auto"
            className="block md:hidden w-full h-full object-cover pointer-events-none"
          />

          {/* Subtle luxury scroll indicator */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 pointer-events-none flex flex-col items-center opacity-40 hover:opacity-100 transition-opacity">
            <div className="w-[1px] h-8 bg-gradient-to-b from-white/70 to-transparent animate-pulse" />
          </div>
        </div>
      </section>

      {/* Bottom-right floating action buttons: column on mobile, row on desktop */}
      <div className="fixed bottom-5 right-5 z-40 flex flex-col md:flex-row items-center gap-2.5">
        {inHero && (
          <button
            type="button"
            onClick={togglePlayPause}
            aria-label={isPlaying ? 'Pause hero video' : 'Play hero video'}
            title={isPlaying ? 'Pause video' : 'Play video'}
            className="w-10 h-10 rounded-full bg-[#0a0a09]/80 backdrop-blur-md border border-white/20 hover:border-gold-400 text-white hover:text-gold-300 flex items-center justify-center shadow-lg transition-all"
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
          </button>
        )}

        <a
          href="mailto:info@mosaka.ae"
          aria-label="Email MOSAKA"
          title="Email info@mosaka.ae"
          className="w-10 h-10 rounded-full bg-[#0a0a09]/80 backdrop-blur-md border border-white/20 hover:border-gold-400 text-white hover:text-gold-300 flex items-center justify-center shadow-lg transition-all"
        >
          <Mail className="w-4 h-4" />
        </a>

        <a
          href="https://wa.me/971504383675"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp MOSAKA"
          title="WhatsApp +971 50 438 3675"
          className="w-10 h-10 rounded-full bg-[#0a0a09]/80 backdrop-blur-md border border-white/20 hover:border-gold-400 text-white hover:text-gold-300 flex items-center justify-center shadow-lg transition-all"
        >
          <MessageCircle className="w-4 h-4" />
        </a>
      </div>
    </>
  );
}
