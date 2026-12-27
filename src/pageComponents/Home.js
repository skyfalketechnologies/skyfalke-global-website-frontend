'use client';

import React from 'react';
import SEOHead from '../components/SEO/SEOHead';

import HeroSlider from '../components/Home/HeroSlider';
import HomeProblemSection from '../components/Home/HomeProblemSection';
import HomeRegionalDelivery from '../components/Home/HomeRegionalDelivery';
import HomeSolutionSection from '../components/Home/HomeSolutionSection';
import HomeHowItWorks from '../components/Home/HomeHowItWorks';
import HomeServicesGrid from '../components/Home/HomeServicesGrid';
import HomeDifferentiation from '../components/Home/HomeDifferentiation';
import HomeClientSlider from '../components/Home/HomeClientSlider';
import HomeReportHighlight from '../components/Home/HomeReportHighlight';
import CreativeVideoSection from '@/components/Home/CreativeVideoSection';
import CTASection from '../components/Home/CTASection';

const HOME_TITLE = 'Skyfalke | Technology, Marketing & Communications';
const HOME_DESCRIPTION = 'Skyfalke helps businesses grow through technology, software development, cloud, AI, digital marketing and communications. Discover smarter ways to work and grow.';
const HOME_KEYWORDS =  'digital growth partner, business automation, SEO and ads, CRM workflows, AI roadmap, digital transformation Kenya, Skyfalke';
const HOME_OG_TITLE = 'Skyfalke | Technology That Moves Business Forward';
const HOME_OG_DESC = 'We bring technology, marketing and communications together to help businesses solve challenges, reach more customers and unlock new opportunities for growth.';
const HOME_TWITTER_TITLE = 'Skyfalke | Technology, Marketing & Business Growth';
const HOME_TWITTER_DESC = 'Better technology. Smarter marketing. Stronger businesses. Discover how Skyfalke helps organisations move forward.';

const Home = () => {
  return (
    <>
      <SEOHead
        skipBaseMeta
        pageType="home"
        canonical="https://skyfalke.com/"
        title={HOME_TITLE}
        description={HOME_DESCRIPTION}
        keywords={HOME_KEYWORDS}
        ogTitle={HOME_OG_TITLE}
        ogDescription={HOME_OG_DESC}
        twitterTitle={HOME_TWITTER_TITLE}
        twitterDescription={HOME_TWITTER_DESC}
        image="https://ik.imagekit.io/g3nahgeeu/hero/skyfalke-digital-tech-firm.webp?tr=w-1200,h-630,f-auto,q-auto:good"
      />

      <HeroSlider />
      <HomeProblemSection />
      <HomeRegionalDelivery />
      <HomeClientSlider />
      <HomeSolutionSection />
      <HomeHowItWorks />
      <HomeServicesGrid />
      <HomeDifferentiation />
      <HomeReportHighlight />
      <CreativeVideoSection />
      <CTASection />
    </>
  );
};

export default Home;
