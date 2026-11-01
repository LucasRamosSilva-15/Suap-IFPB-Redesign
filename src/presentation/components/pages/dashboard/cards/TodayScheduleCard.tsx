'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import { Clock, MapPin, User, BookOpen, ExternalLink, Calendar, CheckCircle2 } from 'lucide-react';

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
      badgeColor: 'bg-slate-100 text-slate-600',
    },
    {
      id: 2,
      disciplina: 'Banco de Dados II',
      horario: '09:30 - 11:10',
      sala: 'Lab. Informática 02',
      bloco: 'Bloco C - Piso Térreo',
      professor: 'Profa. Samara Silva',
      status: 'Em Andamento',
      badgeColor: 'bg-emerald-100 text-[#006633] border-emerald-300 font-bold',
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
      badgeColor: 'bg-blue-50 text-blue-700 border-blue-200',
    },
  ];

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm flex flex-col justify-between">
      <div>
        {/* Cabeçalho do Card */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-emerald-50 text-[#006633] flex items-center justify-center font-bold">
              <Calendar className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">
                Aulas de Hoje • Quinta-feira
              </h3>
              <p className="text-[11px] text-slate-500">
                Locais, horários e salas de aula presenciais
              </p>
            </div>
          </div>

          <span className="text-[11px] font-semibold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
            3 Aulas Agendadas
          </span>
        </div>

        {/* Lista de Aulas com Micro-Interações Motion */}
        <div className="py-4 space-y-3">
          {aulasHoje.map((aula) => (
            <motion.div
              key={aula.id}
              whileHover={{ scale: 1.012, x: 3 }}
              transition={{ duration: 0.2 }}
              className={`p-3.5 rounded-xl border transition-all cursor-pointer ${
                aula.isCurrent
                  ? 'bg-emerald-50/40 border-emerald-300 shadow-xs ring-1 ring-emerald-300/50'
                  : 'bg-slate-50/60 border-slate-200/80 hover:bg-slate-50 hover:border-slate-300'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h4 className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                    {aula.disciplina}
                    {aula.isCurrent && (
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-[#006633]" />
                      </span>
                    )}
                  </h4>
                  <div className="flex items-center gap-1.5 text-[11px] text-slate-500 mt-1">
                    <User className="w-3 h-3 text-slate-400" />
                    <span>{aula.professor}</span>
                  </div>
                </div>

                <span
                  className={`text-[10px] px-2 py-0.5 rounded-full border ${aula.badgeColor}`}
                >
                  {aula.status}
                </span>
              </div>

              <div className="mt-2.5 pt-2 border-t border-slate-200/60 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-600">
                <div className="flex items-center gap-1 text-slate-700 font-mono font-medium">
                  <Clock className="w-3 h-3 text-slate-400" />
                  <span>{aula.horario}</span>
                </div>

                <div className="flex items-center gap-1 text-slate-500">
                  <MapPin className="w-3 h-3 text-emerald-600" />
                  <span className="font-semibold text-slate-700">{aula.sala}</span>
                  <span>({aula.bloco})</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Rodapé com botões de acesso */}
      <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-3">
          <Link
            href="/dashboard/perfil"
            className="inline-flex items-center gap-1.5 font-bold text-[#006633] hover:underline"
          >
            <User className="w-3.5 h-3.5" />
            <span>Meus Dados (Perfil)</span>
          </Link>
          <span className="text-slate-300">•</span>
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => alert('Abrindo turmas virtuais ativas do período 2026.1')}
            className="inline-flex items-center gap-1.5 font-semibold text-slate-600 hover:text-[#006633] hover:underline cursor-pointer"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Turmas Virtuais (4)</span>
          </motion.button>
        </div>

        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => alert('Grade semanal completa: Seg a Sex, 07:30 às 12:00.')}
          className="text-slate-500 hover:text-slate-800 text-[11px] font-medium cursor-pointer"
        >
          Horário Completo
        </motion.button>
      </div>
    </div>
  );
}

