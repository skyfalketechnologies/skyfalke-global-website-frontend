import Link from 'next/link';
import PageLayout from '../components/PageLayout';
import { generateMetadata as genMeta } from '@/utils/metadata';
import { HiOutlineArrowUpRight } from 'react-icons/hi2';

const BASE = process.env.NEXT_PUBLIC_SITE_URL || 'https://skyfalke.com';

export const metadata = genMeta({
  title: 'Products | Skyfalke',
  description:
    'Skyfalke products for teams and enterprises: electronic signatures with Skyfalke Sign, unified communications with Skyfalke Connect, and cloud hosting with Skyfalke Cloud.',
  keywords: 'Skyfalke products, Skyfalke Sign, Skyfalke Connect, Skyfalke Cloud, electronic signature, communications platform',
  url: `${BASE}/products`,
  canonical: `${BASE}/products`,
});

const PRODUCTS = [
  {
    name: 'Skyfalke Sign',
    href: '/products/skyfalke-sign',
    description: 'Legally binding electronic signatures for teams and enterprises. Sign, send and manage documents from anywhere.',
    badge: 'New',
  },
  {
    name: 'Skyfalke Connect',
    href: '/products/skyfalke-connect',
    description: 'Unified connectivity and communication platform that keeps your teams and customers connected.',
  },
  {
    name: 'Skyfalke Cloud',
    href: 'https://skyfalke.co.ke/',
    description: 'Cloud infrastructure and managed hosting solutions, built for reliability and growth.',
    external: true,
  },
];

export default function ProductsPage() {
  return (
    <PageLayout>
      <div className="bg-white">
        <header className="border-b border-slate-200/90 bg-[#F4F6FA]">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-primary-600">Products</p>
            <h1 className="mt-4 max-w-3xl text-4xl font-nexa-heavy tracking-tight text-[#0B1220] sm:text-5xl">
              Software built to help your business run better
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-relaxed text-slate-600">
              Our products give teams the tools to sign, communicate and host with confidence, alongside the strategy,
              technology and marketing services we deliver.
            </p>
          </div>
        </header>

        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <ul className="grid gap-8 md:grid-cols-3">
            {PRODUCTS.map((product) => (
              <li key={product.name} className="flex">
                <Link
                  href={product.href}
                  target={product.external ? '_blank' : undefined}
                  rel={product.external ? 'noopener noreferrer' : undefined}
                  className="group flex w-full flex-col bg-[#0B1220] p-8 transition-colors hover:bg-[#303661] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-nexa-heavy text-xl tracking-tight text-white">{product.name}</span>
                    {product.badge ? (
                      <span className="text-[11px] font-semibold text-[#e0ae00]">{product.badge}</span>
                    ) : null}
                  </div>
                  <p className="mt-4 flex-1 text-sm leading-relaxed text-white/75">{product.description}</p>
                  <span className="mt-8 inline-flex items-center gap-1.5 text-sm font-semibold text-[#e0ae00]">
                    {product.external ? 'Visit site' : 'Learn more'}
                    <HiOutlineArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </PageLayout>
  );
}
