'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  GraduationCap,
  ClipboardList,
  CheckCircle2,
  Clock,
  Search,
  ExternalLink,
  AlertCircle,
  FileText,
  Info,
} from 'lucide-react';

interface PesquisaEgresso {
  id: string;
  titulo: string;
  edicao: string;
  dataLimite: string;
  dataResposta?: string;
  situacao: 'respondida' | 'disponivel' | 'aguardando_conclusao';
  publicoAlvo: string;
  descricao: string;
}

const MOCK_PESQUISAS: PesquisaEgresso[] = [
  {
    id: 'pesq-2025',
    titulo: 'Acompanhamento de Trajetória Profissional dos Egressos IFPB 2024/2025',
    edicao: 'Edição 2025',
    dataLimite: '31/12/2026',
    dataResposta: '18/09/2025 às 14:22',
    situacao: 'respondida',
    publicoAlvo: 'Discentes em fase final de curso e egressos recentes',
    descricao: 'Levantamento da taxa de empregabilidade, ingresso no ensino superior e relevância dos conhecimentos técnicos adquiridos no Campus Campina Grande.',
  },
  {
    id: 'pesq-2024',
    titulo: 'Pesquisa Nacional de Egressos da Rede Federal de EPCT',
    edicao: 'Ciclo Trienal 2024',
    dataLimite: '30/11/2024',
    dataResposta: '04/10/2024 às 09:15',
    situacao: 'respondida',
    publicoAlvo: 'Todos os estudantes do ensino técnico integrado',
    descricao: 'Instrumento do Ministério da Educação (MEC/SETEC) para mensurar a satisfação com a infraestrutura de laboratórios e corpo docente.',
  },
  {
    id: 'pesq-2026',
    titulo: 'Questionário de Inserção no Mercado de Tecnologia da Paraíba',
    edicao: 'Edição 2026.1',
    dataLimite: '15/12/2026',
    situacao: 'aguardando_conclusao',
    publicoAlvo: 'Formandos e concluintes do 4º ano',
    descricao: 'Mapeamento de estágio obrigatório, contratações em empresas de TIC e fomento ao empreendedorismo tecnológico na Paraíba.',
  },
];

