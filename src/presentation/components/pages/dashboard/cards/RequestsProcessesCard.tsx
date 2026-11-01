'use client';

import React from 'react';
import { motion } from 'motion/react';
import {
  FileText,
  PlusCircle,
  Clock,
  CheckCircle2,
  AlertCircle,
  ChevronRight,
  Send,
  Layers,
} from 'lucide-react';

interface RequerimentoItem {
  id: string;
  tipo: string;
  assunto: string;
  status: string;
  dataCriacao: string;
  setor: string;
  resposta?: string;
}

interface RequestsProcessesCardProps {
  requerimentos: RequerimentoItem[];
  onOpenNovoRequerimento: (type?: string) => void;
}

export function RequestsProcessesCard({
  requerimentos,
  onOpenNovoRequerimento,
}: RequestsProcessesCardProps) {
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'DEFERIDO':
        return (
          <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-[#006633] border border-emerald-200">
            <CheckCircle2 className="w-3 h-3" />
            Deferido
          </span>
        );
      case 'EM_ANALISE':
        return (
          <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 border border-amber-200">
            <Clock className="w-3 h-3" />
            Em Análise
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">
            {status}
          </span>
        );
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm flex flex-col justify-between">
      <div>
        {/* Cabeçalho */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-emerald-50 text-[#006633] flex items-center justify-center font-bold">
              <Layers className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">
                Processos Eletrônicos & Requerimentos
              </h3>
              <p className="text-[11px] text-slate-500">
                Acompanhamento e tramitação em tempo real
              </p>
            </div>
          </div>

          <motion.button
            whileHover={{ scale: 1.03, y: -1 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => onOpenNovoRequerimento()}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#006633] hover:bg-emerald-800 text-white text-xs font-bold shadow-xs transition-colors cursor-pointer"
          >
            <PlusCircle className="w-3.5 h-3.5" />
            <span>Novo Requerimento</span>
          </motion.button>
        </div>

        {/* Botões Rápidos de Solicitação com Micro-Interações (+ Justificativa de falta / + Aproveitamento de estudo) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-4 pb-3">
          <motion.button
            whileHover={{ scale: 1.015, y: -1 }}
            whileTap={{ scale: 0.985 }}
            transition={{ duration: 0.15 }}
            onClick={() => onOpenNovoRequerimento('Justificativa de Falta')}
            className="p-2.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-emerald-50/50 hover:border-emerald-300 text-left transition-all flex items-center justify-between group cursor-pointer shadow-2xs"
          >
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-lg bg-emerald-100 text-[#006633] flex items-center justify-center font-bold text-xs group-hover:scale-110 transition-transform">
                +
              </span>
              <span className="text-xs font-bold text-slate-800 group-hover:text-[#006633] transition-colors">
                Justificativa de Falta
              </span>
            </div>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400 group-hover:translate-x-1 group-hover:text-emerald-700 transition-all" />
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.015, y: -1 }}
            whileTap={{ scale: 0.985 }}
            transition={{ duration: 0.15 }}
            onClick={() => onOpenNovoRequerimento('Aproveitamento de Estudos')}
            className="p-2.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-emerald-50/50 hover:border-emerald-300 text-left transition-all flex items-center justify-between group cursor-pointer shadow-2xs"
          >
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-lg bg-emerald-100 text-[#006633] flex items-center justify-center font-bold text-xs group-hover:scale-110 transition-transform">
                +
              </span>
              <span className="text-xs font-bold text-slate-800 group-hover:text-[#006633] transition-colors">
                Aproveitamento de Estudo
              </span>
            </div>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400 group-hover:translate-x-1 group-hover:text-emerald-700 transition-all" />
          </motion.button>
        </div>

        {/* Lista de Requerimentos Ativos */}
        <div className="py-2 space-y-2.5">
          <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
            Processos em Andamento
          </span>

          {requerimentos.map((req) => (
            <motion.div
              key={req.id}
              whileHover={{ scale: 1.01, x: 2 }}
              transition={{ duration: 0.2 }}
              className="p-3 rounded-xl border border-slate-200/90 bg-slate-50/40 hover:bg-slate-50/80 hover:border-slate-300 transition-all cursor-pointer shadow-2xs"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[10px] font-bold text-slate-400">
                      {req.id}
                    </span>
                    <span className="text-xs font-bold text-slate-900">
                      {req.tipo}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 mt-0.5 leading-snug font-medium">
                    {req.assunto}
                  </p>
                  <p className="text-[10px] text-slate-400 mt-1">
                    Setor atual: <span className="text-slate-600">{req.setor}</span>
                  </p>
                </div>

                <div className="shrink-0">{getStatusBadge(req.status)}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Rodapé */}
      <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
        <button
          onClick={() => alert('Visualizando histórico de todos os processos eletrônicos protocolados.')}
          className="text-slate-500 hover:text-slate-900 font-semibold cursor-pointer"
        >
          Ver Todos os Processos
        </button>

        <span className="text-[11px] text-slate-400">
          Atualizado hoje às 14:00
        </span>
      </div>
    </div>
  );
}

