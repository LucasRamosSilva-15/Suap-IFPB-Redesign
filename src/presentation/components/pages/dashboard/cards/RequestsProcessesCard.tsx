'use client';

import React from 'react';
import {
  PlusCircle,
  Clock,
  CheckCircle2,
  ChevronRight,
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
          <span className="skeuo-badge-semantic text-[10px] px-2.5 py-0.5">
            <CheckCircle2 className="w-3 h-3" />
            Deferido
          </span>
        );
      case 'EM_ANALISE':
        return (
          <span className="skeuo-badge-semantic is-warning text-[10px] px-2.5 py-0.5">
            <Clock className="w-3 h-3" />
            Em Análise
          </span>
        );
      default:
        return (
          <span className="skeuo-bevel-pill text-[10px]">
            {status}
          </span>
        );
    }
  };

  return (
    <div className="skeuo-card h-full p-5 sm:p-6 flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between pb-4 gap-2">
          <div className="flex items-center gap-2.5">
            <div className="skeuo-icon-chip is-lg is-mint">
              <Layers className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-[var(--ink-primary)] skeuo-letterpress-light">
                Processos Eletrônicos & Requerimentos
              </h3>
              <p className="text-[11px] text-[var(--ink-muted)]">
                Acompanhamento e tramitação em tempo real
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onOpenNovoRequerimento()}
            className="skeuo-btn-emerald is-sm shrink-0"
          >
            <PlusCircle className="w-3.5 h-3.5" />
            <span>Novo Requerimento</span>
          </button>
        </div>

        <hr className="skeuo-divider-etched" />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-4 pb-3">
          <button
            type="button"
            onClick={() => onOpenNovoRequerimento('Justificativa de Falta')}
            className="skeuo-helper-strip group"
          >
            <div className="flex items-center gap-2 min-w-0">
              <span className="skeuo-icon-chip is-mint font-bold text-xs">+</span>
              <span className="text-xs font-bold text-[var(--ink-primary)] group-hover:text-[var(--emerald-primary)] truncate transition-colors motion-reduce:transition-none">
                Justificativa de Falta
              </span>
            </div>
            <ChevronRight className="w-3.5 h-3.5 text-[var(--ink-muted)] group-hover:translate-x-0.5 group-hover:text-[var(--emerald-primary)] transition-[transform,color] motion-reduce:transition-none shrink-0" />
          </button>

          <button
            type="button"
            onClick={() => onOpenNovoRequerimento('Aproveitamento de Estudos')}
            className="skeuo-helper-strip group"
          >
            <div className="flex items-center gap-2 min-w-0">
              <span className="skeuo-icon-chip is-mint font-bold text-xs">+</span>
              <span className="text-xs font-bold text-[var(--ink-primary)] group-hover:text-[var(--emerald-primary)] truncate transition-colors motion-reduce:transition-none">
                Aproveitamento de Estudo
              </span>
            </div>
            <ChevronRight className="w-3.5 h-3.5 text-[var(--ink-muted)] group-hover:translate-x-0.5 group-hover:text-[var(--emerald-primary)] transition-[transform,color] motion-reduce:transition-none shrink-0" />
          </button>
        </div>

        <div className="py-2 space-y-2.5">
          <span className="text-[10px] font-bold text-[var(--ink-muted)] uppercase tracking-[0.06em] skeuo-letterpress-light block">
            Processos em Andamento
          </span>

          {requerimentos.map((req) => (
            <div key={req.id} className="skeuo-card-inset p-3">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[10px] font-bold text-[var(--ink-muted)] tabular-nums">
                      {req.id}
                    </span>
                    <span className="text-xs font-bold text-[var(--ink-primary)] skeuo-letterpress-light">
                      {req.tipo}
                    </span>
                  </div>
                  <p className="text-xs text-[var(--ink-secondary)] mt-0.5 leading-snug font-medium">
                    {req.assunto}
                  </p>
                  <p className="text-[10.5px] text-[var(--ink-muted)] mt-1">
                    Setor atual: <span className="text-[var(--ink-secondary)] font-medium">{req.setor}</span>
                  </p>
                </div>

                <div className="shrink-0">{getStatusBadge(req.status)}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <hr className="skeuo-divider-etched mb-3" />
        <div className="flex items-center justify-between text-xs">
          <button
            type="button"
            onClick={() => alert('Visualizando histórico de todos os processos eletrônicos protocolados.')}
            className="skeuo-aux-btn text-[var(--ink-secondary)] hover:text-[var(--emerald-primary)] font-semibold cursor-pointer px-1"
          >
            Ver Todos os Processos
          </button>

          <span className="text-[11px] text-[var(--ink-muted)]">
            Atualizado hoje às 14:00
          </span>
        </div>
      </div>
    </div>
  );
}
