'use client';

import React from 'react';

const videos = [
  {
    id: 'wood-1',
    src: '/videos/wood_basin_1.mp4',
  },
  {
    id: 'wood-2',
    src: '/videos/wood_basin_2.mp4',
  },
  {
    id: 'wood-3',
    src: '/videos/wood_basin_3.mp4',
  },
];

export default function WoodBasinsVideos() {
  return (
    <section className="relative py-20 sm:py-28 bg-[#0a0a09] border-t border-white/[0.06]">
      <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-14">
        <div className="mb-12">
          <p className="text-[11px] uppercase tracking-[0.28em] text-gold-400 font-medium mb-3">
            Craft &amp; Material
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-white font-normal tracking-tight">
            Why Wood Basins.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {videos.map((v) => (
            <div
              key={v.id}
              className="rounded-xl overflow-hidden bg-[#11100e] border border-white/10 hover:border-gold-400/40 transition-colors shadow-2xl"
            >
              <video
                src={v.src}
                autoPlay
                muted
                loop
                controls
                playsInline
                preload="metadata"
                className="w-full aspect-[9/16] object-cover bg-black"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

