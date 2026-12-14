import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Briefcase,
  Layers,
  Compass,
  Target,
  Zap,
  ChevronRight,
} from 'lucide-react';
import { Hero } from '../components/Hero';
import { SEO, createCaseStudySEOProps } from '../components/SEO';
import { getHomeSchema } from '../utils/seoSchemas';
import {
  SERVICES,
  PERSONAL_MANIFESTO,
  CONSULTANT_INFO,
  FOUNDER_FIRST_ADVANTAGES,
  PORTFOLIO_PROJECTS,
} from '../data';
import { PortfolioProject } from '../types';

export const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const [selectedGalleryCategory, setSelectedGalleryCategory] = useState<string>('All');
  const [selectedCaseStudyModal, setSelectedCaseStudyModal] = useState<PortfolioProject | null>(null);

  const galleryCategories = [
    { label: 'All', value: 'All' },
    { label: 'BUILD.', value: 'Automated Business Platforms' },
    { label: 'OWN.', value: 'Independent Creator Platforms' },
    { label: 'CREATE.', value: 'Independent Private Persona' },
    { label: 'SELL.', value: 'Merchandise & Online Stores' },
  ];

  const filteredProjects =
    selectedGalleryCategory === 'All'
      ? PORTFOLIO_PROJECTS.slice(0, 4)
      : PORTFOLIO_PROJECTS.filter((p) => p.category === selectedGalleryCategory);

  const homeStructuredData = getHomeSchema();

  return (
    <div className="space-y-0 overflow-x-hidden">
      {/* React Helmet SEO Meta Tags */}
      <SEO
        title="Aniket Dubey | Founder-First Strategic Business Advisory Partner"
        description="Founder-first strategic business advisory partner with 10+ years of experience helping founders and growing businesses with strategic consulting, content marketing, and managed IT services."
        keywords="Founder-First Business Advisory, Strategic Business Advisory Partner, Business Consultant, Strategic Content Marketing, Managed IT Services, Technology Strategy, Durgapur, West Bengal, SME Growth, Aniket Dubey"
        canonicalPath="/"
        ogType="website"
        breadcrumbs={[{ name: 'Home', path: '/' }]}
        jsonLd={homeStructuredData}
      />

      {/* Hero Section */}
      <Hero
        onBookConsultation={() => navigate('/contact')}
        onGetInTouch={() => navigate('/contact')}
      />

      {/* Founder-First Strategic Advantage Section */}
      <section className="py-16 sm:py-20 bg-[#080808] relative overflow-hidden border-b border-[#292929]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D15301]/10 border border-[#D15301]/30 text-[#D15301] text-xs font-semibold uppercase tracking-wider mb-3">
              <Zap className="w-3.5 h-3.5 text-[#D15301]" />
              <span>The Founder-First Promise</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#F5F2ED] tracking-tight mb-4">
              What It Means to Have a Founder-First Advisory Partner.
            </h2>
            <p className="text-sm sm:text-base text-[#A6A6A6] leading-relaxed">
              Traditional consultancies sell hourly retainers and academic slides. A founder-first partner sits in your corner — protecting your bandwidth, aligning commercial strategy with technical capability, and providing radical operational candor.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {FOUNDER_FIRST_ADVANTAGES.map((adv, idx) => {
              const icons = [ShieldCheck, Compass, Layers, Target];
              const IconComp = icons[idx % icons.length];
              return (
                <div
                  key={idx}
                  className="bg-[#121212] hover:bg-[#171717] border border-[#292929] hover:border-[#D15301]/40 rounded-2xl p-5 sm:p-6 transition-all duration-300 group flex flex-col justify-between shadow-lg hover:shadow-[#D15301]/10"
                >
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-[#080808] border border-[#292929] flex items-center justify-center text-[#D15301] mb-5 group-hover:scale-110 transition-transform">
                      <IconComp className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-semibold text-[#D15301] block mb-1">
                      {adv.tagline}
                    </span>
                    <h3 className="text-base sm:text-lg font-bold text-[#F5F2ED] mb-2">
                      {adv.title}
                    </h3>
                    <p className="text-xs text-[#A6A6A6] leading-relaxed">
                      {adv.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Personal Advisory Principles / Manifesto */}
      <section className="py-16 sm:py-20 bg-[#080808] border-b border-[#292929]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-14">
            <span className="text-xs font-bold uppercase tracking-wider text-[#D15301] mb-2 block">
              Advisory Philosophy
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#F5F2ED] tracking-tight mb-4">
              How I Think & Advise
            </h2>
            <p className="text-sm sm:text-base text-[#A6A6A6] leading-relaxed">
              Consulting is only as valuable as its real-world implementation. Here are the core convictions that anchor every client engagement I undertake.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {PERSONAL_MANIFESTO.map((item, idx) => (
              <div
                key={idx}
                className="bg-[#121212] border border-[#292929] hover:border-[#D15301]/40 rounded-2xl p-5 sm:p-6 flex flex-col justify-between transition-all duration-300 group shadow-lg"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-[#080808] border border-[#292929] flex items-center justify-center text-[#D15301] mb-4 font-bold text-sm group-hover:scale-105 transition-transform">
                    0{idx + 1}
                  </div>
                  <h3 className="text-base font-bold text-[#F5F2ED] mb-1">{item.principle}</h3>
                  <span className="text-xs font-semibold text-[#D15301] block mb-3">{item.tagline}</span>
                  <p className="text-xs text-[#A6A6A6] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Media Gallery & Case Study Spotlight Section */}
      <section
        id="media-gallery"
        className="py-16 sm:py-24 bg-[#080808] border-b border-[#292929] relative"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#D15301]/10 border border-[#D15301]/30 text-[#D15301] text-xs font-bold uppercase tracking-wider mb-3">
                <Briefcase className="w-3.5 h-3.5 text-[#D15301]" />
                <span>Media Gallery & Proof of Work</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-[#F5F2ED] tracking-tight">
                Case Studies & Practice Highlights.
              </h2>
              <p className="text-xs sm:text-sm text-[#A6A6A6] mt-2 max-w-xl">
                Build. Own. Create. Sell — Explore how we solve operational, creator, privacy-first AI persona, and brand commerce challenges.
              </p>
            </div>

            {/* Filter Pills */}
            <div className="flex flex-wrap gap-2">
              {galleryCategories.map((cat) => (
                <button
                  key={cat.value}
                  onClick={() => setSelectedGalleryCategory(cat.value)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer min-h-[36px] ${
                    selectedGalleryCategory === cat.value
                      ? 'bg-[#D15301] text-white shadow-md shadow-[#D15301]/25 font-bold'
                      : 'bg-[#121212] text-[#A6A6A6] hover:text-white border border-[#292929] hover:border-[#D15301]/40'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          {/* Cards Grid - Symmetrical 2x2 layout for the four case study blocks */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className={`bg-[#121212] hover:bg-[#171717] border border-[#292929] hover:border-[#D15301]/40 rounded-2xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 group hover:-translate-y-1 shadow-lg hover:shadow-[#D15301]/10 ${
                  filteredProjects.length === 1 ? 'md:col-span-2 max-w-2xl mx-auto w-full' : ''
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#080808] border border-[#292929] text-[#D15301]">
                      {project.tag}
                    </span>
                    <span className="text-[11px] text-[#A6A6A6] font-medium">
                      {project.clientType}
                    </span>
                  </div>

                  <h3 className="text-base sm:text-xl font-bold text-[#F5F2ED] mb-1.5 group-hover:text-[#D15301] transition-colors leading-snug">
                    {project.title}
                  </h3>

                  <p className="text-xs sm:text-sm font-semibold text-[#D15301] mb-3 leading-snug">
                    {project.subtitle}
                  </p>

                  <p className="text-xs sm:text-sm text-[#F5F2ED]/85 leading-relaxed mb-4 whitespace-pre-line line-clamp-4">
                    {project.solution}
                  </p>

                  {/* Outcome highlight */}
                  <div className="p-3.5 rounded-xl bg-[#080808] border border-[#292929] mb-4">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#D15301] block mb-1">
                      The Outcome
                    </span>
                    <p className="text-xs text-[#F5F2ED]/90 leading-relaxed">
                      {project.outcomeSummary}
                    </p>
                    {project.closingStatement && (
                      <p className="text-xs font-bold text-[#D15301] mt-1.5">
                        {project.closingStatement}
                      </p>
                    )}
                  </div>

                  {/* Pain Points preview bullets */}
                  <div className="space-y-1.5 pt-3 border-t border-[#292929] mb-5">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#A6A6A6] block mb-1">
                      Key Pain Points Addressed
                    </span>
                    {project.painPoints.slice(0, 3).map((point, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs text-[#A6A6A6]">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#D15301] shrink-0 mt-0.5" />
                        <span className="leading-snug text-[#F5F2ED]/80">{point}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-[#292929] flex flex-col gap-2">
                  <button
                    onClick={() => setSelectedCaseStudyModal(project)}
                    className="inline-flex items-center justify-between w-full text-xs font-semibold text-[#F5F2ED] hover:text-[#D15301] transition-colors py-1 cursor-pointer"
                  >
                    <span>View Full Case Study Breakdown</span>
                    <ChevronRight className="w-4 h-4 text-[#D15301]" />
                  </button>
                  <Link
                    to="/capabilities"
                    className="inline-flex items-center justify-between w-full text-[11px] text-[#A6A6A6] hover:text-[#D15301] transition-colors"
                  >
                    <span>Explore practice capabilities</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/capabilities"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#121212] hover:bg-[#171717] text-[#F5F2ED] hover:text-white border border-[#292929] hover:border-[#D15301]/40 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all min-h-[44px]"
            >
              <span>Explore All Advisory Capabilities & Services</span>
              <ArrowRight className="w-4 h-4 text-[#D15301]" />
            </Link>
          </div>
        </div>

        {/* Case Study Detail Modal with Dynamic JSON-LD Injection */}
        {selectedCaseStudyModal && (
          <>
            {/* Dynamic Case-Study-Specific JSON-LD Schema & Metadata Injection */}
            <SEO
              {...createCaseStudySEOProps(selectedCaseStudyModal, {
                pagePath: `/#case-study-${selectedCaseStudyModal.id}`,
              })}
            />

            <div
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200"
              role="dialog"
              aria-modal="true"
            >
              <div className="bg-[#080808] border border-[#292929] rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl space-y-6">
                {/* Header */}
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#121212] border border-[#292929] text-[#D15301]">
                        {selectedCaseStudyModal.tag}
                      </span>
                      <span className="text-xs text-[#A6A6A6] font-medium">
                        {selectedCaseStudyModal.clientType}
                      </span>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold text-[#F5F2ED] leading-snug">
                      {selectedCaseStudyModal.title}
                    </h3>
                    <p className="text-xs sm:text-sm font-semibold text-[#D15301] mt-1">
                      {selectedCaseStudyModal.subtitle}
                    </p>
                  </div>
                  <button
                    onClick={() => setSelectedCaseStudyModal(null)}
                    className="text-[#A6A6A6] hover:text-white p-1 rounded-lg bg-[#121212] border border-[#292929] hover:bg-[#171717] text-sm cursor-pointer shrink-0"
                    aria-label="Close dialog"
                  >
                    ✕
                  </button>
                </div>

                {/* Content */}
                <div className="space-y-5 text-xs sm:text-sm">
                  <div>
                    <h4 className="text-[11px] font-bold uppercase tracking-wider text-[#D15301] mb-1.5">
                      The Challenge
                    </h4>
                    <p className="text-[#A6A6A6] leading-relaxed whitespace-pre-line">
                      {selectedCaseStudyModal.challenge}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-[11px] font-bold uppercase tracking-wider text-[#D15301] mb-2">
                      The Pain Points
                    </h4>
                    <div className="space-y-2">
                      {selectedCaseStudyModal.painPoints.map((point, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-[#F5F2ED]/85">
                          <CheckCircle2 className="w-4 h-4 text-[#D15301] shrink-0 mt-0.5" />
                          <span>{point}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-[#121212] border border-[#292929]">
                    <h4 className="text-[11px] font-bold uppercase tracking-wider text-[#D15301] mb-1.5">
                      The Opportunity
                    </h4>
                    <p className="text-[#F5F2ED]/90 leading-relaxed">
                      {selectedCaseStudyModal.opportunity}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-[11px] font-bold uppercase tracking-wider text-[#D15301] mb-1.5">
                      How We Help
                    </h4>
                    <p className="text-[#F5F2ED]/90 leading-relaxed whitespace-pre-line">
                      {selectedCaseStudyModal.solution}
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-[#D15301]/10 border border-[#D15301]/30">
                    <h4 className="text-[11px] font-bold uppercase tracking-wider text-[#D15301] mb-1.5">
                      The Outcome
                    </h4>
                    <p className="text-[#F5F2ED] leading-relaxed">
                      {selectedCaseStudyModal.outcomeSummary}
                    </p>
                    {selectedCaseStudyModal.closingStatement && (
                      <p className="text-sm font-extrabold text-[#D15301] mt-2">
                        {selectedCaseStudyModal.closingStatement}
                      </p>
                    )}
                  </div>

                  <div>
                    <h4 className="text-[11px] font-bold uppercase tracking-wider text-[#D15301] mb-2">
                      Core Focus Areas
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedCaseStudyModal.toolsAndFrameworks.map((tool, idx) => (
                        <span
                          key={idx}
                          className="px-2.5 py-1 rounded-md bg-[#121212] border border-[#292929] text-[11px] text-[#A6A6A6]"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="pt-4 border-t border-[#292929] flex flex-col sm:flex-row items-center justify-between gap-3">
                  <button
                    onClick={() => setSelectedCaseStudyModal(null)}
                    className="w-full sm:w-auto px-4 py-2 text-xs font-medium text-[#A6A6A6] hover:text-[#F5F2ED] bg-[#121212] border border-[#292929] hover:bg-[#171717] rounded-lg cursor-pointer"
                  >
                    Close Case Study
                  </button>
                  <button
                    onClick={() => {
                      setSelectedCaseStudyModal(null);
                      navigate('/contact');
                    }}
                    className="w-full sm:w-auto px-4 py-2 text-xs font-bold uppercase tracking-wider text-white bg-[#D15301] hover:bg-[#B94700] active:scale-95 rounded-lg cursor-pointer shadow-md shadow-[#D15301]/25"
                  >
                    Schedule Consultation for Similar Growth
                  </button>
                </div>
              </div>
            </div>
          </>
        )}
      </section>

      {/* Core Practice Areas Overview */}
      <section className="py-16 sm:py-20 bg-[#080808] border-b border-[#292929]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#D15301] mb-2 block">
                Build. Own. Create. Sell
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-[#F5F2ED] tracking-tight">How I Can Support Your Business</h2>
            </div>
            <Link
              to="/capabilities"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#D15301] hover:text-[#B94700] transition-colors"
            >
              <span>Explore Detailed Scope & Deliverables</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {SERVICES.map((s) => (
              <div
                key={s.id}
                className="bg-[#121212] border border-[#292929] hover:border-[#D15301]/40 rounded-2xl p-5 sm:p-6 flex flex-col justify-between transition-all shadow-lg"
              >
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#D15301] px-2 py-0.5 rounded-full bg-[#080808] border border-[#292929] inline-block mb-3">
                    {s.tag}
                  </span>
                  <h3 className="text-base sm:text-lg font-bold text-[#F5F2ED] mb-1">{s.title}</h3>
                  <p className="text-xs text-[#A6A6A6] mb-4">{s.subtitle}</p>
                  <p className="text-xs text-[#A6A6A6] leading-relaxed line-clamp-3 mb-4">
                    {s.description}
                  </p>
                </div>
                <Link
                  to="/capabilities"
                  className="text-xs font-semibold text-[#D15301] hover:text-[#B94700] inline-flex items-center gap-1 pt-3 border-t border-[#292929] min-h-[36px]"
                >
                  <span>Learn more</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Personal Engagement Call to Action Banner */}
      <section className="py-14 sm:py-16 bg-gradient-to-r from-[#121212] via-[#642E02]/30 to-[#121212] border-y border-[#292929] relative overflow-hidden shadow-2xl">
        <div className="absolute inset-0 bg-dot-pattern opacity-30 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left relative z-10">
          <div className="max-w-2xl">
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#D15301] block mb-1">
              Direct Advisory With Aniket Dubey
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#F5F2ED]">
              Ready to untangle operational complexity?
            </h2>
            <p className="text-sm text-[#A6A6A6] mt-1">
              Connect with Aniket for a focused discovery conversation regarding Automated Business Platforms, Independent Creator Platforms, Independent Private Persona, or Merchandise &amp; Online Stores.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0 w-full sm:w-auto">
            <Link
              to="/capabilities"
              className="w-full sm:w-auto px-5 py-3.5 bg-transparent hover:bg-[#D15301] text-[#D15301] hover:text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all border border-[#D15301] text-center min-h-[44px] flex items-center justify-center shadow-md shadow-black/40"
            >
              Explore Capabilities
            </Link>
            <a
              href={CONSULTANT_INFO.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-6 py-3.5 bg-[#D15301] hover:bg-[#B94700] active:scale-95 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all shadow-lg shadow-[#D15301]/25 inline-flex items-center justify-center gap-2 text-center min-h-[44px]"
            >
              <span>Book Consultation</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
