'use client';

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Calendar } from 'lucide-react';

export function AcademicCalendarCard() {
  const [selectedDay, setSelectedDay] = useState<number | null>(30); // Dia 30 selecionado como hoje

  const emptyPrefixSlots = 4; // Qui = dia 1 (Dom=0, Seg=1, Ter=2, Qua=3, Qui=4)
  const diasLetivos = [1, 2, 5, 6, 7, 8, 9, 13, 14, 15, 16, 19, 20, 21, 22, 23, 26, 27, 28, 29, 30];
  const feriados = [12]; // N. Sra Aparecida
  const totalDias = 31;

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm flex flex-col justify-between">
      <div>
        {/* Cabeçalho */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div className="flex items-center gap-2.5">
            <motion.div
              whileHover={{ rotate: 10, scale: 1.1 }}
              transition={{ type: 'spring', stiffness: 400, damping: 17 }}
              className="w-8 h-8 rounded-xl bg-emerald-50 text-[#006633] flex items-center justify-center font-bold"
            >
              <Calendar className="w-4 h-4" />
            </motion.div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">
                Calendário Acadêmico
              </h3>
              <p className="text-[11px] text-slate-500">
                Dias letivos, feriados e prazos regimentais
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1 text-xs font-bold text-slate-700 bg-slate-100 px-2.5 py-1 rounded-lg">
            <span>OUTUBRO 2026</span>
          </div>
        </div>

        {/* Grade do Calendário Mensal */}
        <div className="pt-4">
          <div className="grid grid-cols-7 text-center text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">
            <span>Dom</span>
            <span>Seg</span>
            <span>Ter</span>
            <span>Qua</span>
            <span>Qui</span>
            <span>Sex</span>
            <span>Sáb</span>
          </div>

          <div className="grid grid-cols-7 gap-1 text-xs text-center">
            {/* Espaços vazios do início do mês */}
            {Array.from({ length: emptyPrefixSlots }).map((_, i) => (
              <div key={`empty-${i}`} className="h-8" />
            ))}

            {/* Dias do mês */}
            {Array.from({ length: totalDias }, (_, i) => i + 1).map((day) => {
              const isLetivo = diasLetivos.includes(day);
              const isFeriado = feriados.includes(day);
              const isToday = day === 30;
              const isSelected = selectedDay === day;

              let bgClasses = 'hover:bg-slate-100 text-slate-700';

              if (isToday) {
                bgClasses = 'bg-[#006633] text-white font-extrabold shadow-xs';
              } else if (isFeriado) {
                bgClasses = 'bg-red-50 text-red-700 font-bold border border-red-200';
              } else if (isLetivo) {
                bgClasses = 'bg-amber-100/70 text-amber-950 font-semibold border border-amber-200/60';
              }

              return (
                <motion.button
                  key={day}
                  type="button"
                  whileHover={{ scale: 1.15, y: -1 }}
                  whileTap={{ scale: 0.92 }}
                  transition={{ type: 'spring', stiffness: 500, damping: 25 }}
                  onClick={() => setSelectedDay(day)}
                  className={`relative h-8 rounded-lg flex items-center justify-center text-xs transition-colors cursor-pointer ${bgClasses} ${
                    isSelected && !isToday ? 'ring-2 ring-emerald-500 shadow-xs' : ''
                  }`}
                >
                  {isToday && (
                    <motion.span
                      layoutId="todayRing"
                      className="absolute -inset-0.5 rounded-lg border-2 border-emerald-500/50 pointer-events-none"
                      animate={{ scale: [1, 1.05, 1], opacity: [0.8, 0.4, 0.8] }}
                      transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
                    />
                  )}
                  <span>{day}</span>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Legenda dos Dias */}
        <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded bg-amber-100 border border-amber-300" />
            <span>Dia Letivo</span>
          </div>

          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded bg-[#006633]" />
            <span>Hoje (30)</span>
          </div>

          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded bg-red-100 border border-red-300" />
            <span>Feriado</span>
          </div>
        </div>
      </div>

      <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-[11px]">
        <span className="text-slate-400">Total no mês: 21 dias letivos</span>
        <motion.button
          whileHover={{ scale: 1.03, x: 2 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => alert('Abrindo calendário acadêmico completo 2026 aprovado pelo CONSUPER.')}
          className="text-[#006633] font-semibold hover:underline cursor-pointer"
        >
          Baixar Calendário Completo
        </motion.button>
      </div>
    </div>
  );
}

