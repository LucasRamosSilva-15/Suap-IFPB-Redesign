'use client';

import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  GitPullRequest,
  Search,
  PlusCircle,
  Eye,
  CheckCircle2,
  Clock,
  Building2,
  FileText,
  Calendar,
  ChevronRight,
  FolderOpen,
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
}: {
  initialType?: 'processos' | 'processos-requerimentos';
}) {
  const [tab, setTab] = useState<'processos' | 'processos-requerimentos'>(initialType);
  const [searchTerm, setSearchTerm] = useState('');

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
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-7 space-y-6 overflow-hidden">
      {/* Topo: Título & Seletor de Tipo */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-base sm:text-lg font-bold text-slate-900">
              Processos Eletrônicos
            </h3>
            <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 text-[#006633] border border-emerald-200">
              SUAP Tramitação Digital
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            Acompanhamento de processos administrativos, despachos e requerimentos em tramitação
          </p>
        </div>

        {/* Chaveador de Abas */}
        <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl border border-slate-200 self-start sm:self-auto">
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            type="button"
            onClick={() => setTab('processos')}
            className={`relative px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
              tab === 'processos' ? 'text-white' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <span className="relative z-10">Processos</span>
            {tab === 'processos' && (
              <motion.div
                layoutId="processosTabPill"
                className="absolute inset-0 bg-[#006633] rounded-lg z-0 shadow-xs"
                transition={{ type: 'spring', stiffness: 500, damping: 30 }}
              />
            )}
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            type="button"
            onClick={() => setTab('processos-requerimentos')}
            className={`relative px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
              tab === 'processos-requerimentos' ? 'text-white' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <span className="relative z-10">Requerimentos</span>
            {tab === 'processos-requerimentos' && (
              <motion.div
                layoutId="processosTabPill"
                className="absolute inset-0 bg-[#006633] rounded-lg z-0 shadow-xs"
                transition={{ type: 'spring', stiffness: 500, damping: 30 }}
              />
            )}
          </motion.button>
        </div>
      </div>

      {/* Busca & Novo Processo */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 text-xs">
        <div className="relative flex-1 max-w-md">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Buscar por número do processo (NUP), assunto ou unidade..."
            className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 placeholder-slate-400 focus:bg-white focus:border-[#006633] focus:outline-hidden transition-colors"
          />
        </div>

        <motion.button
          whileHover={{ scale: 1.03, y: -1 }}
          whileTap={{ scale: 0.97 }}
          type="button"
          onClick={() => alert('Iniciando abertura de novo processo eletrônico no SUAP.')}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#006633] hover:bg-emerald-800 text-white text-xs font-bold shadow-xs transition-colors cursor-pointer self-start sm:self-auto"
        >
          <PlusCircle className="w-4 h-4" />
          <span>{tab === 'processos' ? 'Abrir Novo Processo' : 'Novo Requerimento'}</span>
        </motion.button>
      </div>

      {/* Lista de Processos */}
      <div className="space-y-3">
        {filteredItems.map((item) => (
          <motion.div
            key={item.id}
            whileHover={{ y: -2, scale: 1.008 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 hover:bg-white hover:border-emerald-300 transition-all flex flex-col md:flex-row md:items-center justify-between gap-4 group"
          >
            <div className="space-y-1.5 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-mono font-bold text-slate-900 group-hover:text-[#006633] transition-colors">
                  {item.numero}
                </span>

                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 ${
                    item.status === 'Concluído'
                      ? 'bg-emerald-100 text-[#006633] border border-emerald-200'
                      : item.status === 'Em Tramitação'
                      ? 'bg-blue-100 text-blue-800 border border-blue-200'
                      : 'bg-amber-100 text-amber-800 border border-amber-200'
                  }`}
                >
                  {item.status === 'Concluído' ? (
                    <CheckCircle2 className="w-3 h-3" />
                  ) : (
                    <Clock className="w-3 h-3" />
                  )}
                  {item.status}
                </span>

                <span className="text-[10px] text-slate-500 font-medium">
                  Aberto em {item.dataAbertura}
                </span>
              </div>

              <p className="text-xs text-slate-700 leading-snug font-medium">
                {item.assunto}
              </p>

              <div className="flex flex-wrap items-center gap-3 text-[11px] text-slate-500 pt-0.5">
                <span className="flex items-center gap-1">
                  <Building2 className="w-3.5 h-3.5 text-slate-400" />
                  Unidade Atual: <strong className="text-slate-700">{item.unidadeAtual}</strong>
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0 self-end md:self-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                type="button"
                onClick={() => alert(`Consultando andamentos do processo ${item.numero}`)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-slate-100 text-slate-700 text-xs font-semibold border border-slate-200 shadow-2xs transition-colors cursor-pointer"
              >
                <Eye className="w-3.5 h-3.5 text-[#006633]" />
                <span>Ver Andamentos</span>
              </motion.button>
            </div>
          </motion.div>
        ))}

        {filteredItems.length === 0 && (
          <div className="py-12 text-center text-slate-400">
            Nenhum registro encontrado.
          </div>
        )}
      </div>
    </div>
  );
}

