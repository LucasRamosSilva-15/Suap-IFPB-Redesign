'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BookOpen, ChevronDown } from 'lucide-react';

export type EnsinoSubmenuId =
  | 'caixa-mensagens'
  | 'dados-aluno'
  | 'pesquisas-egresso'
  | 'estagios'
  | 'jovem-aprendiz'
  | 'locais-horarios'
  | 'projetos-finais'
  | 'turmas-virtuais';

interface EnsinoNavTreeProps {
  activeId: EnsinoSubmenuId;
  onSelect: (id: EnsinoSubmenuId) => void;
}

export function EnsinoNavTree({ activeId, onSelect }: EnsinoNavTreeProps) {
  const [openFolders, setOpenFolders] = useState<Record<string, boolean>>({
    egressos: true,
    'estagios-afins': true,
  });

  const toggleFolder = (folderId: string) => {
    setOpenFolders((prev) => ({
      ...prev,
      [folderId]: !prev[folderId],
    }));
  };

  const renderBulletButton = (id: EnsinoSubmenuId, label: string) => {
    const isActive = activeId === id;
    return (
      <button
        key={id}
        type="button"
        onClick={() => onSelect(id)}
        className={`skeuo-submenu-item ${isActive ? 'is-active' : ''}`}
      >
        <div className="flex items-center gap-2.5">
          <span className={`skeuo-submenu-dot ${isActive ? 'is-active' : ''}`} />
          <span>{label}</span>
        </div>
      </button>
    );
  };

  return (
    <div className="w-full skeuo-floating-panel is-dark p-4 sm:p-5">
      <div className="flex items-center gap-2.5 pb-3.5">
        <div className="skeuo-icon-chip is-emerald">
          <BookOpen className="w-4 h-4" />
        </div>
        <h2 className="text-sm font-extrabold tracking-wider uppercase skeuo-letterpress-dark">
          ENSINO
        </h2>
      </div>

      <hr className="skeuo-divider-etched is-dark mb-3" />

      <div className="space-y-1 text-xs">
        {renderBulletButton('caixa-mensagens', 'Caixa de Mensagens')}
        {renderBulletButton('dados-aluno', 'Dados do Aluno')}

        <hr className="skeuo-divider-etched is-dark my-2" />

        <div>
          <button
            type="button"
            aria-expanded={openFolders.egressos}
            onClick={() => toggleFolder('egressos')}
            className="skeuo-submenu-item font-bold"
          >
            <div className="flex items-center gap-2">
              <motion.div
                animate={{ rotate: openFolders.egressos ? 0 : -90 }}
                transition={{ duration: 0.2 }}
              >
                <ChevronDown className="w-3.5 h-3.5 text-[var(--ink-on-dark-subtle)]" />
              </motion.div>
              <span
                className={`text-[12.5px] ${
                  activeId === 'pesquisas-egresso'
                    ? 'text-[var(--emerald-led)] font-extrabold'
                    : 'text-[var(--ink-on-dark)]'
                }`}
              >
                Egressos
              </span>
            </div>
          </button>

          <AnimatePresence initial={false}>
            {openFolders.egressos && (
              <motion.div
                key="egressos-panel"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="overflow-hidden"
              >
                <div className="pl-4 pr-1 pt-1 pb-1.5 space-y-0.5">
                  {renderBulletButton('pesquisas-egresso', 'Pesquisas de Egresso Respondidas')}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <hr className="skeuo-divider-etched is-dark my-2" />

        <div>
          <button
            type="button"
            aria-expanded={openFolders['estagios-afins']}
            onClick={() => toggleFolder('estagios-afins')}
            className="skeuo-submenu-item font-bold"
          >
            <div className="flex items-center gap-2">
              <motion.div
                animate={{ rotate: openFolders['estagios-afins'] ? 0 : -90 }}
                transition={{ duration: 0.2 }}
              >
                <ChevronDown className="w-3.5 h-3.5 text-[var(--ink-on-dark-subtle)]" />
              </motion.div>
              <span
                className={`text-[12.5px] ${
                  activeId === 'estagios' || activeId === 'jovem-aprendiz'
                    ? 'text-[var(--emerald-led)] font-extrabold'
                    : 'text-[var(--ink-on-dark)]'
                }`}
              >
                Estágios e Afins
              </span>
            </div>
          </button>

          <AnimatePresence initial={false}>
            {openFolders['estagios-afins'] && (
              <motion.div
                key="estagios-panel"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="overflow-hidden"
              >
                <div className="pl-4 pr-1 pt-1 pb-1.5 space-y-0.5">
                  {renderBulletButton('estagios', 'Estágios')}
                  {renderBulletButton('jovem-aprendiz', 'Jovem Aprendiz')}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <hr className="skeuo-divider-etched is-dark my-2" />

        <div className="space-y-1">
          {renderBulletButton('locais-horarios', 'Locais e horários de aula')}
          {renderBulletButton('projetos-finais', 'Projetos Finais')}
          {renderBulletButton('turmas-virtuais', 'Turmas Virtuais')}
        </div>
      </div>
    </div>
  );
}
