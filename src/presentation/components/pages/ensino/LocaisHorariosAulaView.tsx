'use client';

import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Calendar,
  MapPin,
  Printer,
  Building,
} from 'lucide-react';

type SlotVariant = 'is-mint' | 'is-info' | 'is-amber' | '';

interface HorarioItem {
  disciplina: string;
  codigo: string;
  sala: string;
  professor: string;
  variant: SlotVariant;
}

interface HorarioSlot {
  horario: string;
  intervalo: string;
  segunda?: HorarioItem;
  terca?: HorarioItem;
  quarta?: HorarioItem;
  quinta?: HorarioItem;
  sexta?: HorarioItem;
}

const MOCK_HORARIOS: HorarioSlot[] = [
  {
    horario: 'M1',
    intervalo: '07:00 - 07:50',
    segunda: {
      disciplina: 'Desenvolvimento Web II',
      codigo: 'INF.042',
      sala: 'Lab Info 03 (Bloco C)',
      professor: 'Prof. Carlos Eduardo',
      variant: 'is-mint',
    },
    terca: {
      disciplina: 'Banco de Dados Avançado',
      codigo: 'INF.038',
      sala: 'Lab Info 01 (Bloco C)',
      professor: 'Prof. Roberto Firmino',
      variant: 'is-info',
    },
    quarta: {
      disciplina: 'Engenharia de Software',
      codigo: 'INF.045',
      sala: 'Sala 14 (Bloco Acadêmico II)',
      professor: 'Profª. Mariana Albuquerque',
      variant: '',
    },
    quinta: {
      disciplina: 'Redes de Computadores II',
      codigo: 'INF.049',
      sala: 'Lab Redes (Bloco C)',
      professor: 'Prof. Alexandre Santos',
      variant: 'is-mint',
    },
    sexta: {
      disciplina: 'Sistemas Operacionais',
      codigo: 'INF.035',
      sala: 'Lab Info 02 (Bloco C)',
      professor: 'Prof. Gilberto Freyre',
      variant: 'is-amber',
    },
  },
  {
    horario: 'M2',
    intervalo: '07:50 - 08:40',
    segunda: {
      disciplina: 'Desenvolvimento Web II',
      codigo: 'INF.042',
      sala: 'Lab Info 03 (Bloco C)',
      professor: 'Prof. Carlos Eduardo',
      variant: 'is-mint',
    },
    terca: {
      disciplina: 'Banco de Dados Avançado',
      codigo: 'INF.038',
      sala: 'Lab Info 01 (Bloco C)',
      professor: 'Prof. Roberto Firmino',
      variant: 'is-info',
    },
    quarta: {
      disciplina: 'Engenharia de Software',
      codigo: 'INF.045',
      sala: 'Sala 14 (Bloco Acadêmico II)',
      professor: 'Profª. Mariana Albuquerque',
      variant: '',
    },
    quinta: {
      disciplina: 'Redes de Computadores II',
      codigo: 'INF.049',
      sala: 'Lab Redes (Bloco C)',
      professor: 'Prof. Alexandre Santos',
      variant: 'is-mint',
    },
    sexta: {
      disciplina: 'Sistemas Operacionais',
      codigo: 'INF.035',
      sala: 'Lab Info 02 (Bloco C)',
      professor: 'Prof. Gilberto Freyre',
      variant: 'is-amber',
    },
  },
  {
    horario: 'M3',
    intervalo: '08:55 - 09:45',
    segunda: {
      disciplina: 'Matemática Discreta',
      codigo: 'MAT.021',
      sala: 'Sala 12 (Bloco Acadêmico I)',
      professor: 'Profª. Ana Paula',
      variant: 'is-info',
    },
    terca: {
      disciplina: 'Estruturas de Dados',
      codigo: 'INF.031',
      sala: 'Lab Info 03 (Bloco C)',
      professor: 'Prof. Daniel Medeiros',
      variant: '',
    },
    quarta: {
      disciplina: 'Probabilidade e Estatística',
      codigo: 'MAT.030',
      sala: 'Sala 16 (Bloco Acadêmico II)',
      professor: 'Prof. Vicente Matheus',
      variant: '',
    },
    quinta: {
      disciplina: 'Programação Concorrente',
      codigo: 'INF.051',
      sala: 'Lab Info 04 (Bloco C)',
      professor: 'Prof. Fernando Diniz',
      variant: 'is-mint',
    },
    sexta: {
      disciplina: 'Ética e Legislação em TI',
      codigo: 'HUM.014',
      sala: 'Sala 10 (Bloco Acadêmico I)',
      professor: 'Profª. Patrícia Lima',
      variant: 'is-amber',
    },
  },
  {
    horario: 'M4',
    intervalo: '09:45 - 10:35',
    segunda: {
      disciplina: 'Matemática Discreta',
      codigo: 'MAT.021',
      sala: 'Sala 12 (Bloco Acadêmico I)',
      professor: 'Profª. Ana Paula',
      variant: 'is-info',
    },
    terca: {
      disciplina: 'Estruturas de Dados',
      codigo: 'INF.031',
      sala: 'Lab Info 03 (Bloco C)',
      professor: 'Prof. Daniel Medeiros',
      variant: '',
    },
    quarta: {
      disciplina: 'Probabilidade e Estatística',
      codigo: 'MAT.030',
      sala: 'Sala 16 (Bloco Acadêmico II)',
      professor: 'Prof. Vicente Matheus',
      variant: '',
    },
    quinta: {
      disciplina: 'Programação Concorrente',
      codigo: 'INF.051',
      sala: 'Lab Info 04 (Bloco C)',
      professor: 'Prof. Fernando Diniz',
      variant: 'is-mint',
    },
    sexta: {
      disciplina: 'Ética e Legislação em TI',
      codigo: 'HUM.014',
      sala: 'Sala 10 (Bloco Acadêmico I)',
      professor: 'Profª. Patrícia Lima',
      variant: 'is-amber',
    },
  },
  {
    horario: 'M5',
    intervalo: '10:45 - 11:35',
    segunda: {
      disciplina: 'Projeto Integrador III',
      codigo: 'PRJ.003',
      sala: 'Lab Inovação (Bloco D)',
      professor: 'Coord. Mariana Albuquerque',
      variant: 'is-mint',
    },
    quarta: {
      disciplina: 'Seminários de Computação',
      codigo: 'INF.059',
      sala: 'Auditório Principal',
      professor: 'Vários Docentes DTI',
      variant: 'is-amber',
    },
  },
];

