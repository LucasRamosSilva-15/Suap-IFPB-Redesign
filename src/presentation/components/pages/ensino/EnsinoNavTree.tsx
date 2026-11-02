'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BookOpen, ChevronDown, Folder, FileText } from 'lucide-react';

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
  // Controle de pastas abertas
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
      <motion.button
        key={id}
        whileHover={{ x: 3 }}
        whileTap={{ scale: 0.98 }}
        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
        type="button"
        onClick={() => onSelect(id)}
        className={`w-full flex items-center justify-between py-2 px-2.5 rounded-lg text-xs transition-colors cursor-pointer text-left relative ${
          isActive
            ? 'bg-[#006633] text-white font-bold border border-emerald-400/40 shadow-xs'
            : 'text-emerald-200/80 hover:text-white hover:bg-[#0e4827]/60'
        }`}
      >
        <div className="flex items-center gap-2.5">
          <span
            className={`w-1.5 h-1.5 rounded-full shrink-0 transition-all ${
              isActive
                ? 'bg-emerald-300 shadow-[0_0_8px_rgba(110,231,183,0.9)] scale-110'
                : 'bg-emerald-400/40 group-hover:bg-emerald-300'
            }`}
          />
          <span>{label}</span>
        </div>
      </motion.button>
    );
  };

  return (
    <div className="w-full bg-[#0b3820] text-emerald-50 rounded-2xl p-4 sm:p-5 border border-[#0e4827] shadow-xl overflow-hidden">
      {/* Título Principal com Ícone em Paleta Verde SUAP */}
      <div className="flex items-center gap-2.5 pb-4 border-b border-[#062413] mb-3">
        <motion.div
          whileHover={{ rotate: 90 }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          className="w-7 h-7 rounded-lg bg-[#082d19] border border-[#0e4827] flex items-center justify-center text-emerald-400 shadow-2xs cursor-pointer"
        >
          <BookOpen className="w-4 h-4 text-emerald-400" />
        </motion.div>
        <h2 className="text-sm font-extrabold tracking-wider uppercase text-white font-sans">
          ENSINO
        </h2>
      </div>

      {/* Árvore Hierárquica */}
      <div className="space-y-1 text-xs">
        {/* 1. Caixa de Mensagens */}
        {renderBulletButton('caixa-mensagens', 'Caixa de Mensagens')}

        {/* 2. Dados do Aluno */}
        {renderBulletButton('dados-aluno', 'Dados do Aluno')}

        {/* 3. Pasta: Egressos */}
        <div className="border-t border-[#062413]/70 pt-1 mt-1">
          <button
            type="button"
            onClick={() => toggleFolder('egressos')}
            className="w-full flex items-center justify-between py-1.5 px-2 rounded-lg text-left font-bold text-emerald-100 hover:text-white hover:bg-[#0e4827]/70 transition-colors cursor-pointer group"
          >
            <div className="flex items-center gap-2">
              <motion.div
                animate={{ rotate: openFolders.egressos ? 0 : -90 }}
                transition={{ duration: 0.2 }}
              >
                <ChevronDown className="w-3.5 h-3.5 text-emerald-300/70 group-hover:text-emerald-200 transition-colors" />
              </motion.div>
              <span className={`text-[12.5px] ${activeId === 'pesquisas-egresso' ? 'text-emerald-300 font-extrabold' : 'text-emerald-100'}`}>
                Egressos
              </span>
            </div>
          </button>

          <AnimatePresence initial={false}>
            {openFolders.egressos && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="overflow-hidden pl-4 pr-1 pt-1 space-y-0.5"
              >
                {renderBulletButton('pesquisas-egresso', 'Pesquisas de Egresso Respondidas')}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* 4. Pasta: Estágios e Afins */}
        <div className="border-t border-[#062413]/70 pt-1 mt-1">
          <button
            type="button"
            onClick={() => toggleFolder('estagios-afins')}
            className="w-full flex items-center justify-between py-1.5 px-2 rounded-lg text-left font-bold text-emerald-100 hover:text-white hover:bg-[#0e4827]/70 transition-colors cursor-pointer group"
          >
            <div className="flex items-center gap-2">
              <motion.div
                animate={{ rotate: openFolders['estagios-afins'] ? 0 : -90 }}
                transition={{ duration: 0.2 }}
              >
                <ChevronDown className="w-3.5 h-3.5 text-emerald-300/70 group-hover:text-emerald-200 transition-colors" />
              </motion.div>
              <span className={`text-[12.5px] ${activeId === 'estagios' || activeId === 'jovem-aprendiz' ? 'text-emerald-300 font-extrabold' : 'text-emerald-100'}`}>
                Estágios e Afins
              </span>
            </div>
          </button>

          <AnimatePresence initial={false}>
            {openFolders['estagios-afins'] && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="overflow-hidden pl-4 pr-1 pt-1 space-y-0.5"
              >
                {renderBulletButton('estagios', 'Estágios')}
                {renderBulletButton('jovem-aprendiz', 'Jovem Aprendiz')}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* 5. Locais e horários de aula */}
        <div className="border-t border-[#062413]/70 pt-1 mt-1 space-y-1">
          {renderBulletButton('locais-horarios', 'Locais e horários de aula')}
          {renderBulletButton('projetos-finais', 'Projetos Finais')}
          {renderBulletButton('turmas-virtuais', 'Turmas Virtuais')}
        </div>
      </div>
    </div>
  );
}

