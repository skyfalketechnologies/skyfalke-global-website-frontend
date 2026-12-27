'use client';

import React, { useCallback, useEffect, useId, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  HiBars3,
  HiChevronDown,
  HiOutlineArrowRight,
  HiOutlinePhone,
  HiXMark,
} from 'react-icons/hi2';
import { useStrategyCallModal } from '@/contexts/StrategyCallModalContext';

const TRANSITION = 'transition-all duration-200 ease-out';

// Menu content, grouped by theme so each dropdown scans in one pass.
const industryGroups = [
  {
    label: 'Commerce & finance',
    items: [
      { name: 'Financial Services', href: '/industries/financial-services', description: 'Trust, risk, and omnichannel service.' },
      { name: 'Retail', href: '/industries/retail', description: 'Omnichannel commerce and loyalty.' },
      { name: 'Real Estate', href: '/industries/real-estate', description: 'Portfolios, transactions, and experience.' },
      { name: 'Media & Communications', href: '/industries/media-communications', description: 'Audience, content, and monetization.' },
    ],
  },
  {
    label: 'Public & social',
    items: [
      { name: 'Health Care', href: '/industries/health-care', description: 'Clinical workflows and patient journeys.' },
      { name: 'Education', href: '/industries/education', description: 'Digital learning at institutional scale.' },
      { name: 'Public Service', href: '/industries/public-service', description: 'Citizen services and secure infrastructure.' },
      { name: 'Law & Justice', href: '/industries/law-justice', description: 'Legal operations, compliance, and secure systems.' },
    ],
  },
  {
    label: 'Industry & infrastructure',
    items: [
      { name: 'Agriculture', href: '/industries/agriculture', description: 'Supply chains, agritech, and rural commerce.' },
      { name: 'Automobile', href: '/industries/automobile', description: 'Connected mobility and customer experience.' },
      { name: 'Engineering & Construction', href: '/industries/engineering-construction', description: 'Delivery, safety, and capital efficiency.' },
      { name: 'Logistics', href: '/industries/logistics', description: 'Network design, visibility, and resilience.' },
    ],
  },
];

const capabilityGroups = [
  {
    label: 'Strategy & transformation',
    items: [
      { name: 'AI', href: '/capabilities/ai', description: 'Strategy, governance, and responsible adoption.', badge: 'New' },
      { name: 'Cloud & AI', href: '/capabilities/cloud-ai', description: 'Cloud foundations and AI built to run at scale.' },
      { name: 'Digital', href: '/capabilities/digital', description: 'Products, channels, and operating models.' },
    ],
  },
  {
    label: 'Data & growth',
    items: [
      { name: 'Data & Technology', href: '/capabilities/data-technology', description: 'Platforms, analytics, and engineering.', badge: 'Trending' },
      { name: 'Marketing & Sales', href: '/capabilities/marketing-sales', description: 'Growth, revenue, and commercial excellence.' },
      { name: 'Geospatial', href: '/capabilities/geospatial', description: 'Location intelligence for planning and operations.' },
    ],
  },
  {
    label: 'Delivery & operations',
    items: [
      { name: 'Managed Services', href: '/capabilities/managed-services', description: 'Run, secure, and continuously improve.' },
      { name: 'Construction', href: '/capabilities/construction', description: 'Digital delivery, site visibility, and project controls.' },
    ],
  },
];

