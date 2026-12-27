'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { FaArrowRight } from 'react-icons/fa';
import { useStrategyCallModal } from '@/contexts/StrategyCallModalContext';

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

export default function HeroSlider() {
  const { openModal } = useStrategyCallModal();

  return (
    <section className="bg-white" aria-labelledby="hero-heading">
      {/* Full-bleed photograph with copy */}
      <div className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-[#0B1220] pt-32 pb-14 md:pb-20">
        <video
          src="/resources/videos/hero-video.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden
          tabIndex={-1}
          className="pointer-events-none absolute inset-0 -z-20 h-full w-full object-cover object-[68%_center]"
        />
        {/* Even tint on small screens, where copy spans the full width; left-to-right fade on desktop */}
        <div
          className="absolute inset-0 -z-10 bg-[#0B1220]/75 lg:bg-transparent lg:bg-[linear-gradient(to_right,rgba(11,18,32,0.94)_0%,rgba(11,18,32,0.86)_38%,rgba(11,18,32,0.35)_66%,rgba(11,18,32,0.05)_100%)]"
          aria-hidden
        />

        {/* Keeps the transparent header legible over the bright ceiling */}
        <div
          className="absolute inset-x-0 top-0 -z-10 h-40 bg-gradient-to-b from-[#0B1220]/80 to-transparent"
          aria-hidden
        />

        <div className="container-custom w-full">
          <motion.div className="max-w-xl" variants={stagger} initial="hidden" animate="show">
            <motion.p
              variants={fadeUp}
              className="mb-6 flex items-center gap-2.5 font-nexa-heavy text-base tracking-wide text-white/90"
            >
              <motion.span
                aria-hidden
                className="h-1.5 w-1.5 rounded-full bg-[#e0ae00]"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              />
              <motion.span
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                Digital Growth Partner
              </motion.span>
            </motion.p>

            <motion.h1
              id="hero-heading"
              variants={fadeUp}
              className="font-nexa-heavy mb-6 text-[2.75rem] font-normal leading-[1.08] tracking-[-0.01em] text-white sm:text-6xl lg:text-[4.25rem]"
            >
              Make Your Next Move <span className="text-[#e0ae00]">Count</span>.
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="mb-9 max-w-[32rem] text-base leading-relaxed text-white/85 sm:text-lg"
            >
              We bring technology, marketing and business expertise together to help
              organisations work smarter, connect better and unlock new opportunities.
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:gap-8"
            >
              <button
                type="button"
                onClick={() => openModal({ intent: 'strategy' })}
                className="group inline-flex h-12 min-w-[12rem] items-center justify-center gap-3 border border-[#e0ae00] bg-[#e0ae00] px-8 font-nexa-heavy text-sm tracking-wide text-[#0B1220] shadow-[0_10px_30px_-12px_rgba(224,174,0,0.55)] transition-all duration-200 ease-out hover:-translate-y-0.5 hover:bg-[#c99d00] hover:shadow-[0_14px_34px_-12px_rgba(224,174,0,0.65)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white active:translate-y-0 active:bg-[#b38b00]"
              >
                Lets Talk
                <FaArrowRight className="shrink-0 text-[11px] transition-transform duration-200 group-hover:translate-x-1" aria-hidden />
              </button>
              <Link
                href="/how-we-work"
                className="group inline-flex h-12 min-w-[12rem] items-center justify-center gap-3 border border-white/60 bg-transparent px-8 font-nexa-heavy text-sm tracking-wide text-white transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white active:translate-y-0"
              >
                Our Work
                <FaArrowRight className="shrink-0 text-[11px] transition-transform duration-200 group-hover:translate-x-1" aria-hidden />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </div>

    </section>
  );
}
