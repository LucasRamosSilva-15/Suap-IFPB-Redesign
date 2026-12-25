'use client';

import React, { useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'motion/react';
import { X, Printer, Award, ShieldCheck } from 'lucide-react';
import { BoletimCompletoView } from '@/presentation/components/pages/perfil/views/BoletimCompletoView';

interface BoletimModalProps {
  isOpen: boolean;
  onClose: () => void;
  disciplinas?: unknown[];
}

export function BoletimModal({ isOpen, onClose }: BoletimModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const handlePrint = () => {
    window.print();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 overflow-y-auto">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Boletim Escolar Oficial"
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ type: 'spring', damping: 25, stiffness: 260 }}
            className="relative w-full max-w-6xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden z-10 flex flex-col max-h-[92vh]"
          >
            <div className="p-4 sm:p-5 border-b border-slate-200 bg-slate-50/90 flex items-center justify-between no-print shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-emerald-100 text-[#006633] flex items-center justify-center font-bold">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900">
                    Boletim Escolar Oficial • Período 2026/1
                  </h3>
                  <p className="text-xs text-slate-500">
                    Instituto Federal da Paraíba • Campus Campina Grande / João Pessoa
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handlePrint}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#006633] hover:bg-emerald-800 text-white text-xs font-semibold shadow-xs transition-colors cursor-pointer"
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

            <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6 print:p-0 print:m-0">
              <div className="border-b border-slate-200 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 relative shrink-0">
                    <Image
                      src="/2523928.png"
                      alt="IFPB"
                      width={44}
                      height={44}
                      className="object-contain"
                    />
                  </div>
                  <div>
                    <h2 className="text-xs font-extrabold uppercase text-slate-900 tracking-wider">
                      Instituto Federal de Educação, Ciência e Tecnologia da Paraíba
                    </h2>
                    <p className="text-[11px] text-slate-600">
                      Diretoria de Ensino • Controle Acadêmico SUAP
                    </p>
                    <p className="text-[11px] text-slate-500 font-medium">
                      004 - Técnico em Informática Integrado (2020.1)
                    </p>
                  </div>
                </div>

                <div className="text-left sm:text-right text-xs text-slate-600 bg-slate-50 p-2.5 rounded-xl border border-slate-200/70 sm:border-none sm:p-0">
                  <p className="font-bold text-slate-900">Lucas Ramos Silva</p>
                  <p>Matrícula: <span className="font-mono font-bold text-slate-800">202410040002</span></p>
                  <p>CRE Acumulado: <span className="font-bold text-[#006633]">81,71</span></p>
                </div>
              </div>

              <BoletimCompletoView onPrint={handlePrint} />

              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-[11px] text-slate-500 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <span className="flex items-center gap-1.5 font-medium">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#006633]" />
                  Documento emitido pelo SUAP em 01/11/2026 • Autenticação: IFPB-2026-BOL-9182A-443B
                </span>
                <span>Frequência mínima para aprovação: 75%</span>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
