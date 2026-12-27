import React from 'react';
import { FaUserTimes, FaUnlink, FaCompass, FaChartLine } from 'react-icons/fa';

const cards = [
  {
    title: 'Unreliable service providers',
    description: 'Finding people who deliver on their promises is harder than it should be.',
    icon: FaUserTimes,
    alt: 'Icon representing unreliable service providers',
  },
  {
    title: 'Too many disconnected solutions',
    description: "Different providers, tools and platforms that don't work together.",
    icon: FaUnlink,
    alt: 'Icon representing disconnected solutions',
  },
  {
    title: 'No clear direction',
    description: 'Uncertainty about which technologies, strategies or investments will actually make a difference.',
    icon: FaCompass,
    alt: 'Icon representing lack of direction',
  },
  {
    title: 'Little to show for your investment',
    description: "Spending on technology and marketing without knowing what's working or delivering results.",
    icon: FaChartLine,
    alt: 'Icon representing unclear return on investment',
  },
];

export default function HomeProblemSection() {
  return (
    <section className="bg-[#0B1220] py-20 sm:py-24" aria-labelledby="problem-heading">
      <div className="container-custom">
        <div className="mx-auto max-w-4xl text-center">
          <p className="font-nexa-heavy text-sm tracking-wide text-[#e0ae00]">The challenge</p>
          <h2
            id="problem-heading"
            className="mt-4 font-nexa-heavy text-3xl leading-tight tracking-tight text-white sm:text-4xl md:text-[2.75rem]"
          >
            You Know Your Business <span className="text-[#e0ae00]">Can Do More.</span> So What&apos;s Holding It Back?
          </h2>
          <p className="mx-auto mt-6 max-w-3xl text-base leading-relaxed text-white/75 sm:text-lg">
            Growing a business today means keeping up with technology, reaching the right customers and finding better
            ways to operate. But knowing what needs to change and knowing where to start are two different things.
          </p>
          <p className="mt-10 font-nexa-heavy text-xl text-white sm:text-2xl">Sound familiar?</p>
        </div>

        <div className="mx-auto mt-12 grid max-w-6xl grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((card, index) => {
            const Icon = card.icon;
            return (
              <article
                key={card.title}
                data-aos="fade-up"
                data-aos-delay={index * 60}
                className="group relative flex flex-col bg-white/[0.06] p-6 transition-all duration-300 hover:-translate-y-1 hover:bg-white/[0.1] sm:p-7"
              >
                <span className="absolute inset-x-0 top-0 h-1 origin-left scale-x-50 bg-[#e0ae00] transition-transform duration-300 group-hover:scale-x-100" aria-hidden />
                <div className="flex items-center justify-between">
                  <div
                    className="flex h-12 w-12 items-center justify-center bg-[#e0ae00] text-[#0B1220]"
                    role="img"
                    aria-label={card.alt}
                  >
                    <Icon className="text-lg" aria-hidden />
                  </div>
                  <span className="font-nexa-heavy text-3xl text-white/20" aria-hidden>
                    0{index + 1}
                  </span>
                </div>
                <h3 className="mt-6 font-nexa-heavy text-lg leading-snug text-white">{card.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/70">{card.description}</p>
              </article>
            );
          })}
        </div>

        <div className="mx-auto mt-16 max-w-4xl bg-white/[0.06] px-6 py-10 text-center sm:px-10 sm:py-12">
          <p className="font-nexa-heavy text-xl leading-snug text-white sm:text-2xl">
            You don&apos;t need another vendor. You need a <span className="text-[#e0ae00]">partner</span> who understands the bigger picture.
          </p>
          <p className="mt-4 text-base leading-relaxed text-white/80 sm:text-lg">
            That&apos;s where Skyfalke comes in. We bring technology, marketing and strategy together to help you make
            better decisions and achieve more.
          </p>
        </div>
      </div>
    </section>
  );
}
