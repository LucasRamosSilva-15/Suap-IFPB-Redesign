'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PieChart, ChevronDown } from 'lucide-react';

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
    badge?: string;
  }>;
}

export function AdministracaoNavTree({ activeId, onSelect }: AdministracaoNavTreeProps) {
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
        { id: 'docs-cadastros', label: 'Cadastros' },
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
    <div className="w-full skeuo-floating-panel is-dark p-4 sm:p-5">
      <div className="flex items-center gap-2.5 pb-3.5">
        <div className="skeuo-icon-chip is-emerald">
          <PieChart className="w-4 h-4" />
        </div>
        <h2 className="text-sm font-extrabold tracking-wider uppercase skeuo-letterpress-dark">
          ADMINISTRAÇÃO
        </h2>
      </div>

      <hr className="skeuo-divider-etched is-dark mb-3" />

      <div className="space-y-2 text-xs">
        {sections.map((section, idx) => {
          const isOpen = openSections[section.id] ?? true;
          const hasActiveItem = section.items.some((it) => it.id === activeId);

          return (
            <div key={section.id}>
              {idx > 0 && <hr className="skeuo-divider-etched is-dark mb-2" />}

              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => toggleSection(section.id)}
                className="skeuo-submenu-item font-bold"
              >
                <div className="flex items-center gap-2">
                  <motion.div
                    animate={{ rotate: isOpen ? 0 : -90 }}
                    transition={{ duration: 0.2 }}
                  >
                    <ChevronDown className="w-3.5 h-3.5 text-[var(--ink-on-dark-subtle)]" />
                  </motion.div>
                  <span
                    className={`text-[12.5px] ${
                      hasActiveItem ? 'text-[var(--emerald-led)] font-extrabold' : 'text-[var(--ink-on-dark)]'
                    }`}
                  >
                    {section.label}
                  </span>
                </div>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    key={`${section.id}-panel`}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="pl-4 pr-1 pt-1 pb-1.5 space-y-0.5">
                      {section.items.map((item) => {
                        const isActive = activeId === item.id;

                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => onSelect(item.id)}
                            className={`skeuo-submenu-item ${isActive ? 'is-active' : ''}`}
                          >
                            <div className="flex items-center gap-2.5">
                              <span
                                className={`skeuo-submenu-dot ${isActive ? 'is-active' : ''}`}
                              />
                              <span>{item.label}</span>
                            </div>
                          </button>
                        );
                      })}
                    </div>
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
