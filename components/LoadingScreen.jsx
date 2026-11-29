'use client';

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const containerRef = useRef(null);
  const contentRef = useRef(null);
  const curtainRef = useRef(null);

  // Exact 5-Second Luxury Preload Sequence (5000ms)
  useEffect(() => {
    const totalDuration = 5000; // 5 full seconds
    const startTime = performance.now();
    let animId;

    const updateProgress = (currentTime) => {
      const elapsed = currentTime - startTime;
      const pct = Math.min(100, Math.floor((elapsed / totalDuration) * 100));
      setProgress(pct);

      if (elapsed < totalDuration) {
        animId = requestAnimationFrame(updateProgress);
      } else {
        setProgress(100);
        setIsLoaded(true);
      }
    };

    animId = requestAnimationFrame(updateProgress);
    return () => cancelAnimationFrame(animId);
  }, []);

  // Cinematic Exit Transition
  useEffect(() => {
    if (!isLoaded || !containerRef.current) return;

    const tl = gsap.timeline({
      delay: 0.3,
      onComplete: () => {
        if (onComplete) onComplete();
      },
    });

    // Content smoothly dissolves and scales slightly
    tl.to(contentRef.current, {
      opacity: 0,
      scale: 0.95,
      y: -24,
      duration: 0.7,
      ease: 'power2.in',
    });

    // Elegant architectural curtain sweeps upward
    tl.to(
      curtainRef.current,
      {
        yPercent: -100,
        duration: 1.15,
        ease: 'power4.inOut',
      },
      '-=0.25'
    );

    // Fade out main container completely
    tl.to(
      containerRef.current,
      {
        opacity: 0,
        duration: 0.2,
      },
      '-=0.2'
    );
  }, [isLoaded, onComplete]);

  // Dynamic Atelier Loading Status over 5 seconds
  const getStatusText = () => {
    if (progress < 30) return 'Preloading Atelier Frames';
    if (progress < 65) return 'Buffering 240fps Sculptural Film';
    if (progress < 95) return 'Calibrating Spatial Perspective';
    return 'Entering MOSAKA Space';
  };

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[99999] pointer-events-auto overflow-hidden"
    >
      {/* Background Architectural Curtain */}
      <div
        ref={curtainRef}
        className="absolute inset-0 bg-[#0a0a09] flex items-center justify-center"
      >
        {/* Soft Ambient Radial Gold Atmosphere */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_48%,rgba(200,169,110,0.12),transparent_75%)] pointer-events-none" />

        {/* Subtle Luxury Dot Grid */}
        <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

        {/* Center Content Box */}
        <div
          ref={contentRef}
          className="relative z-10 flex flex-col items-center px-6 text-center max-w-lg mx-auto"
        >
          {/* ============================================================== */}
          {/* OFFICIAL MOSAKA LOGO AS LEFT-TO-RIGHT LOAD BAR                 */}
          {/* ============================================================== */}
          <div className="relative inline-block select-none">
            {/* Grey base logo */}
            <img
              src="/images/mosaka_logo_white.png"
              alt="MOSAKA BATHWARE"
              className="h-10 sm:h-12 w-auto object-contain opacity-25 grayscale"
            />
            {/* White fill-up logo from left to right */}
            <img
              src="/images/mosaka_logo_white.png"
              alt=""
              aria-hidden="true"
              className="h-10 sm:h-12 w-auto object-contain absolute inset-0 transition-all duration-75 ease-out drop-shadow-[0_0_20px_rgba(255,255,255,0.25)]"
              style={{ clipPath: `inset(0 ${100 - progress}% 0 0)` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
