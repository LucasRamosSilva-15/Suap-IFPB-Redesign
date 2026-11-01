'use client';

import React from 'react';
import { motion } from 'motion/react';
import { FileText, GitPullRequest, BookOpen, ShieldCheck, CheckCircle2 } from 'lucide-react';

export function AdministracaoStatsCards() {
  const stats = [
    {
      id: 1,
      title: 'Boletins de Serviço',
      value: 'Nº 10/2026',
      sub: 'Última edição publicada em 28/10',
      badge: 'Vigente',
      icon: BookOpen,
      iconColor: 'bg-emerald-50 text-[#006633]',
    },
    {
      id: 2,
      title: 'Documentos Eletrônicos',
      value: '48 Documentos',
      sub: '45 assinados • 3 em redação',
      badge: 'Assinatura Digital ICP',
      icon: FileText,
      iconColor: 'bg-blue-50 text-blue-700',
    },
    {
      id: 3,
      title: 'Processos Eletrônicos',
      value: '12 Processos',
      sub: '4 em análise • 8 concluídos',
      badge: 'SUAP / SEI Ativo',
      icon: GitPullRequest,
      iconColor: 'bg-amber-50 text-amber-800',
    },
    {
      id: 4,
      title: 'Certificado Digital',
      value: 'ICP-Edu / RNP',
      sub: 'Válido até 18/09/2027',
      badge: 'Homologado',
      icon: ShieldCheck,
      iconColor: 'bg-purple-50 text-purple-700',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat) => {
        const Icon = stat.icon;
        return (
          <motion.div
            key={stat.id}
            whileHover={{ y: -3, scale: 1.015 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200/90 shadow-sm flex flex-col justify-between hover:border-emerald-300 transition-colors"
          >
            <div className="flex items-start justify-between gap-2">
              <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
                {stat.title}
              </span>
              <motion.div
                whileHover={{ rotate: 10, scale: 1.1 }}
                className={`w-8 h-8 rounded-xl ${stat.iconColor} flex items-center justify-center font-bold shrink-0`}
              >
                <Icon className="w-4 h-4" />
              </motion.div>
            </div>

            <div className="mt-3">
              <div className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight">
                {stat.value}
              </div>
              <div className="flex items-center justify-between gap-2 mt-1">
                <span className="text-[11px] text-slate-500 truncate">
                  {stat.sub}
                </span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-[#006633] border border-emerald-200 shrink-0">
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

