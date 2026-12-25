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
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.05 }}
      className="w-full skeuo-card p-2.5 sm:p-3"
    >
      <div
        role="tablist"
        aria-label="Seções do perfil acadêmico"
        className="flex flex-nowrap sm:flex-wrap items-center gap-1.5 sm:gap-2 overflow-x-auto sm:overflow-visible [scrollbar-width:none] pb-0.5 sm:pb-0"
      >
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onTabChange(tab.id)}
              className={`skeuo-tab-pill shrink-0 ${isActive ? 'is-active' : ''}`}
            >
              <span>{tab.label}</span>
              {tab.badge !== undefined && (
                <span className="skeuo-tab-counter">{tab.badge}</span>
              )}
            </button>
          );
        })}
      </div>
    </motion.div>
  );
}
