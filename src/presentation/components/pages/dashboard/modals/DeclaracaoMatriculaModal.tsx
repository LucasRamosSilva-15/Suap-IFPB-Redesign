'use client';

import React, { useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'motion/react';
import { X, Printer, ShieldCheck, QrCode } from 'lucide-react';

interface DeclaracaoMatriculaModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function DeclaracaoMatriculaModal({ isOpen, onClose }: DeclaracaoMatriculaModalProps) {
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

  const authCode = 'IFPB-2026-REG-981F-A47C-8820';

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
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
            aria-label="Declaração de Matrícula"
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ type: 'spring', damping: 25, stiffness: 260 }}
            className="relative w-full max-w-3xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden z-10 flex flex-col max-h-[90vh]"
          >
            <div className="p-4 sm:p-5 border-b border-slate-200 bg-slate-50/80 flex items-center justify-between no-print">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-emerald-100 text-[#006633] flex items-center justify-center font-bold">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900">
                    Declaração de Vínculo Acadêmico (Matrícula)
                  </h3>
                  <p className="text-xs text-slate-500">
                    Documento digital com validação pública por QR Code
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handlePrint}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold shadow-xs transition-colors cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Imprimir Documento</span>
                </button>
                <button
                  onClick={onClose}
                  className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-8 sm:p-12 space-y-8 bg-white text-slate-800 font-serif leading-relaxed">
              <div className="text-center space-y-1 font-sans border-b border-slate-300 pb-6">
                <div className="w-14 h-14 mx-auto mb-2 relative">
                  <Image
                    src="/2523928.png"
                    alt="IFPB"
                    width={56}
                    height={56}
                    className="object-contain mx-auto"
                  />
                </div>
                <h2 className="text-sm font-bold uppercase tracking-wide text-slate-900">
                  Ministério da Educação • Governo Federal
                </h2>
                <h3 className="text-xs font-semibold text-slate-700">
                  Instituto Federal de Educação, Ciência e Tecnologia da Paraíba
                </h3>
                <p className="text-[11px] text-slate-500">
                  Campus João Pessoa • Coordenação de Controle Acadêmico
                </p>
              </div>

              <div className="text-center py-2">
                <h1 className="text-xl font-bold uppercase tracking-widest text-slate-900 font-sans">
                  Declaração de Matrícula
                </h1>
              </div>

              <div className="text-justify text-sm sm:text-base space-y-4 indent-8 leading-8 text-slate-700">
                <p>
                  Declaramos, para os devidos fins de direito e comprovação institucional, que o(a) discente{' '}
                  <strong className="text-slate-950 font-bold">LUCAS RAMOS</strong>, inscrito(a) sob o CPF nº{' '}
                  <strong className="text-slate-950 font-bold">***.482.904-**</strong> e matrícula institucional nº{' '}
                  <strong className="text-slate-950 font-bold">20241014040001</strong>, encontra-se com situação regular e{' '}
                  <strong className="text-[#006633] font-bold">REGULARMENTE MATRICULADO(A)</strong> no{' '}
                  <strong className="text-slate-950 font-bold">4º período</strong> do{' '}
                  <strong className="text-slate-950 font-bold">
                    Curso Superior de Tecnologia em Sistemas para Internet (Código e-MEC: 110452)
                  </strong>, modalidade presencial, no período letivo correspondente a{' '}
                  <strong className="text-slate-950 font-bold">2026.1</strong>.
                </p>
                <p>
                  O referido curso é reconhecido pelo Ministério da Educação com conceito de excelência e possui carga horária total de 2.160 horas.
                </p>
              </div>

              <div className="text-right text-xs sm:text-sm font-sans pt-6 text-slate-600">
                <p>João Pessoa - PB, 30 de Outubro de 2026.</p>
              </div>

              <div className="mt-8 pt-6 border-t-2 border-dashed border-slate-200 font-sans flex flex-col sm:flex-row items-center justify-between gap-4 bg-slate-50 p-4 rounded-xl">
                <div className="space-y-1 text-xs text-slate-600">
                  <p className="font-bold text-slate-800 flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-[#006633]" />
                    Chave de Autenticação Digital do Documento:
                  </p>
                  <p className="font-mono text-emerald-800 font-bold text-sm tracking-wider">
                    {authCode}
                  </p>
                  <p className="text-[11px] text-slate-500">
                    A veracidade deste documento pode ser confirmada em{' '}
                    <span className="text-emerald-700 underline">suap.ifpb.edu.br/autenticacao</span>
                  </p>
                </div>

                <div className="shrink-0 flex items-center justify-center p-2 bg-white rounded-lg border border-slate-200 shadow-2xs">
                  <div className="w-16 h-16 bg-slate-900 rounded flex items-center justify-center text-white">
                    <QrCode className="w-12 h-12" />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

