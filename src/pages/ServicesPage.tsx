import React, { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SEO } from '../components/SEO';
import { getServicesSchema } from '../utils/seoSchemas';
import heroCapabilitiesBg from '../assets/images/hero_capabilities_bg_1794111040974.jpg';

interface ServicesPageProps {
  onSelectService: (serviceName: string) => void;
}

const CAPABILITIES = [
  {
    id: 'brand-positioning',
    number: '01',
    title: 'Brand Positioning',
    lead: 'Build a brand that stands out, communicates your value and earns recognition.',
    description:
      'From brand positioning and identity to corporate branding and creative direction, establish a consistent foundation for how your business is perceived.',
  },
  {
    id: 'online-presence-infrastructure',
    number: '02',
    title: 'Online Presence & Infrastructure',
    lead: 'Create a digital ecosystem that supports your business objectives.',
    description:
      'From business websites and ecommerce platforms to digital experiences and business systems, establish the infrastructure needed to operate and grow online.',
  },
  {
    id: 'customer-acquisition',
    number: '03',
    title: 'Customer Acquisition',
    lead: 'Get your business in front of the right people.',
    description:
      'Develop strategies that strengthen online visibility, attract qualified audiences, generate enquiries and create opportunities for customer acquisition.',
  },
  {
    id: 'business-automation',
    number: '04',
    title: 'Business Automation',
    lead: 'Make technology work smarter for your business.',
    description:
      'Explore AI integration, workflow automation and intelligent digital solutions that simplify processes, improve efficiency and reduce operational complexity.',
  },
];

const GROWTH_FLOW = ['Brand', 'Presence', 'Acquisition', 'Conversion', 'Retention', 'Growth'];

const BUSINESS_CHALLENGES = [
  {
    number: '01',
    title: 'Visibility',
    description:
      'They struggle to establish a recognizable brand and attract the right audience.',
  },
  {
    number: '02',
    title: 'Customer Acquisition',
    description:
      'They find it difficult to generate qualified traffic and meaningful enquiries.',
  },
  {
    number: '03',
    title: 'Conversion',
    description:
      'They receive visitors and enquiries but struggle to convert them into paying customers.',
  },
  {
    number: '04',
    title: 'Retention',
    description:
      'They lack the systems and customer engagement strategies required to build repeat business.',
  },
];

