'use client';

import React from 'react';
import { motion } from 'motion/react';

interface TabItem {
  id: string;
  label: string;
  badge?: number | string;
}

interface ProfileTabsNavProps {
  activeTab: string;
  onTabChange: (id: string) => void;
}

export function ProfileTabsNav({ activeTab, onTabChange }: ProfileTabsNavProps) {
  const tabs: TabItem[] = [
    { id: 'dados-pessoais', label: 'Dados Pessoais' },
    { id: 'dados-academicos', label: 'Dados Acadêmicos' },
    { id: 'requisitos', label: 'Requisitos de Conclusão', badge: 4 },
    { id: 'atividades-comp', label: 'Atividades Complementares', badge: 0 },
    { id: 'aproveitamento', label: 'Aproveitamento de Estudo', badge: 0 },
    { id: 'orientacoes-tcc', label: 'Orientações TCC', badge: 1 },
    { id: 'tcc', label: 'TCC', badge: 0 },
    { id: 'diplomas', label: 'Diplomas/Certificados', badge: 0 },
    { id: 'renovacao', label: 'Renovação de Matrícula', badge: 0 },
    { id: 'estagios', label: 'Estágios e Afins', badge: 0 },
    { id: 'boletins', label: 'Boletins' },
    { id: 'historico', label: 'Histórico' },
    { id: 'socioeconomica', label: 'Caracterização Socioeconômica' },
    { id: 'justificativa-faltas', label: 'Justificativa de Faltas', badge: 17 },
  ];

  return (
    <div className="w-full bg-white rounded-2xl border border-slate-200 shadow-sm p-1.5 overflow-hidden">
      <div className="flex items-center gap-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden py-1 px-1">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`relative px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer flex items-center gap-1.5 shrink-0 ${
                isActive
                  ? 'text-white font-bold bg-[#006633] shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <span>{tab.label}</span>
              {tab.badge !== undefined && (
                <span
                  className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold ${
                    isActive
                      ? 'bg-emerald-950/40 text-emerald-100'
                      : 'bg-slate-200 text-slate-700'
                  }`}
                >
                  {tab.badge}
                </span>
              )}

              {isActive && (
                <motion.div
                  layoutId="activeTabPill"
                  className="absolute inset-0 bg-[#006633] rounded-xl -z-10"
                  transition={{ type: 'spring', bounce: 0.15, duration: 0.4 }}
                />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

