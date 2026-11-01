'use client';

import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Inbox,
  Search,
  PlusCircle,
  FileText,
  Calendar,
  Building2,
  CheckCircle2,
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
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-7 space-y-6">
      {/* Topo: Título & Ações */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-base sm:text-lg font-bold text-slate-900">
              Protocolo Geral de Processos
            </h3>
            <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 text-[#006633] border border-emerald-200">
              Setor de Protocolo (SETPRO)
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            Registro, autuação, distribuição e controle de correspondências e documentos oficiais recebidos
          </p>
        </div>

        <motion.button
          whileHover={{ scale: 1.03, y: -1 }}
          whileTap={{ scale: 0.97 }}
          type="button"
          onClick={() => alert('Registrando novo documento no protocolo geral.')}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#006633] hover:bg-emerald-800 text-white text-xs font-bold shadow-xs transition-colors cursor-pointer self-start sm:self-auto"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Registrar Entrada de Documento</span>
        </motion.button>
      </div>

      {/* Busca */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 text-xs">
        <div className="relative flex-1 max-w-md">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Buscar por número de protocolo, remetente ou resumo..."
            className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 placeholder-slate-400 focus:bg-white focus:border-[#006633] focus:outline-hidden transition-colors"
          />
        </div>

        <div className="text-slate-400 text-xs">
          Total: <strong>{filteredProtocolos.length}</strong> entradas registradas
        </div>
      </div>

      {/* Lista de Protocolos */}
      <div className="space-y-3">
        {filteredProtocolos.map((prot) => (
          <motion.div
            key={prot.id}
            whileHover={{ y: -2, scale: 1.008 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 hover:bg-white hover:border-emerald-300 transition-all flex flex-col md:flex-row md:items-center justify-between gap-4 group"
          >
            <div className="space-y-1.5 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-mono font-bold text-slate-900 group-hover:text-[#006633] transition-colors flex items-center gap-1.5">
                  <Barcode className="w-4 h-4 text-slate-400" />
                  {prot.numeroProtocolo}
                </span>

                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-[#006633] border border-emerald-200">
                  {prot.situacao}
                </span>

                <span className="text-[10px] text-slate-400">
                  Recebido em {prot.dataRecebimento}
                </span>
              </div>

              <p className="text-xs text-slate-700 leading-snug">
                {prot.resumo}
              </p>

              <div className="flex flex-wrap items-center gap-4 text-[11px] text-slate-500 pt-0.5">
                <span>Remetente: <strong className="text-slate-700">{prot.remetente}</strong></span>
                <span>•</span>
                <span>Destino: <strong className="text-slate-700">{prot.destinatario}</strong></span>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0 self-end md:self-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                type="button"
                onClick={() => alert(`Visualizando recibo e comprovante de protocolo ${prot.numeroProtocolo}`)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-slate-100 text-slate-700 text-xs font-semibold border border-slate-200 shadow-2xs transition-colors cursor-pointer"
              >
                <span>Comprovante de Entrada</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#006633]" />
              </motion.button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

