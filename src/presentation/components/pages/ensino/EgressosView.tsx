'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  GraduationCap,
  ClipboardList,
  CheckCircle2,
  Clock,
  FileText,
  X,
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
    descricao:
      'Levantamento da taxa de empregabilidade, ingresso no ensino superior e relevância dos conhecimentos técnicos adquiridos no Campus Campina Grande.',
  },
  {
    id: 'pesq-2024',
    titulo: 'Pesquisa Nacional de Egressos da Rede Federal de EPCT',
    edicao: 'Ciclo Trienal 2024',
    dataLimite: '30/11/2024',
    dataResposta: '04/10/2024 às 09:15',
    situacao: 'respondida',
    publicoAlvo: 'Todos os estudantes do ensino técnico integrado',
    descricao:
      'Instrumento do Ministério da Educação (MEC/SETEC) para mensurar a satisfação com a infraestrutura de laboratórios e corpo docente.',
  },
  {
    id: 'pesq-2026',
    titulo: 'Questionário de Inserção no Mercado de Tecnologia da Paraíba',
    edicao: 'Edição 2026.1',
    dataLimite: '15/12/2026',
    situacao: 'aguardando_conclusao',
    publicoAlvo: 'Formandos e concluintes do 4º ano',
    descricao:
      'Mapeamento de estágio obrigatório, contratações em empresas de TIC e fomento ao empreendedorismo tecnológico na Paraíba.',
  },
];

