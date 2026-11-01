'use client';

import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  FileText,
  Printer,
  Info,
  Calendar,
  Award,
  ChevronDown,
  BarChart2,
  CheckCircle2,
  HelpCircle,
} from 'lucide-react';

interface DisciplinaLinha {
  diario: string;
  codigo: string;
  nome: string;
  ch: string;
  aulas: number;
  faltas: number;
  freq: string;
  situacao: string;
  e1: { n: string | number; f: number; pendente?: boolean };
  e2: { n: string | number; f: number; pendente?: boolean };
  e3: { n: string | number; f: number; pendente?: boolean };
  e4: { n: string | number; f: number; pendente?: boolean };
  md: string;
  naf: { n: string; f: number };
  mfd: string;
  mediaTurmaE1: number;
  mediaTurmaE2: number;
  mediaTurmaE3: number;
  mediaTurmaE4: number;
}

export function BoletimCompletoView({ onPrint }: { onPrint?: () => void }) {
  const [etapaSelecionada, setEtapaSelecionada] = useState<'1' | '2' | '3' | '4'>('1');
  const [hoveredDisciplina, setHoveredDisciplina] = useState<DisciplinaLinha | null>(null);

  const disciplinas: DisciplinaLinha[] = [
    {
      diario: '105311',
      codigo: 'TIN.0054',
      nome: 'TIN.0054 - Análise e Projeto de Sistema',
      ch: '80 Aulas',
      aulas: 64,
      faltas: 0,
      freq: '100%',
      situacao: 'Cursando',
      e1: { n: 78, f: 0 },
      e2: { n: 92, f: 0 },
      e3: { n: '🗎', f: 0, pendente: true },
      e4: { n: '-', f: 0 },
      md: '-',
      naf: { n: '-', f: 0 },
      mfd: '-',
      mediaTurmaE1: 77,
      mediaTurmaE2: 85,
      mediaTurmaE3: 80,
      mediaTurmaE4: 0,
    },
    {
      diario: '105312',
      codigo: 'TIN.0042',
      nome: 'TIN.0042 - Biologia III',
      ch: '80 Aulas',
      aulas: 60,
      faltas: 0,
      freq: '100%',
      situacao: 'Cursando',
      e1: { n: 80, f: 0 },
      e2: { n: 70, f: 0 },
      e3: { n: 70, f: 0 },
      e4: { n: '-', f: 0 },
      md: '-',
      naf: { n: '-', f: 0 },
      mfd: '-',
      mediaTurmaE1: 85,
      mediaTurmaE2: 78,
      mediaTurmaE3: 75,
      mediaTurmaE4: 0,
    },
    {
      diario: '105313',
      codigo: 'TIN.0183',
      nome: 'TIN.0183 - Desenvolvimento de Aplicações Web II',
      ch: '120 Aulas',
      aulas: 90,
      faltas: 0,
      freq: '100%',
      situacao: 'Cursando',
      e1: { n: 87, f: 0 },
      e2: { n: 97, f: 0 },
      e3: { n: '-', f: 0 },
      e4: { n: '-', f: 0 },
      md: '-',
      naf: { n: '-', f: 0 },
      mfd: '-',
      mediaTurmaE1: 92,
      mediaTurmaE2: 88,
      mediaTurmaE3: 84,
      mediaTurmaE4: 0,
    },
    {
      diario: '105314',
      codigo: 'TIN.0114',
      nome: 'TIN.0114 - Educação Física III',
      ch: '80 Aulas',
      aulas: 58,
      faltas: 0,
      freq: '100%',
      situacao: 'Cursando',
      e1: { n: 85, f: 0 },
      e2: { n: 80, f: 0 },
      e3: { n: 85, f: 0 },
      e4: { n: '-', f: 0 },
      md: '-',
      naf: { n: '-', f: 0 },
      mfd: '-',
      mediaTurmaE1: 87,
      mediaTurmaE2: 84,
      mediaTurmaE3: 88,
      mediaTurmaE4: 0,
    },
    {
      diario: '105315',
      codigo: 'TIN.0051',
      nome: 'TIN.0051 - Empreendedorismo',
      ch: '40 Aulas',
      aulas: 20,
      faltas: 2,
      freq: '90%',
      situacao: 'Cursando',
      e1: { n: 82, f: 2 },
      e2: { n: 92, f: 0 },
      e3: { n: '-', f: 0 },
      e4: { n: '-', f: 0 },
      md: '-',
      naf: { n: '-', f: 0 },
      mfd: '-',
      mediaTurmaE1: 86,
      mediaTurmaE2: 89,
      mediaTurmaE3: 80,
      mediaTurmaE4: 0,
    },
    {
      diario: '105316',
      codigo: 'TIN.1081',
      nome: 'TIN.1081 - Filosofia III',
      ch: '40 Aulas',
      aulas: 40,
      faltas: 0,
      freq: '100%',
      situacao: 'Aprovado',
      e1: { n: 88, f: 0 },
      e2: { n: 70, f: 0 },
      e3: { n: '-', f: 0 },
      e4: { n: '-', f: 0 },
      md: '79',
      naf: { n: '-', f: 0 },
      mfd: '79',
      mediaTurmaE1: 86,
      mediaTurmaE2: 82,
      mediaTurmaE3: 0,
      mediaTurmaE4: 0,
    },
    {
      diario: '105310',
      codigo: 'TIN.0041',
      nome: 'TIN.0041 - Física III',
      ch: '80 Aulas',
      aulas: 56,
      faltas: 2,
      freq: '96%',
      situacao: 'Cursando',
      e1: { n: 75, f: 0 },
      e2: { n: 88, f: 0 },
      e3: { n: '🗎', f: 0, pendente: true },
      e4: { n: '-', f: 2 },
      md: '-',
      naf: { n: '-', f: 0 },
      mfd: '-',
      mediaTurmaE1: 75,
      mediaTurmaE2: 81,
      mediaTurmaE3: 76,
      mediaTurmaE4: 0,
    },
    {
      diario: '105325',
      codigo: 'TIN.0035',
      nome: 'TIN.0035 - Geografia III',
      ch: '80 Aulas',
      aulas: 70,
      faltas: 0,
      freq: '100%',
      situacao: 'Cursando',
      e1: { n: 100, f: 0 },
      e2: { n: 72, f: 0 },
      e3: { n: 90, f: 0 },
      e4: { n: '-', f: 0 },
      md: '-',
      naf: { n: '-', f: 0 },
      mfd: '-',
      mediaTurmaE1: 90,
      mediaTurmaE2: 85,
      mediaTurmaE3: 88,
      mediaTurmaE4: 0,
    },
    {
      diario: '105317',
      codigo: 'TIN.0036',
      nome: 'TIN.0036 - História III',
      ch: '80 Aulas',
      aulas: 40,
      faltas: 0,
      freq: '100%',
      situacao: 'Cursando',
      e1: { n: '🗎', f: 0, pendente: true },
      e2: { n: '🗎', f: 0, pendente: true },
      e3: { n: '🗎', f: 0, pendente: true },
      e4: { n: '-', f: 0 },
      md: '-',
      naf: { n: '-', f: 0 },
      mfd: '-',
      mediaTurmaE1: 80,
      mediaTurmaE2: 82,
      mediaTurmaE3: 78,
      mediaTurmaE4: 0,
    },
    {
      diario: '105318',
      codigo: 'TIN.0043',
      nome: 'TIN.0043 - Língua Estrangeira Moderna - Inglês II',
      ch: '80 Aulas',
      aulas: 48,
      faltas: 0,
      freq: '100%',
      situacao: 'Cursando',
      e1: { n: 90, f: 0 },
      e2: { n: 82, f: 0 },
      e3: { n: '🗎', f: 0, pendente: true },
      e4: { n: '-', f: 0 },
      md: '-',
      naf: { n: '-', f: 0 },
      mfd: '-',
      mediaTurmaE1: 89,
      mediaTurmaE2: 86,
      mediaTurmaE3: 84,
      mediaTurmaE4: 0,
    },
    {
      diario: '105319',
      codigo: 'TIN.0079',
      nome: 'TIN.0079 - Língua Portuguesa e Literatura Brasileira III',
      ch: '120 Aulas',
      aulas: 81,
      faltas: 4,
      freq: '95%',
      situacao: 'Cursando',
      e1: { n: 96, f: 1 },
      e2: { n: 95, f: 0 },
      e3: { n: 78, f: 3 },
      e4: { n: '-', f: 0 },
      md: '-',
      naf: { n: '-', f: 0 },
      mfd: '-',
      mediaTurmaE1: 88,
      mediaTurmaE2: 90,
      mediaTurmaE3: 82,
      mediaTurmaE4: 0,
    },
    {
      diario: '105320',
      codigo: 'TIN.0031',
      nome: 'TIN.0031 - Matemática III',
      ch: '120 Aulas',
      aulas: 102,
      faltas: 0,
      freq: '100%',
      situacao: 'Cursando',
      e1: { n: 90, f: 0 },
      e2: { n: 80, f: 0 },
      e3: { n: '-', f: 0 },
      e4: { n: '-', f: 0 },
      md: '-',
      naf: { n: '-', f: 0 },
      mfd: '-',
      mediaTurmaE1: 85,
      mediaTurmaE2: 84,
      mediaTurmaE3: 80,
      mediaTurmaE4: 0,
    },
    {
      diario: '105321',
      codigo: 'TIN.0034',
      nome: 'TIN.0034 - Química III',
      ch: '80 Aulas',
      aulas: 75,
      faltas: 0,
      freq: '100%',
      situacao: 'Cursando',
      e1: { n: 75, f: 0 },
      e2: { n: 92, f: 0 },
      e3: { n: 92, f: 0 },
      e4: { n: '-', f: 0 },
      md: '-',
      naf: { n: '-', f: 0 },
      mfd: '-',
      mediaTurmaE1: 85,
      mediaTurmaE2: 88,
      mediaTurmaE3: 86,
      mediaTurmaE4: 0,
    },
    {
      diario: '105322',
      codigo: 'TIN.1056',
      nome: 'TIN.1056 - Sociologia III',
      ch: '40 Aulas',
      aulas: 0,
      faltas: 0,
      freq: '100%',
      situacao: 'Cursando',
      e1: { n: '-', f: 0 },
      e2: { n: '-', f: 0 },
      e3: { n: '-', f: 0 },
      e4: { n: '-', f: 0 },
      md: '-',
      naf: { n: '-', f: 0 },
      mfd: '-',
      mediaTurmaE1: 0,
      mediaTurmaE2: 0,
      mediaTurmaE3: 0,
      mediaTurmaE4: 0,
    },
    {
      diario: '105323',
      codigo: 'TIN.1250',
      nome: 'TIN.1250 - Testes',
      ch: '80 Aulas',
      aulas: 62,
      faltas: 6,
      freq: '90%',
      situacao: 'Cursando',
      e1: { n: 70, f: 2 },
      e2: { n: 75, f: 0 },
      e3: { n: 92, f: 2 },
      e4: { n: '-', f: 2 },
      md: '-',
      naf: { n: '-', f: 0 },
      mfd: '-',
      mediaTurmaE1: 88,
      mediaTurmaE2: 80,
      mediaTurmaE3: 85,
      mediaTurmaE4: 0,
    },
    {
      diario: '107105',
      codigo: 'TIN.0192',
      nome: 'TIN.0192 - Tópicos Especiais em Informática',
      ch: '80 Aulas',
      aulas: 54,
      faltas: 0,
      freq: '100%',
      situacao: 'Cursando',
      e1: { n: 75, f: 0 },
      e2: { n: 91, f: 0 },
      e3: { n: '-', f: 0 },
      e4: { n: '-', f: 0 },
      md: '-',
      naf: { n: '-', f: 0 },
      mfd: '-',
      mediaTurmaE1: 82,
      mediaTurmaE2: 88,
      mediaTurmaE3: 80,
      mediaTurmaE4: 0,
    },
  ];

  // Helper para obter a nota numérica da etapa selecionada
  const getNotaAluno = (d: DisciplinaLinha, etapa: '1' | '2' | '3' | '4'): number => {
    const val = etapa === '1' ? d.e1.n : etapa === '2' ? d.e2.n : etapa === '3' ? d.e3.n : d.e4.n;
    if (typeof val === 'number') return val;
    return 0;
  };

  const getMediaTurma = (d: DisciplinaLinha, etapa: '1' | '2' | '3' | '4'): number => {
    if (etapa === '1') return d.mediaTurmaE1;
    if (etapa === '2') return d.mediaTurmaE2;
    if (etapa === '3') return d.mediaTurmaE3;
    return d.mediaTurmaE4;
  };

  return (
    <div className="space-y-8 bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-7">
      {/* 1. Cabeçalho do Boletim com Botão Imprimir */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-sm font-extrabold text-slate-800">
              — Boletim - 2026/1
            </span>
            <span className="text-xs px-2 py-0.5 rounded-md bg-emerald-50 text-[#006633] font-bold border border-emerald-200">
              Oficial SUAP
            </span>
          </div>
          <p className="text-[11px] text-slate-500 mt-0.5">
            Instituto Federal de Educação, Ciência e Tecnologia da Paraíba
          </p>
        </div>

        <motion.button
          whileHover={{ scale: 1.03, y: -1 }}
          whileTap={{ scale: 0.97 }}
          transition={{ type: 'spring', stiffness: 400, damping: 20 }}
          onClick={onPrint ? onPrint : () => window.print()}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#006633] hover:bg-emerald-800 text-white text-xs font-bold shadow-xs transition-colors cursor-pointer self-start sm:self-auto"
        >
          <Printer className="w-3.5 h-3.5" />
          <span>Imprimir</span>
        </motion.button>
      </div>

      {/* 2. Avisos Informativos Oficiais em Azul SUAP */}
      <div className="space-y-2 text-xs">
        <div className="p-2.5 rounded-lg bg-sky-100/70 border border-sky-200 text-sky-950 flex items-start gap-2">
          <Info className="w-4 h-4 text-sky-700 shrink-0 mt-0.5" />
          <span>
            Para visualizar as notas das avaliações de uma disciplina, clique na nota da etapa. Caso a etapa não tenha sido encerrada, ou seja, entregue pelo professor, clique no ícone <strong>🗎</strong>.
          </span>
        </div>

        <div className="p-2.5 rounded-lg bg-sky-100/70 border border-sky-200 text-sky-950 flex items-start gap-2">
          <Info className="w-4 h-4 text-sky-700 shrink-0 mt-0.5" />
          <span>
            Para visualizar as aulas que possuem faltas, clique na quantidade de faltas.
          </span>
        </div>
      </div>

      {/* 3. Tabela Completa do Boletim Oficial */}
      <div className="overflow-x-auto rounded-xl border border-slate-200 shadow-2xs">
        <table className="w-full text-left text-xs border-collapse min-w-[980px]">
          <thead>
            {/* Linha 1 de Cabeçalho */}
            <tr className="bg-slate-100/90 text-slate-700 font-bold border-b border-slate-200 text-[11px]">
              <th rowSpan={2} className="py-2.5 px-2.5 border-r border-slate-200 text-center w-16">Diário</th>
              <th rowSpan={2} className="py-2.5 px-3 border-r border-slate-200 min-w-[240px]">Disciplina</th>
              <th rowSpan={2} className="py-2.5 px-2 border-r border-slate-200 text-center w-18">C. H.</th>
              <th rowSpan={2} className="py-2.5 px-2 border-r border-slate-200 text-center w-16">T. de Aulas</th>
              <th rowSpan={2} className="py-2.5 px-2 border-r border-slate-200 text-center w-16">T. Faltas</th>
              <th rowSpan={2} className="py-2.5 px-2 border-r border-slate-200 text-center w-16">% Freq.</th>
              <th rowSpan={2} className="py-2.5 px-2 border-r border-slate-200 text-center w-20">Situação</th>
              <th colSpan={2} className="py-1 px-1 border-r border-slate-200 text-center bg-slate-200/60">E1</th>
              <th colSpan={2} className="py-1 px-1 border-r border-slate-200 text-center bg-slate-200/60">E2</th>
              <th colSpan={2} className="py-1 px-1 border-r border-slate-200 text-center bg-slate-200/60">E3</th>
              <th colSpan={2} className="py-1 px-1 border-r border-slate-200 text-center bg-slate-200/60">E4</th>
              <th rowSpan={2} className="py-2.5 px-2 border-r border-slate-200 text-center w-14">MD</th>
              <th colSpan={2} className="py-1 px-1 border-r border-slate-200 text-center bg-slate-200/60">NAF</th>
              <th rowSpan={2} className="py-2.5 px-2 text-center w-16">MFD / Conceito</th>
            </tr>
            {/* Linha 2 de Cabeçalho (Sub-colunas N e F) */}
            <tr className="bg-slate-100 text-slate-600 font-semibold text-[10px] border-b border-slate-200 text-center">
              <th className="py-1 px-1 border-r border-slate-200 w-8">N</th>
              <th className="py-1 px-1 border-r border-slate-200 w-8">F</th>
              <th className="py-1 px-1 border-r border-slate-200 w-8">N</th>
              <th className="py-1 px-1 border-r border-slate-200 w-8">F</th>
              <th className="py-1 px-1 border-r border-slate-200 w-8">N</th>
              <th className="py-1 px-1 border-r border-slate-200 w-8">F</th>
              <th className="py-1 px-1 border-r border-slate-200 w-8">N</th>
              <th className="py-1 px-1 border-r border-slate-200 w-8">F</th>
              <th className="py-1 px-1 border-r border-slate-200 w-8">N</th>
              <th className="py-1 px-1 border-r border-slate-200 w-8">F</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-[11px]">
            {disciplinas.map((disc) => (
              <tr key={disc.diario} className="hover:bg-slate-50/80 transition-colors">
                <td className="py-2 px-2 text-center font-mono text-slate-500 border-r border-slate-100">
                  {disc.diario}
                </td>
                <td className="py-2 px-3 font-semibold text-slate-900 border-r border-slate-100">
                  {disc.nome}
                </td>
                <td className="py-2 px-2 text-center text-slate-600 border-r border-slate-100">
                  {disc.ch}
                </td>
                <td className="py-2 px-2 text-center font-mono text-slate-700 border-r border-slate-100">
                  {disc.aulas}
                </td>
                <td className="py-2 px-2 text-center font-mono font-semibold text-slate-800 border-r border-slate-100">
                  {disc.faltas}
                </td>
                <td className="py-2 px-2 text-center font-mono font-bold text-slate-800 border-r border-slate-100">
                  {disc.freq}
                </td>
                <td className="py-2 px-2 text-center border-r border-slate-100">
                  <span
                    className={`inline-block px-1.5 py-0.5 rounded text-[10px] font-bold ${
                      disc.situacao === 'Aprovado'
                        ? 'bg-emerald-100 text-[#006633]'
                        : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    {disc.situacao}
                  </span>
                </td>

                {/* E1 */}
                <td className="py-2 px-1 text-center font-mono font-bold text-slate-800 border-r border-slate-100">
                  {disc.e1.n}
                </td>
                <td className="py-2 px-1 text-center font-mono text-slate-500 border-r border-slate-100">
                  {disc.e1.f}
                </td>

                {/* E2 */}
                <td className="py-2 px-1 text-center font-mono font-bold text-slate-800 border-r border-slate-100">
                  {disc.e2.n}
                </td>
                <td className="py-2 px-1 text-center font-mono text-slate-500 border-r border-slate-100">
                  {disc.e2.f}
                </td>

                {/* E3 */}
                <td className="py-2 px-1 text-center font-mono font-bold text-slate-800 border-r border-slate-100">
                  {disc.e3.n}
                </td>
                <td className="py-2 px-1 text-center font-mono text-slate-500 border-r border-slate-100">
                  {disc.e3.f}
                </td>

                {/* E4 */}
                <td className="py-2 px-1 text-center font-mono text-slate-400 border-r border-slate-100">
                  {disc.e4.n}
                </td>
                <td className="py-2 px-1 text-center font-mono text-slate-500 border-r border-slate-100">
                  {disc.e4.f}
                </td>

                {/* MD */}
                <td className="py-2 px-2 text-center font-mono font-bold text-slate-800 border-r border-slate-100">
                  {disc.md}
                </td>

                {/* NAF */}
                <td className="py-2 px-1 text-center font-mono text-slate-400 border-r border-slate-100">
                  {disc.naf.n}
                </td>
                <td className="py-2 px-1 text-center font-mono text-slate-500 border-r border-slate-100">
                  {disc.naf.f}
                </td>

                {/* MFD */}
                <td className="py-2 px-2 text-center font-mono font-extrabold text-slate-900">
                  {disc.mfd}
                </td>
              </tr>
            ))}
          </tbody>
          {/* Linha de Totais Oficiais */}
          <tfoot>
            <tr className="bg-slate-100/90 font-bold text-slate-900 border-t-2 border-slate-300 text-[11px]">
              <td colSpan={2} className="py-2.5 px-3 text-right uppercase tracking-wider">
                Total
              </td>
              <td className="py-2.5 px-2 text-center text-slate-600">Aulas</td>
              <td className="py-2.5 px-2 text-center font-mono">920</td>
              <td className="py-2.5 px-2 text-center font-mono text-[#006633]">14</td>
              <td className="py-2.5 px-2 text-center font-mono text-[#006633]">98%</td>
              <td colSpan={11} className="py-2.5 px-3"></td>
            </tr>
          </tfoot>
        </table>
      </div>

      {/* 4. Gráfico de Desempenho por Etapa (Conforme Screenshot 2) */}
      <div className="pt-6 border-t border-slate-200 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="text-sm font-extrabold text-slate-800">
              — Gráfico de Desempenho por Etapa
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-slate-600">
              Etapa:
            </span>
            <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl border border-slate-200">
              {(['1', '2', '3', '4'] as const).map((etp) => {
                const isActive = etapaSelecionada === etp;
                return (
                  <motion.button
                    key={etp}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    type="button"
                    onClick={() => setEtapaSelecionada(etp)}
                    className={`relative px-3 py-1 text-xs font-bold rounded-lg transition-colors cursor-pointer ${
                      isActive ? 'text-white' : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <span>{etp}ª</span>
                    {isActive && (
                      <motion.div
                        layoutId="activeEtapaPill"
                        className="absolute inset-0 bg-[#006633] rounded-lg -z-0 shadow-2xs"
                        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                      />
                    )}
                  </motion.button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Gráfico Comparativo Interativo (Barras: Nota do Aluno vs Média da Turma) */}
        <div className="bg-slate-50/70 p-4 sm:p-6 rounded-2xl border border-slate-200 overflow-x-auto relative">
          {/* Tooltip flutuante quando houver hover */}
          {hoveredDisciplina && (
            <div className="absolute top-2 right-4 bg-slate-900 text-white text-[11px] p-2.5 rounded-xl shadow-lg border border-slate-700 z-20 pointer-events-none animate-in fade-in zoom-in-95">
              <span className="font-bold text-emerald-300 block">{hoveredDisciplina.codigo}</span>
              <span className="text-slate-300 block">{hoveredDisciplina.nome}</span>
              <div className="mt-1 flex items-center gap-3 pt-1 border-t border-slate-800 font-mono">
                <span>Nota: <strong>{getNotaAluno(hoveredDisciplina, etapaSelecionada)}</strong></span>
                <span>Média Turma: <strong>{getMediaTurma(hoveredDisciplina, etapaSelecionada)}</strong></span>
              </div>
            </div>
          )}

          <div className="min-w-[850px] h-72 flex flex-col justify-between pt-6 pb-2">
            {/* Grid de Linhas de Referência (Y-Axis: 0, 25, 50, 75, 100, 125) */}
            <div className="relative flex-1 flex items-end justify-between gap-3 border-b-2 border-slate-300 pb-1">
              {/* Linhas de fundo */}
              <div className="absolute inset-0 flex flex-col justify-between pointer-events-none opacity-20">
                <div className="border-b border-dashed border-slate-400 w-full" />
                <div className="border-b border-dashed border-slate-400 w-full" />
                <div className="border-b border-dashed border-slate-400 w-full" />
                <div className="border-b border-dashed border-slate-400 w-full" />
                <div className="border-b border-dashed border-slate-400 w-full" />
              </div>

              {/* Colunas do Gráfico */}
              {disciplinas.map((disc) => {
                const notaAluno = getNotaAluno(disc, etapaSelecionada);
                const mediaTurma = getMediaTurma(disc, etapaSelecionada);

                // Alturas proporcionais com escala máxima de 125
                const alturaAluno = Math.min(Math.round((notaAluno / 125) * 100), 100);
                const alturaTurma = Math.min(Math.round((mediaTurma / 125) * 100), 100);

                return (
                  <div
                    key={disc.codigo}
                    onMouseEnter={() => setHoveredDisciplina(disc)}
                    onMouseLeave={() => setHoveredDisciplina(null)}
                    className="flex-1 flex flex-col items-center justify-end h-full group cursor-pointer relative"
                  >
                    {/* Par de Barras (Aluno vs Turma) */}
                    <div className="flex items-end gap-1 w-full justify-center h-full">
                      {/* Barra Azul (Nota do Aluno) */}
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: `${alturaAluno}%` }}
                        transition={{ duration: 0.5, ease: 'easeOut' }}
                        className="w-3.5 sm:w-4 bg-sky-400 hover:bg-sky-500 rounded-t-xs transition-colors relative flex items-center justify-center"
                      >
                        {notaAluno > 0 && (
                          <span className="absolute -top-4 text-[9px] font-bold text-sky-700 opacity-0 group-hover:opacity-100 transition-opacity">
                            {notaAluno}
                          </span>
                        )}
                      </motion.div>

                      {/* Barra Cinza/Grafite (Média da Turma) */}
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: `${alturaTurma}%` }}
                        transition={{ duration: 0.5, ease: 'easeOut', delay: 0.05 }}
                        className="w-3.5 sm:w-4 bg-slate-700 hover:bg-slate-800 rounded-t-xs transition-colors relative flex items-center justify-center"
                      >
                        {mediaTurma > 0 && (
                          <span className="absolute -top-4 text-[9px] font-bold text-slate-800 opacity-0 group-hover:opacity-100 transition-opacity">
                            {mediaTurma}
                          </span>
                        )}
                      </motion.div>
                    </div>

                    {/* Label da Disciplina no Eixo X */}
                    <span className="text-[10px] font-mono text-slate-600 mt-2 truncate w-full text-center group-hover:text-[#006633] group-hover:font-bold transition-colors">
                      {disc.codigo}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Legenda do Gráfico */}
          <div className="flex items-center justify-center gap-6 pt-4 text-xs">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-xs bg-sky-400" />
              <span className="text-slate-700 font-semibold">Nota do Aluno</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-xs bg-slate-700" />
              <span className="text-slate-700 font-semibold">Média da Turma</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

