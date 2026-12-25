'use client';

import React, { useState } from 'react';
import {
  Search,
  PlusCircle,
  Eye,
  CheckCircle2,
  Clock,
  Building2,
} from 'lucide-react';

interface ProcessoItem {
  id: string;
  numero: string;
  assunto: string;
  interessado: string;
  unidadeOrigem: string;
  unidadeAtual: string;
  dataAbertura: string;
  status: 'Em Tramitação' | 'Concluído' | 'Sob Análise';
  tipo: 'Processo' | 'Requerimento';
}

export function ProcessosEletronicosView({
  initialType = 'processos',
  onTypeChange,
}: {
  initialType?: 'processos' | 'processos-requerimentos';
  onTypeChange?: (type: 'processos' | 'processos-requerimentos') => void;
}) {
  const [internalTab, setInternalTab] = useState<'processos' | 'processos-requerimentos'>(initialType);
  const [prevInitialType, setPrevInitialType] = useState<'processos' | 'processos-requerimentos'>(initialType);
  const [searchTerm, setSearchTerm] = useState('');

  if (initialType !== prevInitialType) {
    setPrevInitialType(initialType);
    setInternalTab(initialType);
  }

  const tab = onTypeChange ? initialType : internalTab;

  const handleTabSelect = (nextTab: 'processos' | 'processos-requerimentos') => {
    setInternalTab(nextTab);
    onTypeChange?.(nextTab);
  };

  const processos: ProcessoItem[] = [
    {
      id: 'PROC-2026-0419',
      numero: '23000.019283/2026-14',
      assunto: 'Aproveitamento de estudos extraordinário de conhecimentos prévios em Programação',
      interessado: 'Lucas Ramos Silva',
      unidadeOrigem: 'Coordenação do Curso TSI',
      unidadeAtual: 'Diretoria de Desenvolvimento do Ensino (DDE)',
      dataAbertura: '14/10/2026',
      status: 'Em Tramitação',
      tipo: 'Processo',
    },
    {
      id: 'PROC-2026-0390',
      numero: '23000.015482/2026-88',
      assunto: 'Homologação de Termo de Compromisso de Estágio Não-Obrigatório Empresa Softcom',
      interessado: 'Lucas Ramos Silva',
      unidadeOrigem: 'Coordenação de Estágio (COEST)',
      unidadeAtual: 'Coordenação de Apoio ao Estudante (CAEST)',
      dataAbertura: '02/10/2026',
      status: 'Concluído',
      tipo: 'Processo',
    },
    {
      id: 'REQ-2026-0042',
      numero: 'REQ.ACAD.0042/2026',
      assunto: 'Solicitação de justificativa de faltas por motivo cirúrgico odontológico',
      interessado: 'Lucas Ramos Silva',
      unidadeOrigem: 'Protocolo Online Discente',
      unidadeAtual: 'Coordenação de Apoio ao Estudante (CAEST)',
      dataAbertura: '28/10/2026',
      status: 'Concluído',
      tipo: 'Requerimento',
    },
    {
      id: 'REQ-2026-0067',
      numero: 'REQ.ACAD.0067/2026',
      assunto: 'Requerimento de abono de faltas e reposição avaliativa de Física III',
      interessado: 'Lucas Ramos Silva',
      unidadeOrigem: 'Protocolo Online Discente',
      unidadeAtual: 'Coordenação de Apoio ao Estudante (CAEST)',
      dataAbertura: '30/10/2026',
      status: 'Sob Análise',
      tipo: 'Requerimento',
    },
  ];

  const filteredItems = processos.filter((p) => {
    const matchesTab = tab === 'processos' ? p.tipo === 'Processo' : p.tipo === 'Requerimento';
    const matchesSearch =
      p.numero.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.assunto.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.unidadeAtual.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesTab && matchesSearch;
  });

  return (
    <div className="skeuo-card p-5 sm:p-7 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="text-base sm:text-lg font-bold text-[var(--ink-primary)] skeuo-letterpress-light">
              Processos Eletrônicos
            </h3>
            <span className="skeuo-bevel-pill text-[var(--emerald-deep)] text-[10.5px]">
              SUAP Tramitação Digital
            </span>
          </div>
          <p className="text-xs text-[var(--ink-secondary)] mt-0.5">
            Acompanhamento de processos administrativos, despachos e requerimentos em tramitação
          </p>
        </div>

        <div role="tablist" className="skeuo-segmented-track self-start sm:self-auto">
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'processos'}
            onClick={() => handleTabSelect('processos')}
            className={`skeuo-segmented-tab ${tab === 'processos' ? 'is-active-emerald' : ''}`}
          >
            Processos
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={tab === 'processos-requerimentos'}
            onClick={() => handleTabSelect('processos-requerimentos')}
            className={`skeuo-segmented-tab ${tab === 'processos-requerimentos' ? 'is-active-emerald' : ''}`}
          >
            Requerimentos
          </button>
        </div>
      </div>

      <hr className="skeuo-divider-etched" />

      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 text-xs">
        <div className="relative flex-1 max-w-md">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Buscar por número do processo (NUP), assunto ou unidade..."
            className="skeuo-input peer pl-9 pr-3"
          />
          <Search className="w-3.5 h-3.5 text-[var(--ink-muted)] peer-focus:text-[var(--emerald-primary)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none transition-colors motion-reduce:transition-none" />
        </div>

        <button
          type="button"
          onClick={() => alert('Iniciando abertura de novo processo eletrônico no SUAP.')}
          className="skeuo-btn-emerald text-xs font-bold self-start sm:self-auto"
        >
          <PlusCircle className="w-4 h-4" />
          <span>{tab === 'processos' ? 'Abrir Novo Processo' : 'Novo Requerimento'}</span>
        </button>
      </div>

      <div className="space-y-3">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            className="skeuo-card-inset p-4 flex flex-col md:flex-row md:items-center justify-between gap-4 group"
          >
            <div className="space-y-1.5 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-mono font-bold text-[var(--ink-primary)] group-hover:text-[var(--emerald-primary)] transition-colors motion-reduce:transition-none tabular-nums">
                  {item.numero}
                </span>

                <span
                  className={`skeuo-badge-semantic text-[10px] px-2.5 py-0.5 ${
                    item.status === 'Concluído'
                      ? ''
                      : item.status === 'Em Tramitação'
                      ? 'is-info'
                      : 'is-warning'
                  }`}
                >
                  {item.status === 'Concluído' ? (
                    <CheckCircle2 className="w-3 h-3" />
                  ) : (
                    <Clock className="w-3 h-3" />
                  )}
                  {item.status}
                </span>

                <span className="text-[10.5px] text-[var(--ink-muted)] font-medium tabular-nums">
                  Aberto em {item.dataAbertura}
                </span>
              </div>

              <p className="text-xs text-[var(--ink-primary)] leading-snug font-medium">
                {item.assunto}
              </p>

              <div className="flex flex-wrap items-center gap-3 text-[11px] text-[var(--ink-muted)] pt-0.5">
                <span className="flex items-center gap-1">
                  <Building2 className="w-3.5 h-3.5 text-[var(--ink-muted)]" />
                  Unidade Atual: <strong className="text-[var(--ink-secondary)]">{item.unidadeAtual}</strong>
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0 self-end md:self-center">
              <button
                type="button"
                onClick={() => alert(`Consultando andamentos do processo ${item.numero}`)}
                className="skeuo-btn-chrome is-sm"
              >
                <Eye className="w-3.5 h-3.5 text-[var(--emerald-primary)]" />
                <span>Ver Andamentos</span>
              </button>
            </div>
          </div>
        ))}

        {filteredItems.length === 0 && (
          <div className="py-12 text-center text-[var(--ink-muted)] text-xs">
            Nenhum registro encontrado.
          </div>
        )}
      </div>
    </div>
  );
}