export function EgressosView() {
  const [pesquisas] = useState<PesquisaEgresso[]>(MOCK_PESQUISAS);
  const [selectedPesquisa, setSelectedPesquisa] = useState<PesquisaEgresso | null>(null);

  const respondidasCount = pesquisas.filter((p) => p.situacao === 'respondida').length;

  return (
    <div className="space-y-6">
      {/* Header do Módulo */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-xl md:text-2xl font-black text-slate-800 tracking-tight">
              Pesquisas de Egresso Respondidas
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-[#006633] border border-emerald-200">
              Egressos IFPB
            </span>
          </div>
          <p className="text-xs md:text-sm text-slate-500 mt-1">
            Histórico de questionários de acompanhamento de trajetória e inserção profissional respondidos no SUAP
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3 py-1.5 rounded-xl bg-emerald-50 text-[#006633] text-xs font-bold border border-emerald-200 flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            {respondidasCount} pesquisa(s) concluída(s)
          </span>
        </div>
      </div>

      {/* Banner Informativo Institucional */}
      <div className="p-5 rounded-2xl bg-gradient-to-r from-emerald-50 to-teal-50/40 border border-emerald-200/80 shadow-2xs flex items-start gap-4">
        <div className="w-10 h-10 rounded-xl bg-[#006633] text-white flex items-center justify-center shrink-0 shadow-sm mt-0.5">
          <GraduationCap className="w-5 h-5" />
        </div>
        <div className="space-y-1">
          <h3 className="text-sm font-bold text-slate-900">
            Programa Institucional de Acompanhamento de Egressos (PROEN/IFPB)
          </h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            As pesquisas de egresso constituem ferramenta indispensável para aperfeiçoar os currículos dos cursos técnicos e superiores do IFPB. Os dados fornecidos são tratados com sigilo estatístico e contribuem diretamente para a expansão de parcerias com o setor produtivo.
          </p>
        </div>
      </div>

      {/* Tabela de Pesquisas */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
        <div className="p-4 sm:p-5 border-b border-slate-100 flex items-center justify-between">
          <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <ClipboardList className="w-4 h-4 text-[#006633]" />
            Questionários e Formulários Institucionais
          </h2>
          <span className="text-xs font-semibold text-slate-400">
            Total de {pesquisas.length} registros
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 font-bold border-b border-slate-200 uppercase tracking-wider">
              <tr>
                <th className="py-3.5 px-4">Pesquisa / Edição</th>
                <th className="py-3.5 px-4">Público-Alvo</th>
                <th className="py-3.5 px-4">Data da Resposta</th>
                <th className="py-3.5 px-4">Situação</th>
                <th className="py-3.5 px-4 text-right">Ação</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {pesquisas.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-4 px-4">
                    <div className="font-bold text-slate-900 text-sm">{item.titulo}</div>
                    <div className="text-[11px] text-slate-400 font-medium mt-0.5">
                      {item.edicao} • Limite: {item.dataLimite}
                    </div>
                  </td>
                  <td className="py-4 px-4 text-slate-600 max-w-xs">
                    {item.publicoAlvo}
                  </td>
                  <td className="py-4 px-4">
                    {item.dataResposta ? (
                      <span className="text-slate-800 font-mono text-[11px]">
                        {item.dataResposta}
                      </span>
                    ) : (
                      <span className="text-slate-400 italic">Não respondida</span>
                    )}
                  </td>
                  <td className="py-4 px-4">
                    {item.situacao === 'respondida' && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-100 text-[#006633] border border-emerald-200">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Respondida
                      </span>
                    )}
                    {item.situacao === 'aguardando_conclusao' && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-amber-50 text-amber-800 border border-amber-200">
                        <Clock className="w-3.5 h-3.5 text-amber-600" />
                        Aguardando Colação
                      </span>
                    )}
                  </td>
                  <td className="py-4 px-4 text-right">
                    <button
                      type="button"
                      onClick={() => setSelectedPesquisa(item)}
                      className="px-3 py-1.5 rounded-lg text-xs font-bold text-[#006633] bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 transition-colors cursor-pointer"
                    >
                      {item.situacao === 'respondida' ? 'Ver Comprovante' : 'Detalhes'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal de Comprovante de Pesquisa */}
      <AnimatePresence>
        {selectedPesquisa && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 15 }}
              className="bg-white rounded-3xl p-6 sm:p-7 max-w-lg w-full border border-slate-200 shadow-2xl relative"
            >
              <div className="flex items-start justify-between pb-4 border-b border-slate-100 mb-4">
                <div>
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-[#006633]">
                    {selectedPesquisa.edicao}
                  </span>
                  <h3 className="text-base font-bold text-slate-900 mt-2">
                    {selectedPesquisa.titulo}
                  </h3>
                </div>
              </div>

              <div className="space-y-3 text-xs text-slate-600">
                <p>{selectedPesquisa.descricao}</p>

                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
                  <div className="flex justify-between">
                    <span className="font-semibold text-slate-500">Status da Resposta:</span>
                    <span className="font-bold text-[#006633]">
                      {selectedPesquisa.situacao === 'respondida'
                        ? 'Confirmada e Registrada no Banco de Dados'
                        : 'Disponível na Conclusão do Curso'}
                    </span>
                  </div>
                  {selectedPesquisa.dataResposta && (
                    <div className="flex justify-between">
                      <span className="font-semibold text-slate-500">Data e Hora de Envio:</span>
                      <span className="font-mono text-slate-800">{selectedPesquisa.dataResposta}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span className="font-semibold text-slate-500">Matrícula do Respondente:</span>
                    <span className="font-mono text-slate-800">202410040007</span>
                  </div>
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-5 border-t border-slate-100 mt-5">
                <button
                  type="button"
                  onClick={() => setSelectedPesquisa(null)}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100"
                >
                  Fechar
                </button>
                {selectedPesquisa.situacao === 'respondida' && (
                  <button
                    type="button"
                    onClick={() => setSelectedPesquisa(null)}
                    className="px-4 py-2 rounded-xl text-xs font-bold bg-[#006633] text-white hover:bg-[#084d29] flex items-center gap-1.5"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>Imprimir Comprovante</span>
                  </button>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

