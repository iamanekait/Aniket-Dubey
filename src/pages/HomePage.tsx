import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Hero } from '../components/Hero';
import { SEO } from '../components/SEO';
import { getHomeSchema } from '../utils/seoSchemas';

const CORE_CAPABILITIES = [
  {
    id: 'brand-positioning',
    number: '01',
    title: 'Brand Positioning',
    description:
      'Build a distinctive brand identity, establish your positioning and create a business people recognize and trust.',
  },
  {
    id: 'online-presence-infrastructure',
    number: '02',
    title: 'Online Presence & Infrastructure',
    description:
      'Create business platforms that enhance the way your clients experience your brand.',
  },
  {
    id: 'customer-acquisition',
    number: '03',
    title: 'Customer Acquisition',
    description:
      'Strengthen your visibility, reach qualified audiences and generate meaningful business opportunities.',
  },
  {
    id: 'business-automation',
    number: '04',
    title: 'Business Automation',
    description:
      'Leverage technology, AI and intelligent systems to simplify operations and support business scalability.',
  },
];

const TRACK_RECORD_HIGHLIGHTS = [
  {
    value: '10+ Years',
    label: 'Global brand scaling with iWebNext (Technext Technosoft)',
  },
  {
    value: '4 Capabilities',
    label: 'Brand, digital infrastructure, acquisition & automation',
  },
  {
    value: '3 Core Markets',
    label: 'Remote advisory across the US, Canada & India',
  },
];

const JOURNEY_STAGES = [
  {
    number: '01',
    title: 'Attract.',
    description:
      'Reach the right audience through a strong brand presence and targeted marketing.',
  },
  {
    number: '02',
    title: 'Convert.',
    description:
      'Turn interest into enquiries, opportunities and paying customers through effective digital experiences.',
  },
  {
    number: '03',
    title: 'Retain.',
    description:
      'Build lasting customer relationships that encourage engagement, loyalty and repeat business.',
  },
];

const AUDIENCE_SEGMENTS = [
  {
    number: '01',
    title: 'Business Owners & Founders',
    description:
      'Looking to establish a stronger brand, improve their digital presence and create new opportunities for growth.',
  },
  {
    number: '02',
    title: 'Entrepreneurs & Startups',
    description:
      'Turning ideas into businesses with the right brand identity, digital foundation and growth strategy.',
  },
  {
    number: '03',
    title: 'Creators & Independent Professionals',
    description:
      'Building personal brands, developing intellectual property and creating digital assets they own and control.',
  },
];

