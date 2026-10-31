'use client';

import React from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'motion/react';
import { X, Printer, Download, CheckCircle2, Award, Calendar, AlertTriangle } from 'lucide-react';

interface DisciplinaBoletim {
  codigo: string;
  nome: string;
  cargaHoraria: number;
  nota1: number;
  nota2: number;
  mediaFinal: number;
  frequenciaPercent: number;
  totalAulas: number;
  totalFaltas: number;
  situacao: string;
  professor: string;
}

interface BoletimModalProps {
  isOpen: boolean;
  onClose: () => void;
  disciplinas: DisciplinaBoletim[];
}

export function BoletimModal({ isOpen, onClose, disciplinas }: BoletimModalProps) {
  const handlePrint = () => {
    window.print();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity"
          />

          {/* Modal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ type: 'spring', damping: 25, stiffness: 260 }}
            className="relative w-full max-w-4xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden z-10 flex flex-col max-h-[90vh]"
          >
            {/* Header da Barra do Modal */}
            <div className="p-4 sm:p-5 border-b border-slate-200 bg-slate-50/80 flex items-center justify-between no-print">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-emerald-100 text-[#006633] flex items-center justify-center font-bold">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900">
                    Boletim Escolar Oficial • Período 2026.1
                  </h3>
                  <p className="text-xs text-slate-500">
                    Instituto Federal da Paraíba • Campus João Pessoa
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handlePrint}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold shadow-xs transition-colors cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Imprimir / Salvar PDF</span>
                </button>
                <button
                  onClick={onClose}
                  className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Conteúdo Imprimível do Boletim */}
            <div className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-6 print:p-0 print:m-0">
              {/* Cabeçalho Institucional Oficial */}
              <div className="border-b border-slate-200 pb-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 relative shrink-0">
                    <Image
                      src="/2523928.png"
                      alt="IFPB"
                      width={48}
                      height={48}
                      className="object-contain"
                    />
                  </div>
                  <div>
                    <h2 className="text-sm font-extrabold uppercase text-slate-900 tracking-wider">
                      Instituto Federal de Educação, Ciência e Tecnologia da Paraíba
                    </h2>
                    <p className="text-xs text-slate-600">
                      Diretoria de Ensino • Controle Acadêmico SUAP
                    </p>
                    <p className="text-[11px] text-slate-500">
                      Curso Superior de Tecnologia em Sistemas para Internet
                    </p>
                  </div>
                </div>

                <div className="text-left sm:text-right text-xs text-slate-600 bg-slate-50 sm:bg-transparent p-3 sm:p-0 rounded-xl">
                  <p className="font-semibold text-slate-900">Lucas Ramos</p>
                  <p>Matrícula: <span className="font-mono font-bold text-slate-800">20241014040001</span></p>
                  <p>CRA Acumulado: <span className="font-bold text-emerald-700">87.50</span></p>
                  <p>Situação: <span className="font-semibold text-emerald-700">Matriculado</span></p>
                </div>
              </div>

              {/* Tabela de Notas e Frequências */}
              <div className="overflow-x-auto rounded-xl border border-slate-200 shadow-2xs">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-slate-100/90 text-slate-700 font-bold border-b border-slate-200">
                      <th className="py-3 px-3">Código</th>
                      <th className="py-3 px-4">Componente Curricular</th>
                      <th className="py-3 px-2 text-center">CH</th>
                      <th className="py-3 px-2 text-center">N1</th>
                      <th className="py-3 px-2 text-center">N2</th>
                      <th className="py-3 px-2 text-center">Média</th>
                      <th className="py-3 px-2 text-center">Faltas</th>
                      <th className="py-3 px-2 text-center">Freq.</th>
                      <th className="py-3 px-3 text-center">Situação</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {disciplinas.map((disc) => (
                      <tr key={disc.codigo} className="hover:bg-slate-50/80 transition-colors">
                        <td className="py-2.5 px-3 font-mono font-medium text-slate-500">
                          {disc.codigo}
                        </td>
                        <td className="py-2.5 px-4 font-semibold text-slate-900">
                          <div>{disc.nome}</div>
                          <div className="text-[10px] text-slate-400 font-normal">
                            Prof. {disc.professor}
                          </div>
                        </td>
                        <td className="py-2.5 px-2 text-center text-slate-600 font-medium">
                          {disc.cargaHoraria}h
                        </td>
                        <td className="py-2.5 px-2 text-center font-mono font-semibold text-slate-700">
                          {disc.nota1.toFixed(1)}
                        </td>
                        <td className="py-2.5 px-2 text-center font-mono font-semibold text-slate-700">
                          {disc.nota2.toFixed(1)}
                        </td>
                        <td className="py-2.5 px-2 text-center font-mono font-bold text-emerald-700 bg-emerald-50/50">
                          {disc.mediaFinal.toFixed(1)}
                        </td>
                        <td className="py-2.5 px-2 text-center font-mono text-slate-600">
                          {disc.totalFaltas}
                        </td>
                        <td className="py-2.5 px-2 text-center font-mono font-semibold text-slate-800">
                          {disc.frequenciaPercent}%
                        </td>
                        <td className="py-2.5 px-3 text-center">
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-[#006633]">
                            <CheckCircle2 className="w-3 h-3" />
                            {disc.situacao}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Informações Complementares e Assinatura Digital */}
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-[11px] text-slate-500 space-y-1">
                <p className="font-semibold text-slate-700">Critérios de Avaliação e Frequência:</p>
                <p>• Média mínima para aprovação sem prova final: 7.0 (sete inteiros).</p>
                <p>• Frequência mínima obrigatória por lei: 75% da carga horária ministrada na disciplina.</p>
                <p className="font-mono text-slate-400 pt-1">
                  Autenticação Digital: IFPB-SUAP-2026-BOLETIM-79A4F23D810B • Emitido em 30/10/2026
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

