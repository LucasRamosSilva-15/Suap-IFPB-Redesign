'use client';

import React from 'react';
import Link from 'next/link';
import { Clock, MapPin, User, BookOpen, Calendar } from 'lucide-react';

export function TodayScheduleCard() {
  const aulasHoje = [
    {
      id: 1,
      disciplina: 'Programação Web II',
      horario: '07:30 - 09:10',
      sala: 'Lab. Informática 04',
      bloco: 'Bloco C - Piso Superior',
      professor: 'Prof. Almir Souza',
      status: 'Concluída',
      badgeType: 'bevel' as const,
    },
    {
      id: 2,
      disciplina: 'Banco de Dados II',
      horario: '09:30 - 11:10',
      sala: 'Lab. Informática 02',
      bloco: 'Bloco C - Piso Térreo',
      professor: 'Profa. Samara Silva',
      status: 'Em Andamento',
      badgeType: 'success' as const,
      isCurrent: true,
    },
    {
      id: 3,
      disciplina: 'Redes de Computadores',
      horario: '11:10 - 12:00',
      sala: 'Sala 204',
      bloco: 'Bloco B - 2º Andar',
      professor: 'Prof. Eduardo Martins',
      status: 'Próxima Aula',
      badgeType: 'info' as const,
    },
  ];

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
                Aulas de Hoje • Quinta-feira
              </h3>
              <p className="text-[11px] text-[var(--ink-muted)]">
                Locais, horários e salas de aula presenciais
              </p>
            </div>
          </div>

          <span className="skeuo-bevel-pill text-[var(--emerald-deep)] text-[10.5px]">
            3 Aulas Agendadas
          </span>
        </div>

        <hr className="skeuo-divider-etched" />

        <div className="py-4 space-y-3">
          {aulasHoje.map((aula) => (
            <div
              key={aula.id}
              className={`skeuo-card-inset p-3.5 ${aula.isCurrent ? 'is-mint' : ''}`}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h4 className="text-xs font-bold text-[var(--ink-primary)] skeuo-letterpress-light flex items-center gap-1.5">
                    {aula.disciplina}
                    {aula.isCurrent && <span className="skeuo-led-dot" />}
                  </h4>
                  <div className="flex items-center gap-1.5 text-[11px] text-[var(--ink-secondary)] mt-1">
                    <User className="w-3 h-3 text-[var(--ink-muted)]" />
                    <span>{aula.professor}</span>
                  </div>
                </div>

                {aula.badgeType === 'success' ? (
                  <span className="skeuo-badge-semantic text-[10px] px-2.5 py-0.5">
                    {aula.status}
                  </span>
                ) : aula.badgeType === 'info' ? (
                  <span className="skeuo-badge-semantic is-info text-[10px] px-2.5 py-0.5">
                    {aula.status}
                  </span>
                ) : (
                  <span className="skeuo-bevel-pill text-[10px] px-2.5 py-0.5">
                    {aula.status}
                  </span>
                )}
              </div>

              <hr className="skeuo-divider-etched my-2.5" />

              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[var(--ink-secondary)]">
                <div className="flex items-center gap-1 text-[var(--ink-primary)] font-mono font-medium tabular-nums">
                  <Clock className="w-3 h-3 text-[var(--ink-muted)]" />
                  <span>{aula.horario}</span>
                </div>

                <div className="flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-[var(--emerald-primary)]" />
                  <span className="font-semibold text-[var(--ink-primary)]">{aula.sala}</span>
                  <span>({aula.bloco})</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <hr className="skeuo-divider-etched mb-3" />
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-3">
            <Link
              href="/dashboard/perfil"
              className="skeuo-aux-btn inline-flex items-center gap-1.5 font-bold text-[var(--emerald-primary)] hover:underline px-1"
            >
              <User className="w-3.5 h-3.5" />
              <span>Meus Dados (Perfil)</span>
            </Link>
            <span className="text-[var(--ink-muted)]">•</span>
            <Link
              href="/dashboard/ensino"
              className="skeuo-aux-btn inline-flex items-center gap-1.5 font-semibold text-[var(--ink-secondary)] hover:text-[var(--emerald-primary)] hover:underline px-1"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Turmas Virtuais (4)</span>
            </Link>
          </div>

          <button
            type="button"
            onClick={() => alert('Grade semanal completa: Seg a Sex, 07:30 às 12:00.')}
            className="skeuo-aux-btn text-[var(--ink-muted)] hover:text-[var(--ink-primary)] text-[11px] font-semibold cursor-pointer px-1"
          >
            Horário Completo
          </button>
        </div>
      </div>
    </div>
  );
}
