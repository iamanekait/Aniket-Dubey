import React, { useState, useEffect } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { Menu, X, Phone, ArrowUpRight, Linkedin, Instagram } from 'lucide-react';
import { CONSULTANT_INFO } from '../data';
import { BrandMark } from './BrandLogo';

interface NavbarProps {
  onBookConsultation?: () => void;
}

export const Navbar: React.FC<NavbarProps> = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on Escape key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  // Lock body scroll on small screens when drawer is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'About', path: '/about' },
    { label: 'Capabilities', path: '/capabilities' },
    { label: 'Recognition', path: '/recognition' },
    { label: 'Contact', path: '/contact' },
  ];

  return (
    <>
      <header
        id="main-navbar"
        className={`fixed top-0 left-0 right-0 z-50 w-full pt-[env(safe-area-inset-top,0px)] transition-all duration-300 border-b ${
          isScrolled || mobileMenuOpen
            ? 'bg-[#080808]/95 backdrop-blur-md border-[#292929] shadow-lg shadow-black/50'
            : 'bg-[#080808]/85 backdrop-blur-sm border-[#292929]/70'
        }`}
      >
        <div
          className={`max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 transition-all duration-300 ${
            isScrolled ? 'py-2.5 sm:py-3' : 'py-3 sm:py-3.5'
          }`}
        >
          <div className="flex items-center justify-between gap-2.5 sm:gap-4">
            {/* Brand */}
            <Link
              to="/"
              id="nav-brand-link"
              onClick={() => setMobileMenuOpen(false)}
              className="group flex items-center gap-2 sm:gap-3 focus:outline-none focus:ring-2 focus:ring-[#D15301] rounded-lg py-0.5 pr-1 min-w-0 lg:shrink-0"
            >
              <BrandMark size={48} className="group-hover:scale-105 transition-transform shrink-0" />
              <div className="flex flex-col justify-center min-w-0">
                <span className="text-[15px] sm:text-lg font-bold text-[#F5F2ED] tracking-tight leading-tight group-hover:text-[#D15301] transition-colors truncate">
                  Aniket Dubey
                </span>
                <span className="text-[9.5px] sm:text-xs font-medium text-[#A6A6A6] tracking-[0.04em] sm:tracking-wider uppercase leading-tight mt-0.5 truncate">
                  Business Advisory Partner
                </span>
              </div>
            </Link>

            {/* Desktop Navigation with React Router NavLinks - lg breakpoint for optimal spacing */}
            <nav className="hidden lg:flex items-center space-x-1 xl:space-x-1.5" aria-label="Main Navigation">
              {navLinks.map((link) => (
                <NavLink
                  key={link.label}
                  to={link.path}
                  id={`nav-link-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
                  className={({ isActive }) =>
                    `px-3 xl:px-3.5 py-2 text-xs xl:text-sm font-medium rounded-lg transition-all whitespace-nowrap ${
                      isActive
                        ? 'bg-[#D15301]/15 text-[#D15301] border border-[#D15301]/30 font-semibold'
                        : 'text-[#A6A6A6] hover:text-[#F5F2ED] hover:bg-[#171717]'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>

            {/* Direct CTA & Contact Action */}
            <div className="hidden lg:flex items-center gap-3 shrink-0">
              <div className="flex items-center gap-1.5 border-r border-[#292929] pr-3">
                <a
                  href={CONSULTANT_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Aniket Dubey LinkedIn Profile"
                  className="p-2 text-[#A6A6A6] hover:text-[#D15301] hover:bg-[#171717] rounded-lg transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href={CONSULTANT_INFO.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Aniket Dubey Instagram Profile"
                  className="p-2 text-[#A6A6A6] hover:text-[#D15301] hover:bg-[#171717] rounded-lg transition-colors"
                >
                  <Instagram className="w-4 h-4" />
                </a>
              </div>

              <a
                href={CONSULTANT_INFO.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                id="nav-book-consultation-btn"
                className="inline-flex items-center justify-center gap-2 px-3.5 xl:px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white bg-[#D15301] hover:bg-[#B94700] active:scale-95 rounded-lg transition-all shadow-md shadow-[#D15301]/20 hover:shadow-[#D15301]/30 cursor-pointer whitespace-nowrap"
              >
                <span>Book Consultation</span>
                <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
              </a>
            </div>

            {/* Mobile & Tablet action buttons - matched 44x44px touch targets */}
            <div className="flex lg:hidden items-center gap-2 shrink-0">
              <a
                href={`tel:${CONSULTANT_INFO.phone}`}
                id="mobile-nav-call-btn"
                className="w-11 h-11 flex items-center justify-center text-[#D15301] hover:text-white bg-[#121212] border border-[#292929] rounded-xl active:scale-95 transition-all"
                aria-label="Call directly"
              >
                <Phone className="w-[18px] h-[18px]" />
              </a>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                id="nav-mobile-toggle-btn"
                className="relative w-11 h-11 flex items-center justify-center text-[#F5F2ED] hover:text-white bg-[#121212] border border-[#292929] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D15301] cursor-pointer active:scale-95 transition-colors"
                aria-label={mobileMenuOpen ? 'Close Menu' : 'Open Menu'}
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-navigation-drawer"
              >
                <Menu
                  className={`w-5 h-5 absolute transition-all duration-200 ease-out ${
                    mobileMenuOpen ? 'opacity-0 rotate-90 scale-75' : 'opacity-100 rotate-0 scale-100'
                  }`}
                  aria-hidden="true"
                />
                <X
                  className={`w-5 h-5 absolute transition-all duration-200 ease-out ${
                    mobileMenuOpen ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 -rotate-90 scale-75'
                  }`}
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>
        </div>

        {/* Mobile & Tablet Drawer Menu - smooth open/close CSS grid-row + opacity + slide transition */}
        <div
          id="mobile-navigation-drawer"
          aria-hidden={!mobileMenuOpen}
          className={`lg:hidden grid transition-[grid-template-rows,opacity,visibility,border-color] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] border-t ${
            mobileMenuOpen
              ? 'grid-rows-[1fr] opacity-100 visible pointer-events-auto border-[#292929]'
              : 'grid-rows-[0fr] opacity-0 invisible pointer-events-none border-transparent'
          }`}
        >
          <div className="overflow-hidden">
            <div
              className={`bg-[#080808]/98 px-4 pt-3 pb-safe shadow-2xl backdrop-blur-xl max-h-[calc(100dvh-5rem)] overflow-y-auto transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                mobileMenuOpen ? 'translate-y-0' : '-translate-y-2'
              }`}
            >
              <div className="max-w-7xl mx-auto">
                <div className="flex flex-col space-y-1">
                  {navLinks.map((link) => (
                    <NavLink
                      key={link.label}
                      to={link.path}
                      onClick={() => setMobileMenuOpen(false)}
                      className={({ isActive }) =>
                        `px-4 py-3 text-sm font-medium rounded-xl transition-colors flex items-center justify-between min-h-[44px] ${
                          isActive
                            ? 'bg-[#D15301]/20 text-[#D15301] font-semibold border border-[#D15301]/30'
                            : 'text-[#A6A6A6] hover:text-[#F5F2ED] hover:bg-[#171717]'
                        }`
                      }
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 opacity-60 shrink-0" />
                    </NavLink>
                  ))}
                </div>

                <div className="pt-4 mt-3 border-t border-[#292929] space-y-3 pb-2">
                  <a
                    href={`tel:${CONSULTANT_INFO.phone}`}
                    className="flex items-center gap-3 px-4 py-3 text-xs text-[#F5F2ED] bg-[#121212] rounded-xl border border-[#292929] min-h-[44px]"
                  >
                    <Phone className="w-4 h-4 text-[#D15301] shrink-0" />
                    <span>Call: {CONSULTANT_INFO.formattedPhone}</span>
                  </a>

                  <a
                    href={CONSULTANT_INFO.bookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full flex items-center justify-center gap-2 py-3 px-4 text-xs font-bold uppercase tracking-wider text-white bg-[#D15301] hover:bg-[#B94700] active:scale-95 rounded-xl shadow-md shadow-[#D15301]/25 cursor-pointer min-h-[44px]"
                  >
                    <span>Book Consultation</span>
                    <ArrowUpRight className="w-4 h-4 shrink-0" />
                  </a>

                  {/* Social Channels */}
                  <div className="grid grid-cols-2 gap-2.5 pt-1">
                    <a
                      href={CONSULTANT_INFO.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 px-3 py-2.5 bg-[#121212] border border-[#292929] rounded-xl text-xs font-medium text-[#F5F2ED] hover:text-[#D15301] min-h-[44px]"
                    >
                      <Linkedin className="w-4 h-4 text-[#D15301] shrink-0" />
                      <span>LinkedIn</span>
                    </a>
                    <a
                      href={CONSULTANT_INFO.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 px-3 py-2.5 bg-[#121212] border border-[#292929] rounded-xl text-xs font-medium text-[#F5F2ED] hover:text-[#D15301] min-h-[44px]"
                    >
                      <Instagram className="w-4 h-4 text-[#D15301] shrink-0" />
                      <span>Instagram</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Backdrop overlay for mobile drawer - smooth fade on open/close */}
      <div
        onClick={() => setMobileMenuOpen(false)}
        className={`fixed inset-0 z-40 bg-black/70 backdrop-blur-sm lg:hidden transition-opacity duration-300 ease-out ${
          mobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        aria-hidden="true"
      />
    </>
  );
};
