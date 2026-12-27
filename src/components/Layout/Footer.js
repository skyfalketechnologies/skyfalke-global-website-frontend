'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { apiPost } from '../../utils/api';
import {
  FaFacebook,
  FaTwitter,
  FaLinkedin,
  FaInstagram,
  FaYoutube,
  FaTiktok,
  FaGithub,
  FaReddit,
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaPaperPlane,
  FaShieldAlt,
  FaCheckCircle,
  FaTimesCircle,
  FaSpinner,
} from 'react-icons/fa';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);
  const [errorMessage, setErrorMessage] = useState('');
  const currentYear = new Date().getFullYear();

  const contactLines = [
    { icon: FaPhone, text: '+254 (0) 717 797 238', href: 'tel:+254717797238' },
    { icon: FaEnvelope, text: 'info@skyfalke.com', href: 'mailto:info@skyfalke.com' },
    { icon: FaMapMarkerAlt, text: 'Nairobi, Kenya', href: 'https://maps.google.com/?q=Nairobi,Kenya', external: true },
  ];

  const handleSubscribe = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);
    setErrorMessage('');

    try {
      if (!email) {
        throw new Error('Email address is required');
      }

      const emailRegex = /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/;
      if (!emailRegex.test(email)) {
        throw new Error('Please enter a valid email address');
      }

      const response = await apiPost('/api/subscriptions/subscribe', {
        email,
        source: 'footer',
      });

      if (response.data.success) {
        setSubmitStatus('success');
        setEmail('');
        setTimeout(() => {
          setSubmitStatus(null);
        }, 5000);
      }
    } catch (error) {
      console.error('Subscription error:', error);
      setSubmitStatus('error');

      if (error.response?.status === 429) {
        setErrorMessage('Too many attempts. Please wait a few minutes before trying again.');
      } else if (error.message) {
        setErrorMessage(error.message);
      } else if (error.response?.data?.message) {
        setErrorMessage(error.response.data.message);
      } else if (error.response?.data?.errors) {
        const errorMessages = error.response.data.errors.map((err) => err.message).join(', ');
        setErrorMessage(errorMessages);
      } else {
        setErrorMessage('Something went wrong. Please try again.');
      }
      setTimeout(() => {
        setSubmitStatus(null);
        setErrorMessage('');
      }, 5000);
    } finally {
      setIsSubmitting(false);
    }
  };

  const footerSections = [
    {
      title: 'Products',
      links: [
        { name: 'All Products', href: '/products' },
        { name: 'Skyfalke Sign', href: '/products/skyfalke-sign' },
        { name: 'Skyfalke Cloud', href: 'https://skyfalke.co.ke/', external: true },
        { name: 'Skyfalke Connect', href: '/products/skyfalke-connect' },
      ],
    },
    {
      title: 'What We Do',
      links: [
        { name: 'Capabilities', href: '/capabilities' },
        { name: 'Industries', href: '/industries' },
        { name: 'How We Work', href: '/how-we-work' },
        { name: 'Services', href: '/services' },
        { name: 'Academy', href: '/academy' },
      ],
    },
    {
      title: 'Company',
      links: [
        { name: 'About', href: '/about-us' },
        { name: 'Sustainability', href: '/sustainability' },
        { name: 'Careers', href: '/careers' },
        { name: 'Partners', href: '/partners' },
        { name: 'Shop', href: '/shop' },
      ],
    },
    {
      title: 'Insights',
      links: [
        { name: 'Blog', href: '/blog' },
        { name: 'Resources', href: '/resources' },
        { name: 'Case Studies', href: '/how-we-work/case-studies' },
        { name: 'Events', href: '/events' },
      ],
    },
    {
      title: 'Connect',
      links: [
        { name: 'Contact', href: '/contact' },
        { name: 'Schedule Consultation', href: '/schedule-consultation' },
        { name: 'Support', href: '/support' },
      ],
    },
  ];

  const socialLinks = [
    { name: 'Facebook', icon: FaFacebook, href: 'https://facebook.com/skyfalke' },
    { name: 'X', icon: FaTwitter, href: 'https://x.com/skyfalke' },
    { name: 'LinkedIn', icon: FaLinkedin, href: 'https://linkedin.com/company/skyfalke' },
    { name: 'Instagram', icon: FaInstagram, href: 'https://instagram.com/skyfalkeofficial' },
    { name: 'YouTube', icon: FaYoutube, href: 'https://youtube.com/skyfalke' },
    { name: 'TikTok', icon: FaTiktok, href: 'https://tiktok.com/@skyfalke' },
    { name: 'GitHub', icon: FaGithub, href: 'https://github.com/skyfalketechnologies' },
    // { name: 'Reddit', icon: FaReddit, href: 'https://www.reddit.com/user/skyfalke_limited' },
  ];

  return (
    <footer className="relative bg-[#0c0f14] text-white">
      {/* CTA band */}
      <div className="border-b border-white/10">
        <div className="container-custom flex flex-col gap-6 py-10 md:flex-row md:items-center md:justify-between">
          <p className="font-nexa-heavy text-2xl leading-snug tracking-tight text-white sm:text-3xl">
            Ready to reinvent what&apos;s possible for your business?
          </p>
          <Link
            href="/schedule-consultation"
            className="inline-flex shrink-0 items-center justify-center self-start bg-[#e0ae00] px-8 py-3.5 font-nexa-heavy text-sm tracking-wide text-[#0c0f14] transition-colors hover:bg-[#c99a00] md:self-auto"
          >
            Talk to Our Team
          </Link>
        </div>
      </div>

      {/* Main */}
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Brand, contact, newsletter */}
          <div className="lg:col-span-4">
            <img src="/images/logos/logo.svg" alt="Skyfalke" width={160} height={40} className="h-9 w-auto brightness-0 invert" loading="lazy" />
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-zinc-400">
              Pan-African technology and marketing partner helping businesses grow.
            </p>

            <ul className="mt-8 space-y-3">
              {contactLines.map((item) => (
                <li key={item.text}>
                  <a
                    href={item.href}
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noopener noreferrer' : undefined}
                    className="group inline-flex max-w-full items-start gap-3 text-sm text-zinc-300 transition-colors hover:text-white"
                  >
                    <item.icon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#e0ae00] transition-transform group-hover:scale-110" aria-hidden />
                    <span className="break-words">{item.text}</span>
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-10">
              <p className="font-nexa-heavy text-sm tracking-wide text-white">Newsletter</p>
              <form onSubmit={handleSubscribe} className="mt-4 flex gap-2">
                <label htmlFor="footer-newsletter-email" className="sr-only">
                  Work email address
                </label>
                <input
                  id="footer-newsletter-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email"
                  className="min-w-0 flex-1 bg-white/[0.06] px-3 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:ring-1 focus:ring-[#e0ae00]/60"
                  required
                  disabled={isSubmitting}
                  autoComplete="email"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="inline-flex shrink-0 items-center justify-center bg-[#e0ae00] px-4 text-[#0c0f14] transition-colors hover:bg-[#c99a00] disabled:opacity-60"
                  disabled={isSubmitting || submitStatus === 'success'}
                >
                  {isSubmitting ? (
                    <FaSpinner className="animate-spin" aria-hidden />
                  ) : submitStatus === 'success' ? (
                    <FaCheckCircle aria-hidden />
                  ) : (
                    <FaPaperPlane size={12} aria-hidden />
                  )}
                </button>
              </form>
              {submitStatus === 'success' && <p className="mt-2 text-xs text-emerald-400">Thanks, you&apos;re subscribed.</p>}
              {submitStatus === 'error' && <p className="mt-2 text-xs text-red-300">{errorMessage}</p>}
            </div>
          </div>

          {/* Link columns */}
          <nav aria-label="Footer" className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-8 lg:grid-cols-5 lg:gap-8">
            {footerSections.map((section) => (
              <div key={section.title}>
                <h2 className="font-nexa-heavy text-sm tracking-wide text-white">{section.title}</h2>
                <ul className="mt-5 space-y-3">
                  {section.links.map((link) => {
                    if (!link.href) return null;
                    return (
                      <li key={link.name}>
                        <Link
                          href={link.href}
                          target={link.external ? '_blank' : undefined}
                          rel={link.external ? 'noopener noreferrer' : undefined}
                          className="text-sm text-zinc-400 transition-colors hover:text-[#e0ae00]"
                        >
                          {link.name}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </nav>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="container-custom flex flex-col gap-6 py-7 md:flex-row md:items-center md:justify-between">
          <p className="text-center text-xs text-zinc-500 md:text-left">
            © {currentYear} Skyfalke Limited. All rights reserved.
          </p>

          <nav aria-label="Policies and sitemap" className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-zinc-500 md:justify-end">
            <Link href="/privacy" className="inline-flex items-center gap-1.5 text-zinc-400 transition-colors hover:text-white">
              <FaShieldAlt className="opacity-70" size={11} aria-hidden />
              Privacy
            </Link>
            <Link href="/terms" className="text-zinc-400 transition-colors hover:text-white">
              Terms
            </Link>
            <Link href="/site-map" className="text-zinc-400 transition-colors hover:text-white">
              Sitemap
            </Link>
          </nav>

          <div className="flex justify-center gap-1 md:justify-end">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.name}
                className="flex h-9 w-9 items-center justify-center rounded-full text-zinc-400 transition-colors hover:bg-white/10 hover:text-[#e0ae00]"
              >
                <social.icon size={15} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
