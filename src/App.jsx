import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowDownRight,
  Building2,
  Camera,
  CheckCircle2,
  Clock3,
  Cpu,
  FolderKanban,
  Globe2,
  LayoutGrid,
  ListFilter,
  MapPin,
  Monitor,
  Search,
  ServerCog,
  Smartphone,
  Sparkles,
  Users,
} from 'lucide-react';
import { Navbar } from './components/Navbar';
import { ProjectCard } from './components/ProjectCard';
import { ProjectTable } from './components/ProjectTable';
import { ProjectModal } from './components/ProjectModal';
import { companyProfile, projects, teamMembers } from './data/portfolioData';
import { translations } from './data/i18n';

export default function App() {
  const [lang, setLang] = useState('ar');
  const [statusFilter, setStatusFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState('grid');
  const [selectedProject, setSelectedProject] = useState(null);

  const t = translations[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  const stats = useMemo(() => {
    const total = projects.length;
    const delivered = projects.filter(
      (p) => p.deliveryStatus === 'delivered' || p.deliveryStatus === 'maintenance'
    ).length;
    const inProgress = projects.filter((p) => p.deliveryStatus === 'in-progress').length;
    const avgCompletion =
      total > 0
        ? Math.round(projects.reduce((acc, p) => acc + p.completion, 0) / total)
        : 0;
    return { total, delivered, inProgress, avgCompletion };
  }, []);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return projects.filter((p) => {
      const matchesStatus = statusFilter === 'all' || p.deliveryStatus === statusFilter;
      const matchesCat =
        categoryFilter === 'all' ||
        (Array.isArray(p.categories) ? p.categories.includes(categoryFilter) : p.category === categoryFilter);
      const matchesSearch =
        !q ||
        p.title.en.toLowerCase().includes(q) ||
        p.title.ar.toLowerCase().includes(q) ||
        p.clientSector.en.toLowerCase().includes(q) ||
        p.clientSector.ar.toLowerCase().includes(q) ||
        p.code.toLowerCase().includes(q) ||
        p.techStack.some((tech) => tech.toLowerCase().includes(q)) ||
        p.scopeWorkedOn.some(
          (s) => s.label.en.toLowerCase().includes(q) || s.label.ar.toLowerCase().includes(q)
        );

      return matchesStatus && matchesCat && matchesSearch;
    });
  }, [statusFilter, categoryFilter, searchQuery]);

  const statusTabs = [
    { id: 'all', label: t.filters.statusAll },
    { id: 'delivered', label: t.filters.statusDelivered },
    { id: 'in-progress', label: t.filters.statusInProgress },
    { id: 'maintenance', label: t.filters.statusMaintenance },
  ];

  const categories = [
    { id: 'all', label: t.filters.catAll },
    { id: 'enterprise', label: t.filters.catEnterprise },
    { id: 'desktop', label: t.filters.catDesktop },
    { id: 'web', label: t.filters.catWeb },
    { id: 'mobile', label: t.filters.catMobile },
    { id: 'ai', label: t.filters.catAi },
  ];

  const resetFilters = () => {
    setStatusFilter('all');
    setCategoryFilter('all');
    setSearchQuery('');
  };

  // SVG Ring calculation for Average Completion KPI
  const ringRadius = 19;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset = ringCircumference * (1 - stats.avgCompletion / 100);

  return (
    <div className="min-h-screen relative bg-[#050807] text-[#F4F1EB]">
      {/* Fixed Full-Site Background: MTI Building Exterior + Atmospheric Obsidian Glass Scrim */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <img
          src={companyProfile.buildingImage}
          alt=""
          className="w-full h-full object-cover object-center opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#050807]/62 via-[#050807]/46 to-[#050807]/76" />
        <div className="absolute inset-0 architectural-grid opacity-35" />
        <div className="absolute -top-40 -start-32 w-[540px] h-[540px] rounded-full bg-[#064E3B]/22 blur-[140px] ambient-orb" />
        <div className="absolute top-1/3 -end-40 w-[480px] h-[480px] rounded-full bg-[#D4AF37]/10 blur-[150px] ambient-orb" />
        <div className="absolute -bottom-48 start-1/3 w-[520px] h-[520px] rounded-full bg-[#10B981]/10 blur-[160px]" />
      </div>

      <div className="relative z-10">
        <Navbar lang={lang} setLang={setLang} t={t} />

        {/* HERO SECTION */}
        <section id="overview" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-32 pb-10 sm:pb-14">
          <div className="obsidian-glass rounded-3xl p-7 sm:p-12 relative overflow-hidden">
            {/* Subtle Masked MTI Blueprint Backdrop inside Hero */}
            <div className="pointer-events-none absolute inset-0 opacity-20">
              <img
                src={companyProfile.heroImage}
                alt=""
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050807] via-[#050807]/80 to-[#050807]/65" />
            </div>
            <div className="pointer-events-none absolute top-0 end-0 w-80 h-80 bg-gradient-to-bl from-[#D4AF37]/16 via-[#10B981]/10 to-transparent blur-3xl" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
              <div className="lg:col-span-8 space-y-6">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#050807]/85 border border-[#D4AF37]/35 text-[11px] font-mono-tech tracking-wider text-[#F3D37A]">
                  <Sparkles className="w-3.5 h-3.5 text-[#10B981]" />
                  <span>{t.hero.badge}</span>
                </div>

                <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.18]">
                  <span className="text-[#F4F1EB]">{t.hero.titleStart} </span>
                  <span className="text-gold-gradient">{t.hero.titleGold}</span>
                </h1>

                <p className="text-base sm:text-lg text-[#CED6D2] leading-relaxed max-w-2xl">
                  {t.hero.subtitle}
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <a
                    href="#projects"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold bg-gradient-to-r from-[#064E3B] via-[#0B6E52] to-[#064E3B] text-[#F4F1EB] border border-[#D4AF37]/55 hover:border-[#F3D37A] shadow-[0_0_30px_rgba(16,185,129,0.28)] transition-all"
                  >
                    <span>{t.hero.exploreBtn}</span>
                    <ArrowDownRight className="w-4 h-4 text-[#F3D37A]" />
                  </a>
                  <a
                    href="#team"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-medium bg-[#050807]/80 border border-white/15 text-[#F4F1EB] hover:border-[#D4AF37]/55 hover:text-[#F3D37A] transition-all"
                  >
                    <Users className="w-4 h-4 text-[#10B981]" />
                    <span>{t.hero.teamBtn}</span>
                  </a>
                </div>
              </div>

              {/* Official MTI Brand Emblem Card */}
              <div className="lg:col-span-4 flex flex-col items-center">
                <div className="rounded-2xl overflow-hidden border border-[#D4AF37]/40 bg-[#050807]/88 p-3.5 shadow-[0_24px_60px_rgba(0,0,0,0.75)] w-full max-w-[300px] space-y-3">
                  <div className="relative rounded-xl overflow-hidden aspect-square border border-white/10">
                    <img
                      src={companyProfile.emblem}
                      alt={companyProfile.brandName}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="text-center pb-0.5">
                    <div className="font-mono-tech text-[11px] tracking-widest text-[#F3D37A]">
                      {companyProfile.tagline[lang]}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Live KPI Telemetry Strip */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-10 pt-8 border-t border-[#D4AF37]/20 relative z-10">
              <div className="rounded-2xl p-4 sm:p-5 bg-[#050807]/70 border border-white/10 flex items-center justify-between gap-3">
                <div>
                  <div className="text-xs text-[#B0BAB5]">{t.stats.totalProjects}</div>
                  <div className="mt-1.5 font-mono-tech text-2xl sm:text-3xl font-bold text-[#F4F1EB]">
                    {stats.total}
                  </div>
                </div>
                <div className="w-11 h-11 rounded-xl bg-white/[0.04] border border-[#D4AF37]/25 flex items-center justify-center shrink-0">
                  <FolderKanban className="w-5 h-5 text-[#D4AF37]" />
                </div>
              </div>

              <div className="rounded-2xl p-4 sm:p-5 bg-[#050807]/70 border border-[#10B981]/30 flex items-center justify-between gap-3">
                <div>
                  <div className="text-xs text-[#B0BAB5]">{t.stats.delivered}</div>
                  <div className="mt-1.5 font-mono-tech text-2xl sm:text-3xl font-bold text-[#34D399]">
                    {stats.delivered}
                  </div>
                </div>
                <div className="w-11 h-11 rounded-xl bg-[#064E3B]/45 border border-[#10B981]/35 flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-5 h-5 text-[#34D399]" />
                </div>
              </div>

              <div className="rounded-2xl p-4 sm:p-5 bg-[#050807]/70 border border-[#D4AF37]/30 flex items-center justify-between gap-3">
                <div>
                  <div className="text-xs text-[#B0BAB5]">{t.stats.inProgress}</div>
                  <div className="mt-1.5 font-mono-tech text-2xl sm:text-3xl font-bold text-[#F3D37A]">
                    {stats.inProgress}
                  </div>
                </div>
                <div className="w-11 h-11 rounded-xl bg-[#78350F]/35 border border-[#D4AF37]/35 flex items-center justify-center shrink-0">
                  <Clock3 className="w-5 h-5 text-[#F59E0B]" />
                </div>
              </div>

              <div className="rounded-2xl p-4 sm:p-5 bg-[#050807]/70 border border-white/10 flex items-center justify-between gap-3">
                <div>
                  <div className="text-xs text-[#B0BAB5]">{t.stats.avgCompletion}</div>
                  <div className="mt-1.5 font-mono-tech text-2xl sm:text-3xl font-bold text-gold-gradient">
                    {stats.avgCompletion}%
                  </div>
                </div>
                <svg className="w-12 h-12 -rotate-90 shrink-0" viewBox="0 0 48 48">
                  <circle
                    cx="24"
                    cy="24"
                    r={ringRadius}
                    fill="none"
                    stroke="rgba(255,255,255,0.1)"
                    strokeWidth="4"
                  />
                  <circle
                    cx="24"
                    cy="24"
                    r={ringRadius}
                    fill="none"
                    stroke="url(#kpiGoldEmerald)"
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeDasharray={ringCircumference}
                    strokeDashoffset={ringOffset}
                  />
                  <defs>
                    <linearGradient id="kpiGoldEmerald" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#10B981" />
                      <stop offset="100%" stopColor="#F3D37A" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
            </div>
          </div>
        </section>

        {/* PROJECTS ARCHIVE SECTION */}
        <section id="projects" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-6">
          {/* Section Header */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="font-mono-tech text-xs tracking-widest uppercase text-[#34D399]">
                {t.filters.sectionLabel}
              </span>
              <h2 className="font-display text-2xl sm:text-4xl font-bold text-[#F4F1EB] mt-1">
                {t.filters.sectionTitle}
              </h2>
            </div>

            {/* View Toggle */}
            <div className="inline-flex items-center p-1 rounded-xl obsidian-glass self-start sm:self-auto">
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                  viewMode === 'grid'
                    ? 'bg-[#064E3B] text-[#F3D37A] border border-[#D4AF37]/40'
                    : 'text-[#B0BAB5] hover:text-white'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>{t.filters.viewGrid}</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('table')}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                  viewMode === 'table'
                    ? 'bg-[#064E3B] text-[#F3D37A] border border-[#D4AF37]/40'
                    : 'text-[#B0BAB5] hover:text-white'
                }`}
              >
                <ListFilter className="w-3.5 h-3.5" />
                <span>{t.filters.viewTable}</span>
              </button>
            </div>
          </div>

          {/* Filter Console */}
          <div className="obsidian-glass rounded-2xl p-4 sm:p-5 space-y-4">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              {/* Delivery Status Tabs */}
              <div className="flex flex-wrap gap-2">
                {statusTabs.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setStatusFilter(tab.id)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-medium transition-all cursor-pointer border ${
                      statusFilter === tab.id
                        ? 'bg-gradient-to-r from-[#064E3B] to-[#0B6E52] text-[#F3D37A] border-[#D4AF37]/50 shadow-[0_0_20px_rgba(16,185,129,0.22)]'
                        : 'bg-[#050807]/65 text-[#B0BAB5] border-white/10 hover:border-[#D4AF37]/30 hover:text-[#F4F1EB]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Search Input */}
              <div className="relative w-full lg:w-80">
                <Search className="w-4 h-4 text-[#B0BAB5] absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none" />
                <input
                  id="project-search"
                  name="projectSearch"
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t.filters.searchPlaceholder}
                  className="w-full ps-10 pe-4 py-2.5 rounded-xl text-sm bg-[#050807]/80 border border-white/15 text-[#F4F1EB] placeholder:text-[#B0BAB5]/70 focus:outline-none focus:border-[#D4AF37]/60 transition-colors"
                />
              </div>
            </div>

            {/* Category Pills + Count */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-white/10">
              <div className="flex flex-wrap gap-1.5">
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setCategoryFilter(cat.id)}
                    className={`px-3 py-1 rounded-lg text-xs transition-colors cursor-pointer ${
                      categoryFilter === cat.id
                        ? 'bg-[#D4AF37]/20 text-[#F3D37A] border border-[#D4AF37]/45'
                        : 'text-[#B0BAB5] hover:text-[#F4F1EB] bg-white/[0.04] border border-white/10'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>

              <div className="font-mono-tech text-xs text-[#B0BAB5]">
                {t.filters.showing}{' '}
                <span className="text-[#F3D37A] font-semibold">{filteredProjects.length}</span>{' '}
                {t.filters.of} {projects.length} {t.filters.projectsWord}
              </div>
            </div>
          </div>

          {/* Projects Display */}
          {filteredProjects.length === 0 ? (
            <div className="obsidian-glass rounded-2xl p-12 text-center space-y-3">
              <p className="font-display text-lg font-bold text-[#F4F1EB]">
                {t.filters.emptyTitle}
              </p>
              <p className="text-sm text-[#B0BAB5]">{t.filters.emptyDesc}</p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-2 px-5 py-2.5 rounded-xl text-xs font-semibold bg-[#064E3B] text-[#F3D37A] border border-[#D4AF37]/40 hover:border-[#F3D37A] cursor-pointer"
              >
                {t.filters.resetBtn}
              </button>
            </div>
          ) : viewMode === 'grid' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  lang={lang}
                  t={t}
                  onSelect={setSelectedProject}
                />
              ))}
            </div>
          ) : (
            <ProjectTable
              projects={filteredProjects}
              lang={lang}
              t={t}
              onSelect={setSelectedProject}
            />
          )}
        </section>

        {/* SERVICES & TECH STACK SECTION */}
        <section id="capabilities" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-8">
          <div className="max-w-3xl">
            <span className="font-mono-tech text-xs tracking-widest uppercase text-[#34D399]">
              {t.capabilities.label}
            </span>
            <h2 className="font-display text-2xl sm:text-4xl font-bold text-[#F4F1EB] mt-1">
              {t.capabilities.title}
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#B0BAB5] leading-relaxed">
              {t.capabilities.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {t.capabilities.items.map((cap) => {
              const iconMap = {
                video: Camera,
                ai: Cpu,
                enterprise: Building2,
                mobile: Smartphone,
                desktop: Monitor,
                web: Globe2,
              };
              const CapIcon = iconMap[cap.icon] || Cpu;

              return (
                <div
                  key={cap.code}
                  className="obsidian-glass obsidian-glass-hover rounded-2xl p-6 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-mono-tech text-xs px-2.5 py-1 rounded-lg bg-[#050807]/85 border border-[#D4AF37]/30 text-[#F3D37A]">
                        {cap.code}
                      </span>
                      <div className="w-9 h-9 rounded-xl bg-[#064E3B]/45 border border-[#10B981]/35 flex items-center justify-center">
                        <CapIcon className="w-4 h-4 text-[#34D399]" />
                      </div>
                    </div>
                    <h3 className="font-display text-lg font-bold text-[#F4F1EB]">
                      {cap.title}
                    </h3>
                    <p className="text-sm text-[#B0BAB5] leading-relaxed">{cap.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* System Administration, Operations & 24/7 Support */}
          {t.capabilities.sysAdminItems && (
            <div className="obsidian-glass rounded-3xl p-6 sm:p-8 space-y-6 border border-[#10B981]/25">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div className="space-y-1.5 max-w-3xl">
                  <div className="flex items-center gap-2.5">
                    <ServerCog className="w-5 h-5 text-[#10B981]" />
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-[#F3D37A]">
                      {t.capabilities.sysAdminTitle}
                    </h3>
                  </div>
                  <p className="text-sm text-[#B0BAB5] leading-relaxed">
                    {t.capabilities.sysAdminSubtitle}
                  </p>
                </div>

                {t.capabilities.sysAdminBadge && (
                  <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium bg-[#064E3B]/45 border border-[#10B981]/35 text-[#34D399] whitespace-nowrap self-start shrink-0">
                    <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
                    <span>{t.capabilities.sysAdminBadge}</span>
                  </span>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {t.capabilities.sysAdminItems.map((item, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl p-5 bg-[#050807]/60 border border-white/10 hover:border-[#D4AF37]/35 transition-colors flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-2">
                      <div className="flex items-start gap-2.5">
                        <span className="font-mono-tech text-[11px] text-[#D4AF37]/80 mt-1 shrink-0">
                          0{idx + 1}
                        </span>
                        <h4 className="font-display text-sm sm:text-base font-semibold text-[#F4F1EB] leading-snug">
                          {item.title}
                        </h4>
                      </div>
                      <p className="text-xs sm:text-sm text-[#B0BAB5] leading-relaxed">
                        {item.desc}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-white/8 flex items-center gap-1.5 text-xs font-normal text-[#94A39B]">
                      <MapPin className="w-3.5 h-3.5 text-[#D4AF37]/75 shrink-0" />
                      <span>{item.site}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Core Technologies Matrix */}
          {t.capabilities.techGroups && (
            <div className="obsidian-glass rounded-3xl p-6 sm:p-8 space-y-5 border border-[#D4AF37]/25">
              <div className="flex items-center gap-2.5">
                <Cpu className="w-5 h-5 text-[#10B981]" />
                <h3 className="font-display text-xl sm:text-2xl font-bold text-[#F3D37A]">
                  {t.capabilities.techTitle}
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                {t.capabilities.techGroups.map((group) => (
                  <div
                    key={group.name}
                    className="rounded-2xl p-4 bg-[#050807]/70 border border-white/10 space-y-3"
                  >
                    <div className="text-xs font-semibold text-[#34D399]">
                      {group.name}
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {group.items.map((tech) => (
                        <span
                          key={tech}
                          className="font-mono-tech text-[11px] px-2.5 py-1 rounded-lg bg-white/[0.05] text-[#F4F1EB]/90 border border-[#D4AF37]/20"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>

        {/* TEAM SECTION */}
        <section id="team" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16 sm:pt-12 sm:pb-20 space-y-8">
          <div className="max-w-3xl">
            <span className="font-mono-tech text-xs tracking-widest uppercase text-[#34D399]">
              {t.team.label}
            </span>
            <h2 className="font-display text-2xl sm:text-4xl font-bold text-[#F4F1EB] mt-1">
              {t.team.title}
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#B0BAB5] leading-relaxed">
              {t.team.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {teamMembers.map((member) => (
              <article
                key={member.id}
                className="obsidian-glass obsidian-glass-hover rounded-2xl p-6 flex flex-col justify-between gap-5"
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3.5">
                      <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#064E3B] via-[#0B2920] to-[#050807] border border-[#D4AF37]/45 flex items-center justify-center font-display font-bold text-base text-[#F3D37A] shrink-0 shadow-[0_0_20px_rgba(16,185,129,0.2)]">
                        {member.initials[lang]}
                      </div>
                      <div>
                        <h3 className="font-display text-lg sm:text-xl font-bold text-[#F4F1EB]">
                          {member.name[lang]}
                        </h3>
                        <p className="text-xs sm:text-sm font-medium text-[#34D399]">
                          {member.role[lang]}
                        </p>
                      </div>
                    </div>

                    <span className="font-mono-tech text-[11px] px-2.5 py-1 rounded-full bg-[#050807]/85 border border-[#D4AF37]/30 text-[#F3D37A] whitespace-nowrap shrink-0">
                      {member.experience[lang]}
                    </span>
                  </div>

                  <p className="text-sm text-[#B0BAB5] leading-relaxed">
                    {member.bio[lang]}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10 space-y-2">
                  <div className="text-[11px] font-semibold text-[#F3D37A]/95">
                    {t.team.skillsLabel}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {member.skills.map((skill) => (
                      <span
                        key={skill}
                        className="font-mono-tech text-[11px] px-2.5 py-1 rounded-lg bg-white/[0.05] text-[#F4F1EB]/90 border border-white/10"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* FOOTER */}
        <footer className="border-t border-[#D4AF37]/20 bg-[#050807]/85 backdrop-blur-xl">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#B0BAB5]">
            <div className="flex items-center gap-2.5">
              <img
                src={companyProfile.logo}
                alt={companyProfile.brandName}
                className="w-6 h-6 rounded-md object-cover border border-[#D4AF37]/35"
              />
              <span>
                © {new Date().getFullYear()} {companyProfile.brandName} — {t.footer.rights}
              </span>
            </div>
            <div className="flex items-center gap-3 font-mono-tech">
              <span className="text-[#34D399]">{t.footer.department}</span>
            </div>
          </div>
        </footer>
      </div>

      {/* DEEP-DIVE PROJECT MODAL */}
      <ProjectModal
        project={selectedProject}
        lang={lang}
        t={t}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
