'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { HiOutlineArrowUpRight } from 'react-icons/hi2';
import { useStrategyCallModal } from '@/contexts/StrategyCallModalContext';

const steps = [
  {
    number: '01',
    title: 'Understand & Strategise',
    tags: ['Business assessment', 'Opportunity identification', 'Growth roadmap'],
  },
  {
    number: '02',
    title: 'Build & Transform',
    tags: ['Software & systems', 'Digital marketing', 'Automation', 'Implementation'],
  },
  {
    number: '03',
    title: 'Measure & Grow',
    tags: ['Performance monitoring', 'Optimisation', 'Ongoing support', 'Growth opportunities'],
  },
];

export default function HomeHowItWorks() {
  const { openModal } = useStrategyCallModal();

  return (
    <section
      id="how-it-works"
      className="section-padding bg-[#8f7622] border-b border-[#7a651d]"
      aria-labelledby="how-heading"
    >
      <div className="container-custom">
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-14">
          <h2 id="how-heading" className="text-2xl sm:text-3xl font-bold text-white tracking-tight mb-4">
            A Clear Path From Business Challenges to Growth.
          </h2>
          <p className="text-white/90 text-base sm:text-lg leading-relaxed">
            We make improving your business straightforward. Our approach combines strategic thinking, practical
            solutions and continuous improvement to help you achieve meaningful results.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto mb-14">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="flex flex-col bg-white p-7 shadow-lg"
            >
              <p className="font-nexa-heavy text-sm tracking-wide text-[#8f7622]">STEP {step.number}</p>
              <h3 className="mt-3 font-nexa-heavy text-xl leading-snug text-[#0B1220]">{step.title}</h3>
              <ul className="mt-6 flex flex-wrap gap-2">
                {step.tags.map((tag) => (
                  <li key={tag} className="bg-[#F4F6FA] px-2.5 py-1 text-xs font-semibold text-[#303661]">
                    {tag}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <div className="mx-auto max-w-3xl text-center">
          <p className="font-nexa-heavy text-xl sm:text-2xl text-white">Ready to take your business further?</p>
          <p className="mt-3 text-white/90 text-base sm:text-lg">Let&apos;s explore what&apos;s possible for your business.</p>
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => openModal({ intent: 'strategy' })}
              className="inline-flex items-center justify-center gap-2 bg-[#0B1220] px-7 py-3.5 font-nexa-heavy text-sm tracking-wide text-white transition-colors hover:bg-[#303661]"
            >
              Book Your Free Consultation
              <HiOutlineArrowUpRight className="h-4 w-4" aria-hidden />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
