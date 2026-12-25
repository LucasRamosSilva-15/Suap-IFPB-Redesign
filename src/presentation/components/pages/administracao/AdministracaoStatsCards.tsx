'use client';

import React from 'react';
import { motion } from 'motion/react';
import { FileText, GitPullRequest, BookOpen, ShieldCheck } from 'lucide-react';

export function AdministracaoStatsCards() {
  const stats = [
    {
      id: 1,
      title: 'Boletins de Serviço',
      value: 'Nº 10/2026',
      sub: 'Última edição publicada em 28/10',
      badge: 'Vigente',
      icon: BookOpen,
      chipClass: 'is-mint',
      badgeClass: 'skeuo-badge-semantic',
    },
    {
      id: 2,
      title: 'Documentos Eletrônicos',
      value: '48 Documentos',
      sub: '45 assinados • 3 em redação',
      badge: 'Assinatura Digital ICP',
      icon: FileText,
      chipClass: 'skeuo-chip-info',
      badgeClass: 'skeuo-badge-semantic is-info',
    },
    {
      id: 3,
      title: 'Processos Eletrônicos',
      value: '12 Processos',
      sub: '4 em análise • 8 concluídos',
      badge: 'SUAP / SEI Ativo',
      icon: GitPullRequest,
      chipClass: 'skeuo-chip-amber',
      badgeClass: 'skeuo-badge-semantic is-warning',
    },
    {
      id: 4,
      title: 'Certificado Digital',
      value: 'ICP-Edu / RNP',
      sub: 'Válido até 18/09/2027',
      badge: 'Homologado',
      icon: ShieldCheck,
      chipClass: 'is-mint',
      badgeClass: 'skeuo-badge-semantic',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat) => {
        const Icon = stat.icon;
        return (
          <motion.div
            key={stat.id}
            whileHover={{ y: -2 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="p-4 sm:p-5 skeuo-card flex flex-col justify-between"
          >
            <div className="flex items-start justify-between gap-2">
              <span className="text-[10.5px] font-bold text-[var(--ink-muted)] uppercase tracking-[0.06em] skeuo-letterpress-light block">
                {stat.title}
              </span>
              <div className={`skeuo-icon-chip is-lg ${stat.chipClass}`}>
                <Icon className="w-4 h-4" />
              </div>
            </div>

            <div className="mt-3">
              <div className="text-lg sm:text-xl font-extrabold text-[var(--ink-primary)] skeuo-letterpress-light tracking-tight tabular-nums">
                {stat.value}
              </div>
              <div className="flex items-center justify-between gap-2 mt-1.5">
                <span className="text-[11px] text-[var(--ink-secondary)] truncate">
                  {stat.sub}
                </span>
                <span className={`${stat.badgeClass} text-[10px] px-2 py-0.5 shrink-0`}>
                  {stat.badge}
                </span>
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
