'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GraduationCap, ChevronDown, Utensils } from 'lucide-react';

export type AtividadesSubmenuId = 'ausentes' | 'cardapio' | 'agendamento';

interface AtividadesEstudantisNavTreeProps {
  activeId: AtividadesSubmenuId;
  onSelect: (id: AtividadesSubmenuId) => void;
}

export function AtividadesEstudantisNavTree({
  activeId,
  onSelect,
}: AtividadesEstudantisNavTreeProps) {
  const [isRestauranteOpen, setIsRestauranteOpen] = useState(true);

  const items: Array<{ id: AtividadesSubmenuId; label: string }> = [
    { id: 'ausentes', label: 'Ausentes' },
    { id: 'cardapio', label: 'Cardápio & Refeições' },
    { id: 'agendamento', label: 'Agendamento RU' },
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
          <GraduationCap className="w-4 h-4 text-emerald-400" />
        </motion.div>
        <h2 className="text-sm font-extrabold tracking-wider uppercase text-white font-sans">
          ATIVIDADES ESTUDANTIS
        </h2>
      </div>

      {/* Seção Restaurante */}
      <div className="space-y-1.5 text-xs">
        <div className="border-b border-[#062413]/70 pb-2 last:border-b-0 last:pb-0">
          <button
            type="button"
            onClick={() => setIsRestauranteOpen(!isRestauranteOpen)}
            className="w-full flex items-center justify-between py-1.5 px-2 rounded-lg text-left font-bold text-emerald-100 hover:text-white hover:bg-[#0e4827]/70 transition-colors cursor-pointer group"
          >
            <div className="flex items-center gap-2">
              <motion.div
                animate={{ rotate: isRestauranteOpen ? 0 : -90 }}
                transition={{ duration: 0.2 }}
              >
                <ChevronDown className="w-3.5 h-3.5 text-emerald-300/70 group-hover:text-emerald-200 transition-colors" />
              </motion.div>
              <span className="text-[12.5px] text-emerald-100 flex items-center gap-1.5">
                <Utensils className="w-3.5 h-3.5 text-emerald-300/80" />
                <span>Restaurante</span>
              </span>
            </div>
          </button>

          <AnimatePresence initial={false}>
            {isRestauranteOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="overflow-hidden pl-4 pr-1 pt-1 space-y-0.5"
              >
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
                      className={`w-full flex items-center justify-between py-1.5 px-2.5 rounded-lg text-xs transition-colors cursor-pointer text-left relative ${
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
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

