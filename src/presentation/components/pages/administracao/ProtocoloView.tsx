'use client';

import React, { useState } from 'react';
import {
  Search,
  PlusCircle,
  ExternalLink,
  Barcode,
} from 'lucide-react';

interface ProtocoloItem {
  id: string;
  numeroProtocolo: string;
  remetente: string;
  destinatario: string;
  tipoDocumento: string;
  dataRecebimento: string;
  situacao: 'Autuado como Processo' | 'Arquivado' | 'Em Distribuição';
  resumo: string;
}

export function ProtocoloView() {
  const [searchTerm, setSearchTerm] = useState('');

  const protocolos: ProtocoloItem[] = [
    {
      id: 'PROT-2026-1182',
      numeroProtocolo: 'PROT-2026.001182',
      remetente: 'Tribunal Regional Eleitoral da Paraíba (TRE-PB)',
      destinatario: 'Coordenação de Apoio ao Estudante (CAEST)',
      tipoDocumento: 'Ofício de Convocação Cívica',
      dataRecebimento: '26/10/2026 às 10:14',
      situacao: 'Autuado como Processo',
      resumo: 'Convocação oficial de estudante regularmente matriculado para prestação de serviço eleitoral nas eleições.',
    },
    {
      id: 'PROT-2026-0941',
      numeroProtocolo: 'PROT-2026.000941',
      remetente: 'Hospital Universitário Lauro Wanderley (HULW)',
      destinatario: 'Coordenação de Controle Acadêmico (CCA)',
      tipoDocumento: 'Declaração Médica de Comparecimento',
      dataRecebimento: '16/10/2026 às 14:30',
      situacao: 'Autuado como Processo',
      resumo: 'Declaração comprobatória de realização de exames complementares e parecer de atendimento ambulatorial.',
    },
    {
      id: 'PROT-2026-0715',
      numeroProtocolo: 'PROT-2026.000715',
      remetente: 'Empresa Parceira de Tecnologia Softcom S/A',
      destinatario: 'Coordenação de Estágios e Egressos (COEST)',
      tipoDocumento: 'Termo Aditivo de Convênio',
      dataRecebimento: '05/10/2026 às 09:20',
      situacao: 'Em Distribuição',
      resumo: 'Termo aditivo para expansão de vagas de estágio curricular supervisionado para estudantes do campus.',
    },
  ];

  const filteredProtocolos = protocolos.filter(
    (p) =>
      p.numeroProtocolo.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.remetente.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.resumo.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="skeuo-card p-5 sm:p-7 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="text-base sm:text-lg font-bold text-[var(--ink-primary)] skeuo-letterpress-light">
              Protocolo Geral de Processos
            </h3>
            <span className="skeuo-bevel-pill text-[var(--emerald-deep)] text-[10.5px]">
              Setor de Protocolo (SETPRO)
            </span>
          </div>
          <p className="text-xs text-[var(--ink-secondary)] mt-0.5">
            Registro, autuação, distribuição e controle de correspondências e documentos oficiais recebidos
          </p>
        </div>

        <button
          type="button"
          onClick={() => alert('Registrando novo documento no protocolo geral.')}
          className="skeuo-btn-emerald text-xs font-bold self-start sm:self-auto"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Registrar Entrada de Documento</span>
        </button>
      </div>

      <hr className="skeuo-divider-etched" />

      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 text-xs">
        <div className="relative flex-1 max-w-md">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Buscar por número de protocolo, remetente ou resumo..."
            className="skeuo-input peer pl-9 pr-3"
          />
          <Search className="w-3.5 h-3.5 text-[var(--ink-muted)] peer-focus:text-[var(--emerald-primary)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none transition-colors" />
        </div>

        <div className="text-[var(--ink-muted)] text-xs tabular-nums">
          Total: <strong className="text-[var(--ink-primary)]">{filteredProtocolos.length}</strong> entradas registradas
        </div>
      </div>

      <div className="space-y-3">
        {filteredProtocolos.map((prot) => (
          <div
            key={prot.id}
            className="skeuo-card-inset p-4 flex flex-col md:flex-row md:items-center justify-between gap-4 group"
          >
            <div className="space-y-1.5 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-mono font-bold text-[var(--ink-primary)] group-hover:text-[var(--emerald-primary)] transition-colors flex items-center gap-1.5 tabular-nums">
                  <Barcode className="w-4 h-4 text-[var(--ink-muted)]" />
                  {prot.numeroProtocolo}
                </span>

                <span
                  className={`skeuo-badge-semantic text-[10px] px-2.5 py-0.5 ${
                    prot.situacao === 'Em Distribuição' ? 'is-info' : ''
                  }`}
                >
                  {prot.situacao}
                </span>

                <span className="text-[10.5px] text-[var(--ink-muted)] tabular-nums">
                  Recebido em {prot.dataRecebimento}
                </span>
              </div>

              <p className="text-xs text-[var(--ink-secondary)] leading-snug">
                {prot.resumo}
              </p>

              <div className="flex flex-wrap items-center gap-4 text-[11px] text-[var(--ink-muted)] pt-0.5">
                <span>Remetente: <strong className="text-[var(--ink-secondary)]">{prot.remetente}</strong></span>
                <span>•</span>
                <span>Destino: <strong className="text-[var(--ink-secondary)]">{prot.destinatario}</strong></span>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0 self-end md:self-center">
              <button
                type="button"
                onClick={() => alert(`Visualizando recibo e comprovante de protocolo ${prot.numeroProtocolo}`)}
                className="skeuo-btn-chrome is-sm"
              >
                <span>Comprovante de Entrada</span>
                <ExternalLink className="w-3.5 h-3.5 text-[var(--emerald-primary)]" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
