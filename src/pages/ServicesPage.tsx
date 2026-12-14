import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Services } from '../components/Services';
import { SEO } from '../components/SEO';
import { getServicesSchema } from '../utils/seoSchemas';
import { ArrowRight } from 'lucide-react';
import heroCapabilitiesBg from '../assets/images/hero_capabilities_bg_1794111040974.jpg';

interface ServicesPageProps {
  onSelectService: (serviceName: string) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({ onSelectService }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleSelectService = (serviceName: string) => {
    onSelectService(serviceName);
    navigate('/contact');
  };

  const isCapabilities = location.pathname.startsWith('/capabilities');
  const activePath = isCapabilities ? '/capabilities' : '/services';
  const servicesStructuredData = getServicesSchema();

  return (
    <div className="pb-20 bg-[#080808]">
      {/* React Helmet SEO Meta Tags */}
      <SEO
        title="Capabilities & Services | Aniket Dubey | Founder-First Advisory Partner"
        description="Build. Own. Create. Sell — Explore Automated Business Platforms, Independent Creator Platforms, Independent Private Persona, and Merchandise & Online Stores."
        keywords="Build Own Create Sell, Automated Business Platforms, Independent Creator Platforms, Independent Private Persona, AI Personas, Merchandise & Online Stores, Brand Commerce, Aniket Dubey, Durgapur, West Bengal"
        canonicalPath={activePath}
        ogType="website"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: isCapabilities ? 'Capabilities' : 'Capabilities & Services', path: activePath },
        ]}
        jsonLd={servicesStructuredData}
      />

      {/* Hero Header with Background Image & Layered Overlays */}
      <section className="relative overflow-hidden border-b border-[#292929] bg-[#080808] pt-28 pb-16 sm:pt-36 sm:pb-20 lg:pt-40 lg:pb-24 mb-6">
        {/* Background Image Container */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <img
            src={heroCapabilitiesBg}
            alt="Strategic Technology Operations Center & Infrastructure"
            className="w-full h-full object-cover object-center opacity-65 scale-105 transition-opacity duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#080808]/80 via-[#080808]/60 to-[#080808]" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#080808]/70 via-transparent to-[#080808]/70" />
          <div className="absolute inset-0 bg-grid-pattern opacity-20" />
        </div>

        {/* Ambient Burnt Orange Glows */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[650px] bg-[#D15301]/10 rounded-full blur-3xl pointer-events-none z-0" />
        <div className="absolute top-1/3 right-10 w-[400px] h-[400px] bg-[#B94700]/10 rounded-full blur-3xl pointer-events-none z-0" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#D15301]/10 border border-[#D15301]/30 text-[#D15301] text-xs font-bold uppercase tracking-wider mb-4 backdrop-blur-md">
              Build. Own. Create. Sell
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-[#F5F2ED] tracking-tight leading-tight mb-4 drop-shadow-md">
              Platform, Creator & Brand Capabilities Built for Ownership and Scale.
            </h1>
            <p className="text-base sm:text-lg text-[#A6A6A6] leading-relaxed drop-shadow-sm">
              BUILD. Automated Business Platforms &bull; OWN. Independent Creator Platforms &bull; CREATE. Independent Private Persona &bull; SELL. Merchandise &amp; Online Stores.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid with Modals */}
      <Services onSelectService={handleSelectService} />

      {/* Cross-Service Advisory Banner */}
      <section className="py-16 bg-[#080808] border-t border-[#292929]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-[#121212] via-[#642E02]/30 to-[#121212] border border-[#292929] rounded-2xl p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl">
            <div className="space-y-2 max-w-2xl">
              <h3 className="text-xl sm:text-2xl font-bold text-[#F5F2ED]">
                Need a tailored combination of platforms, creator ownership, or brand commerce?
              </h3>
              <p className="text-sm text-[#A6A6A6] leading-relaxed">
                Many businesses and creators benefit from combining automated platforms, owned digital ecosystems, and custom merchandise storefronts into one cohesive strategy.
              </p>
            </div>
            <button
              onClick={() => handleSelectService('Integrated Business + Platform Advisory')}
              className="px-6 py-3.5 bg-[#D15301] hover:bg-[#B94700] active:scale-95 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all shadow-md shadow-[#D15301]/25 shrink-0 cursor-pointer inline-flex items-center gap-2"
            >
              <span>Discuss Integrated Capabilities</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
