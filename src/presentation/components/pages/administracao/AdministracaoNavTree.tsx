'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  PieChart,
  ChevronDown,
  ChevronRight,
  FileText,
  Calendar,
  ShieldCheck,
  FolderGit2,
  LayoutDashboard,
  KeyRound,
  FileSpreadsheet,
  Inbox,
  Send,
} from 'lucide-react';

export type AdminSubmenuId =
  | 'boletins'
  | 'boletins-programados'
  | 'certificados-digitais'
  | 'docs-cadastros'
  | 'docs-dashboard'
  | 'docs-documentos'
  | 'docs-permissoes'
  | 'processos'
  | 'processos-requerimentos'
  | 'protocolo-processos';

interface AdministracaoNavTreeProps {
  activeId: AdminSubmenuId;
  onSelect: (id: AdminSubmenuId) => void;
}

interface TreeSection {
  id: string;
  label: string;
  items: Array<{
    id: AdminSubmenuId;
    label: string;
    hasSubmenu?: boolean;
    badge?: string;
  }>;
}

export function AdministracaoNavTree({ activeId, onSelect }: AdministracaoNavTreeProps) {
  // Estado para controlar quais seções estão abertas (por padrão, todas abertas como no print)
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    'boletins-servico': true,
    cadastros: true,
    'documentos-eletronicos': true,
    'processos-eletronicos': true,
    protocolo: true,
  });

  const toggleSection = (sectionId: string) => {
    setOpenSections((prev) => ({
      ...prev,
      [sectionId]: !prev[sectionId],
    }));
  };

  const sections: TreeSection[] = [
    {
      id: 'boletins-servico',
      label: 'Boletins de Serviço',
      items: [
        { id: 'boletins', label: 'Boletins' },
        { id: 'boletins-programados', label: 'Boletins Programados' },
      ],
    },
    {
      id: 'cadastros',
      label: 'Cadastros',
      items: [{ id: 'certificados-digitais', label: 'Certificados digitais' }],
    },
    {
      id: 'documentos-eletronicos',
      label: 'Documentos Eletrônicos',
      items: [
        { id: 'docs-cadastros', label: 'Cadastros', hasSubmenu: true },
        { id: 'docs-dashboard', label: 'Dashboard' },
        { id: 'docs-documentos', label: 'Documentos' },
        { id: 'docs-permissoes', label: 'Minhas Permissões' },
      ],
    },
    {
      id: 'processos-eletronicos',
      label: 'Processos Eletrônicos',
      items: [
        { id: 'processos', label: 'Processos' },
        { id: 'processos-requerimentos', label: 'Requerimentos' },
      ],
    },
    {
      id: 'protocolo',
      label: 'Protocolo',
      items: [{ id: 'protocolo-processos', label: 'Processos' }],
    },
  ];

  return (
    <div className="w-full bg-[#1e2022] text-[#e0e2e5] rounded-2xl p-4 sm:p-5 border border-slate-800 shadow-md">
      {/* Título Principal com Ícone Segmentado conforme imagem oficial */}
      <div className="flex items-center gap-2.5 pb-4 border-b border-slate-700/80 mb-3">
        <motion.div
          whileHover={{ rotate: 90 }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          className="text-white"
        >
          <PieChart className="w-5 h-5 text-emerald-400" />
        </motion.div>
        <h2 className="text-sm font-extrabold tracking-wider uppercase text-white font-sans">
          ADMINISTRAÇÃO
        </h2>
      </div>

      {/* Árvore Hierárquica */}
      <div className="space-y-2 text-xs">
        {sections.map((section) => {
          const isOpen = openSections[section.id] ?? true;
          const hasActiveItem = section.items.some((it) => it.id === activeId);

          return (
            <div key={section.id} className="border-b border-slate-800/80 pb-2 last:border-b-0 last:pb-0">
              {/* Botão do Cabeçalho da Seção com Chevron */}
              <button
                type="button"
                onClick={() => toggleSection(section.id)}
                className="w-full flex items-center justify-between py-1.5 px-2 rounded-lg text-left font-bold text-slate-200 hover:text-white hover:bg-slate-800/60 transition-colors cursor-pointer group"
              >
                <div className="flex items-center gap-2">
                  <motion.div
                    animate={{ rotate: isOpen ? 0 : -90 }}
                    transition={{ duration: 0.2 }}
                  >
                    <ChevronDown className="w-3.5 h-3.5 text-slate-400 group-hover:text-emerald-400 transition-colors" />
                  </motion.div>
                  <span className={`text-[12.5px] ${hasActiveItem ? 'text-emerald-400 font-extrabold' : ''}`}>
                    {section.label}
                  </span>
                </div>
              </button>

              {/* Subitens colapsáveis com AnimatePresence */}
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden pl-5 pr-1 pt-1 space-y-1"
                  >
                    {section.items.map((item) => {
                      const isActive = activeId === item.id;

                      return (
                        <motion.button
                          key={item.id}
                          whileHover={{ x: 3 }}
                          whileTap={{ scale: 0.98 }}
                          transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                          type="button"
                          onClick={() => onSelect(item.id)}
                          className={`w-full flex items-center justify-between py-1.5 px-2.5 rounded-lg text-xs transition-colors cursor-pointer text-left relative ${
                            isActive
                              ? 'bg-emerald-500/20 text-emerald-300 font-bold border border-emerald-500/30'
                              : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/50'
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            {item.hasSubmenu ? (
                              <ChevronRight className="w-3 h-3 text-slate-500" />
                            ) : (
                              <span className="w-1.5 h-1.5 rounded-full bg-slate-600 group-hover:bg-emerald-400" />
                            )}
                            <span>{item.label}</span>
                          </div>

                          {isActive && (
                            <motion.span
                              layoutId="activeAdminSubmenuPill"
                              className="w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]"
                              transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                            />
                          )}
                        </motion.button>
                      );
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}