export function EgressosView() {
  const [pesquisas] = useState<PesquisaEgresso[]>(MOCK_PESQUISAS);
  const [selectedPesquisa, setSelectedPesquisa] = useState<PesquisaEgresso | null>(null);

  useEffect(() => {
    if (!selectedPesquisa) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedPesquisa(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedPesquisa]);

  const respondidasCount = pesquisas.filter((p) => p.situacao === 'respondida').length;

  return (
    <div className="space-y-6">
      <div className="skeuo-card p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5 flex-wrap">
            <h1 className="text-lg sm:text-xl font-extrabold text-[var(--ink-primary)] skeuo-letterpress-light tracking-tight">
              Pesquisas de Egresso Respondidas
            </h1>
            <span className="skeuo-bevel-pill text-[var(--emerald-deep)] text-[10.5px]">
              Egressos IFPB
            </span>
          </div>
          <p className="text-xs text-[var(--ink-secondary)] mt-1">
            Histórico de questionários de acompanhamento de trajetória e inserção profissional respondidos no SUAP
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <span className="skeuo-badge-semantic text-[11px] tabular-nums">
            <CheckCircle2 className="w-3.5 h-3.5" />
            {respondidasCount} pesquisa(s) concluída(s)
          </span>
        </div>
      </div>

      <div className="skeuo-card-inset is-mint is-static p-5 flex items-start gap-4">
        <div className="skeuo-icon-chip is-lg is-emerald mt-0.5">
          <GraduationCap className="w-5 h-5" />
        </div>
        <div className="space-y-1">
          <h3 className="text-sm font-bold text-[var(--ink-primary)] skeuo-letterpress-light">
            Programa Institucional de Acompanhamento de Egressos (PROEN/IFPB)
          </h3>
          <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
            As pesquisas de egresso constituem ferramenta indispensável para aperfeiçoar os currículos dos cursos técnicos e superiores do IFPB. Os dados fornecidos são tratados com sigilo estatístico e contribuem diretamente para a expansão de parcerias com o setor produtivo.
          </p>
        </div>
      </div>

      <div className="skeuo-card p-5 sm:p-6 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-sm font-bold text-[var(--ink-primary)] skeuo-letterpress-light flex items-center gap-2">
            <span className="skeuo-icon-chip is-mint">
              <ClipboardList className="w-3.5 h-3.5" />
            </span>
            <span>Questionários e Formulários Institucionais</span>
          </h2>
          <span className="text-xs font-semibold text-[var(--ink-muted)] tabular-nums">
            Total de {pesquisas.length} registros
          </span>
        </div>

        <hr className="skeuo-divider-etched" />

        <div className="skeuo-table-wrap">
          <table className="skeuo-table min-w-[720px]">
            <thead>
              <tr>
                <th>Pesquisa / Edição</th>
                <th>Público-Alvo</th>
                <th>Data da Resposta</th>
                <th>Situação</th>
                <th className="text-right">Ação</th>
              </tr>
            </thead>
            <tbody>
              {pesquisas.map((item) => (
                <tr key={item.id}>
                  <td>
                    <div className="font-bold text-[var(--ink-primary)] text-xs leading-snug">
                      {item.titulo}
                    </div>
                    <div className="text-[11px] text-[var(--ink-muted)] font-medium mt-0.5 tabular-nums">
                      {item.edicao} • Limite: {item.dataLimite}
                    </div>
                  </td>
                  <td className="text-[var(--ink-secondary)] max-w-xs">
                    {item.publicoAlvo}
                  </td>
                  <td>
                    {item.dataResposta ? (
                      <span className="text-[var(--ink-primary)] font-mono text-[11px] font-semibold tabular-nums">
                        {item.dataResposta}
                      </span>
                    ) : (
                      <span className="text-[var(--ink-muted)] italic">Não respondida</span>
                    )}
                  </td>
                  <td>
                    {item.situacao === 'respondida' && (
                      <span className="skeuo-badge-semantic text-[10.5px]">
                        <CheckCircle2 className="w-3 h-3" />
                        Respondida
                      </span>
                    )}
                    {item.situacao === 'aguardando_conclusao' && (
                      <span className="skeuo-badge-semantic is-warning text-[10.5px]">
                        <Clock className="w-3 h-3" />
                        Aguardando Colação
                      </span>
                    )}
                  </td>
                  <td className="text-right">
                    <button
                      type="button"
                      onClick={() => setSelectedPesquisa(item)}
                      className="skeuo-btn-chrome is-sm"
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

      <AnimatePresence>
        {selectedPesquisa && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedPesquisa(null)}
              className="fixed inset-0 skeuo-backdrop"
            />

            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={selectedPesquisa.titulo}
              initial={{ scale: 0.95, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 15 }}
              className="relative z-10 skeuo-floating-panel is-modal p-6 sm:p-7 max-w-lg w-full max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-start justify-between gap-3 pb-4">
                <div>
                  <span className="skeuo-bevel-pill text-[var(--emerald-deep)] text-[10.5px]">
                    {selectedPesquisa.edicao}
                  </span>
                  <h3 className="text-base font-bold text-[var(--ink-primary)] skeuo-letterpress-light mt-2">
                    {selectedPesquisa.titulo}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedPesquisa(null)}
                  aria-label="Fechar"
                  className="skeuo-icon-btn is-sm shrink-0"
                >
                  <X className="w-4 h-4 text-[var(--ink-secondary)]" />
                </button>
              </div>

              <hr className="skeuo-divider-etched mb-4" />

              <div className="space-y-3 text-xs text-[var(--ink-secondary)]">
                <p className="leading-relaxed">{selectedPesquisa.descricao}</p>

                <div className="skeuo-well p-3.5 space-y-2">
                  <div className="flex justify-between gap-3">
                    <span className="font-semibold text-[var(--ink-secondary)]">Status da Resposta:</span>
                    <span className="font-bold text-[var(--emerald-primary)] text-right">
                      {selectedPesquisa.situacao === 'respondida'
                        ? 'Confirmada e Registrada no Banco de Dados'
                        : 'Disponível na Conclusão do Curso'}
                    </span>
                  </div>
                  {selectedPesquisa.dataResposta && (
                    <div className="flex justify-between gap-3">
                      <span className="font-semibold text-[var(--ink-secondary)]">Data e Hora de Envio:</span>
                      <span className="font-mono text-[var(--ink-primary)] font-semibold tabular-nums">
                        {selectedPesquisa.dataResposta}
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between gap-3">
                    <span className="font-semibold text-[var(--ink-secondary)]">Matrícula do Respondente:</span>
                    <span className="font-mono text-[var(--ink-primary)] font-semibold tabular-nums">
                      202410040007
                    </span>
                  </div>
                </div>
              </div>

              <hr className="skeuo-divider-etched my-5" />

              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedPesquisa(null)}
                  className="skeuo-btn-ghost"
                >
                  Fechar
                </button>
                {selectedPesquisa.situacao === 'respondida' && (
                  <button
                    type="button"
                    onClick={() => setSelectedPesquisa(null)}
                    className="skeuo-btn-emerald"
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