export const ServicesPage: React.FC<ServicesPageProps> = ({ onSelectService }) => {
  const navigate = useNavigate();
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) return;
    const targetId = hash.replace('#', '');
    const el = document.getElementById(targetId);
    if (el) {
      window.setTimeout(() => {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    }
  }, [hash]);

  const handleDiscuss = (serviceName = 'General Strategic Consulting') => {
    onSelectService(serviceName);
    navigate('/contact');
  };

  const servicesStructuredData = getServicesSchema();

  return (
    <div className="bg-[#080808] overflow-x-hidden">
      {/* React Helmet SEO Meta Tags */}
      <SEO
        title="Capabilities | Brand, Digital Infrastructure & AI Automation"
        description="Explore four connected capabilities: Brand Positioning, Online Presence & Infrastructure, Customer Acquisition, and Business Automation for scalable growth."
        keywords="Brand Positioning, Online Presence & Infrastructure, Customer Acquisition, Business Automation, AI Integration, AI Website Development, Digital Growth Services, Online Presence Optimization"
        canonicalPath="/capabilities"
        ogType="website"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Capabilities', path: '/capabilities' },
        ]}
        jsonLd={servicesStructuredData}
      />

      {/* 1. Hero Header */}
      <section className="relative overflow-hidden border-b border-[#292929] bg-[#080808] pt-28 pb-16 sm:pt-36 sm:pb-20 lg:pt-40 lg:pb-24">
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <img
            src={heroCapabilitiesBg}
            alt="Strategic Technology Operations Center & Infrastructure"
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

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h1
            className="text-3xl sm:text-[clamp(1.15rem,2.65vw,2.35rem)] sm:whitespace-nowrap font-extrabold text-[#F5F2ED] tracking-tight leading-[1.12] mb-5 drop-shadow-md"
          >
            Everything Your Business Needs to Build, Grow and Scale.
          </h1>
          <h2
            className="text-lg sm:text-2xl font-semibold text-[#D15301] tracking-tight leading-snug max-w-4xl mx-auto"
            style={{ textWrap: 'balance' }}
          >
            Focus on building your business. I&apos;ll help you navigate the strategy, technology and digital complexities along the way.
          </h2>
        </div>
      </section>

      {/* 2. The Business Problem We Address */}
      <section className="py-20 sm:py-24 bg-[#080808] border-b border-[#292929]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12 sm:mb-14">
            <span className="block text-xs font-bold uppercase tracking-wider text-[#D15301] mb-3">
              The Business Problem We Address
            </span>
            <h2
              className="text-2xl sm:text-4xl font-extrabold text-[#F5F2ED] tracking-tight leading-[1.18] mb-4"
              style={{ textWrap: 'balance' }}
            >
              Most businesses struggle with one or more of the following.
            </h2>
            <p className="text-base sm:text-lg text-[#A6A6A6] leading-relaxed">
              Growing in today&apos;s digital environment requires more than isolated tactics. These are the core bottlenecks that quietly stall progress.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
            {BUSINESS_CHALLENGES.map((challenge) => (
              <div
                key={challenge.number}
                className="bg-[#121212] border border-[#292929] hover:border-[#D15301]/40 rounded-2xl p-6 transition-colors duration-200"
              >
                <span className="text-xs font-mono tabular-nums font-semibold text-[#D15301] block mb-3">
                  {challenge.number}.
                </span>
                <h3 className="text-sm sm:text-base font-bold uppercase tracking-wide text-[#F5F2ED] mb-2.5">
                  {challenge.title}
                </h3>
                <p className="text-sm text-[#A6A6A6] leading-relaxed">
                  {challenge.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 bg-[#121212] border border-[#292929] rounded-2xl p-6 sm:p-8 lg:p-10 grid lg:grid-cols-12 gap-6 lg:gap-10 items-center">
            <div className="lg:col-span-6 space-y-3 text-sm sm:text-base text-[#A6A6A6] leading-relaxed">
              <p>
                Additionally, business owners are increasingly spending time experimenting with AI tools, learning new technologies and managing multiple digital platforms.
              </p>
              <p className="text-[#F5F2ED]/90 font-medium">
                This often distracts them from their primary responsibility: building and operating their businesses.
              </p>
            </div>
            <div className="lg:col-span-6 lg:border-l lg:border-[#292929] lg:pl-10 space-y-2.5">
              <p className="text-base sm:text-lg font-bold text-[#D15301] leading-snug">
                Technology and AI should simplify business operations and enable growth, not create additional complexity.
              </p>
              <p className="text-sm sm:text-[15px] text-[#A6A6A6] leading-relaxed">
                When implemented strategically, AI becomes a practical enabler that streamlines workflows, sharpens execution and gives you back time to focus on leading your business.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Our Capabilities */}
      <section className="py-20 sm:py-24 bg-[#080808] border-b border-[#292929]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12 sm:mb-14">
            <h2
              className="text-2xl sm:text-4xl font-extrabold text-[#F5F2ED] tracking-tight leading-[1.18]"
              style={{ textWrap: 'balance' }}
            >
              Our Capabilities
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 gap-6 lg:gap-7">
            {CAPABILITIES.map((capability) => (
              <div
                key={capability.number}
                id={capability.id}
                className="scroll-mt-28 bg-[#121212] border border-[#292929] hover:border-[#D15301]/40 rounded-2xl p-6 sm:p-8 flex flex-col justify-between transition-colors duration-200"
              >
                <div className="space-y-3">
                  <span className="text-xs font-mono tabular-nums font-semibold text-[#D15301] block">
                    {capability.number}.
                  </span>
                  <h3 className="text-xl sm:text-2xl font-bold text-[#F5F2ED] leading-snug">
                    {capability.title}
                  </h3>
                  <p className="text-sm sm:text-base font-medium text-[#F5F2ED]/90 leading-relaxed">
                    {capability.lead}
                  </p>
                  <p className="text-sm sm:text-[15px] text-[#A6A6A6] leading-relaxed">
                    {capability.description}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-[#292929]">
                  <button
                    type="button"
                    onClick={() => handleDiscuss(capability.title)}
                    className="group inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#D15301] hover:text-[#FFA86B] transition-colors cursor-pointer"
                  >
                    <span>Discuss this capability</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. One Connected Approach */}
      <section className="py-20 sm:py-24 bg-[#080808] border-b border-[#292929]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4 mb-10 sm:mb-12">
            <h2
              className="text-2xl sm:text-4xl font-extrabold text-[#F5F2ED] tracking-tight leading-[1.18]"
              style={{ textWrap: 'balance' }}
            >
              One Connected Approach. Multiple Growth Opportunities.
            </h2>
            <p className="text-base sm:text-lg text-[#A6A6A6] leading-relaxed">
              Your brand, digital presence, marketing and business operations shouldn&apos;t work in isolation.
            </p>
            <p className="text-base sm:text-lg text-[#F5F2ED] font-semibold">
              They should complement one another.
            </p>
          </div>

          <div className="border-y border-[#292929] py-7 sm:py-9 mb-10">
            <div className="flex flex-wrap items-center gap-x-3 sm:gap-x-4 gap-y-3 text-base sm:text-xl font-bold text-[#F5F2ED]">
              {GROWTH_FLOW.map((step, index) => (
                <React.Fragment key={step}>
                  <span className={index === GROWTH_FLOW.length - 1 ? 'text-[#D15301]' : 'text-[#F5F2ED]'}>
                    {step}
                  </span>
                  {index < GROWTH_FLOW.length - 1 && (
                    <ArrowRight className="w-4 h-4 text-[#D15301] shrink-0" aria-hidden="true" />
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          <p className="text-base sm:text-lg text-[#A6A6A6] leading-relaxed max-w-3xl">
            My approach is to understand where your business stands, identify what&apos;s holding it back and determine which capabilities will create the greatest value.
          </p>
        </div>
      </section>

      {/* 4. Built Around Your Business Needs */}
      <section className="py-20 sm:py-24 bg-gradient-to-r from-[#121212] via-[#642E02]/25 to-[#121212] border-b border-[#292929] relative overflow-hidden">
        <div className="absolute inset-0 bg-dot-pattern opacity-25 pointer-events-none" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h2
            className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-[#F5F2ED] tracking-tight leading-[1.14] mb-6"
            style={{ textWrap: 'balance' }}
          >
            Built Around Your Business Needs.
          </h2>
          <div className="space-y-4 text-base sm:text-lg text-[#A6A6A6] leading-relaxed max-w-2xl mx-auto mb-8">
            <p>There are no predefined solutions that work for every business.</p>
            <p>
              The scope, strategy and execution depend on your business model, objectives, audience and stage of growth.
            </p>
          </div>
          <p className="text-base sm:text-lg font-bold text-[#D15301] mb-9">
            Let&apos;s understand your business before deciding what it needs.
          </p>
          <button
            type="button"
            onClick={() => handleDiscuss('General Strategic Consulting')}
            id="capabilities-discuss-goals-cta"
            className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-[#D15301] hover:bg-[#B94700] active:scale-[0.98] text-white font-bold text-sm rounded-xl transition-all duration-200 shadow-lg shadow-[#D15301]/25 cursor-pointer min-h-[46px] whitespace-nowrap"
          >
            <span>Discuss Your Business Goals</span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </button>
        </div>
      </section>
    </div>
  );
};