const MENUS = {
  industries: {
    label: 'Industries',
    groups: industryGroups,
    allLink: { name: 'All industries', href: '/industries' },
  },
  capabilities: {
    label: 'Capabilities',
    groups: capabilityGroups,
    allLink: { name: 'All capabilities', href: '/capabilities' },
  },
  how: {
    label: 'How We Work',
    groups: [
      {
        label: null,
        items: [
          { name: 'Solutions', href: '/how-we-work/solutions', description: 'What we deliver across the stack.' },
          { name: 'Case Studies', href: '/how-we-work/case-studies', description: 'Evidence of outcomes and impact.' },
          { name: 'From Idea to Impact', href: '/how-we-work/from-idea-to-impact', description: 'How engagements move end to end.' },
        ],
      },
    ],
    allLink: { name: 'All How We Work', href: '/how-we-work' },
  },
  about: {
    label: 'About Us',
    groups: [
      {
        label: 'Who we are',
        items: [
          { name: 'Our Commitments', href: '/about-us/commitments', description: 'Principles that guide our work.' },
          { name: 'Our Diverse Meritocracy', href: '/about-us/meritocracy', description: 'Talent, equity, and performance.' },
        ],
      },
      {
        label: 'Impact',
        items: [
          { name: 'Social Responsibility', href: '/about-us/social-responsibility', description: 'Communities and stakeholders.' },
          { name: 'Environmental Sustainability', href: '/about-us/environmental-sustainability', description: 'Climate and resource stewardship.' },
        ],
      },
    ],
    allLink: { name: 'All About Us', href: '/about-us' },
  },
};

const MENU_ORDER = ['industries', 'capabilities', 'how', 'about'];

// Plain text label: no box, ring or caps, so it reads as a quiet status note.
function ItemBadge({ badge, dark = false }) {
  if (!badge) return null;
  const color = dark
    ? badge === 'New' ? 'text-secondary-500' : 'text-emerald-300'
    : badge === 'New' ? 'text-primary-700' : 'text-emerald-700';
  return <span className={`text-[11px] font-semibold tracking-normal ${color}`}>{badge}</span>;
}

