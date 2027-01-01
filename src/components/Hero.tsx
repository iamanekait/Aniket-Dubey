import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import heroBgPoster from '../assets/images/hero_consulting_bg_1789358194495.jpg';

const HERO_VIDEO_URL = 'https://xd92d5z735f07l9p.public.blob.vercel-storage.com/AD.mp4';

interface HeroProps {
  onGetInTouch: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onGetInTouch }) => {
  return (
    <section
      id="hero"
      className="relative min-h-[88vh] min-h-[88dvh] flex items-center pt-28 pb-20 sm:pt-32 sm:pb-24 lg:pt-36 lg:pb-28 overflow-hidden bg-[#080808] border-b border-[#292929]"
    >
      {/* Background Video with Layered Gradient Overlays */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <video
          src={HERO_VIDEO_URL}
          poster={heroBgPoster}
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover object-center opacity-55 scale-105 transition-opacity duration-700"
        />
        {/* Balanced deep obsidian vignette overlays for crisp WCAG AA contrast */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#080808]/90 via-[#080808]/65 to-[#080808]/95" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#080808]/80 via-transparent to-[#080808]/80" />
        <div className="absolute inset-0 bg-grid-pattern opacity-20" />
      </div>

      {/* Subtle burnt orange ambient depth */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[620px] h-[620px] bg-[#D15301]/10 rounded-full blur-3xl pointer-events-none z-0" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="flex flex-col items-center text-center">
          {/* Primary Display Headline */}
          <h1
            className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#F5F2ED] leading-[1.12] mb-7 max-w-4xl drop-shadow-md"
            style={{ textWrap: 'balance' }}
          >
            Build Your Brand.{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F5F2ED] via-[#D15301] to-[#B94700]">
              Grow Your Business.
            </span>{' '}
            Stay Ahead.
          </h1>

          {/* Supporting Narrative */}
          <div className="max-w-2xl mx-auto space-y-4 text-base sm:text-lg text-[#F5F2ED]/88 leading-relaxed mb-10">
            <p>
              Building a successful business takes more than a great idea or an online presence. It takes the right strategy, a recognizable brand, the right technology and a consistent approach to reaching and retaining customers.
            </p>
            <p className="text-[#A6A6A6]">
              I partner with ambitious entrepreneurs, businesses and creators to bring these elements together, simplify digital complexities and create opportunities for sustainable growth.
            </p>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
            <button
              type="button"
              onClick={onGetInTouch}
              id="hero-lets-talk-cta"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm font-bold text-white bg-[#D15301] hover:bg-[#B94700] active:scale-[0.98] rounded-xl transition-all duration-200 shadow-lg shadow-[#D15301]/25 cursor-pointer w-full sm:w-auto min-h-[46px] whitespace-nowrap"
            >
              <span>Let&apos;s Talk About Your Business</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </button>

            <Link
              to="/capabilities"
              id="hero-explore-capabilities-cta"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#F5F2ED] hover:text-white bg-[#121212]/80 hover:bg-[#1a1a1a] border border-[#292929] hover:border-[#D15301]/60 rounded-xl transition-all duration-200 w-full sm:w-auto min-h-[46px] whitespace-nowrap"
            >
              <span>Explore My Capabilities</span>
            </Link>
          </div>

          {/* Quiet Trust & Markets Line */}
          <p className="mt-7 text-xs sm:text-[13px] font-medium text-[#A6A6A6] tracking-wide">
            10+ Years Experience<span className="mx-2.5 text-[#D15301]">•</span>Direct Principal Advisory<span className="mx-2.5 text-[#D15301]">•</span>US, Canada &amp; India
          </p>
        </div>
      </div>
    </section>
  );
};
