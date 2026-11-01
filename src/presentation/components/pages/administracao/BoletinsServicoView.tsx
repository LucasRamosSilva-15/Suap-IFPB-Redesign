'use client';

import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  BookOpen,
  Search,
  Download,
  Calendar,
  ExternalLink,
  Printer,
  CheckCircle2,
  Clock,
  FileText,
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

export function BoletinsServicoView({ initialTab = 'boletins' }: { initialTab?: 'boletins' | 'boletins-programados' }) {
  const [tab, setTab] = useState<'boletins' | 'boletins-programados'>(initialTab);
  const [searchTerm, setSearchTerm] = useState('');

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
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-7 space-y-6 overflow-hidden">
      {/* Topo: Título & Abas Boletins / Boletins Programados */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-base sm:text-lg font-bold text-slate-900">
              Boletins de Serviço
            </h3>
            <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 text-[#006633] border border-emerald-200">
              Diário Oficial Eletrônico do IFPB
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            Publicação oficial de portarias, ordens de serviço, editais e deliberações institucionais
          </p>
        </div>

        {/* Chaveador de Abas */}
        <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl border border-slate-200 self-start sm:self-auto">
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            type="button"
            onClick={() => setTab('boletins')}
            className={`relative px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
              tab === 'boletins' ? 'text-white' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <span className="relative z-10">Boletins Publicados</span>
            {tab === 'boletins' && (
              <motion.div
                layoutId="boletinsTabPill"
                className="absolute inset-0 bg-[#006633] rounded-lg z-0 shadow-xs"
                transition={{ type: 'spring', stiffness: 500, damping: 30 }}
              />
            )}
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            type="button"
            onClick={() => setTab('boletins-programados')}
            className={`relative px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
              tab === 'boletins-programados' ? 'text-white' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <span className="relative z-10">Boletins Programados</span>
            {tab === 'boletins-programados' && (
              <motion.div
                layoutId="boletinsTabPill"
                className="absolute inset-0 bg-[#006633] rounded-lg z-0 shadow-xs"
                transition={{ type: 'spring', stiffness: 500, damping: 30 }}
              />
            )}
          </motion.button>
        </div>
      </div>

      {/* Busca */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 text-xs">
        <div className="relative flex-1 max-w-md">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Buscar por número, órgão emissor ou assunto do ato..."
            className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 placeholder-slate-400 focus:bg-white focus:border-[#006633] focus:outline-hidden transition-colors"
          />
        </div>

        <div className="text-slate-400 text-xs">
          Exibindo <strong>{filteredBoletins.length}</strong> edições
        </div>
      </div>

      {/* Lista de Boletins */}
      <div className="space-y-3">
        {filteredBoletins.map((item) => (
          <motion.div
            key={item.id}
            whileHover={{ y: -2, scale: 1.008 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 hover:bg-white hover:border-emerald-300 transition-all flex flex-col md:flex-row md:items-center justify-between gap-4 group"
          >
            <div className="space-y-1.5 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-bold text-slate-900 group-hover:text-[#006633] transition-colors">
                  {item.numero}
                </span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-emerald-100 text-[#006633] border border-emerald-200">
                  {item.quantidadeAtos} Atos Publicados
                </span>
                {item.tipo === 'Programado' ? (
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-amber-100 text-amber-800 border border-amber-200 flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    Previsão: {item.dataProgramada}
                  </span>
                ) : (
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 border border-slate-200 flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    Publicado em {item.dataPublicacao}
                  </span>
                )}
              </div>

              <p className="text-xs text-slate-600 leading-snug">
                {item.titulo}
              </p>

              <div className="text-[11px] text-slate-400">
                Órgão Emissor: <strong className="text-slate-600">{item.orgaoEmissor}</strong>
              </div>
            </div>

            {/* Ações */}
            <div className="flex items-center gap-2 shrink-0 self-end md:self-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                type="button"
                onClick={() => alert(`Baixando PDF oficial de ${item.numero}`)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-slate-100 text-slate-700 text-xs font-semibold border border-slate-200 shadow-2xs transition-colors cursor-pointer"
              >
                <Download className="w-3.5 h-3.5 text-[#006633]" />
                <span>Baixar PDF</span>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                type="button"
                onClick={() => alert(`Visualizando atos do ${item.numero}`)}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#006633] hover:bg-emerald-800 text-white text-xs font-bold transition-colors cursor-pointer shadow-xs"
              >
                <span>Ver Atos</span>
                <ExternalLink className="w-3 h-3" />
              </motion.button>
            </div>
          </motion.div>
        ))}

        {filteredBoletins.length === 0 && (
          <div className="py-12 text-center text-slate-400">
            Nenhum boletim encontrado com os termos pesquisados.
          </div>
        )}
      </div>
    </div>
  );
}

