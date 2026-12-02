import React from 'react';
import { Globe, ArrowUpRight } from 'lucide-react';
import { companyProfile } from '../data/portfolioData';

export function Navbar({ lang, setLang, t }) {
  return (
    <header className="sticky top-4 z-40 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto obsidian-nav-glass rounded-2xl px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
        {/* Brand */}
        <a href="#overview" className="flex items-center gap-3 group">
          <div className="relative w-11 h-11 rounded-xl overflow-hidden border border-[#D4AF37]/45 shadow-[0_0_20px_rgba(16,185,129,0.2)] group-hover:border-[#F3D37A]/80 transition-colors shrink-0 bg-[#060908]">
            <img
              src={companyProfile.logo}
              alt={companyProfile.brandName}
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <div className="font-display font-bold tracking-wider text-sm sm:text-base text-[#F2EFE9] flex items-center gap-2">
              {companyProfile.brandName}
            </div>
            <div className="text-[11px] text-[#9CA8A2] tracking-wide">
              {companyProfile.brandSubtitle[lang]}
            </div>
          </div>
        </a>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-7 text-sm text-[#9CA8A2]">
          <a href="#overview" className="hover:text-[#F3D37A] transition-colors">
            {t.nav.overview}
          </a>
          <a href="#projects" className="hover:text-[#F3D37A] transition-colors">
            {t.nav.projects}
          </a>
          <a href="#capabilities" className="hover:text-[#F3D37A] transition-colors">
            {t.nav.capabilities}
          </a>
          <a href="#team" className="hover:text-[#F3D37A] transition-colors">
            {t.nav.team}
          </a>
          <a href="#contact" className="hover:text-[#F3D37A] transition-colors">
            {t.nav.contact}
          </a>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-mono-tech font-medium bg-[#0C1210]/80 border border-[#D4AF37]/25 text-[#F3D37A] hover:border-[#F3D37A]/60 hover:bg-[#10B981]/10 transition-all cursor-pointer"
            title="Switch Language"
          >
            <Globe className="w-3.5 h-3.5 text-[#10B981]" />
            <span>{lang === 'en' ? 'العربية' : 'EN'}</span>
          </button>

          <a
            href="#contact"
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-gradient-to-r from-[#064E3B] to-[#0B6E52] text-[#F2EFE9] border border-[#D4AF37]/45 hover:border-[#F3D37A] hover:shadow-[0_0_24px_rgba(16,185,129,0.3)] transition-all"
          >
            <span>{t.nav.cta}</span>
            <ArrowUpRight className="w-4 h-4 text-[#F3D37A]" />
          </a>
        </div>
      </div>
    </header>
  );
}
