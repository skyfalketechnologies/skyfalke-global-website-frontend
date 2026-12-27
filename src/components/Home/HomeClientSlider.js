'use client';

import React from 'react';

const customers = [
  {
    id: 1,
    name: 'Talmar Computers',
    logo: 'https://ik.imagekit.io/g3nahgeeu/customers/tc.webp?tr=w-240,f-auto,q-auto:good',
    alt: 'Talmar Computers company logo',
  },
  {
    id: 2,
    name: 'MKA Advocates',
    logo: 'https://ik.imagekit.io/g3nahgeeu/customers/mka.webp?tr=w-240,f-auto,q-auto:good',
    alt: 'MKA Advocates law firm logo',
  },
  {
    id: 3,
    name: 'CFAO Motors',
    logo: '/images/customers/cfao.png',
    alt: 'CFAO Motors company logo',
  },
  {
    id: 4,
    name: 'Quickmart',
    logo: 'https://ik.imagekit.io/g3nahgeeu/customers/qm.png?tr=w-240,f-auto,q-auto:good',
    alt: 'Quickmart retail brand logo',
  },
  {
    id: 5,
    name: 'Total Energies',
    logo: 'https://ik.imagekit.io/g3nahgeeu/customers/te.png?tr=w-240,f-auto,q-auto:good',
    alt: 'Total Energies brand logo',
  },
  {
    id: 6,
    name: 'Automobile Warehouse',
    logo: 'https://ik.imagekit.io/g3nahgeeu/customers/awl.png?tr=w-240,f-auto,q-auto:good',
    alt: 'Automobile Warehouse company logo',
  },
  {
    id: 7,
    name: 'Shell',
    logo: 'https://ik.imagekit.io/g3nahgeeu/icons/shell-seeklogo.png',
    alt: 'Shell company logo',
  },
  {
    id: 8,
    name: 'Nyali Golf & Country Club',
    logo: '/images/customers/nyali-golf.png',
    alt: 'Nyali Golf & Country Club logo',
  },
  {
    id: 9,
    name: 'FSD Africa',
    logo: '/images/customers/fsd-africa.png',
    alt: 'FSD Africa logo',
  },
  {
    id: 10,
    name: 'Safaricom',
    logo: '/images/customers/safaricom.png',
    alt: 'Safaricom logo',
    imgClass: 'h-14 w-auto max-w-[12rem] sm:h-16',
  },
];

export default function HomeClientSlider() {
  const duplicatedCustomers = [...customers, ...customers, ...customers];

  return (
    <section className="py-12 border-y border-gray-100 bg-[#fafbfc]" aria-label="Client logos">
      <div className="container-custom">
        <div className="mx-auto max-w-5xl">
          <div className="relative" aria-label="Client logos">
            <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-12 bg-gradient-to-r from-[#fafbfc] to-transparent sm:w-16" />
            <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-12 bg-gradient-to-l from-[#fafbfc] to-transparent sm:w-16" />
            <div className="flex overflow-hidden">
              <div className="marquee-slide flex shrink-0 items-center gap-10 pr-10 sm:gap-14 sm:pr-14">
                {duplicatedCustomers.map((customer, i) => (
                  <div
                    key={`${customer.id}-${i}`}
                    className="flex h-12 shrink-0 items-center justify-center sm:h-14"
                  >
                    <img
                      src={customer.logo}
                      alt={customer.alt}
                      width={140}
                      height={56}
                      loading="lazy"
                      decoding="async"
                      className={`${customer.imgClass ?? 'h-9 w-auto max-w-[9rem] sm:h-10'} object-contain opacity-60 grayscale transition-all duration-300 hover:opacity-100 hover:grayscale-0`}
                      onError={(e) => {
                        e.target.style.display = 'none';
                        const el = e.target.nextElementSibling;
                        if (el) el.classList.replace('hidden', 'flex');
                      }}
                    />
                    <span className="hidden h-full items-center justify-center text-center text-xs font-semibold text-gray-400">
                      {customer.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
