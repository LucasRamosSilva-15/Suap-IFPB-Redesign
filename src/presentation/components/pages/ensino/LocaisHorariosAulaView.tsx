'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Calendar,
  Clock,
  MapPin,
  Printer,
  BookOpen,
  User,
  Filter,
  CheckCircle2,
  Building,
  Layers,
} from 'lucide-react';

interface HorarioSlot {
  horario: string;
  intervalo: string;
  segunda?: { disciplina: string; codigo: string; sala: string; professor: string; color: string };
  terca?: { disciplina: string; codigo: string; sala: string; professor: string; color: string };
  quarta?: { disciplina: string; codigo: string; sala: string; professor: string; color: string };
  quinta?: { disciplina: string; codigo: string; sala: string; professor: string; color: string };
  sexta?: { disciplina: string; codigo: string; sala: string; professor: string; color: string };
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
      color: 'bg-emerald-50 border-emerald-300 text-emerald-900',
    },
    terca: {
      disciplina: 'Banco de Dados Avançado',
      codigo: 'INF.038',
      sala: 'Lab Info 01 (Bloco C)',
      professor: 'Prof. Roberto Firmino',
      color: 'bg-blue-50 border-blue-300 text-blue-900',
    },
    quarta: {
      disciplina: 'Engenharia de Software',
      codigo: 'INF.045',
      sala: 'Sala 14 (Bloco Acadêmico II)',
      professor: 'Profª. Mariana Albuquerque',
      color: 'bg-purple-50 border-purple-300 text-purple-900',
    },
    quinta: {
      disciplina: 'Redes de Computadores II',
      codigo: 'INF.049',
      sala: 'Lab Redes (Bloco C)',
      professor: 'Prof. Alexandre Santos',
      color: 'bg-teal-50 border-teal-300 text-teal-900',
    },
    sexta: {
      disciplina: 'Sistemas Operacionais',
      codigo: 'INF.035',
      sala: 'Lab Info 02 (Bloco C)',
      professor: 'Prof. Gilberto Freyre',
      color: 'bg-amber-50 border-amber-300 text-amber-900',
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
      color: 'bg-emerald-50 border-emerald-300 text-emerald-900',
    },
    terca: {
      disciplina: 'Banco de Dados Avançado',
      codigo: 'INF.038',
      sala: 'Lab Info 01 (Bloco C)',
      professor: 'Prof. Roberto Firmino',
      color: 'bg-blue-50 border-blue-300 text-blue-900',
    },
    quarta: {
      disciplina: 'Engenharia de Software',
      codigo: 'INF.045',
      sala: 'Sala 14 (Bloco Acadêmico II)',
      professor: 'Profª. Mariana Albuquerque',
      color: 'bg-purple-50 border-purple-300 text-purple-900',
    },
    quinta: {
      disciplina: 'Redes de Computadores II',
      codigo: 'INF.049',
      sala: 'Lab Redes (Bloco C)',
      professor: 'Prof. Alexandre Santos',
      color: 'bg-teal-50 border-teal-300 text-teal-900',
    },
    sexta: {
      disciplina: 'Sistemas Operacionais',
      codigo: 'INF.035',
      sala: 'Lab Info 02 (Bloco C)',
      professor: 'Prof. Gilberto Freyre',
      color: 'bg-amber-50 border-amber-300 text-amber-900',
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
      color: 'bg-indigo-50 border-indigo-300 text-indigo-900',
    },
    terca: {
      disciplina: 'Estruturas de Dados',
      codigo: 'INF.031',
      sala: 'Lab Info 03 (Bloco C)',
      professor: 'Prof. Daniel Medeiros',
      color: 'bg-cyan-50 border-cyan-300 text-cyan-900',
    },
    quarta: {
      disciplina: 'Probabilidade e Estatística',
      codigo: 'MAT.030',
      sala: 'Sala 16 (Bloco Acadêmico II)',
      professor: 'Prof. Vicente Matheus',
      color: 'bg-slate-50 border-slate-300 text-slate-900',
    },
    quinta: {
      disciplina: 'Programação Concorrente',
      codigo: 'INF.051',
      sala: 'Lab Info 04 (Bloco C)',
      professor: 'Prof. Fernando Diniz',
      color: 'bg-emerald-50 border-emerald-300 text-emerald-900',
    },
    sexta: {
      disciplina: 'Ética e Legislação em TI',
      codigo: 'HUM.014',
      sala: 'Sala 10 (Bloco Acadêmico I)',
      professor: 'Profª. Patrícia Lima',
      color: 'bg-rose-50 border-rose-300 text-rose-900',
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
      color: 'bg-indigo-50 border-indigo-300 text-indigo-900',
    },
    terca: {
      disciplina: 'Estruturas de Dados',
      codigo: 'INF.031',
      sala: 'Lab Info 03 (Bloco C)',
      professor: 'Prof. Daniel Medeiros',
      color: 'bg-cyan-50 border-cyan-300 text-cyan-900',
    },
    quarta: {
      disciplina: 'Probabilidade e Estatística',
      codigo: 'MAT.030',
      sala: 'Sala 16 (Bloco Acadêmico II)',
      professor: 'Prof. Vicente Matheus',
      color: 'bg-slate-50 border-slate-300 text-slate-900',
    },
    quinta: {
      disciplina: 'Programação Concorrente',
      codigo: 'INF.051',
      sala: 'Lab Info 04 (Bloco C)',
      professor: 'Prof. Fernando Diniz',
      color: 'bg-emerald-50 border-emerald-300 text-emerald-900',
    },
    sexta: {
      disciplina: 'Ética e Legislação em TI',
      codigo: 'HUM.014',
      sala: 'Sala 10 (Bloco Acadêmico I)',
      professor: 'Profª. Patrícia Lima',
      color: 'bg-rose-50 border-rose-300 text-rose-900',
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
      color: 'bg-emerald-50 border-emerald-300 text-emerald-900',
    },
    quarta: {
      disciplina: 'Seminários de Computação',
      codigo: 'INF.059',
      sala: 'Auditório Principal',
      professor: 'Vários Docentes DTI',
      color: 'bg-amber-50 border-amber-300 text-amber-900',
    },
  },
];

