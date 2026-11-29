'use client';

import React, { useEffect, useRef } from 'react';

export default function Hero({ isReady = true }) {
  const videoRef = useRef(null);

  useEffect(() => {
    if (isReady && videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play().catch(() => {});
    }
  }, [isReady]);

  return (
    <section
      id="hero"
      className="relative w-full h-screen overflow-hidden bg-white pt-2 px-2 sm:pt-2.5 sm:px-2.5"
    >
      {/* Framed Video Container with Rounded Top Corners */}
      <div className="relative w-full h-full overflow-hidden rounded-t-2xl sm:rounded-t-[24px] bg-[#0a0a09]">
        <video
          ref={videoRef}
          src="/hero_loop.mp4"
          muted
          loop
          playsInline
          preload="auto"
          className="w-full h-full block object-cover pointer-events-none"
        />

        {/* Subtle luxury scroll indicator */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 pointer-events-none flex flex-col items-center opacity-40 hover:opacity-100 transition-opacity">
          <div className="w-[1px] h-8 bg-gradient-to-b from-white/70 to-transparent animate-pulse" />
        </div>
      </div>
    </section>
  );
}
