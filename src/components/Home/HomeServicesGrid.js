'use client';

import React from 'react';
import { motion } from 'framer-motion';

const services = [
  {
    number: '01',
    image: '/images/services/Digital Presence & Branding.webp',
    title: 'Digital Presence & Branding',
    description: 'Build a strong brand, establish credibility and create digital experiences that make your business stand out.',
    tags: ['Website design & development', 'Branding & identity', 'UI/UX design', 'Graphic design', 'Creative content', 'Digital experiences'],
  },
  {
    number: '02',
    image: '/images/services/Marketing & Customer Acquisition.webp',
    title: 'Marketing & Customer Acquisition',
    description: 'Reach the right audiences, generate quality leads and turn marketing investments into measurable opportunities.',
    tags: ['Digital marketing', 'SEO', 'Search & social advertising', 'Social media management', 'Content marketing', 'Marketing strategy', 'Campaign management'],
  },
  {
    number: '03',
    image: '/images/services/Communications & Customer Engagement.webp',
    title: 'Communications & Customer Engagement',
    description: 'Strengthen relationships, communicate effectively and deliver better experiences across every customer touchpoint.',
    tags: ['Corporate communications', 'Public relations', 'Omnichannel engagement', 'Contact centre solutions', 'Customer experience', 'Bulk messaging', 'CRM & loyalty solutions'],
  },
  {
    number: '04',
    image: '/images/services/software Engineering & Digital Solutions.webp',
    title: 'Software Engineering & Digital Solutions',
    description: 'Design and build digital products, platforms and business systems that solve real-world problems and support growth.',
    tags: ['Custom software development', 'Web & mobile applications', 'Enterprise systems', 'API development', 'Systems integration', 'SaaS solutions'],
  },
  {
    number: '05',
    image: '/images/services/Cloud, AI & Business Automation.webp',
    title: 'Cloud, AI & Business Automation',
    description: 'Modernise infrastructure, automate repetitive work and use intelligent technologies to improve business performance.',
    tags: ['Cloud computing', 'Cloud infrastructure', 'Google Workspace', 'Artificial intelligence', 'AI integration', 'Workflow automation', 'DevOps', 'Cybersecurity'],
  },
  {
    number: '06',
    image: '/images/services/Geospatial & Construction Technology.webp',
    title: 'Geospatial & Construction Technology',
    description: 'Use spatial intelligence and modern technology to improve planning, infrastructure development, project management and decision-making.',
    tags: ['Geospatial technology', 'GIS & mapping', 'Remote sensing', 'Spatial data analytics', 'Construction technology', 'Digital twins', 'Infrastructure technology'],
  },
  {
    number: '07',
    image: '/images/services/Technology Strategy & Advisory.webp',
    title: 'Technology Strategy & Advisory',
    description: 'Make informed decisions, identify opportunities and develop practical strategies for digital transformation and long-term growth.',
    tags: ['Technology consulting', 'Digital transformation strategy', 'IT advisory', 'AI strategy', 'Business process improvement', 'Innovation consulting'],
  },
];

export default function HomeServicesGrid() {
  return (
    <section className="section-padding bg-[#0B1220]" aria-labelledby="services-heading">
      <div className="container-custom">
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <p className="font-nexa-heavy text-sm tracking-wide text-[#e0ae00]">What we do</p>
          <h2 id="services-heading" className="mt-4 font-nexa-heavy text-3xl leading-tight tracking-tight text-white sm:text-4xl">
            One Partner. <span className="text-[#e0ae00]">Every Opportunity to Grow.</span>
          </h2>
          <p className="mt-5 text-base leading-relaxed text-white/75 sm:text-lg">
            From technology and communications to marketing and business transformation, we bring together the
            expertise, creativity and solutions to help your organisation move forward.
          </p>
        </div>

        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {services.map((item, index) => {
            const wide = index === 0 || index === services.length - 1;
            return (
              <motion.article
                key={item.number}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: (index % 3) * 0.06 }}
                className={`group relative flex overflow-hidden bg-[#303661] ${
                  wide ? 'aspect-[4/3] lg:col-span-2 lg:aspect-auto lg:min-h-[22rem]' : 'aspect-[4/3] lg:min-h-[22rem]'
                }`}
              >
                {item.image ? (
                  <img
                    src={item.image}
                    alt=""
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                ) : (
                  <div
                    className="absolute inset-0 bg-gradient-to-br from-[#303661] via-[#1d2448] to-[#0B1220] transition-transform duration-700 group-hover:scale-105"
                    aria-hidden
                  >
                    <span className="absolute right-6 top-4 font-nexa-heavy text-[7rem] leading-none text-white/[0.06]">
                      {item.number}
                    </span>
                  </div>
                )}
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#0B1220] via-[#0B1220]/70 to-transparent"
                  aria-hidden
                />

                <div className="relative mt-auto flex w-full flex-col p-6 sm:p-7">
                  <p className="font-nexa-heavy text-sm tracking-wide text-[#e0ae00]">{item.number}</p>
                  <h3 className="mt-2 font-nexa-heavy text-xl leading-snug text-white sm:text-2xl">{item.title}</h3>
                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/80 sm:text-base">{item.description}</p>
                  <ul className="mt-4 flex flex-wrap gap-2 md:max-h-0 md:overflow-hidden md:opacity-0 md:transition-all md:duration-500 md:group-hover:max-h-40 md:group-hover:opacity-100">
                    {item.tags.map((tag) => (
                      <li key={tag} className="border border-white/25 bg-white/10 px-2.5 py-1 text-xs font-semibold text-white">
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