export function LocaisHorariosAulaView() {
  const [periodo, setPeriodo] = useState('2026.1');
  const [visualizacao, setVisualizacao] = useState<'grade' | 'locais'>('grade');

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      {/* Header do Módulo */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-xl md:text-2xl font-black text-slate-800 tracking-tight">
              Locais e Horários de Aula
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-[#006633] border border-emerald-200">
              Grade Curricular 2026.1
            </span>
          </div>
          <p className="text-xs md:text-sm text-slate-500 mt-1">
            Distribuição semanal de aulas presenciais, ensalamento de turmas e laboratórios didáticos
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Alternar Visualização com Z-index Seguro */}
          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl border border-slate-200">
            <button
              type="button"
              onClick={() => setVisualizacao('grade')}
              className={`relative px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                visualizacao === 'grade' ? 'text-white' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {visualizacao === 'grade' && (
                <motion.div
                  layoutId="activeVisHorario"
                  className="absolute inset-0 bg-[#006633] rounded-lg z-0 shadow-xs"
                  transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                />
              )}
              <span className="relative z-10 flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5" />
                Grade Semanal
              </span>
            </button>

            <button
              type="button"
              onClick={() => setVisualizacao('locais')}
              className={`relative px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                visualizacao === 'locais' ? 'text-white' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {visualizacao === 'locais' && (
                <motion.div
                  layoutId="activeVisHorario"
                  className="absolute inset-0 bg-[#006633] rounded-lg z-0 shadow-xs"
                  transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                />
              )}
              <span className="relative z-10 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5" />
                Por Salas / Labs
              </span>
            </button>
          </div>

          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 hover:border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-xs font-bold shadow-2xs transition-colors cursor-pointer"
          >
            <Printer className="w-4 h-4 text-slate-500" />
            <span>Imprimir Horário</span>
          </button>
        </div>
      </div>

      {visualizacao === 'grade' ? (
        /* Visualização em Grade Semanal */
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
          <div className="p-4 sm:p-5 border-b border-slate-100 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="font-bold text-sm text-slate-900">
                Horário Semanal - Turno Matutino
              </span>
              <span className="text-xs text-slate-400">
                (Campus Campina Grande)
              </span>
            </div>
            <span className="text-xs font-bold text-[#006633] bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200">
              Total: 22 horas-aula / semana
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse min-w-[750px]">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-slate-600 font-bold uppercase tracking-wider text-[11px]">
                  <th className="py-3 px-3.5 w-24 text-center">Horário</th>
                  <th className="py-3 px-3.5 w-1/5">Segunda-feira</th>
                  <th className="py-3 px-3.5 w-1/5">Terça-feira</th>
                  <th className="py-3 px-3.5 w-1/5">Quarta-feira</th>
                  <th className="py-3 px-3.5 w-1/5">Quinta-feira</th>
                  <th className="py-3 px-3.5 w-1/5">Sexta-feira</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {MOCK_HORARIOS.map((slot) => (
                  <tr key={slot.horario} className="hover:bg-slate-50/50 transition-colors">
                    {/* Coluna Horário */}
                    <td className="py-3 px-3 text-center bg-slate-50/60 border-r border-slate-100">
                      <span className="font-mono font-black text-slate-800 text-xs block">
                        {slot.horario}
                      </span>
                      <span className="text-[10px] text-slate-400 font-medium block">
                        {slot.intervalo}
                      </span>
                    </td>

                    {/* Segunda */}
                    <td className="py-2 px-2 align-top">
                      {slot.segunda ? (
                        <div className={`p-2.5 rounded-xl border ${slot.segunda.color} space-y-1 shadow-2xs`}>
                          <div className="font-bold text-xs">{slot.segunda.disciplina}</div>
                          <div className="text-[10px] opacity-80 flex items-center gap-1">
                            <MapPin className="w-2.5 h-2.5 shrink-0" />
                            <span>{slot.segunda.sala}</span>
                          </div>
                          <div className="text-[10px] opacity-75">{slot.segunda.professor}</div>
                        </div>
                      ) : (
                        <div className="h-full flex items-center justify-center text-slate-300 text-[10px] italic py-4">
                          -
                        </div>
                      )}
                    </td>

                    {/* Terça */}
                    <td className="py-2 px-2 align-top">
                      {slot.terca ? (
                        <div className={`p-2.5 rounded-xl border ${slot.terca.color} space-y-1 shadow-2xs`}>
                          <div className="font-bold text-xs">{slot.terca.disciplina}</div>
                          <div className="text-[10px] opacity-80 flex items-center gap-1">
                            <MapPin className="w-2.5 h-2.5 shrink-0" />
                            <span>{slot.terca.sala}</span>
                          </div>
                          <div className="text-[10px] opacity-75">{slot.terca.professor}</div>
                        </div>
                      ) : (
                        <div className="h-full flex items-center justify-center text-slate-300 text-[10px] italic py-4">
                          -
                        </div>
                      )}
                    </td>

                    {/* Quarta */}
                    <td className="py-2 px-2 align-top">
                      {slot.quarta ? (
                        <div className={`p-2.5 rounded-xl border ${slot.quarta.color} space-y-1 shadow-2xs`}>
                          <div className="font-bold text-xs">{slot.quarta.disciplina}</div>
                          <div className="text-[10px] opacity-80 flex items-center gap-1">
                            <MapPin className="w-2.5 h-2.5 shrink-0" />
                            <span>{slot.quarta.sala}</span>
                          </div>
                          <div className="text-[10px] opacity-75">{slot.quarta.professor}</div>
                        </div>
                      ) : (
                        <div className="h-full flex items-center justify-center text-slate-300 text-[10px] italic py-4">
                          -
                        </div>
                      )}
                    </td>

                    {/* Quinta */}
                    <td className="py-2 px-2 align-top">
                      {slot.quinta ? (
                        <div className={`p-2.5 rounded-xl border ${slot.quinta.color} space-y-1 shadow-2xs`}>
                          <div className="font-bold text-xs">{slot.quinta.disciplina}</div>
                          <div className="text-[10px] opacity-80 flex items-center gap-1">
                            <MapPin className="w-2.5 h-2.5 shrink-0" />
                            <span>{slot.quinta.sala}</span>
                          </div>
                          <div className="text-[10px] opacity-75">{slot.quinta.professor}</div>
                        </div>
                      ) : (
                        <div className="h-full flex items-center justify-center text-slate-300 text-[10px] italic py-4">
                          -
                        </div>
                      )}
                    </td>

                    {/* Sexta */}
                    <td className="py-2 px-2 align-top">
                      {slot.sexta ? (
                        <div className={`p-2.5 rounded-xl border ${slot.sexta.color} space-y-1 shadow-2xs`}>
                          <div className="font-bold text-xs">{slot.sexta.disciplina}</div>
                          <div className="text-[10px] opacity-80 flex items-center gap-1">
                            <MapPin className="w-2.5 h-2.5 shrink-0" />
                            <span>{slot.sexta.sala}</span>
                          </div>
                          <div className="text-[10px] opacity-75">{slot.sexta.professor}</div>
                        </div>
                      ) : (
                        <div className="h-full flex items-center justify-center text-slate-300 text-[10px] italic py-4">
                          -
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        /* Visualização por Salas e Laboratórios */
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
              disciplinas: [
                'Redes de Computadores II (Quinta 07:00 - 08:40)',
              ],
            },
            {
              local: 'Sala 14 - Bloco Acadêmico II',
              equipamentos: '45 carteiras estofadas, Ar condicionado, Projetor multimídia',
              disciplinas: [
                'Engenharia de Software (Quarta 07:00 - 08:40)',
              ],
            },
            {
              local: 'Laboratório de Inovação e TCC (Bloco D)',
              equipamentos: 'Bancadas de prototipagem, kits Arduino/ESP32, Impressora 3D',
              disciplinas: [
                'Projeto Integrador III (Segunda 10:45 - 11:35)',
              ],
            },
          ].map((item, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -2 }}
              className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs space-y-3"
            >
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-emerald-50 text-[#006633] flex items-center justify-center shrink-0 border border-emerald-200">
                  <Building className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900">{item.local}</h3>
                  <p className="text-[11px] text-slate-500 mt-0.5">{item.equipamentos}</p>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 space-y-1.5">
                <span className="text-[10px] uppercase font-bold text-slate-400 block tracking-wider">
                  Aulas Alocadas no Local
                </span>
                {item.disciplinas.map((d, i) => (
                  <div key={i} className="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#006633]" />
                    <span>{d}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}

