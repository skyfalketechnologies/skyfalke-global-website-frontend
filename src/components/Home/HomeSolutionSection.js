'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { FaArrowRight } from 'react-icons/fa';
import {
  HiOutlineGlobeAlt,
  HiOutlineUserGroup,
  HiOutlineCog6Tooth,
  HiOutlineCpuChip,
} from 'react-icons/hi2';
import { useStrategyCallModal } from '@/contexts/StrategyCallModalContext';

const SOLUTION_SECTION_IMAGE =
  'https://ik.imagekit.io/g3nahgeeu/software-icons.webp';

const pillars = [
  {
    title: 'Build a Stronger Digital Presence',
    Icon: HiOutlineGlobeAlt,
  },
  {
    title: 'Attract More Customers and Grow Revenue',
    Icon: HiOutlineUserGroup,
  },
  {
    title: 'Make Your Business Work Smarter',
    Icon: HiOutlineCog6Tooth,
  },
  {
    title: 'Unlock the Power of Modern Technology',
    Icon: HiOutlineCpuChip,
  },
];

export default function HomeSolutionSection() {
  const { openModal } = useStrategyCallModal();

  return (
    <section className="section-padding bg-[#fafbfc] border-b border-gray-100" aria-labelledby="solution-heading">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="order-2 lg:order-1 relative rounded-sm overflow-hidden shadow-[0_20px_50px_-20px_rgba(48,54,97,0.25)] border border-gray-200/80 aspect-[4/3] bg-gray-100"
          >
            <img
              src={SOLUTION_SECTION_IMAGE}
              alt="Skyfalke team and digital workspace representing integrated growth systems"
              className="absolute inset-0 w-full h-full object-cover"
              loading="lazy"
              decoding="async"
              width={960}
              height={720}
            />
            <div
              className="absolute inset-0 bg-gradient-to-tr from-[#303661]/20 via-transparent to-transparent pointer-events-none"
              aria-hidden
            />
          </motion.div>
          <div className="order-1 lg:order-2">
            <h2
              id="solution-heading"
              className="text-2xl sm:text-3xl md:text-[2rem] font-bold text-primary-600 tracking-tight leading-snug mb-6"
            >
              We Help You Build a Business That&apos;s Ready for More.
            </h2>
            <p className="text-gray-700 text-base sm:text-lg leading-relaxed mb-8">
              We bring technology, marketing and strategy together to help your business attract more customers, work
              more efficiently and create new opportunities for growth.
            </p>
            <ul className="grid gap-3 sm:grid-cols-2 mb-10">
              {pillars.map(({ title, Icon }) => (
                <li
                  key={title}
                  className="group flex items-center gap-4 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
                >
                  <span
                    className="flex h-12 w-12 shrink-0 items-center justify-center bg-[#303661] text-[#e0ae00] transition-colors duration-300 group-hover:bg-[#0B1220]"
                    aria-hidden
                  >
                    <Icon className="h-6 w-6" strokeWidth={1.5} />
                  </span>
                  <span className="font-semibold text-[#0B1220] text-[15px] sm:text-base leading-snug">{title}</span>
                </li>
              ))}
            </ul>
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
            >
              <button
                type="button"
                onClick={() => openModal({ intent: 'strategy' })}
                className="inline-flex items-center justify-center px-6 py-3.5 bg-secondary-500 text-primary-900 font-semibold text-sm sm:text-base hover:bg-secondary-600 transition-colors"
              >
                Start Your Growth Journey
                <FaArrowRight className="ml-2 text-sm" aria-hidden />
              </button>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