export function LocaisHorariosAulaView() {
  const [periodo] = useState('2026.1');
  const [visualizacao, setVisualizacao] = useState<'grade' | 'locais'>('grade');

  const handlePrint = () => {
    window.print();
  };

  const renderSlot = (item?: HorarioItem) => {
    if (!item) {
      return (
        <div className="h-full flex items-center justify-center text-[var(--ink-muted)] text-[10px] italic py-4">
          —
        </div>
      );
    }

    return (
      <div className={`skeuo-slot-cell ${item.variant}`.trim() + ' space-y-1'}>
        <div className="font-bold text-xs leading-snug">{item.disciplina}</div>
        <div className="text-[10px] flex items-center gap-1 opacity-90">
          <MapPin className="w-2.5 h-2.5 shrink-0" />
          <span>{item.sala}</span>
        </div>
        <div className="text-[10px] opacity-80">{item.professor}</div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <div className="skeuo-card p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5 flex-wrap">
            <h1 className="text-lg sm:text-xl font-extrabold text-[var(--ink-primary)] skeuo-letterpress-light tracking-tight">
              Locais e Horários de Aula
            </h1>
            <span className="skeuo-bevel-pill text-[var(--emerald-deep)] text-[10.5px] tabular-nums">
              Grade Curricular {periodo}
            </span>
          </div>
          <p className="text-xs text-[var(--ink-secondary)] mt-1">
            Distribuição semanal de aulas presenciais, ensalamento de turmas e laboratórios didáticos
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div role="tablist" className="skeuo-segmented-track">
            <button
              type="button"
              role="tab"
              aria-selected={visualizacao === 'grade'}
              onClick={() => setVisualizacao('grade')}
              className={`skeuo-segmented-tab ${visualizacao === 'grade' ? 'is-active-emerald' : ''}`}
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Grade Semanal</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={visualizacao === 'locais'}
              onClick={() => setVisualizacao('locais')}
              className={`skeuo-segmented-tab ${visualizacao === 'locais' ? 'is-active-emerald' : ''}`}
            >
              <MapPin className="w-3.5 h-3.5" />
              <span>Por Salas / Labs</span>
            </button>
          </div>

          <button
            type="button"
            onClick={handlePrint}
            className="skeuo-btn-chrome is-sm"
          >
            <Printer className="w-3.5 h-3.5 text-[var(--ink-secondary)]" />
            <span>Imprimir Horário</span>
          </button>
        </div>
      </div>

      {visualizacao === 'grade' ? (
        <div className="skeuo-card p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 flex-wrap">
              <span className="font-bold text-sm text-[var(--ink-primary)] skeuo-letterpress-light">
                Horário Semanal - Turno Matutino
              </span>
              <span className="text-xs text-[var(--ink-muted)]">
                (Campus Campina Grande)
              </span>
            </div>
            <span className="skeuo-bevel-pill text-[var(--emerald-deep)] text-[10.5px] tabular-nums">
              Total: 22 horas-aula / semana
            </span>
          </div>

          <hr className="skeuo-divider-etched" />

          <div className="skeuo-table-wrap">
            <table className="skeuo-table min-w-[780px]">
              <thead>
                <tr>
                  <th className="w-28 text-center">Horário</th>
                  <th className="w-1/5">Segunda-feira</th>
                  <th className="w-1/5">Terça-feira</th>
                  <th className="w-1/5">Quarta-feira</th>
                  <th className="w-1/5">Quinta-feira</th>
                  <th className="w-1/5">Sexta-feira</th>
                </tr>
              </thead>
              <tbody>
                {MOCK_HORARIOS.map((slot) => (
                  <tr key={slot.horario}>
                    <td className="text-center align-middle">
                      <span className="font-mono font-extrabold text-[var(--ink-primary)] text-xs block tabular-nums">
                        {slot.horario}
                      </span>
                      <span className="text-[10.5px] text-[var(--ink-muted)] font-mono font-medium block tabular-nums">
                        {slot.intervalo}
                      </span>
                    </td>
                    <td className="align-top">{renderSlot(slot.segunda)}</td>
                    <td className="align-top">{renderSlot(slot.terca)}</td>
                    <td className="align-top">{renderSlot(slot.quarta)}</td>
                    <td className="align-top">{renderSlot(slot.quinta)}</td>
                    <td className="align-top">{renderSlot(slot.sexta)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            {
              local: 'Laboratório de Informática 03 (Bloco C)',
              equipamentos: '32 computadores Linux/Fedora, Datashow, Quadro Branco Interativo',
              disciplinas: [
                'Desenvolvimento Web II (Segunda 07:00 - 08:40)',
                'Estruturas de Dados (Terça 08:55 - 10:35)',
              ],
            },
            {
              local: 'Laboratório de Redes e Infraestrutura (Bloco C)',
              equipamentos: 'Racks de Switch/Roteador Cisco, Patch Panels, Testadores de Cabo',
              disciplinas: ['Redes de Computadores II (Quinta 07:00 - 08:40)'],
            },
            {
              local: 'Sala 14 - Bloco Acadêmico II',
              equipamentos: '45 carteiras estofadas, Ar condicionado, Projetor multimídia',
              disciplinas: ['Engenharia de Software (Quarta 07:00 - 08:40)'],
            },
            {
              local: 'Laboratório de Inovação e TCC (Bloco D)',
              equipamentos: 'Bancadas de prototipagem, kits Arduino/ESP32, Impressora 3D',
              disciplinas: ['Projeto Integrador III (Segunda 10:45 - 11:35)'],
            },
          ].map((item, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -2 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="skeuo-card h-full p-5 space-y-3.5">
                <div className="flex items-start gap-3">
                  <div className="skeuo-icon-chip is-lg is-mint shrink-0">
                    <Building className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-[var(--ink-primary)] skeuo-letterpress-light">
                      {item.local}
                    </h3>
                    <p className="text-[11px] text-[var(--ink-secondary)] mt-0.5">
                      {item.equipamentos}
                    </p>
                  </div>
                </div>

                <div className="skeuo-well p-3 space-y-1.5">
                  <span className="text-[10px] uppercase font-bold text-[var(--ink-muted)] block tracking-[0.06em]">
                    Aulas Alocadas no Local
                  </span>
                  {item.disciplinas.map((d, i) => (
                    <div
                      key={i}
                      className="text-xs font-semibold text-[var(--ink-primary)] flex items-center gap-2 tabular-nums"
                    >
                      <span className="skeuo-led-dot" />
                      <span>{d}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
