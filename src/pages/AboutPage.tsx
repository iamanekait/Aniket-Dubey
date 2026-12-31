import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SEO } from '../components/SEO';
import { getAboutSchema } from '../utils/seoSchemas';
import { CONSULTANT_INFO } from '../data';
import heroAboutBg from '../assets/images/hero_about_bg_1794111040219.jpg';

const PHILOSOPHY_ITEMS = [
  {
    number: '01',
    title: 'Strategy Before Execution.',
    description:
      "Every business has different goals, challenges and opportunities. That's why I believe in understanding the bigger picture before recommending individual solutions.",
  },
  {
    number: '02',
    title: 'Build Brands, Not Just Businesses.',
    description:
      'A business needs more than a name and a logo. It needs a clear identity, a distinctive position and a consistent experience that builds recognition and trust.',
  },
  {
    number: '03',
    title: 'Technology Should Simplify, Not Complicate.',
    description:
      'Digital platforms, automation and AI should help businesses operate smarter, improve efficiency and create better customer experiences.',
  },
  {
    number: '04',
    title: 'Growth Should Be Intentional.',
    description:
      'Visibility without qualified traffic, traffic without conversions and customers without retention are disconnected efforts. Growth requires a strategy that brings everything together.',
  },
];

export const AboutPage: React.FC = () => {
  const aboutStructuredData = getAboutSchema();

  return (
    <div className="bg-[#080808] overflow-x-hidden">
      {/* React Helmet SEO Meta Tags */}
      <SEO
        title="About Aniket Dubey | Business Growth & Digital Advisory"
        description="Meet Aniket Dubey, a strategic partner helping entrepreneurs, founders, and creators build recognizable brands, digital presence, and sustainable growth."
        keywords="About Aniket Dubey, Business Growth Consultant, Digital Business Consultant, Brand Positioning, AI Advisory, Strategic Business Partner, West Bengal, India, United States, Canada"
        canonicalPath="/about"
        ogType="profile"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'About Aniket Dubey', path: '/about' },
        ]}
        jsonLd={aboutStructuredData}
      />

      {/* 1. Hero Header */}
      <section className="relative overflow-hidden border-b border-[#292929] bg-[#080808] pt-28 pb-16 sm:pt-36 sm:pb-20 lg:pt-40 lg:pb-24">
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <img
            src={heroAboutBg}
            alt="Executive Advisory Office & Strategy Boardroom"
            fetchPriority="high"
            decoding="async"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center opacity-55 scale-105 transition-opacity duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#080808]/85 via-[#080808]/65 to-[#080808]" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#080808]/75 via-transparent to-[#080808]/75" />
          <div className="absolute inset-0 bg-grid-pattern opacity-20" />
        </div>

        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[620px] h-[620px] bg-[#D15301]/10 rounded-full blur-3xl pointer-events-none z-0" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h1
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#F5F2ED] tracking-tight leading-[1.12] mb-5 drop-shadow-md"
            style={{ textWrap: 'balance' }}
          >
            Hi, I&apos;m Aniket Dubey.
          </h1>
          <p
            className="text-base sm:text-lg font-medium text-[#D15301] leading-relaxed max-w-2xl mx-auto"
            style={{ textWrap: 'balance' }}
          >
            A strategic partner helping businesses build recognizable brands, strengthen their digital presence, attract qualified customers and create the foundations for sustainable growth.
          </p>
        </div>
      </section>

      {/* 2. Opening Narrative & Portrait */}
      <section className="py-20 sm:py-24 bg-[#080808] border-b border-[#292929]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            {/* Portrait Column */}
            <div className="lg:col-span-5 space-y-6">
              <div className="relative rounded-2xl overflow-hidden border border-[#292929] bg-[#030303] shadow-2xl group">
                <img
                  src="https://xd92d5z735f07l9p.public.blob.vercel-storage.com/1.jpg"
                  alt="Aniket Dubey - Founder-First Business Advisory Partner"
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto max-h-[540px] object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                />
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 bg-gradient-to-t from-[#030303] via-[#030303]/85 to-transparent z-10">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#D15301]/20 border border-[#D15301]/40 text-[#D15301] text-xs font-bold uppercase tracking-wider mb-2 backdrop-blur-md">
                    <span>Founder-First Partner</span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-bold text-[#F5F2ED] tracking-tight leading-tight">
                    {CONSULTANT_INFO.name}
                  </h2>
                  <p className="text-xs sm:text-sm font-medium text-[#A6A6A6] mt-1">
                    Business Advisory Partner &bull; {CONSULTANT_INFO.experience} Experience
                  </p>
                </div>
              </div>

              <Link
                to="/contact"
                id="about-request-exploratory-call-cta"
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-4 bg-[#D15301] hover:bg-[#B94700] active:scale-95 text-white text-sm font-semibold rounded-xl transition-all shadow-lg shadow-[#D15301]/25"
              >
                <span>Request an Exploratory Call</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </Link>
            </div>

            {/* Prose Column */}
            <div className="lg:col-span-7 space-y-5 text-base sm:text-lg text-[#A6A6A6] leading-relaxed max-w-2xl">
              <h2
                className="text-2xl sm:text-3xl font-extrabold text-[#F5F2ED] tracking-tight leading-[1.18]"
                style={{ textWrap: 'balance' }}
              >
                A clear strategy. The right execution. A partner invested in your progress.
              </h2>
              <p className="text-lg sm:text-xl font-medium text-[#F5F2ED]/90 leading-snug">
                I believe businesses shouldn&apos;t have to become technology experts to succeed in an increasingly digital world.
              </p>
              <p>
                Building a business is already a demanding responsibility. Establishing a brand, reaching the right audience, managing digital platforms and keeping up with emerging technologies can quickly become distractions from the things that matter most.
              </p>
              <p>
                My approach is to bring business thinking, creative direction and technology together to make these complexities easier to navigate.
              </p>
              <p className="text-[#F5F2ED]/90">
                I work with entrepreneurs, business owners and creators to establish recognizable brands, strengthen their digital presence and build the foundations for sustainable growth.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. My Philosophy */}
      <section className="py-20 sm:py-24 bg-[#080808] border-b border-[#292929]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12 sm:mb-14">
            <h2
              className="text-2xl sm:text-4xl font-extrabold text-[#F5F2ED] tracking-tight leading-[1.18]"
              style={{ textWrap: 'balance' }}
            >
              My Philosophy
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 gap-6 lg:gap-7">
            {PHILOSOPHY_ITEMS.map((item) => (
              <div
                key={item.number}
                className="bg-[#121212] border border-[#292929] hover:border-[#D15301]/40 rounded-2xl p-6 sm:p-8 transition-colors duration-200"
              >
                <span className="text-xs font-mono tabular-nums font-semibold text-[#D15301] block mb-4">
                  {item.number}
                </span>
                <h3 className="text-lg sm:text-xl font-bold text-[#F5F2ED] mb-3 leading-snug">
                  {item.title}
                </h3>
                <p className="text-sm sm:text-[15px] text-[#A6A6A6] leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. A Partner in Your Growth Journey */}
      <section className="py-20 sm:py-24 bg-gradient-to-r from-[#121212] via-[#642E02]/20 to-[#121212] border-b border-[#292929] relative overflow-hidden">
        <div className="absolute inset-0 bg-dot-pattern opacity-25 pointer-events-none" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h2
            className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-[#F5F2ED] tracking-tight leading-[1.14] mb-7"
            style={{ textWrap: 'balance' }}
          >
            A Partner in Your Growth Journey.
          </h2>

          <div className="space-y-4 text-base sm:text-lg text-[#A6A6A6] leading-relaxed max-w-2xl mx-auto mb-8">
            <p>
              I don&apos;t believe in pushing predefined packages or unnecessary solutions.
            </p>
            <p>
              I believe in understanding your business, identifying opportunities and bringing together the capabilities needed to achieve your objectives.
            </p>
            <p>
              Whether that means building your brand from the ground up, establishing your digital infrastructure, improving customer acquisition or streamlining operations, the approach starts with your business needs.
            </p>
          </div>

          <p className="text-base sm:text-lg font-bold text-[#D15301] mb-10">
            Let&apos;s make technology work for your business, not the other way around.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/capabilities"
              id="about-explore-capabilities-cta"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#121212] hover:bg-[#1a1a1a] text-[#F5F2ED] hover:text-white border border-[#292929] hover:border-[#D15301]/60 rounded-xl text-sm font-semibold transition-colors duration-200 min-h-[46px] whitespace-nowrap"
            >
              <span>Explore My Capabilities</span>
            </Link>
            <Link
              to="/contact"
              id="about-get-in-touch-cta"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-[#D15301] hover:bg-[#B94700] active:scale-[0.98] text-white font-bold text-sm rounded-xl transition-all duration-200 shadow-lg shadow-[#D15301]/25 min-h-[46px] whitespace-nowrap"
            >
              <span>Get In Touch</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
