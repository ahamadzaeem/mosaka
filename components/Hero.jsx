'use client';

import React, { useEffect, useRef } from 'react';

export default function Hero({ isReady = true }) {
  const desktopVideoRef = useRef(null);
  const mobileVideoRef = useRef(null);

  useEffect(() => {
    if (!isReady) return;
    [desktopVideoRef.current, mobileVideoRef.current].forEach((vid) => {
      if (vid) {
        vid.currentTime = 0;
        vid.play().catch(() => {});
      }
    });
  }, [isReady]);

  return (
    <section
      id="hero"
      className="relative w-full aspect-square md:aspect-auto md:h-screen overflow-hidden bg-white pt-2 px-2 sm:pt-2.5 sm:px-2.5"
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
  );
}
