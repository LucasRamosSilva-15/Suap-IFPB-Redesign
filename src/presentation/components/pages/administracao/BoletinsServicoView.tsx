'use client';

import React, { useState } from 'react';
import {
  Search,
  Download,
  Calendar,
  ExternalLink,
  Clock,
} from 'lucide-react';

interface BoletimItem {
  id: string;
  numero: string;
  ano: number;
  dataPublicacao: string;
  dataProgramada?: string;
  titulo: string;
  quantidadeAtos: number;
  tipo: 'Publicado' | 'Programado';
  orgaoEmissor: string;
}

export function BoletinsServicoView({
  initialTab = 'boletins',
  onTabChange,
}: {
  initialTab?: 'boletins' | 'boletins-programados';
  onTabChange?: (tab: 'boletins' | 'boletins-programados') => void;
}) {
  const [internalTab, setInternalTab] = useState<'boletins' | 'boletins-programados'>(initialTab);
  const [prevInitialTab, setPrevInitialTab] = useState(initialTab);
  const [searchTerm, setSearchTerm] = useState('');

  if (initialTab !== prevInitialTab) {
    setPrevInitialTab(initialTab);
    setInternalTab(initialTab);
  }

  const tab = onTabChange ? initialTab : internalTab;

  const handleTabSelect = (nextTab: 'boletins' | 'boletins-programados') => {
    setInternalTab(nextTab);
    onTabChange?.(nextTab);
  };

  const boletins: BoletimItem[] = [
    {
      id: 'BOL-2026-10',
      numero: 'Boletim de Serviço nº 10/2026',
      ano: 2026,
      dataPublicacao: '28/10/2026',
      titulo: 'Atos da Reitoria, Direção Geral do Campus Campina Grande e Concessões de Diárias',
      quantidadeAtos: 34,
      tipo: 'Publicado',
      orgaoEmissor: 'Gabinete da Reitoria / IFPB',
    },
    {
      id: 'BOL-2026-09',
      numero: 'Boletim de Serviço nº 09/2026',
      ano: 2026,
      dataPublicacao: '14/10/2026',
      titulo: 'Designações de bancas de concurso, comissões de heteroidentificação e remoções',
      quantidadeAtos: 28,
      tipo: 'Publicado',
      orgaoEmissor: 'Diretoria de Gestão de Pessoas (DGP)',
    },
    {
      id: 'BOL-2026-08',
      numero: 'Boletim de Serviço nº 08/2026',
      ano: 2026,
      dataPublicacao: '30/09/2026',
      titulo: 'Homologação de editais de monitoria, incentivo à qualificação e portarias de estágio',
      quantidadeAtos: 41,
      tipo: 'Publicado',
      orgaoEmissor: 'Pró-Reitoria de Ensino (PRE)',
    },
    {
      id: 'BOL-2026-11-PROG',
      numero: 'Boletim de Serviço nº 11/2026 (Em Elaboração)',
      ano: 2026,
      dataPublicacao: '11/11/2026',
      dataProgramada: '11/11/2026 às 18:00',
      titulo: 'Edição ordinária quinzenal de atos administrativos e regulamentações internas',
      quantidadeAtos: 19,
      tipo: 'Programado',
      orgaoEmissor: 'Secretaria dos Órgãos Colegiados',
    },
    {
      id: 'BOL-2026-12-PROG',
      numero: 'Boletim de Serviço Extraordinário nº 12/2026',
      ano: 2026,
      dataPublicacao: '25/11/2026',
      dataProgramada: '25/11/2026 às 12:00',
      titulo: 'Publicação extraordinária das deliberações do Conselho Superior (CONSUPER)',
      quantidadeAtos: 12,
      tipo: 'Programado',
      orgaoEmissor: 'Conselho Superior (CONSUPER)',
    },
  ];

  const filteredBoletins = boletins.filter((b) => {
    const matchesTab = tab === 'boletins' ? b.tipo === 'Publicado' : b.tipo === 'Programado';
    const matchesSearch =
      b.numero.toLowerCase().includes(searchTerm.toLowerCase()) ||
      b.titulo.toLowerCase().includes(searchTerm.toLowerCase()) ||
      b.orgaoEmissor.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesTab && matchesSearch;
  });

  return (
    <div className="skeuo-card p-5 sm:p-7 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="text-base sm:text-lg font-bold text-[var(--ink-primary)] skeuo-letterpress-light">
              Boletins de Serviço
            </h3>
            <span className="skeuo-bevel-pill text-[var(--emerald-deep)] text-[10.5px]">
              Diário Oficial Eletrônico do IFPB
            </span>
          </div>
          <p className="text-xs text-[var(--ink-secondary)] mt-0.5">
            Publicação oficial de portarias, ordens de serviço, editais e deliberações institucionais
          </p>
        </div>

        <div role="tablist" className="skeuo-segmented-track self-start sm:self-auto">
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'boletins'}
            onClick={() => handleTabSelect('boletins')}
            className={`skeuo-segmented-tab ${tab === 'boletins' ? 'is-active-emerald' : ''}`}
          >
            Boletins Publicados
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={tab === 'boletins-programados'}
            onClick={() => handleTabSelect('boletins-programados')}
            className={`skeuo-segmented-tab ${tab === 'boletins-programados' ? 'is-active-emerald' : ''}`}
          >
            Boletins Programados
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
            placeholder="Buscar por número, órgão emissor ou assunto do ato..."
            className="skeuo-input peer pl-9 pr-3"
          />
          <Search className="w-3.5 h-3.5 text-[var(--ink-muted)] peer-focus:text-[var(--emerald-primary)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none transition-colors motion-reduce:transition-none" />
        </div>

        <div className="text-[var(--ink-muted)] text-xs tabular-nums">
          Exibindo <strong className="text-[var(--ink-primary)]">{filteredBoletins.length}</strong> edições
        </div>
      </div>

      <div className="space-y-3">
        {filteredBoletins.map((item) => (
          <div
            key={item.id}
            className="skeuo-card-inset p-4 flex flex-col md:flex-row md:items-center justify-between gap-4 group"
          >
            <div className="space-y-1.5 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-bold text-[var(--ink-primary)] skeuo-letterpress-light group-hover:text-[var(--emerald-primary)] transition-colors motion-reduce:transition-none">
                  {item.numero}
                </span>
                <span className="skeuo-badge-semantic text-[10px] px-2 py-0.5 tabular-nums">
                  {item.quantidadeAtos} Atos Publicados
                </span>
                {item.tipo === 'Programado' ? (
                  <span className="skeuo-badge-semantic is-warning text-[10px] px-2 py-0.5 tabular-nums">
                    <Clock className="w-3 h-3" />
                    Previsão: {item.dataProgramada}
                  </span>
                ) : (
                  <span className="skeuo-bevel-pill text-[10px] px-2 py-0.5 tabular-nums">
                    <Calendar className="w-3 h-3" />
                    Publicado em {item.dataPublicacao}
                  </span>
                )}
              </div>

              <p className="text-xs text-[var(--ink-secondary)] leading-snug">
                {item.titulo}
              </p>

              <div className="text-[11px] text-[var(--ink-muted)]">
                Órgão Emissor: <strong className="text-[var(--ink-secondary)]">{item.orgaoEmissor}</strong>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0 self-end md:self-center">
              <button
                type="button"
                onClick={() => alert(`Baixando PDF oficial de ${item.numero}`)}
                className="skeuo-btn-chrome is-sm"
              >
                <Download className="w-3.5 h-3.5 text-[var(--emerald-primary)]" />
                <span>Baixar PDF</span>
              </button>

              <button
                type="button"
                onClick={() => alert(`Visualizando atos do ${item.numero}`)}
                className="skeuo-btn-emerald is-sm"
              >
                <span>Ver Atos</span>
                <ExternalLink className="w-3 h-3" />
              </button>
            </div>
          </div>
        ))}

        {filteredBoletins.length === 0 && (
          <div className="py-12 text-center text-[var(--ink-muted)] text-xs">
            Nenhum boletim encontrado com os termos pesquisados.
          </div>
        )}
      </div>
    </div>
  );
}
