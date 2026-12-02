import React, { useEffect, useState } from 'react';
import { Globe, Menu, X } from 'lucide-react';
import { companyProfile } from '../data/portfolioData';

export function Navbar({ lang, setLang, t }) {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('overview');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const ids = ['overview', 'projects', 'capabilities', 'team'];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: 0.05 }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const navItems = [
    { id: 'overview', label: t.nav.overview },
    { id: 'projects', label: t.nav.projects },
    { id: 'capabilities', label: t.nav.capabilities },
    { id: 'team', label: t.nav.team },
  ];

  return (
    <header className="fixed top-3 inset-x-0 z-40 px-4 sm:px-6 lg:px-8 transition-all duration-300">
      <div
        className={`max-w-7xl mx-auto rounded-2xl px-4 sm:px-6 transition-all duration-300 ${
          scrolled
            ? 'obsidian-nav-glass-scrolled py-2.5'
            : 'obsidian-nav-glass py-3'
        }`}
      >
        <div className="flex items-center justify-between gap-4">
          {/* Brand */}
          <a href="#overview" className="flex items-center gap-3 group shrink-0">
            <div className="relative w-10 h-10 sm:w-11 sm:h-11 rounded-xl overflow-hidden border border-[#D4AF37]/45 shadow-[0_0_20px_rgba(16,185,129,0.2)] group-hover:border-[#F3D37A]/85 transition-colors bg-[#060908]">
              <img
                src={companyProfile.logo}
                alt={companyProfile.brandName}
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <div className="font-display font-bold tracking-wider text-xs sm:text-base text-[#F2EFE9] leading-tight">
                {companyProfile.brandName}
              </div>
              <div className="text-[11px] text-[#B0BAB5] tracking-wide">
                {companyProfile.brandSubtitle[lang]}
              </div>
            </div>
          </a>

          {/* Desktop Navigation Pills */}
          <nav className="hidden md:flex items-center gap-1.5 bg-[#050807]/60 border border-white/10 rounded-xl p-1">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`px-3.5 py-1.5 rounded-lg text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-gradient-to-r from-[#064E3B] to-[#0B6E52] text-[#F3D37A] border border-[#D4AF37]/45 shadow-[0_0_16px_rgba(16,185,129,0.22)]'
                      : 'text-[#B0BAB5] hover:text-[#F2EFE9] hover:bg-white/5 border border-transparent'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Language Toggle + Mobile Menu Button */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-mono-tech font-medium bg-[#0C1210]/85 border border-[#D4AF37]/30 text-[#F3D37A] hover:border-[#F3D37A]/70 hover:bg-[#10B981]/10 transition-all cursor-pointer"
              title="Switch Language"
            >
              <Globe className="w-3.5 h-3.5 text-[#10B981]" />
              <span>{lang === 'en' ? 'العربية' : 'EN'}</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle Menu"
              className="md:hidden w-9 h-9 rounded-xl bg-[#0C1210]/85 border border-[#D4AF37]/25 flex items-center justify-center text-[#F3D37A] cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Navigation */}
        {mobileMenuOpen && (
          <nav className="md:hidden mt-3 pt-3 border-t border-white/10 grid grid-cols-2 gap-2">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-3 py-2 rounded-xl text-xs font-medium text-center transition-all ${
                    isActive
                      ? 'bg-[#064E3B] text-[#F3D37A] border border-[#D4AF37]/45'
                      : 'bg-white/5 text-[#B0BAB5] border border-white/10'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
        )}
      </div>
    </header>
  );
}
