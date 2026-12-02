import React, { useEffect, useMemo, useState } from 'react';
import {
  X,
  CheckCircle2,
  Clock3,
  ExternalLink,
  Cpu,
  Layers,
  Sparkles,
  Calendar,
  MonitorSmartphone,
  Image as ImageIcon,
  Network,
  ChevronLeft,
  ChevronRight,
  Maximize2,
} from 'lucide-react';
import { StatusBadge } from './StatusBadge';

export function ProjectModal({ project, lang, t, onClose }) {
  const [activeGroup, setActiveGroup] = useState('ALL');
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const allImages = project?.images || [];

  const groups = useMemo(() => {
    const seen = [];
    for (const img of allImages) {
      if (img.group && !seen.includes(img.group)) {
        seen.push(img.group);
      }
    }
    return seen;
  }, [allImages]);

  const images = useMemo(() => {
    if (activeGroup === 'ALL') return allImages;
    return allImages.filter((img) => img.group === activeGroup);
  }, [allImages, activeGroup]);

  useEffect(() => {
    setActiveGroup('ALL');
    setActiveImageIdx(0);
    setLightboxOpen(false);
  }, [project?.id]);

  useEffect(() => {
    setActiveImageIdx(0);
  }, [activeGroup]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (lightboxOpen) {
          setLightboxOpen(false);
        } else {
          onClose();
        }
      } else if (images.length > 1) {
        if (e.key === 'ArrowRight') {
          setActiveImageIdx((prev) => (prev + 1) % images.length);
        } else if (e.key === 'ArrowLeft') {
          setActiveImageIdx((prev) => (prev - 1 + images.length) % images.length);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose, lightboxOpen, images.length]);

  if (!project) return null;
  const isCompleted = project.completion >= 100;
  const activeImage = images[activeImageIdx] || null;

  const goPrev = () => setActiveImageIdx((prev) => (prev - 1 + images.length) % images.length);
  const goNext = () => setActiveImageIdx((prev) => (prev + 1) % images.length);

  return (
    <>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md"
        onClick={onClose}
      >
        <div
          className="obsidian-glass rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 relative border border-[#D4AF37]/35 shadow-[0_30px_100px_rgba(0,0,0,0.9)]"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close Button */}
          <button
            type="button"
            onClick={onClose}
            aria-label={t.modal.close}
            className="sticky top-0 float-end w-10 h-10 rounded-xl bg-[#060908]/90 border border-[#D4AF37]/30 flex items-center justify-center text-[#9CA8A2] hover:text-[#F3D37A] hover:border-[#F3D37A] transition-colors cursor-pointer z-20"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="space-y-6">
            {/* Top Metadata */}
            <div className="flex flex-wrap items-center gap-3 pe-12">
              <span className="font-mono-tech text-xs px-3 py-1 rounded-lg bg-[#060908]/85 border border-[#D4AF37]/35 text-[#F3D37A]">
                {project.code}
              </span>
              <StatusBadge status={project.deliveryStatus} lang={lang} />
            </div>

            {/* Title & Summary */}
            <div>
              <p className="text-xs uppercase tracking-wider text-[#10B981] font-semibold mb-1.5">
                {project.clientSector[lang]}
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#F2EFE9] leading-tight">
                {project.title[lang]}
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#9CA8A2] leading-relaxed">
                {project.summary[lang]}
              </p>
            </div>

            {/* Screenshots Gallery (when images exist) */}
            {allImages.length > 0 && (
              <div className="rounded-2xl p-4 bg-[#060908]/70 border border-[#D4AF37]/20 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-sm font-semibold text-[#F3D37A]">
                    <ImageIcon className="w-4 h-4 text-[#10B981]" />
                    <span>{t.modal.galleryTitle}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    {activeImage?.group && (
                      <span className="font-mono-tech text-[11px] px-2.5 py-0.5 rounded-md bg-[#064E3B]/50 border border-[#10B981]/30 text-[#34D399]">
                        {activeImage.group}
                      </span>
                    )}
                    <span className="font-mono-tech text-xs text-[#9CA8A2]">
                      {activeImageIdx + 1} / {images.length}
                    </span>
                  </div>
                </div>

                {/* Group Filter Tabs (when multiple groups exist) */}
                {groups.length > 1 && (
                  <div className="flex flex-wrap gap-1.5">
                    <button
                      type="button"
                      onClick={() => setActiveGroup('ALL')}
                      className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                        activeGroup === 'ALL'
                          ? 'bg-[#064E3B] text-[#F3D37A] border border-[#D4AF37]/45'
                          : 'bg-white/5 text-[#9CA8A2] border border-white/10 hover:text-white'
                      }`}
                    >
                      {lang === 'ar' ? `الكل (${allImages.length})` : `All (${allImages.length})`}
                    </button>
                    {groups.map((grp) => {
                      const count = allImages.filter((i) => i.group === grp).length;
                      return (
                        <button
                          key={grp}
                          type="button"
                          onClick={() => setActiveGroup(grp)}
                          className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                            activeGroup === grp
                              ? 'bg-[#064E3B] text-[#F3D37A] border border-[#D4AF37]/45'
                              : 'bg-white/5 text-[#9CA8A2] border border-white/10 hover:text-white'
                          }`}
                        >
                          {grp} ({count})
                        </button>
                      );
                    })}
                  </div>
                )}

                {activeImage && (
                  <div className="relative rounded-xl overflow-hidden border border-white/10 bg-black group">
                    <img
                      src={activeImage.src}
                      alt={activeImage.caption?.[lang] || project.title[lang]}
                      onClick={() => setLightboxOpen(true)}
                      className="w-full max-h-[400px] object-contain mx-auto cursor-zoom-in"
                    />

                    {/* Zoom Button */}
                    <button
                      type="button"
                      onClick={() => setLightboxOpen(true)}
                      aria-label="Fullscreen"
                      className="absolute top-3 end-3 w-9 h-9 rounded-lg bg-black/75 border border-[#D4AF37]/35 text-[#F3D37A] flex items-center justify-center hover:bg-black hover:border-[#F3D37A] transition-all cursor-pointer"
                    >
                      <Maximize2 className="w-4 h-4" />
                    </button>

                    {/* Prev / Next Controls */}
                    {images.length > 1 && (
                      <>
                        <button
                          type="button"
                          onClick={lang === 'ar' ? goNext : goPrev}
                          aria-label="Previous screenshot"
                          className="absolute top-1/2 -translate-y-1/2 start-3 w-9 h-9 rounded-full bg-black/75 border border-white/20 text-white flex items-center justify-center hover:border-[#F3D37A] hover:text-[#F3D37A] transition-all cursor-pointer"
                        >
                          <ChevronLeft className="w-5 h-5 rtl:rotate-180" />
                        </button>
                        <button
                          type="button"
                          onClick={lang === 'ar' ? goPrev : goNext}
                          aria-label="Next screenshot"
                          className="absolute top-1/2 -translate-y-1/2 end-3 w-9 h-9 rounded-full bg-black/75 border border-white/20 text-white flex items-center justify-center hover:border-[#F3D37A] hover:text-[#F3D37A] transition-all cursor-pointer"
                        >
                          <ChevronRight className="w-5 h-5 rtl:rotate-180" />
                        </button>
                      </>
                    )}

                    {activeImage.caption?.[lang] && (
                      <div className="px-4 py-2.5 text-xs sm:text-sm text-[#E5E2DC] bg-[#060908]/95 border-t border-white/10">
                        {activeImage.caption[lang]}
                      </div>
                    )}
                  </div>
                )}

                {images.length > 1 && (
                  <div className="flex gap-2 overflow-x-auto pb-1">
                    {images.map((img, idx) => (
                      <button
                        key={img.src + idx}
                        type="button"
                        onClick={() => setActiveImageIdx(idx)}
                        className={`shrink-0 w-24 h-14 rounded-lg overflow-hidden border transition-all cursor-pointer relative ${
                          idx === activeImageIdx
                            ? 'border-[#F3D37A] ring-1 ring-[#F3D37A]/60'
                            : 'border-white/15 opacity-65 hover:opacity-100'
                        }`}
                        title={img.caption?.[lang]}
                      >
                        <img
                          src={img.src}
                          alt={img.caption?.[lang] || `Screenshot ${idx + 1}`}
                          loading="lazy"
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Telemetry Cards Row */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="rounded-2xl p-4 bg-[#060908]/70 border border-white/10 space-y-2">
                <div className="flex items-center justify-between text-xs text-[#9CA8A2]">
                  <span>{t.modal.overallProgress}</span>
                  <span
                    className={`font-mono-tech font-bold text-base ${
                      isCompleted ? 'text-[#F3D37A]' : 'text-[#34D399]'
                    }`}
                  >
                    {project.completion}%
                  </span>
                </div>
                <div className="h-2.5 rounded-full bg-white/10 overflow-hidden">
                  <div
                    className={`h-full rounded-full ${
                      isCompleted ? 'progress-emerald-gold' : 'progress-amber-gold'
                    }`}
                    style={{ width: `${project.completion}%` }}
                  />
                </div>
              </div>

              <div className="rounded-2xl p-4 bg-[#060908]/70 border border-white/10 space-y-1.5">
                <div className="flex items-center gap-1.5 text-xs text-[#9CA8A2]">
                  <Calendar className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>{t.modal.timeline}</span>
                </div>
                <div className="text-sm font-semibold text-[#F2EFE9]">
                  {project.handoverDate[lang]}
                </div>
              </div>

              <div className="rounded-2xl p-4 bg-[#060908]/70 border border-white/10 space-y-1.5">
                <div className="flex items-center gap-1.5 text-xs text-[#9CA8A2]">
                  <MonitorSmartphone className="w-3.5 h-3.5 text-[#10B981]" />
                  <span>{t.modal.platforms}</span>
                </div>
                <div className="text-sm font-semibold text-[#F2EFE9]">
                  {project.platforms.join(' • ')}
                </div>
              </div>
            </div>

            {/* Deployed Sites Banner (when present) */}
            {project.deployments?.[lang]?.length > 0 && (
              <div className="rounded-2xl p-4 bg-[#064E3B]/25 border border-[#10B981]/30 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-semibold text-[#34D399]">
                  {t.modal.deployedAt}:
                </span>
                <div className="flex flex-wrap gap-2">
                  {project.deployments[lang].map((site) => (
                    <span
                      key={site}
                      className="text-xs font-medium px-3 py-1 rounded-lg bg-[#060908]/80 border border-[#D4AF37]/35 text-[#F3D37A]"
                    >
                      {site}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Full Scope Worked On */}
            <div className="rounded-2xl p-5 bg-[#060908]/65 border border-[#D4AF37]/20 space-y-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#F3D37A]">
                <Layers className="w-4 h-4 text-[#10B981]" />
                <span>{t.modal.fullScopeTitle}</span>
              </div>
              <div className="space-y-3">
                {project.scopeWorkedOn.map((mod, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-xl bg-white/[0.03] border border-white/8 space-y-2"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5 text-sm text-[#F2EFE9]">
                        {mod.done ? (
                          <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0" />
                        ) : (
                          <Clock3 className="w-4 h-4 text-[#F59E0B] shrink-0" />
                        )}
                        <span>{mod.label[lang]}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span
                          className={`text-[11px] px-2 py-0.5 rounded-full font-medium whitespace-nowrap ${
                            mod.done
                              ? 'bg-[#10B981]/15 text-[#34D399]'
                              : 'bg-[#F59E0B]/15 text-[#F3D37A]'
                          }`}
                        >
                          {mod.done ? t.modal.doneLabel : t.modal.activeLabel}
                        </span>
                        <span className="font-mono-tech text-xs text-[#F3D37A] w-10 text-end">
                          {mod.progress}%
                        </span>
                      </div>
                    </div>
                    <div className="h-1.5 rounded-full bg-white/8 overflow-hidden">
                      <div
                        className={`h-full rounded-full ${
                          mod.done ? 'progress-emerald-gold' : 'progress-amber-gold'
                        }`}
                        style={{ width: `${mod.progress}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Services & Ports (when present) */}
            {project.ports && project.ports.length > 0 && (
              <div className="rounded-2xl p-5 bg-[#060908]/65 border border-white/10 space-y-3">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#F3D37A]">
                  <Network className="w-4 h-4 text-[#10B981]" />
                  <span>{t.modal.portsTitle}</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {project.ports.map((p) => (
                    <div
                      key={p.service}
                      className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl bg-white/[0.03] border border-white/8 text-xs"
                    >
                      <div>
                        <div className="font-mono-tech font-semibold text-[#F2EFE9]">
                          {p.service}
                        </div>
                        <div className="text-[#9CA8A2]">{p.role[lang]}</div>
                      </div>
                      <span className="font-mono-tech px-2.5 py-1 rounded-md bg-[#060908] border border-[#D4AF37]/25 text-[#F3D37A] shrink-0">
                        {p.port}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Tech Stack & Highlights */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-2xl p-5 bg-[#060908]/65 border border-white/10 space-y-3">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#F3D37A]">
                  <Cpu className="w-4 h-4 text-[#10B981]" />
                  <span>{t.modal.techStackTitle}</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono-tech text-xs px-3 py-1.5 rounded-lg bg-[#0C1210] border border-[#D4AF37]/25 text-[#F2EFE9]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl p-5 bg-[#060908]/65 border border-white/10 space-y-3">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#F3D37A]">
                  <Sparkles className="w-4 h-4 text-[#10B981]" />
                  <span>{t.modal.highlightsTitle}</span>
                </div>
                <ul className="space-y-2 text-xs sm:text-sm text-[#9CA8A2]">
                  {project.highlights[lang].map((hl, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] mt-1.5 shrink-0" />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-gradient-to-r from-[#064E3B] to-[#0B6E52] text-[#F2EFE9] border border-[#D4AF37]/50 hover:border-[#F3D37A] transition-all"
                >
                  <span>{t.modal.livePreview}</span>
                  <ExternalLink className="w-4 h-4 text-[#F3D37A]" />
                </a>
              )}
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 rounded-xl text-sm font-medium bg-white/5 border border-white/15 text-[#F2EFE9] hover:border-[#D4AF37]/45 transition-colors cursor-pointer"
              >
                {t.modal.close}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Fullscreen Image Lightbox */}
      {lightboxOpen && activeImage && (
        <div
          className="fixed inset-0 z-[60] bg-black/95 backdrop-blur-lg flex flex-col items-center justify-center p-4"
          onClick={() => setLightboxOpen(false)}
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label={t.modal.close}
            className="absolute top-5 end-5 w-11 h-11 rounded-xl bg-white/10 border border-[#D4AF37]/40 text-[#F3D37A] flex items-center justify-center hover:bg-white/20 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div
            className="max-w-7xl w-full flex flex-col items-center gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative w-full flex items-center justify-center">
              <img
                src={activeImage.src}
                alt={activeImage.caption?.[lang] || project.title[lang]}
                className="max-h-[82vh] max-w-full object-contain rounded-xl border border-[#D4AF37]/25"
              />
              {images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={lang === 'ar' ? goNext : goPrev}
                    className="absolute start-2 sm:start-4 w-11 h-11 rounded-full bg-black/80 border border-white/25 text-white flex items-center justify-center hover:border-[#F3D37A] hover:text-[#F3D37A] cursor-pointer"
                  >
                    <ChevronLeft className="w-6 h-6 rtl:rotate-180" />
                  </button>
                  <button
                    type="button"
                    onClick={lang === 'ar' ? goPrev : goNext}
                    className="absolute end-2 sm:end-4 w-11 h-11 rounded-full bg-black/80 border border-white/25 text-white flex items-center justify-center hover:border-[#F3D37A] hover:text-[#F3D37A] cursor-pointer"
                  >
                    <ChevronRight className="w-6 h-6 rtl:rotate-180" />
                  </button>
                </>
              )}
            </div>

            {activeImage.caption?.[lang] && (
              <div className="text-sm text-[#F2EFE9] bg-[#060908]/90 px-4 py-2 rounded-xl border border-white/10">
                {activeImage.caption[lang]} ({activeImageIdx + 1} / {images.length})
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
