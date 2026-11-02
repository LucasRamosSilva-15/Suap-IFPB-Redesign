'use client';

import React from 'react';
import { motion } from 'motion/react';
import { Headphones, PlusCircle, ListFilter, HelpCircle } from 'lucide-react';

export type CentralSubmenuId = 'abrir-chamado' | 'meus-chamados' | 'perguntas-frequentes';

interface CentralServicosNavTreeProps {
  activeId: CentralSubmenuId;
  onSelect: (id: CentralSubmenuId) => void;
}

export function CentralServicosNavTree({
  activeId,
  onSelect,
}: CentralServicosNavTreeProps) {
  const items: Array<{ id: CentralSubmenuId; label: string; icon: any }> = [
    { id: 'abrir-chamado', label: 'Abrir Chamado', icon: PlusCircle },
    { id: 'meus-chamados', label: 'Meus Chamados', icon: ListFilter },
    { id: 'perguntas-frequentes', label: 'Perguntas Frequentes', icon: HelpCircle },
  ];

  return (
    <div className="w-full bg-[#0b3820] text-emerald-50 rounded-2xl p-4 sm:p-5 border border-[#0e4827] shadow-xl overflow-hidden">
      {/* Título Principal com Ícone em Paleta Verde SUAP */}
      <div className="flex items-center gap-2.5 pb-4 border-b border-[#062413] mb-3">
        <motion.div
          whileHover={{ rotate: 90 }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          className="w-7 h-7 rounded-lg bg-[#082d19] border border-[#0e4827] flex items-center justify-center text-emerald-400 shadow-2xs cursor-pointer"
        >
          <Headphones className="w-4 h-4 text-emerald-400" />
        </motion.div>
        <h2 className="text-sm font-extrabold tracking-wider uppercase text-white font-sans">
          CENTRAL DE SERVIÇOS
        </h2>
      </div>

      {/* Subitens da Central de Serviços */}
      <div className="space-y-1 text-xs">
        {items.map((item) => {
          const isActive = activeId === item.id;
          return (
            <motion.button
              key={item.id}
              whileHover={{ x: 3 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 500, damping: 30 }}
              type="button"
              onClick={() => onSelect(item.id)}
              className={`w-full flex items-center justify-between py-2 px-2.5 rounded-lg text-xs transition-colors cursor-pointer text-left relative ${
                isActive
                  ? 'bg-[#006633] text-white font-bold border border-emerald-400/40 shadow-xs'
                  : 'text-emerald-200/80 hover:text-white hover:bg-[#0e4827]/60'
              }`}
            >
              {/* Ponto (bullet) único à esquerda */}
              <div className="flex items-center gap-2.5">
                <span
                  className={`w-1.5 h-1.5 rounded-full shrink-0 transition-all ${
                    isActive
                      ? 'bg-emerald-300 shadow-[0_0_8px_rgba(110,231,183,0.9)] scale-110'
                      : 'bg-emerald-400/40 group-hover:bg-emerald-300'
                  }`}
                />
                <span>{item.label}</span>
              </div>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}

