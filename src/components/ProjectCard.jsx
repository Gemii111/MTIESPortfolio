import React from 'react';
import { ArrowUpRight, Check, Clock, Image as ImageIcon, Layers } from 'lucide-react';
import { StatusBadge } from './StatusBadge';

export function ProjectCard({ project, lang, t, onSelect }) {
  const isCompleted = project.completion >= 100;
  const visibleScope = project.scopeWorkedOn.slice(0, 4);
  const remainingScope = project.scopeWorkedOn.length - visibleScope.length;
  const coverImage = project.images && project.images.length > 0 ? project.images[0] : null;

  return (
    <article
      onClick={() => onSelect(project)}
      className="obsidian-glass obsidian-glass-hover rounded-2xl p-6 flex flex-col justify-between gap-5 cursor-pointer group relative overflow-hidden"
    >
      {/* Subtle top-right emerald/gold aura */}
      <div className="pointer-events-none absolute -top-20 -end-20 w-44 h-44 rounded-full bg-[#10B981]/10 blur-3xl group-hover:bg-[#D4AF37]/15 transition-colors duration-500" />

      <div className="space-y-4 relative z-10">
        {/* Header Row: Code + Delivery Status */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="font-mono-tech text-xs px-2.5 py-1 rounded-lg bg-[#060908]/75 border border-[#D4AF37]/25 text-[#F3D37A] whitespace-nowrap shrink-0">
              {project.code}
            </span>
            {project.images?.length > 0 && (
              <span className="inline-flex items-center gap-1 font-mono-tech text-[11px] px-2 py-0.5 rounded-md bg-white/5 text-[#9CA8A2] border border-white/10">
                <ImageIcon className="w-3 h-3 text-[#10B981]" />
                {project.images.length} {t.card.screenshotsCount}
              </span>
            )}
          </div>
          <StatusBadge status={project.deliveryStatus} lang={lang} />
        </div>

        {/* Cover Screenshot Preview (when project has images) */}
        {coverImage && (
          <div className="rounded-xl overflow-hidden border border-[#D4AF37]/20 bg-[#060908] aspect-[16/9]">
            <img
              src={coverImage.src}
              alt={coverImage.caption?.[lang] || project.title[lang]}
              className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
            />
          </div>
        )}

        {/* Title & Sector */}
        <div>
          <p className="text-xs uppercase tracking-wider text-[#10B981] font-medium mb-1">
            {project.clientSector[lang]}
          </p>
          <h3 className="font-display text-lg sm:text-xl font-bold text-[#F2EFE9] group-hover:text-[#F3D37A] transition-colors leading-snug">
            {project.title[lang]}
          </h3>
          <p className="mt-2 text-sm text-[#9CA8A2] leading-relaxed line-clamp-3">
            {project.summary[lang]}
          </p>
        </div>

        {/* Deployed Sites (if applicable) */}
        {project.deployments?.[lang]?.length > 0 && (
          <div className="rounded-xl px-3.5 py-2.5 bg-[#064E3B]/25 border border-[#10B981]/25 space-y-1.5">
            <div className="text-[11px] font-medium text-[#34D399]">
              {t.card.deployedAt}:
            </div>
            <div className="flex flex-wrap gap-1.5">
              {project.deployments[lang].map((site) => (
                <span
                  key={site}
                  className="text-[11px] px-2 py-0.5 rounded-md bg-[#060908]/75 border border-[#D4AF37]/30 text-[#F3D37A]"
                >
                  {site}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Completion Progress Bar */}
        <div className="rounded-xl p-3.5 bg-[#060908]/60 border border-white/8 space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="text-[#9CA8A2] font-medium">{t.card.completion}</span>
            <span
              className={`font-mono-tech font-semibold text-sm ${
                isCompleted ? 'text-[#F3D37A]' : 'text-[#34D399]'
              }`}
            >
              {project.completion}%
            </span>
          </div>
          <div className="h-2 w-full rounded-full bg-white/8 overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-700 ${
                isCompleted ? 'progress-emerald-gold' : 'progress-amber-gold'
              }`}
              style={{ width: `${project.completion}%` }}
            />
          </div>
          <div className="flex items-center justify-between text-[11px] text-[#9CA8A2] pt-0.5">
            <span>{t.card.handover}:</span>
            <span className="text-[#F2EFE9]/90">{project.handoverDate[lang]}</span>
          </div>
        </div>

        {/* Scope Worked On */}
        <div className="space-y-2">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-[#F3D37A]/90">
            <Layers className="w-3.5 h-3.5 text-[#10B981]" />
            <span>{t.card.scopeTitle}</span>
          </div>
          <ul className="space-y-1.5">
            {visibleScope.map((item, idx) => (
              <li
                key={idx}
                className="flex items-center justify-between gap-2 text-xs text-[#E5E2DC]/90"
              >
                <span className="flex items-center gap-2 truncate">
                  {item.done ? (
                    <Check className="w-3.5 h-3.5 text-[#10B981] shrink-0" />
                  ) : (
                    <Clock className="w-3.5 h-3.5 text-[#F59E0B] shrink-0" />
                  )}
                  <span className="truncate">{item.label[lang]}</span>
                </span>
                <span className="font-mono-tech text-[11px] text-[#9CA8A2] shrink-0">
                  {item.progress}%
                </span>
              </li>
            ))}
          </ul>
          {remainingScope > 0 && (
            <div className="text-[11px] font-mono-tech text-[#D4AF37]">
              +{remainingScope} {t.card.moreModules}
            </div>
          )}
        </div>
      </div>

      {/* Footer: Tech Stack + Inspect */}
      <div className="pt-4 border-t border-white/10 space-y-3 relative z-10">
        <div className="flex flex-wrap gap-1.5">
          {project.techStack.slice(0, 5).map((tech) => (
            <span
              key={tech}
              className="font-mono-tech text-[11px] px-2 py-0.5 rounded-md bg-white/5 text-[#9CA8A2] border border-white/10"
            >
              {tech}
            </span>
          ))}
          {project.techStack.length > 5 && (
            <span className="font-mono-tech text-[11px] px-2 py-0.5 rounded-md bg-white/5 text-[#D4AF37] border border-[#D4AF37]/20">
              +{project.techStack.length - 5}
            </span>
          )}
        </div>

        <div className="flex items-center justify-between text-xs font-semibold text-[#F3D37A] group-hover:text-white transition-colors">
          <span>{t.card.inspectBtn}</span>
          <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>
      </div>
    </article>
  );
}