export const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const homeStructuredData = getHomeSchema();

  return (
    <div className="space-y-0 overflow-x-hidden bg-[#080808]">
      {/* React Helmet SEO Meta Tags */}
      <SEO
        title="Aniket Dubey | Strategic Business Advisory & Digital Growth"
        description="Build a recognizable brand, attract qualified customers, and scale with strategy, digital platforms, and AI automation across the US, Canada, and India."
        keywords="Strategic Business Advisory, Business Growth Consultant, Digital Growth Consultant, Brand Positioning, Online Presence & Infrastructure, Customer Acquisition, Business Automation, AI Advisory, AI Integration, Aniket Dubey"
        canonicalPath="/"
        ogType="website"
        breadcrumbs={[{ name: 'Home', path: '/' }]}
        jsonLd={homeStructuredData}
      />

      {/* 1. Hero Section */}
      <Hero onGetInTouch={() => navigate('/contact')} />

      {/* 2. Problem & Positioning Statement */}
      <section className="py-20 sm:py-24 bg-[#080808] border-b border-[#292929]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5">
              <h2
                className="text-2xl sm:text-4xl font-extrabold text-[#F5F2ED] tracking-tight leading-[1.18]"
                style={{ textWrap: 'balance' }}
              >
                Your Business Deserves More Than Just an Online Presence.
              </h2>
            </div>

            <div className="lg:col-span-7 space-y-5 text-base sm:text-lg text-[#A6A6A6] leading-relaxed max-w-2xl">
              <p>
                In today&apos;s competitive digital landscape, getting noticed is only the beginning.
              </p>
              <p>
                Businesses are constantly trying to attract the right audience, convert potential customers and build relationships that drive repeat business.
              </p>
              <p>
                At the same time, business owners are spending valuable time navigating technology, experimenting with AI tools and managing multiple digital platforms.
              </p>
              <div className="pt-4 border-t border-[#292929] space-y-2">
                <p className="text-[#F5F2ED] font-semibold">
                  The challenge isn&apos;t simply getting online. It&apos;s making your online presence work for your business.
                </p>
                <p className="text-[#D15301] font-bold">
                  That&apos;s where I come in.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Four Essential Capabilities */}
      <section className="py-20 sm:py-24 bg-[#080808] border-b border-[#292929]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12 sm:mb-14">
            <h2
              className="text-2xl sm:text-4xl font-extrabold text-[#F5F2ED] tracking-tight leading-[1.18] mb-4"
              style={{ textWrap: 'balance' }}
            >
              A Strategic Partner for Your Business Growth.
            </h2>
            <p className="text-base text-[#A6A6A6] leading-relaxed">
              I bring together four essential capabilities to help businesses establish, strengthen and scale their presence.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-6 lg:gap-7">
            {CORE_CAPABILITIES.map((capability) => (
              <Link
                key={capability.number}
                to={`/capabilities#${capability.id}`}
                className="group bg-[#121212] border border-[#292929] hover:border-[#D15301]/50 rounded-2xl p-6 sm:p-8 flex flex-col justify-between transition-colors duration-200"
              >
                <div>
                  <span className="text-xs font-mono tabular-nums font-semibold text-[#D15301] block mb-4">
                    {capability.number}
                  </span>
                  <h3 className="text-lg sm:text-xl font-bold text-[#F5F2ED] group-hover:text-white mb-3 leading-snug transition-colors">
                    {capability.title}
                  </h3>
                  <p className="text-sm sm:text-[15px] text-[#A6A6A6] leading-relaxed">
                    {capability.description}
                  </p>
                </div>
                <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-[#D15301] group-hover:text-[#FFA86B] transition-colors">
                  <span>Learn more</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>

          <div className="mt-10 sm:mt-12">
            <Link
              to="/capabilities"
              id="home-explore-all-capabilities"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#121212] hover:bg-[#1a1a1a] text-[#F5F2ED] hover:text-white border border-[#292929] hover:border-[#D15301]/50 rounded-xl text-sm font-semibold transition-colors duration-200 min-h-[44px] whitespace-nowrap"
            >
              <span>Explore All Capabilities</span>
              <ArrowRight className="w-4 h-4 text-[#D15301] shrink-0" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Customer Journey Sequence */}
      <section className="py-20 sm:py-24 bg-[#080808] border-b border-[#292929]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12 sm:mb-14">
            <h2
              className="text-2xl sm:text-4xl font-extrabold text-[#F5F2ED] tracking-tight leading-[1.18] mb-4"
              style={{ textWrap: 'balance' }}
            >
              Growth Is More Than Getting Traffic.
            </h2>
            <p className="text-base text-[#A6A6A6] leading-relaxed">
              A successful digital strategy connects every stage of the customer journey.
            </p>
          </div>

          <div className="border-y border-[#292929] divide-y md:divide-y-0 md:divide-x divide-[#292929] grid md:grid-cols-3">
            {JOURNEY_STAGES.map((stage) => (
              <div
                key={stage.number}
                className="py-8 md:py-10 md:px-8 first:md:pl-0 last:md:pr-0 space-y-3"
              >
                <span className="text-xs font-mono tabular-nums font-semibold text-[#D15301] block">
                  {stage.number}
                </span>
                <h3 className="text-2xl font-extrabold text-[#F5F2ED] tracking-tight">
                  {stage.title}
                </h3>
                <p className="text-sm sm:text-[15px] text-[#A6A6A6] leading-relaxed">
                  {stage.description}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-8 text-base sm:text-lg font-semibold text-[#F5F2ED] max-w-3xl">
            Every element should work together towards one objective: growing your business.
          </p>
        </div>
      </section>

      {/* 5. Practical Approach */}
      <section className="py-20 sm:py-24 bg-[#080808] border-b border-[#292929]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5">
              <h2
                className="text-2xl sm:text-4xl font-extrabold text-[#F5F2ED] tracking-tight leading-[1.18]"
                style={{ textWrap: 'balance' }}
              >
                Focus on What You Do Best. I&apos;ll Help With the Rest.
              </h2>
            </div>

            <div className="lg:col-span-7 space-y-5 text-base sm:text-lg text-[#A6A6A6] leading-relaxed max-w-2xl">
              <p>
                You started your business to build something meaningful, not to spend your days figuring out technology, managing digital platforms or keeping up with every emerging tool.
              </p>
              <p>
                My approach is to understand your business first, identify what needs to be improved and bring together the right strategy, resources and technology to move things forward.
              </p>
              <p className="pt-4 border-t border-[#292929] text-[#F5F2ED] font-semibold">
                No unnecessary complexity. No one-size-fits-all solutions. Just a practical approach aligned with your business goals.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Who I Work With */}
      <section className="py-20 sm:py-24 bg-[#080808] border-b border-[#292929]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <h2
              className="text-2xl sm:text-4xl font-extrabold text-[#F5F2ED] tracking-tight leading-[1.18]"
              style={{ textWrap: 'balance' }}
            >
              Who I Work With
            </h2>
          </div>

          <div className="divide-y divide-[#292929] border-y border-[#292929]">
            {AUDIENCE_SEGMENTS.map((segment) => (
              <div
                key={segment.number}
                className="py-7 sm:py-9 grid md:grid-cols-12 gap-3 md:gap-8 items-baseline"
              >
                <div className="md:col-span-5 flex items-baseline gap-4">
                  <span className="text-xs font-mono tabular-nums font-semibold text-[#D15301] shrink-0">
                    {segment.number}
                  </span>
                  <h3 className="text-lg sm:text-xl font-bold text-[#F5F2ED]">
                    {segment.title}
                  </h3>
                </div>
                <p className="md:col-span-7 text-sm sm:text-base text-[#A6A6A6] leading-relaxed md:pl-0 pl-8">
                  {segment.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6.5 Track Record & Scope */}
      <section className="py-14 sm:py-16 bg-[#080808] border-b border-[#292929]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#292929] border border-[#292929] rounded-2xl bg-[#121212]">
            {TRACK_RECORD_HIGHLIGHTS.map((item) => (
              <div key={item.value} className="p-6 sm:p-8 text-center sm:text-left">
                <div className="text-2xl sm:text-3xl font-extrabold text-[#D15301] tracking-tight">
                  {item.value}
                </div>
                <p className="mt-1.5 text-xs sm:text-sm text-[#A6A6A6] leading-relaxed">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Closing Call to Action */}
      <section className="py-20 sm:py-24 bg-gradient-to-r from-[#121212] via-[#642E02]/25 to-[#121212] border-b border-[#292929] relative overflow-hidden">
        <div className="absolute inset-0 bg-dot-pattern opacity-25 pointer-events-none" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#F5F2ED] tracking-tight leading-[1.14] mb-5"
            style={{ textWrap: 'balance' }}
          >
            Let&apos;s Build Something That Grows.
          </h2>
          <p className="text-base sm:text-lg text-[#A6A6A6] leading-relaxed max-w-2xl mx-auto mb-6">
            Whether you&apos;re starting something new, looking to strengthen an established business or exploring new growth opportunities, let&apos;s discuss how the right strategy and technology can help you move forward.
          </p>
          <p className="text-sm sm:text-base font-bold text-[#D15301] mb-9">
            Your vision. Your business. A smarter way to grow.
          </p>
          <Link
            to="/contact"
            id="home-final-lets-talk-cta"
            className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-[#D15301] hover:bg-[#B94700] active:scale-[0.98] text-white font-bold text-sm rounded-xl transition-all duration-200 shadow-lg shadow-[#D15301]/25 min-h-[46px] whitespace-nowrap"
          >
            <span>Let&apos;s Talk About Your Business</span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </Link>
        </div>
      </section>
    </div>
  );
};
