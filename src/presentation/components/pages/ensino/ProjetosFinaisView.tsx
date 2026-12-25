'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Users,
  Calendar,
  CheckCircle2,
  Clock,
  Download,
  Upload,
  BookMarked,
  X,
} from 'lucide-react';

interface ProjetoFinal {
  id: string;
  titulo: string;
  subtitulo?: string;
  tipo: 'TCC - Trabalho de Conclusão de Curso' | 'Projeto Integrador Final';
  orientador: string;
  coorientador?: string;
  linhaPesquisa: string;
  status: 'Aprovado para Defesa' | 'Em Desenvolvimento' | 'Concluído';
  dataDefesa?: string;
  horarioDefesa?: string;
  localDefesa?: string;
  banca: { nome: string; instituicao: string; papel: string }[];
  notaFinal?: number;
  arquivos: { nome: string; data: string; tamanho: string }[];
}

const MOCK_PROJETO: ProjetoFinal = {
  id: 'prj-tcc-01',
  titulo: 'Modernização Arquitetural e Acessibilidade em Sistemas Acadêmicos de Gestão Integrada',
  subtitulo: 'Um Estudo de Caso Centrado no Usuário para a Rede Federal de Educação Profissional e Tecnológica',
  tipo: 'TCC - Trabalho de Conclusão de Curso',
  orientador: 'Prof. Carlos Eduardo Menezes (Doutor em Ciência da Computação)',
  coorientador: 'Profª. Mariana Albuquerque (Mestra em Engenharia de Software)',
  linhaPesquisa: 'Sistemas de Informação, Interação Humano-Computador (IHC) e Governança Digital',
  status: 'Em Desenvolvimento',
  dataDefesa: '18/12/2026',
  horarioDefesa: '14:30',
  localDefesa: 'Auditório 2 - Bloco DTI (Campus Campina Grande)',
  banca: [
    { nome: 'Prof. Carlos Eduardo Menezes', instituicao: 'IFPB', papel: 'Presidente / Orientador' },
    { nome: 'Prof. Roberto Firmino', instituicao: 'IFPB', papel: 'Avaliador Interno' },
    { nome: 'Profª. Danielle Medeiros da Silva', instituicao: 'UFCG', papel: 'Avaliadora Externa' },
  ],
  arquivos: [
    { nome: 'Proposta_TCC_Assinada_Coord.pdf', data: '12/03/2025', tamanho: '1.2 MB' },
    { nome: 'Relatorio_Parcial_Qualificacao_v2.pdf', data: '20/10/2025', tamanho: '3.8 MB' },
  ],
};

