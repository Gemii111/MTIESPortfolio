import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { StatusBadge } from './StatusBadge';

export function ProjectTable({ projects, lang, t, onSelect }) {
  return (
    <div className="obsidian-glass rounded-2xl overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-start border-collapse">
          <thead>
            <tr className="border-b border-[#D4AF37]/20 bg-[#060908]/60 text-[11px] uppercase tracking-wider text-[#F3D37A] font-mono-tech">
              <th className="py-4 px-5 text-start">{t.table.project}</th>
              <th className="py-4 px-4 text-start">{t.table.status}</th>
              <th className="py-4 px-4 text-start min-w-[160px]">{t.table.completion}</th>
              <th className="py-4 px-4 text-start">{t.table.scope}</th>
              <th className="py-4 px-4 text-start">{t.table.stack}</th>
              <th className="py-4 px-5 text-end">{t.table.action}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/8 text-sm">
            {projects.map((project) => {
              const isCompleted = project.completion >= 100;
              return (
                <tr
                  key={project.id}
                  onClick={() => onSelect(project)}
                  className="hover:bg-[#10B981]/6 transition-colors cursor-pointer group"
                >
                  <td className="py-4 px-5">
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono-tech text-[11px] px-2 py-0.5 rounded bg-[#060908] border border-[#D4AF37]/25 text-[#F3D37A] whitespace-nowrap shrink-0">
                        {project.code}
                      </span>
                      <div>
                        <div className="font-display font-semibold text-[#F2EFE9] group-hover:text-[#F3D37A] transition-colors">
                          {project.title[lang]}
                        </div>
                        <div className="text-xs text-[#9CA8A2]">
                          {project.clientSector[lang]} • {project.handoverDate[lang]}
                        </div>
                      </div>
                    </div>
                  </td>

                  <td className="py-4 px-4 whitespace-nowrap">
                    <StatusBadge status={project.deliveryStatus} lang={lang} />
                  </td>

                  <td className="py-4 px-4">
                    <div className="flex items-center gap-2.5">
                      <div className="flex-1 h-2 rounded-full bg-white/10 overflow-hidden min-w-[85px]">
                        <div
                          className={`h-full rounded-full ${
                            isCompleted ? 'progress-emerald-gold' : 'progress-amber-gold'
                          }`}
                          style={{ width: `${project.completion}%` }}
                        />
                      </div>
                      <span className="font-mono-tech text-xs font-semibold text-[#F2EFE9] w-10 text-end">
                        {project.completion}%
                      </span>
                    </div>
                  </td>

                  <td className="py-4 px-4 max-w-[260px]">
                    <div className="text-xs text-[#9CA8A2] truncate">
                      {project.scopeWorkedOn.map((s) => s.label[lang]).join(' • ')}
                    </div>
                  </td>

                  <td className="py-4 px-4">
                    <div className="flex flex-wrap gap-1">
                      {project.techStack.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="font-mono-tech text-[10px] px-1.5 py-0.5 rounded bg-white/5 text-[#9CA8A2] border border-white/10"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </td>

                  <td className="py-4 px-5 text-end">
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#F3D37A] group-hover:text-white">
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
