'use client';

import React, { useState } from 'react';
import { Calendar } from 'lucide-react';

export function AcademicCalendarCard() {
  const [selectedDay, setSelectedDay] = useState<number | null>(30);

  const emptyPrefixSlots = 4;
  const diasLetivos = [1, 2, 5, 6, 7, 8, 9, 13, 14, 15, 16, 19, 20, 21, 22, 23, 26, 27, 28, 29, 30];
  const feriados = [12];
  const totalDias = 31;

  return (
    <div className="skeuo-card h-full p-5 sm:p-6 flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between pb-4 gap-2">
          <div className="flex items-center gap-2.5">
            <div className="skeuo-icon-chip is-lg is-mint">
              <Calendar className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-[var(--ink-primary)] skeuo-letterpress-light">
                Calendário Acadêmico
              </h3>
              <p className="text-[11px] text-[var(--ink-muted)]">
                Dias letivos, feriados e prazos regimentais
              </p>
            </div>
          </div>

          <span className="skeuo-bevel-pill text-[var(--ink-primary)] text-[11px] tabular-nums">
            OUTUBRO 2026
          </span>
        </div>

        <hr className="skeuo-divider-etched" />

        <div className="pt-4">
          <div className="grid grid-cols-7 text-center text-[10px] font-bold text-[var(--ink-muted)] uppercase tracking-[0.06em] mb-2">
            <span>Dom</span>
            <span>Seg</span>
            <span>Ter</span>
            <span>Qua</span>
            <span>Qui</span>
            <span>Sex</span>
            <span>Sáb</span>
          </div>

          <div className="grid grid-cols-7 gap-1.5 text-xs text-center">
            {Array.from({ length: emptyPrefixSlots }).map((_, i) => (
              <div key={`empty-${i}`} className="h-[30px]" />
            ))}

            {Array.from({ length: totalDias }, (_, i) => i + 1).map((day) => {
              const isLetivo = diasLetivos.includes(day);
              const isFeriado = feriados.includes(day);
              const isToday = day === 30;
              const isSelected = selectedDay === day;

              const stateClasses = [
                'skeuo-calendar-cell',
                isToday ? 'is-today' : isFeriado ? 'is-holiday' : isLetivo ? 'is-letivo' : '',
                isSelected ? 'is-selected' : '',
              ]
                .filter(Boolean)
                .join(' ');

              return (
                <button
                  key={day}
                  type="button"
                  onClick={() => setSelectedDay(day)}
                  className={stateClasses}
                >
                  <span>{day}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-4 pt-3 border-t border-[var(--bevel-groove)] flex flex-wrap items-center justify-between gap-2 text-[11px] text-[var(--ink-secondary)]">
          <div className="flex items-center gap-1.5">
            <span className="skeuo-calendar-swatch is-letivo" aria-hidden="true" />
            <span>Dia Letivo</span>
          </div>

          <div className="flex items-center gap-1.5">
            <span className="skeuo-calendar-swatch is-today" aria-hidden="true" />
            <span>Hoje (30)</span>
          </div>

          <div className="flex items-center gap-1.5">
            <span className="skeuo-calendar-swatch is-holiday" aria-hidden="true" />
            <span>Feriado</span>
          </div>
        </div>
      </div>

      <div className="mt-3">
        <hr className="skeuo-divider-etched mb-2.5" />
        <div className="flex items-center justify-between text-[11px]">
          <span className="text-[var(--ink-muted)] tabular-nums">Total no mês: 21 dias letivos</span>
          <button
            type="button"
            onClick={() => alert('Abrindo calendário acadêmico completo 2026 aprovado pelo CONSUPER.')}
            className="skeuo-aux-btn text-[var(--emerald-primary)] font-semibold hover:underline cursor-pointer px-1"
          >
            Baixar Calendário Completo
          </button>
        </div>
      </div>
    </div>
  );
}
