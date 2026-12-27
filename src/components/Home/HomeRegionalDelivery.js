'use client';

import React, { useState } from 'react';
import { COUNTRY_MARKERS, COUNTRY_PATHS, WORLD_MAP_VIEWBOX } from '@/data/worldMapPaths';

// Countries we have reached. `name` must match the country name in src/data/worldMapPaths.js.
const REGIONS = [
  {
    name: 'Africa',
    countries: [
      { name: 'Kenya', label: 'Kenya' },
      { name: 'Nigeria', label: 'Nigeria' },
      { name: 'South Africa', label: 'South Africa' },
      { name: 'Zambia', label: 'Zambia' },
      { name: 'Ghana', label: 'Ghana' },
      { name: 'Tanzania', label: 'Tanzania' },
      { name: 'Uganda', label: 'Uganda' },
      { name: 'Rwanda', label: 'Rwanda' },
      { name: 'Ethiopia', label: 'Ethiopia' },
      { name: 'Botswana', label: 'Botswana' },
      { name: 'Zimbabwe', label: 'Zimbabwe' },
      { name: 'Egypt', label: 'Egypt' },
    ],
  },
  {
    name: 'Middle East',
    countries: [{ name: 'United Arab Emirates', label: 'United Arab Emirates' }],
  },
  {
    name: 'Asia Pacific',
    countries: [
      { name: 'China', label: 'China' },
      { name: 'Taiwan', label: 'Taiwan' },
      { name: 'India', label: 'India' },
      { name: 'Malaysia', label: 'Malaysia' },
      { name: 'Singapore', label: 'Singapore' },
      { name: 'Australia', label: 'Australia' },
    ],
  },
  {
    name: 'Europe',
    countries: [
      { name: 'United Kingdom', label: 'United Kingdom' },
      { name: 'Germany', label: 'Germany' },
      { name: 'France', label: 'France' },
      { name: 'Netherlands', label: 'Netherlands' },
    ],
  },
  {
    name: 'North America',
    countries: [
      { name: 'United States of America', label: 'United States' },
      { name: 'Canada', label: 'Canada' },
    ],
  },
];

const ALL_COUNTRIES = REGIONS.flatMap((region) =>
  region.countries.map((c) => ({ ...c, region: region.name }))
);
const DELIVERY_NAMES = new Set(ALL_COUNTRIES.map((c) => c.name));
const BY_NAME = Object.fromEntries(ALL_COUNTRIES.map((c) => [c.name, c]));

export default function HomeRegionalDelivery() {
  const [activeName, setActiveName] = useState(ALL_COUNTRIES[0].name);
  const active = BY_NAME[activeName];

  const fillFor = (name) => {
    if (name === activeName) return '#e0ae00';
    if (DELIVERY_NAMES.has(name)) return '#303661';
    return '#D5DCE8';
  };

  return (
    <section className="bg-[#F4F6FA] py-20 sm:py-24" aria-labelledby="regional-heading">
      <div className="container-custom">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.7fr)] lg:gap-10">
          <div>
            <p className="font-nexa-heavy text-sm tracking-wide text-primary-600">Our footprint</p>
            <h2
              id="regional-heading"
              className="mt-4 font-nexa-heavy text-3xl leading-tight tracking-tight text-[#0B1220] sm:text-4xl"
            >
              Global Delivery and Client Engagement <span className="text-[#b38e00]">to 20+ Countries</span>
            </h2>
            <p className="mt-6 text-base leading-relaxed text-slate-600 sm:text-lg">
              We are not limited by borders. Our ambition is to reach even more countries, bringing the same standards of
              delivery to every market we serve.
            </p>
          </div>

          <div className="relative">
            <div className="relative">
              <div
                className="absolute left-6 top-6 z-10 flex items-center gap-3 bg-white px-4 py-2.5 shadow-md sm:left-8 sm:top-8"
                aria-live="polite"
              >
                <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#e0ae00]" aria-hidden />
                <span className="text-sm">
                  <span className="font-nexa-heavy text-[#0B1220]">{active.label}</span>
                  <span className="text-slate-500"> · {active.region}</span>
                </span>
              </div>
              <svg
                viewBox={WORLD_MAP_VIEWBOX}
                role="group"
                aria-label="Map of countries where Skyfalke delivers work"
                className="block h-auto w-full"
              >
                {COUNTRY_PATHS.map((country) => {
                  const isDelivery = DELIVERY_NAMES.has(country.name);
                  if (!isDelivery) {
                    return (
                      <path
                        key={country.name}
                        d={country.d}
                        fill="#D5DCE8"
                        stroke="#F4F6FA"
                        strokeWidth="0.5"
                        aria-hidden="true"
                      />
                    );
                  }
                  const selected = country.name === activeName;
                  return (
                    <path
                      key={country.name}
                      d={country.d}
                      fill={fillFor(country.name)}
                      stroke="#F4F6FA"
                      strokeWidth="0.5"
                      role="button"
                      tabIndex={0}
                      aria-label={BY_NAME[country.name].label}
                      aria-pressed={selected}
                      onClick={() => setActiveName(country.name)}
                      onMouseEnter={() => setActiveName(country.name)}
                      onFocus={() => setActiveName(country.name)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setActiveName(country.name);
                        }
                      }}
                      className={`cursor-pointer transition-colors duration-200 focus:outline-none ${selected ? '' : 'hover:fill-[#4A5690]'}`}
                    />
                  );
                })}
                {COUNTRY_MARKERS.map((m) => {
                  const selected = m.name === activeName;
                  return (
                    <circle
                      key={m.name}
                      cx={m.x}
                      cy={m.y}
                      r={selected ? 9 : 6}
                      fill={fillFor(m.name)}
                      stroke="#F4F6FA"
                      strokeWidth="1.5"
                      role="button"
                      tabIndex={0}
                      aria-label={BY_NAME[m.name].label}
                      aria-pressed={selected}
                      onClick={() => setActiveName(m.name)}
                      onMouseEnter={() => setActiveName(m.name)}
                      onFocus={() => setActiveName(m.name)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setActiveName(m.name);
                        }
                      }}
                      className="cursor-pointer transition-all duration-200 focus:outline-none"
                    />
                  );
                })}
              </svg>
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-600">
              <span className="flex items-center gap-2"><span className="h-3 w-3 bg-[#303661]" aria-hidden />Delivery country</span>
              <span className="flex items-center gap-2"><span className="h-3 w-3 bg-[#e0ae00]" aria-hidden />Selected</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