// Desktop mega panel: one column per group, text-only rows.
function MegaColumns({ groups }) {
  return (
    <div className="grid gap-10 lg:grid-cols-3 lg:gap-0">
      {groups.map((group) => (
        <div key={group.label} className="lg:px-8 first:lg:pl-0 last:lg:pr-0">
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/50">{group.label}</p>
          <ul>
            {group.items.map((item) => (
              <li key={item.name} className="last:border-b-0">
                <Link
                  href={item.href}
                  className="group block py-3.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600"
                >
                  <span className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] font-semibold leading-snug tracking-tight text-white group-hover:text-secondary-500">
                    {item.name}
                    <ItemBadge badge={item.badge} dark />
                  </span>
                  {item.description ? (
                    <span className="mt-1 block text-xs leading-relaxed text-white/70">{item.description}</span>
                  ) : null}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

const Header = () => {
  const pathname = usePathname();
  const { openModal } = useStrategyCallModal();
  const baseId = useId();

  const headerRef = useRef(null);
  const navShellRef = useRef(null);
  const leaveTimerRef = useRef(null);
  const menuButtonRef = useRef(null);

  const [isScrolled, setIsScrolled] = useState(false);
  const [headerHeight, setHeaderHeight] = useState(72);
  const [activeDesktop, setActiveDesktop] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState(null);

  // The homepage hero photo runs behind the header, so the bar uses light text there
  // and stays see-through until the user scrolls or opens a menu.
  const isHome = pathname === '/';
  const onDark = isScrolled || isHome;
  const isTransparent = isHome && !isScrolled && !activeDesktop && !mobileOpen;

  const clearLeaveTimer = useCallback(() => {
    if (leaveTimerRef.current) {
      clearTimeout(leaveTimerRef.current);
      leaveTimerRef.current = null;
    }
  }, []);

  const openDesktop = useCallback(
    (key) => {
      clearLeaveTimer();
      setActiveDesktop(key);
    },
    [clearLeaveTimer]
  );

  const scheduleCloseDesktop = useCallback(() => {
    clearLeaveTimer();
    leaveTimerRef.current = setTimeout(() => setActiveDesktop(null), 220);
  }, [clearLeaveTimer]);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const el = headerRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(() => setHeaderHeight(el.offsetHeight));
    ro.observe(el);
    setHeaderHeight(el.offsetHeight);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setMobileSection(null);
    setActiveDesktop(null);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileOpen]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setActiveDesktop(null);
        setMobileOpen(false);
        setMobileSection(null);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    if (!activeDesktop) return undefined;
    const onPointer = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setActiveDesktop(null);
      }
    };
    document.addEventListener('pointerdown', onPointer);
    return () => document.removeEventListener('pointerdown', onPointer);
  }, [activeDesktop]);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileOpen(false);
        setMobileSection(null);
      } else {
        setActiveDesktop(null);
      }
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const isActiveHref = (href) => {
    if (!href || href.startsWith('#')) return false;
    const path = href.split('#')[0].split('?')[0];
    if (path === '/' && pathname === '/') return true;
    if (path !== '/' && pathname?.startsWith(path)) return true;
    return false;
  };

  const megaPanel = (key, children) => {
    if (activeDesktop !== key) return null;
    return (
      <div
        id={`${baseId}-panel-${key}`}
        role="region"
        onMouseEnter={() => openDesktop(key)}
        onMouseLeave={scheduleCloseDesktop}
        className="header-mega-animate fixed inset-x-0 z-[60] bg-primary-600 shadow-[0_24px_64px_-20px_rgba(15,23,42,0.14)]"
        style={{ top: headerHeight }}
      >
        <div className="mx-auto w-full max-w-[1280px] px-4 py-11 sm:px-6 lg:px-8">{children}</div>
      </div>
    );
  };

  // Compact dropdown for the single-column menus (How We Work, About Us, Products).
  const simplePanel = (key) => {
    if (activeDesktop !== key) return null;
    const menu = MENUS[key];
    return (
      <div
        id={`${baseId}-panel-${key}`}
        role="menu"
        className="absolute left-0 top-full z-[60] min-w-[19.5rem] max-w-[22rem] pt-2"
      >
        <div className="header-mega-animate bg-primary-600 py-2 shadow-[0_16px_48px_-12px_rgba(15,23,42,0.12)]">
          {menu.groups.map((group, groupIdx) => (
            <div key={group.label ?? `group-${groupIdx}`} className={groupIdx > 0 ? 'mt-1' : ''}>
              {group.label ? (
                <p className="px-4 pb-1 pt-2.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/50">
                  {group.label}
                </p>
              ) : null}
              {group.items.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  role="menuitem"
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noopener noreferrer' : undefined}
                  className={`block px-4 py-2.5 ${TRANSITION} focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600 ${
                    isActiveHref(item.href)
                      ? 'bg-white/10 text-secondary-500'
                      : 'text-white/90 hover:bg-white/10'
                  }`}
                >
                  <span className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] font-semibold leading-snug tracking-tight text-white">
                    {item.name}
                    <ItemBadge badge={item.badge} dark />
                  </span>
                  {item.description ? (
                    <span className="mt-0.5 block text-xs leading-relaxed text-white/70">{item.description}</span>
                  ) : null}
                </Link>
              ))}
            </div>
          ))}
          {menu.allLink ? (
            <Link
              href={menu.allLink.href}
              role="menuitem"
              className="block px-4 py-3 text-[13px] font-semibold text-secondary-500 hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600"
            >
              {menu.allLink.name}
            </Link>
          ) : null}
        </div>
      </div>
    );
  };

  const dropdownTriggerClass = (key) =>
    `group inline-flex items-center gap-1 rounded-md px-2.5 py-2 text-[13px] font-medium tracking-tight ${TRANSITION} focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${
      onDark ? 'focus-visible:outline-white' : 'focus-visible:outline-primary-600'
    } ${
      onDark
        ? activeDesktop === key
          ? 'text-white'
          : 'text-white hover:text-white'
        : activeDesktop === key
          ? 'text-primary-700'
          : 'text-slate-700 hover:text-primary-700'
    }`;

  const chevronNavClass = (open) =>
    `h-4 w-4 shrink-0 ${TRANSITION} ${onDark ? 'text-white' : 'text-slate-500'} ${open ? 'rotate-180' : ''}`;

  const toggleMobileSection = (id) => {
    setMobileSection((prev) => (prev === id ? null : id));
  };

  const closeMobile = () => setMobileOpen(false);

  return (
    <>
      <header
        ref={headerRef}
        className={`fixed left-0 right-0 top-0 z-50 ${TRANSITION} ${
          isTransparent
            ? 'bg-transparent shadow-none'
            : onDark
              ? 'bg-[#303661] shadow-[0_8px_30px_-12px_rgba(0,0,0,0.25)] backdrop-blur-md'
              : 'bg-[#F8FAFC] shadow-none'
        }`}
      >
        <nav
          ref={navShellRef}
          aria-label="Primary"
          className="mx-auto flex h-[4.25rem] w-full max-w-[1280px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8 md:h-[4.5rem]"
        >
          <div className="flex min-w-0 shrink-0 items-center gap-5 lg:gap-8">
            <Link
              href="/"
              className="flex shrink-0 items-center gap-3 rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600"
            >
              <img
                src="/images/logos/logo.svg"
                alt="Skyfalke"
                className={`h-8 w-auto md:h-9 ${onDark ? 'brightness-0 invert' : ''} ${TRANSITION}`}
                width={140}
                height={36}
                loading="eager"
              />
            </Link>

            <span
              className={`hidden h-7 w-px shrink-0 lg:block ${onDark ? 'bg-white/15' : 'bg-slate-200/90'}`}
              aria-hidden
            />
          </div>

          <div className="mx-2 hidden min-w-0 flex-1 flex-wrap items-center justify-center gap-1 lg:flex">
            {MENU_ORDER.map((key) => {
              const menu = MENUS[key];
              const isMega = key === 'industries' || key === 'capabilities';
              return (
                <div
                  key={key}
                  className="relative"
                  onMouseEnter={() => openDesktop(key)}
                  onMouseLeave={scheduleCloseDesktop}
                >
                  <button
                    type="button"
                    className={dropdownTriggerClass(key)}
                    aria-haspopup="true"
                    aria-expanded={activeDesktop === key}
                    aria-controls={`${baseId}-panel-${key}`}
                    id={`${baseId}-btn-${key}`}
                    onFocus={() => openDesktop(key)}
                    onBlur={(e) => {
                      if (!e.currentTarget.parentElement?.contains(e.relatedTarget)) scheduleCloseDesktop();
                    }}
                    onClick={() => setActiveDesktop((p) => (p === key ? null : key))}
                  >
                    {menu.label}
                    <HiChevronDown className={chevronNavClass(activeDesktop === key)} aria-hidden />
                  </button>
                  {isMega ? null : simplePanel(key)}
                </div>
              );
            })}

            <Link href="/products" className={dropdownTriggerClass('products')}>
              Products
            </Link>

            <span
              className={`mx-1 hidden h-5 w-px shrink-0 self-center lg:block ${onDark ? 'bg-white/15' : 'bg-slate-200/90'}`}
              aria-hidden
            />

            <Link
              href="/tech-ai"
              className={`hidden lg:inline-flex items-center rounded-md px-2.5 py-2 text-[13px] font-medium tracking-tight underline-offset-[10px] ${TRANSITION} focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${
                onDark
                  ? 'text-white decoration-white/40 hover:underline hover:decoration-white focus-visible:outline-white'
                  : 'text-slate-700 decoration-slate-300/80 hover:text-primary-700 hover:underline hover:decoration-primary-400/60 focus-visible:outline-primary-600'
              }`}
            >
              Tech &amp; AI
            </Link>

            <Link
              href="/sustainability"
              className={`hidden lg:inline-flex rounded-md px-2.5 py-2 text-[13px] font-medium tracking-tight underline-offset-[10px] ${TRANSITION} focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${
                onDark
                  ? 'text-white decoration-white/40 hover:underline hover:decoration-white focus-visible:outline-white'
                  : 'text-slate-700 decoration-slate-300/80 hover:text-primary-700 hover:underline hover:decoration-primary-400/60 focus-visible:outline-primary-600'
              }`}
            >
              Sustainability
            </Link>
          </div>

          <div className="flex shrink-0 items-center gap-3">
            <button
              type="button"
              onClick={() => {
                openModal({ intent: 'strategy' });
                setMobileOpen(false);
              }}
              className={`hidden lg:inline-flex items-center justify-center gap-2 rounded-none px-4 py-2.5 text-sm shadow-sm ${TRANSITION} hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 active:translate-y-[0.5px] ${
                onDark
                  ? 'bg-secondary-500 font-semibold text-primary-900 hover:bg-secondary-400 focus-visible:outline-white'
                  : 'bg-[#0B1220] font-medium text-white hover:bg-primary-800 focus-visible:outline-primary-600'
              }`}
            >
              <HiOutlinePhone className="h-4 w-4 shrink-0" aria-hidden />
              Get Started
            </button>

            <button
              ref={menuButtonRef}
              type="button"
              className={`inline-flex items-center justify-center rounded-lg p-2.5 lg:hidden ${TRANSITION} focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${
                onDark
                  ? 'text-white hover:bg-white/10 focus-visible:outline-white'
                  : 'text-slate-800 hover:bg-slate-200/60 focus-visible:outline-primary-600'
              }`}
              aria-expanded={mobileOpen}
              aria-controls={`${baseId}-mobile-menu`}
              onClick={() => setMobileOpen((o) => !o)}
            >
              <span className="sr-only">{mobileOpen ? 'Close menu' : 'Open menu'}</span>
              {mobileOpen ? <HiXMark className="h-6 w-6" aria-hidden /> : <HiBars3 className="h-6 w-6" aria-hidden />}
            </button>
          </div>
        </nav>

        {/* Desktop mega overlays (fixed, outside nav flex) */}
        {megaPanel(
          'industries',
          <div>
            <div className="mb-10 flex flex-col gap-4 pb-2 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-xl">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/50">Industries</p>
                <h2 className="mt-2 text-xl font-semibold tracking-tight text-white">Sector depth, enterprise rigor</h2>
                <p className="mt-2 text-sm leading-relaxed text-white/70">
                  Explore how we support transformation and growth across regulated and commercial environments.
                </p>
              </div>
              <Link
                href="/industries"
                className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-secondary-500 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600"
              >
                All industries
                <HiOutlineArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
            <MegaColumns groups={industryGroups} />
          </div>
        )}

        {megaPanel(
          'capabilities',
          <div>
            <div className="mb-10 flex flex-col gap-4 pb-2 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-xl">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/50">Capabilities</p>
                <h2 className="mt-2 text-xl font-semibold tracking-tight text-white">How we deliver value</h2>
                <p className="mt-2 text-sm leading-relaxed text-white/70">
                  Integrated services from strategy through execution-aligned to outcomes, not silos.
                </p>
              </div>
              <Link
                href="/capabilities"
                className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-secondary-500 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600"
              >
                All capabilities
                <HiOutlineArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
            <MegaColumns groups={capabilityGroups} />
          </div>
        )}
      </header>

      {/* Mobile + tablet overlay */}
      {mobileOpen ? (
        <div className="fixed inset-0 z-[70] lg:hidden" id={`${baseId}-mobile-menu`}>
          <button
            type="button"
            className="absolute inset-0 bg-slate-900/40 backdrop-blur-[2px]"
            aria-label="Close menu"
            onClick={closeMobile}
          />
          <div
            className="header-mega-animate absolute inset-0 flex max-h-[100dvh] flex-col bg-[#F8FAFC] max-sm:rounded-none sm:left-auto sm:right-0 sm:top-0 sm:h-full sm:max-w-md sm:border-l sm:border-slate-200/90 sm:shadow-2xl"
            role="dialog"
            aria-modal="true"
            aria-labelledby={`${baseId}-mobile-title`}
          >
            <div className="flex items-center justify-between border-b border-slate-200/90 px-4 py-4 sm:px-5">
              <p id={`${baseId}-mobile-title`} className="text-sm font-semibold tracking-tight text-slate-900">
                Menu
              </p>
              <button
                type="button"
                className="rounded-lg p-2 text-slate-600 hover:bg-slate-200/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600"
                onClick={closeMobile}
              >
                <HiXMark className="h-6 w-6" aria-hidden />
                <span className="sr-only">Close</span>
              </button>
            </div>

            <div className="flex-1 overflow-y-auto overscroll-contain px-4 py-4 sm:px-5">
              <div className="space-y-1">
                {MENU_ORDER.map((key) => {
                  const menu = MENUS[key];
                  const open = mobileSection === key;
                  return (
                    <div key={key} className="rounded-lg border border-slate-200/80 bg-white/90">
                      <button
                        type="button"
                        className="flex w-full items-center justify-between px-4 py-3.5 text-left text-sm font-semibold text-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600"
                        aria-expanded={open}
                        onClick={() => toggleMobileSection(key)}
                      >
                        {menu.label}
                        <HiChevronDown className={`h-4 w-4 text-slate-500 ${TRANSITION} ${open ? 'rotate-180' : ''}`} />
                      </button>
                      {open ? (
                        <div className="border-t border-slate-100 px-2 py-2">
                          {menu.groups.map((group, groupIdx) => (
                            <div key={group.label ?? `group-${groupIdx}`} className="pb-1 last:pb-0">
                              {group.label ? (
                                <p className="px-3 pb-1 pt-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-400">
                                  {group.label}
                                </p>
                              ) : null}
                              {group.items.map((item) => (
                                <Link
                                  key={item.name}
                                  href={item.href}
                                  target={item.external ? '_blank' : undefined}
                                  rel={item.external ? 'noopener noreferrer' : undefined}
                                  className="block rounded-md px-3 py-2.5 text-sm text-slate-800 hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600"
                                  onClick={closeMobile}
                                >
                                  <span className="flex flex-wrap items-center gap-x-2 gap-y-1 font-semibold text-slate-900">
                                    {item.name}
                                    <ItemBadge badge={item.badge} />
                                  </span>
                                  {item.description ? (
                                    <span className="mt-0.5 block text-xs leading-relaxed text-slate-500">{item.description}</span>
                                  ) : null}
                                </Link>
                              ))}
                            </div>
                          ))}
                          {menu.allLink ? (
                            <Link
                              href={menu.allLink.href}
                              className="mt-1 block rounded-md border-t border-slate-100 px-3 pb-1 pt-3 text-[13px] font-semibold text-primary-700 hover:text-primary-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600"
                              onClick={closeMobile}
                            >
                              {menu.allLink.name}
                            </Link>
                          ) : null}
                        </div>
                      ) : null}
                    </div>
                  );
                })}

                <Link
                  href="/products"
                  className="block rounded-lg border border-slate-200/80 bg-white/90 px-4 py-3.5 text-sm font-semibold text-slate-900 hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600"
                  onClick={closeMobile}
                >
                  Products
                </Link>

                <Link
                  href="/tech-ai"
                  className="block rounded-lg border border-slate-200/80 bg-white/90 px-4 py-3.5 text-sm font-semibold text-slate-900 hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600"
                  onClick={closeMobile}
                >
                  Tech &amp; AI
                </Link>

                <Link
                  href="/about-us/environmental-sustainability"
                  className="block rounded-lg border border-slate-200/80 bg-white/90 px-4 py-3.5 text-sm font-semibold text-slate-900 hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600"
                  onClick={closeMobile}
                >
                  Sustainability
                </Link>
              </div>
            </div>

            <div className="border-t border-slate-200/90 p-4 sm:p-5">
              <button
                type="button"
                onClick={() => {
                  openModal({ intent: 'strategy' });
                  setMobileOpen(false);
                }}
                className={`inline-flex w-full items-center justify-center gap-2 rounded-none bg-[#0B1220] py-3.5 text-sm font-medium text-white shadow-sm ${TRANSITION} hover:bg-primary-800 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600`}
              >
                <HiOutlinePhone className="h-4 w-4 shrink-0" aria-hidden />
                Get Started
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
};

export default Header;