export function ProjetosFinaisView() {
  const [projeto] = useState<ProjetoFinal>(MOCK_PROJETO);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [nomeArquivo, setNomeArquivo] = useState('');
  const [uploadSucesso, setUploadSucesso] = useState(false);

  useEffect(() => {
    if (!isUploadModalOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsUploadModalOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isUploadModalOpen]);

  const handleSubmeterArquivo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nomeArquivo) return;
    setIsUploadModalOpen(false);
    setUploadSucesso(true);
    setTimeout(() => setUploadSucesso(false), 3500);
  };

  return (
    <div className="space-y-6">
      <AnimatePresence>
        {uploadSucesso && (
          <motion.div
            key="upload-success"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="skeuo-alert-banner is-success items-center font-semibold"
          >
            <CheckCircle2 className="w-5 h-5 text-[var(--status-success)] shrink-0" />
            <span>Versão preliminar submetida para avaliação do orientador com sucesso!</span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="skeuo-card p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5 flex-wrap">
            <h1 className="text-lg sm:text-xl font-extrabold text-[var(--ink-primary)] skeuo-letterpress-light tracking-tight">
              Projetos Finais e TCC
            </h1>
            <span className="skeuo-bevel-pill text-[var(--emerald-deep)] text-[10.5px]">
              Trabalho de Conclusão
            </span>
          </div>
          <p className="text-xs text-[var(--ink-secondary)] mt-1">
            Acompanhamento de monografia, banca examinadora de defesa e repositório acadêmico do IFPB
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsUploadModalOpen(true)}
          className="skeuo-btn-emerald is-sm shrink-0 self-start md:self-auto"
        >
          <Upload className="w-3.5 h-3.5" />
          <span>Enviar Nova Versão (.pdf)</span>
        </button>
      </div>

      <div className="skeuo-card p-5 sm:p-6 space-y-6">
        <div className="space-y-2 pb-1">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="skeuo-bevel-pill text-[var(--emerald-deep)] text-[10.5px]">
              {projeto.tipo}
            </span>
            <span className="skeuo-badge-semantic is-warning text-[10.5px]">
              <Clock className="w-3 h-3" />
              {projeto.status}
            </span>
          </div>

          <h2 className="text-lg sm:text-xl font-extrabold text-[var(--ink-primary)] skeuo-letterpress-light leading-snug">
            {projeto.titulo}
          </h2>
          {projeto.subtitulo && (
            <p className="text-xs sm:text-sm text-[var(--ink-secondary)] font-medium">
              {projeto.subtitulo}
            </p>
          )}
        </div>

        <hr className="skeuo-divider-etched" />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
          <div className="skeuo-card-inset is-static p-4 space-y-1">
            <span className="text-[10px] font-bold text-[var(--ink-muted)] uppercase tracking-[0.06em] block">
              Professor(a) Orientador(a)
            </span>
            <span className="font-bold text-[var(--ink-primary)] text-xs sm:text-sm block">
              {projeto.orientador}
            </span>
            <span className="text-[var(--ink-muted)] text-[11px] block">
              IFPB - Campus Campina Grande
            </span>
          </div>

          <div className="skeuo-card-inset is-static p-4 space-y-1">
            <span className="text-[10px] font-bold text-[var(--ink-muted)] uppercase tracking-[0.06em] block">
              Professor(a) Coorientador(a)
            </span>
            <span className="font-bold text-[var(--ink-primary)] text-xs sm:text-sm block">
              {projeto.coorientador || 'Não informado'}
            </span>
            <span className="text-[var(--ink-muted)] text-[11px] block">
              IFPB - Campus Campina Grande
            </span>
          </div>

          <div className="skeuo-card-inset is-static p-4 space-y-1 sm:col-span-2 lg:col-span-1">
            <span className="text-[10px] font-bold text-[var(--ink-muted)] uppercase tracking-[0.06em] block">
              Linha de Pesquisa
            </span>
            <span className="font-bold text-[var(--ink-primary)] text-xs block leading-relaxed">
              {projeto.linhaPesquisa}
            </span>
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="text-sm font-bold text-[var(--ink-primary)] skeuo-letterpress-light flex items-center gap-2">
            <span className="skeuo-icon-chip is-mint">
              <Users className="w-3.5 h-3.5" />
            </span>
            <span>Banca Examinadora Homologada</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {projeto.banca.map((membro, i) => (
              <div
                key={i}
                className="skeuo-well p-3.5 flex flex-col justify-between"
              >
                <div>
                  <span className="text-xs font-bold text-[var(--ink-primary)] block">
                    {membro.nome}
                  </span>
                  <span className="text-[11px] text-[var(--ink-secondary)] block">
                    {membro.instituicao}
                  </span>
                </div>
                <span className="text-[10px] font-extrabold uppercase tracking-[0.06em] text-[var(--emerald-primary)] mt-2 block">
                  {membro.papel}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="skeuo-card-inset is-mint is-static p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-bold text-[var(--emerald-deep)]">
              <Calendar className="w-4 h-4 text-[var(--emerald-primary)] shrink-0" />
              <span>Sessão Pública de Defesa Prevista</span>
            </div>
            <p className="text-xs text-[var(--ink-secondary)] tabular-nums">
              Data: <strong className="font-bold text-[var(--ink-primary)]">{projeto.dataDefesa}</strong> às{' '}
              <strong className="font-bold text-[var(--ink-primary)]">{projeto.horarioDefesa}</strong> • Local:{' '}
              <span>{projeto.localDefesa}</span>
            </p>
          </div>

          <span className="skeuo-bevel-pill text-[var(--emerald-deep)] text-[10.5px] self-start sm:self-auto shrink-0">
            Sessão Aberta ao Público
          </span>
        </div>

        <div className="space-y-3">
          <h3 className="text-sm font-bold text-[var(--ink-primary)] skeuo-letterpress-light flex items-center gap-2">
            <span className="skeuo-icon-chip is-mint">
              <BookMarked className="w-3.5 h-3.5" />
            </span>
            <span>Documentos e Versões Submetidas</span>
          </h3>

          <div className="space-y-2.5">
            {projeto.arquivos.map((arq, idx) => (
              <div
                key={idx}
                className="skeuo-card-inset p-3.5 flex items-center justify-between gap-3 text-xs"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="skeuo-icon-chip is-amber font-bold text-[10px]">
                    PDF
                  </div>
                  <div className="min-w-0">
                    <span className="font-bold text-[var(--ink-primary)] block truncate">
                      {arq.nome}
                    </span>
                    <span className="text-[11px] text-[var(--ink-muted)] tabular-nums">
                      Enviado em {arq.data} • {arq.tamanho}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => alert(`Baixando arquivo ${arq.nome}`)}
                  className="skeuo-btn-chrome is-sm shrink-0"
                >
                  <Download className="w-3.5 h-3.5 text-[var(--emerald-primary)]" />
                  <span>Baixar</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isUploadModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsUploadModalOpen(false)}
              className="fixed inset-0 skeuo-backdrop"
            />

            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Submeter Versão de TCC / Projeto"
              initial={{ scale: 0.95, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 15 }}
              className="relative z-10 skeuo-floating-panel is-modal p-6 sm:p-7 max-w-md w-full max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-start justify-between gap-3 pb-3">
                <div>
                  <h3 className="text-base font-bold text-[var(--ink-primary)] skeuo-letterpress-light">
                    Submeter Versão de TCC / Projeto
                  </h3>
                  <p className="text-xs text-[var(--ink-secondary)] mt-1">
                    Envie a monografia revisada para aprovação do orientador antes do envio para os membros da banca.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setIsUploadModalOpen(false)}
                  aria-label="Fechar"
                  className="skeuo-icon-btn is-sm shrink-0"
                >
                  <X className="w-4 h-4 text-[var(--ink-secondary)]" />
                </button>
              </div>

              <hr className="skeuo-divider-etched mb-4" />

              <form onSubmit={handleSubmeterArquivo} className="space-y-4 text-xs">
                <div>
                  <label className="block text-[11px] font-bold text-[var(--ink-secondary)] uppercase tracking-[0.06em] mb-1.5">
                    Título / Identificação do Arquivo
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Ex: Monografia_Final_Revisada_v3.pdf"
                    value={nomeArquivo}
                    onChange={(e) => setNomeArquivo(e.target.value)}
                    className="skeuo-input"
                  />
                </div>

                <div className="skeuo-dropzone p-6 text-center space-y-2 cursor-pointer">
                  <Upload className="w-7 h-7 text-[var(--emerald-primary)] mx-auto" />
                  <span className="text-xs font-bold text-[var(--ink-primary)] block">
                    Clique para selecionar o PDF ou arraste aqui
                  </span>
                  <span className="text-[10.5px] text-[var(--ink-muted)] block">
                    Tamanho máximo permitido: 25 MB (.pdf)
                  </span>
                </div>

                <hr className="skeuo-divider-etched" />

                <div className="flex justify-end gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => setIsUploadModalOpen(false)}
                    className="skeuo-btn-ghost"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="skeuo-btn-emerald"
                  >
                    Confirmar Envio
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
