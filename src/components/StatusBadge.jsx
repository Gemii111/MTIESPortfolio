import React from 'react';
import { CheckCircle2, Clock3, ShieldCheck } from 'lucide-react';

export function StatusBadge({ status, lang }) {
  const configs = {
    delivered: {
      icon: CheckCircle2,
      label: lang === 'ar' ? 'تم التسليم' : 'Delivered',
      classes:
        'bg-[#064E3B]/55 text-[#34D399] border-[#10B981]/40 shadow-[0_0_16px_rgba(16,185,129,0.18)]',
      dot: 'bg-[#10B981]',
    },
    'in-progress': {
      icon: Clock3,
      label: lang === 'ar' ? 'قيد التنفيذ' : 'In Progress',
      classes:
        'bg-[#78350F]/40 text-[#F3D37A] border-[#D4AF37]/45 shadow-[0_0_16px_rgba(212,175,55,0.16)]',
      dot: 'bg-[#F59E0B] animate-pulse',
    },
    maintenance: {
      icon: ShieldCheck,
      label: lang === 'ar' ? 'مُسلّم • صيانة' : 'Live & Support',
      classes:
        'bg-[#0F3D3E]/55 text-[#5EEAD4] border-[#2DD4BF]/35 shadow-[0_0_16px_rgba(45,212,191,0.14)]',
      dot: 'bg-[#2DD4BF]',
    },
  };

  const cfg = configs[status] || configs['in-progress'];
  const Icon = cfg.icon;

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium border backdrop-blur-md whitespace-nowrap shrink-0 ${cfg.classes}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`} />
      <Icon className="w-3.5 h-3.5 shrink-0" />
      <span>{cfg.label}</span>
    </span>
  );
}
