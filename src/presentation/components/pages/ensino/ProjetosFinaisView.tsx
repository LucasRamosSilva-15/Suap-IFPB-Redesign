'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  FileText,
  GraduationCap,
  Users,
  Calendar,
  CheckCircle2,
  Clock,
  Download,
  Upload,
  AlertCircle,
  ExternalLink,
  Award,
  BookMarked,
  Sparkles,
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

  const handleSubmeterArquivo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nomeArquivo) return;
    setIsUploadModalOpen(false);
    setUploadSucesso(true);
    setTimeout(() => setUploadSucesso(false), 3500);
  };

  return (
    <div className="space-y-6">
      {/* Alerta Sucesso */}
      <AnimatePresence>
        {uploadSucesso && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="p-4 rounded-xl bg-emerald-50 border border-emerald-300 text-emerald-800 text-sm font-medium flex items-center gap-2"
          >
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
            <span>Versão preliminar submetida para avaliação do orientador com sucesso!</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header do Módulo */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-xl md:text-2xl font-black text-slate-800 tracking-tight">
              Projetos Finais e TCC
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-[#006633] border border-emerald-200">
              Trabalho de Conclusão
            </span>
          </div>
          <p className="text-xs md:text-sm text-slate-500 mt-1">
            Acompanhamento de monografia, banca examinadora de defesa e repositório acadêmico do IFPB
          </p>
        </div>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          type="button"
          onClick={() => setIsUploadModalOpen(true)}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#006633] hover:bg-[#084d29] text-white rounded-xl text-xs font-bold shadow-xs transition-colors cursor-pointer"
        >
          <Upload className="w-4 h-4" />
          <span>Enviar Nova Versão (.pdf)</span>
        </motion.button>
      </div>

      {/* Cartão de Apresentação do Projeto */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs space-y-6">
        <div className="space-y-2 pb-6 border-b border-slate-100">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-[#006633] border border-emerald-200">
              {projeto.tipo}
            </span>
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-50 text-amber-800 border border-amber-200 flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-amber-600" />
              {projeto.status}
            </span>
          </div>

          <h2 className="text-lg md:text-xl font-black text-slate-900 leading-snug">
            {projeto.titulo}
          </h2>
          {projeto.subtitulo && (
            <p className="text-xs md:text-sm text-slate-600 font-medium">
              {projeto.subtitulo}
            </p>
          )}
        </div>

        {/* Detalhes de Orientação e Linha de Pesquisa */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 space-y-1">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
              Professor(a) Orientador(a)
            </span>
            <span className="font-bold text-slate-800 text-sm block">
              {projeto.orientador}
            </span>
            <span className="text-slate-500 text-[11px] block">IFPB - Campus Campina Grande</span>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 space-y-1">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
              Professor(a) Coorientador(a)
            </span>
            <span className="font-bold text-slate-800 text-sm block">
              {projeto.coorientador || 'Não informado'}
            </span>
            <span className="text-slate-500 text-[11px] block">IFPB - Campus Campina Grande</span>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 space-y-1 sm:col-span-2 lg:col-span-1">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
              Linha de Pesquisa
            </span>
            <span className="font-bold text-slate-800 text-xs block">
              {projeto.linhaPesquisa}
            </span>
          </div>
        </div>

        {/* Banca Examinadora */}
        <div className="space-y-3 pt-2">
          <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <Users className="w-4 h-4 text-[#006633]" />
            Banca Examinadora Homologada
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {projeto.banca.map((membro, i) => (
              <div
                key={i}
                className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/50 flex flex-col justify-between"
              >
                <div>
                  <span className="text-xs font-bold text-slate-900 block">{membro.nome}</span>
                  <span className="text-[11px] text-slate-500 block">{membro.instituicao}</span>
                </div>
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#006633] mt-2 block">
                  {membro.papel}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Agendamento de Defesa */}
        <div className="p-4 rounded-xl bg-gradient-to-r from-emerald-50 to-emerald-100/40 border border-emerald-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-0.5">
            <div className="flex items-center gap-2 text-xs font-bold text-emerald-900">
              <Calendar className="w-4 h-4 text-[#006633]" />
              <span>Sessão Pública de Defesa Prevista</span>
            </div>
            <p className="text-xs text-emerald-800">
              Data: <strong className="font-bold">{projeto.dataDefesa}</strong> às{' '}
              <strong className="font-bold">{projeto.horarioDefesa}</strong> • Local:{' '}
              <span>{projeto.localDefesa}</span>
            </p>
          </div>

          <span className="px-3 py-1 rounded-lg bg-white border border-emerald-300 text-xs font-bold text-[#006633] shadow-2xs self-start sm:self-auto">
            Sessão Aberta ao Público
          </span>
        </div>

        {/* Histórico de Arquivos e Versões Submetidas */}
        <div className="space-y-3 pt-2">
          <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <BookMarked className="w-4 h-4 text-[#006633]" />
            Documentos e Versões Submetidas
          </h3>

          <div className="space-y-2">
            {projeto.arquivos.map((arq, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between p-3.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 transition-colors text-xs"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-rose-50 text-rose-600 flex items-center justify-center font-bold text-[10px] shrink-0 border border-rose-200">
                    PDF
                  </div>
                  <div>
                    <span className="font-bold text-slate-900 block">{arq.nome}</span>
                    <span className="text-[11px] text-slate-400">
                      Enviado em {arq.data} • {arq.tamanho}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  className="px-3 py-1.5 rounded-lg border border-slate-200 hover:border-[#006633] text-[#006633] font-bold text-xs hover:bg-emerald-50 transition-colors flex items-center gap-1.5"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Baixar</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Modal Upload */}
      <AnimatePresence>
        {isUploadModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 15 }}
              className="bg-white rounded-3xl p-6 sm:p-7 max-w-md w-full border border-slate-200 shadow-2xl relative"
            >
              <h3 className="text-base font-bold text-slate-900 mb-1">
                Submeter Versão de TCC / Projeto
              </h3>
              <p className="text-xs text-slate-500 mb-4">
                Envie a monografia revisada para aprovação do orientador antes do envio para os membros da banca.
              </p>

              <form onSubmit={handleSubmeterArquivo} className="space-y-4 text-xs">
                <div>
                  <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Título / Identificação do Arquivo
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Ex: Monografia_Final_Revisada_v3.pdf"
                    value={nomeArquivo}
                    onChange={(e) => setNomeArquivo(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#006633]/30 focus:border-[#006633]"
                  />
                </div>

                <div className="border-2 border-dashed border-slate-200 rounded-2xl p-6 text-center space-y-2 hover:border-[#006633] transition-colors cursor-pointer bg-slate-50">
                  <Upload className="w-8 h-8 text-slate-400 mx-auto" />
                  <span className="text-xs font-bold text-slate-700 block">
                    Clique para selecionar o PDF ou arraste aqui
                  </span>
                  <span className="text-[10px] text-slate-400 block">
                    Tamanho máximo permitido: 25 MB (.pdf)
                  </span>
                </div>

                <div className="flex justify-end gap-2 pt-4 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => setIsUploadModalOpen(false)}
                    className="px-4 py-2 rounded-xl font-bold text-slate-600 hover:bg-slate-100"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-xl font-bold bg-[#006633] hover:bg-[#084d29] text-white shadow-xs"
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

