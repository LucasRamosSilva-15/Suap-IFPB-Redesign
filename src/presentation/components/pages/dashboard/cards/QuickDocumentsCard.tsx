'use client';

import React from 'react';
import { motion } from 'motion/react';
import {
  FileText,
  Printer,
  Download,
  Award,
  BookOpen,
  History,
  ShieldCheck,
  ChevronRight,
} from 'lucide-react';

interface QuickDocumentsCardProps {
  onOpenBoletim: () => void;
  onOpenDeclaracao: () => void;
}

export function QuickDocumentsCard({
  onOpenBoletim,
  onOpenDeclaracao,
}: QuickDocumentsCardProps) {
  const documents = [
    {
      id: 'declaracao',
      title: 'Declaração de Matrícula',
      desc: 'Comprovante com autenticação e validação digital',
      icon: ShieldCheck,
      action: onOpenDeclaracao,
      badge: 'Autenticada',
    },
    {
      id: 'rdm',
      title: 'Relação de Disciplinas (RDM)',
      desc: 'Comprovante de matrícula em componentes 2026.1',
      icon: BookOpen,
      action: onOpenDeclaracao,
      badge: 'Atualizado',
    },
    {
      id: 'historico',
      title: 'Histórico Escolar Analítico',
      desc: 'Histórico completo de notas, médias e CRA',
      icon: History,
      action: onOpenBoletim,
      badge: 'Oficial',
    },
    {
      id: 'boletim',
      title: 'Boletim Escolar (2026.1)',
      desc: 'Notas parciais, faltas e situação do período',
      icon: Award,
      action: onOpenBoletim,
      badge: '2026.1',
    },
  ];

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm flex flex-col justify-between">
      <div>
        {/* Cabeçalho */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-emerald-50 text-[#006633] flex items-center justify-center font-bold">
              <Printer className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">
                Imprimir Documentos Oficiais
              </h3>
              <p className="text-[11px] text-slate-500">
                Emissão instantânea com assinatura digital válida
              </p>
            </div>
          </div>
          <span className="text-[10px] uppercase font-bold text-slate-400">
            SUAP Acadêmico
          </span>
        </div>

        {/* Grade de 4 Documentos com Micro-Animações */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 py-4">
          {documents.map((doc) => {
            const Icon = doc.icon;
            return (
              <motion.button
                key={doc.id}
                whileHover={{ y: -3, scale: 1.018 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.2 }}
                onClick={doc.action}
                className="p-3.5 rounded-xl border border-slate-200/90 bg-slate-50/50 hover:bg-emerald-50/40 hover:border-emerald-300 text-left transition-all shadow-2xs hover:shadow-xs group flex flex-col justify-between cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="w-7 h-7 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-[#006633] group-hover:bg-[#006633] group-hover:text-white group-hover:scale-110 transition-all duration-300 shadow-2xs">
                      <Icon className="w-3.5 h-3.5" />
                    </div>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-white border border-slate-200 text-slate-600 group-hover:border-emerald-200 group-hover:text-emerald-800 transition-colors">
                      {doc.badge}
                    </span>
                  </div>

                  <h4 className="text-xs font-bold text-slate-900 mt-2.5 group-hover:text-[#006633] transition-colors">
                    {doc.title}
                  </h4>
                  <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">
                    {doc.desc}
                  </p>
                </div>

                <div className="mt-3 pt-2 border-t border-slate-200/60 flex items-center justify-between text-[11px] font-bold text-[#006633]">
                  <span>Visualizar & Baixar</span>
                  <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Dica de Autenticidade */}
      <div className="pt-3 border-t border-slate-100 text-[11px] text-slate-400 flex items-center justify-between">
        <span>Assinatura eletrônica em conformidade com ICP-Brasil</span>
        <button
          onClick={() => alert('Validador de documentos: suap.ifpb.edu.br/autenticacao')}
          className="text-[#006633] hover:underline font-medium cursor-pointer"
        >
          Validar Documento
        </button>
      </div>
    </div>
  );
}

