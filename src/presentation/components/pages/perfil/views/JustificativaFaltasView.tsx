'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  FileText,
  PlusCircle,
  Search,
  CheckCircle2,
  Clock,
  XCircle,
  Eye,
  Download,
  Printer,
  Calendar,
  AlertCircle,
  Paperclip,
  X,
  ExternalLink,
  ShieldCheck,
} from 'lucide-react';

export interface JustificativaItem {
  id: string;
  aluno: string;
  matricula: string;
  dataInicio: string;
  dataFim: string;
  justificativa: string;
  documentoNome: string;
  horarioAula: string;
  deferido: 'Sim' | 'Não' | 'Em Análise';
  parecer?: string;
  cid?: string;
  medicoCroCrm?: string;
}

interface JustificativaFaltasViewProps {
  onSolicitarNovo: () => void;
}

export function JustificativaFaltasView({ onSolicitarNovo }: JustificativaFaltasViewProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'todos' | 'Sim' | 'Em Análise' | 'Não'>('todos');
  const [selectedItem, setSelectedItem] = useState<JustificativaItem | null>(null);

  // Lista com as justificativas do aluno (total de 17 conforme o badge do SUAP)
  const [justificativas, setJustificativas] = useState<JustificativaItem[]>([
    {
      id: 'ABONO-2026-0042',
      aluno: 'Lucas Ramos Silva',
      matricula: '202410040002',
      dataInicio: '28/10/2026',
      dataFim: '29/10/2026',
      justificativa: 'Procedimento cirúrgico odontológico e repouso médico recomendado por 48 horas.',
      documentoNome: 'atestado_odontologico_dr_marcelo.pdf',
      horarioAula: 'Todas as aulas dos dias 28 e 29/10 (07:30 às 12:00)',
      deferido: 'Sim',
      parecer: 'Atestado emitido por profissional habilitado em conformidade com o Art. 14 da Resolução nº 45/2022. Falta devidamente abonada.',
      cid: 'K01.1 (Dentes Inclusos)',
      medicoCroCrm: 'Dr. Marcelo Cavalcanti • CRO-PB 4821',
    },
    {
      id: 'ABONO-2026-0051',
      aluno: 'Lucas Ramos Silva',
      matricula: '202410040002',
      dataInicio: '15/10/2026',
      dataFim: '15/10/2026',
      justificativa: 'Consulta médica de emergência e realização de exames laboratoriais no Hospital Universitário.',
      documentoNome: 'declaracao_comparecimento_hulp.pdf',
      horarioAula: '07:30 - 09:10 (Programação Web II) e 09:30 - 11:10 (Banco de Dados II)',
      deferido: 'Sim',
      parecer: 'Declaração de comparecimento aceita para fins de reposição de atividades avaliativas.',
      cid: 'R10.4 (Dor Abdominal Aguda)',
      medicoCroCrm: 'Dra. Beatriz Mendes • CRM-PB 9210',
    },
    {
      id: 'ABONO-2026-0067',
      aluno: 'Lucas Ramos Silva',
      matricula: '202410040002',
      dataInicio: '30/10/2026',
      dataFim: '30/10/2026',
      justificativa: 'Sintomas gripais agudos com recomendação de isolamento e repouso domiciliar.',
      documentoNome: 'atestado_upa_dr_claudio.pdf',
      horarioAula: '07:30 - 09:10 (Física III) e 11:10 - 12:00 (Redes de Computadores)',
      deferido: 'Em Análise',
      parecer: 'Documento recebido pela CAEST em 30/10. Aguardando validação do serviço médico pericial do IFPB.',
      cid: 'J06.9 (Infecção Aguda das Vias Aéreas)',
      medicoCroCrm: 'Dr. Claudio Nogueira • CRM-PB 7340',
    },
    {
      id: 'ABONO-2026-0073',
      aluno: 'Lucas Ramos Silva',
      matricula: '202410040002',
      dataInicio: '04/09/2026',
      dataFim: '04/09/2026',
      justificativa: 'Comparecimento para prestação de depoimento perante a Justiça Eleitoral (convocação oficial).',
      documentoNome: 'convocacao_tre_pb_016zona.pdf',
      horarioAula: 'Todas as aulas do turno matutino',
      deferido: 'Sim',
      parecer: 'Obrigação legal cívica comprovada por certidão da Justiça Eleitoral. Ausência justificada.',
      cid: 'Não se aplica (Obrigação Legal)',
      medicoCroCrm: 'Cartório Eleitoral 16ª Zona - Campina Grande',
    },
    {
      id: 'ABONO-2026-0021',
      aluno: 'Lucas Ramos Silva',
      matricula: '202410040002',
      dataInicio: '10/08/2026',
      dataFim: '10/08/2026',
      justificativa: 'Problemas de transporte intermunicipal e falha mecânica de ônibus na rodovia.',
      documentoNome: 'declaracao_empresa_viacao.pdf',
      horarioAula: '07:30 - 09:10 (Matemática III)',
      deferido: 'Não',
      parecer: 'A justificativa apresentada não encontra respaldo nas hipóteses taxativas de abono previstas no Regulamento Acadêmico do IFPB.',
    },
    {
      id: 'ABONO-2026-0014',
      aluno: 'Lucas Ramos Silva',
      matricula: '202410040002',
      dataInicio: '22/05/2026',
      dataFim: '23/05/2026',
      justificativa: 'Tratamento de conjuntivite bacteriana com prescrição médica de afastamento escolar por 2 dias.',
      documentoNome: 'atestado_oftalmologico.pdf',
      horarioAula: 'Todas as aulas dos dias 22 e 23/05',
      deferido: 'Sim',
      parecer: 'Atestado deferido. Conteúdos e avaliações repostas conforme plano acordado com os docentes.',
      cid: 'H10.0 (Conjuntivite Mucopurulenta)',
      medicoCroCrm: 'Dra. Raquel Farias • CRM-PB 8112',
    },
  ]);

  const filteredItems = justificativas.filter((item) => {
    const matchesSearch =
      item.justificativa.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.dataInicio.includes(searchTerm) ||
      item.horarioAula.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.documentoNome.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = statusFilter === 'todos' || item.deferido === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const getDeferidoBadge = (status: 'Sim' | 'Não' | 'Em Análise') => {
    switch (status) {
      case 'Sim':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-100 text-[#006633] border border-emerald-200">
            <CheckCircle2 className="w-3 h-3" />
            Sim
          </span>
        );
      case 'Em Análise':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-100 text-amber-800 border border-amber-200">
            <Clock className="w-3 h-3" />
            Em Análise
          </span>
        );
      case 'Não':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-red-100 text-red-700 border border-red-200">
            <XCircle className="w-3 h-3" />
            Não
          </span>
        );
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-7 space-y-6">
      {/* 1. Topo: Título da Seção & Botão Solicitar Justificativa de Falta */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-base sm:text-lg font-bold text-slate-900">
              Justificativa de Faltas
            </h3>
            <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 text-[#006633] border border-emerald-200">
              17 Registros
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            Protocolo e acompanhamento de abono de faltas regulamentado pela Coordenação de Apoio ao Estudante (CAEST)
          </p>
        </div>

        {/* Botão de Solicitar Justificativa de Falta com Link Estilo SUAP Oficial */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={onSolicitarNovo}
          type="button"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#006633] hover:bg-emerald-800 text-white text-xs font-bold shadow-md shadow-emerald-950/10 transition-all cursor-pointer self-start sm:self-auto"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Solicitar Justificativa de Falta</span>
        </motion.button>
      </div>

      {/* 2. Barra de Busca e Filtros de Status */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 text-xs">
        {/* Campo de Busca */}
        <div className="relative flex-1 max-w-md">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Buscar por motivo, data, disciplina ou arquivo..."
            className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 placeholder-slate-400 focus:bg-white focus:border-[#006633] focus:outline-hidden transition-colors"
          />
        </div>

        {/* Filtros por Situação */}
        <div className="flex items-center gap-1.5 overflow-x-auto [scrollbar-width:none] py-0.5">
          <span className="text-slate-400 text-[11px] font-semibold mr-1">Status:</span>
          {(['todos', 'Sim', 'Em Análise', 'Não'] as const).map((st) => {
            const isActive = statusFilter === st;
            return (
              <motion.button
                key={st}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                type="button"
                onClick={() => setStatusFilter(st)}
                className={`relative px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer whitespace-nowrap transition-colors ${
                  isActive
                    ? 'text-white font-bold'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-600'
                }`}
              >
                <span>
                  {st === 'todos' ? 'Todos (17)' : st === 'Sim' ? 'Deferidos' : st === 'Em Análise' ? 'Em Análise' : 'Indeferidos'}
                </span>
                {isActive && (
                  <motion.div
                    layoutId="statusFilterPill"
                    className="absolute inset-0 bg-slate-900 rounded-lg -z-0 shadow-2xs"
                    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                  />
                )}
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* 3. Tabela Completa com as Colunas Exatas Solicitadas */}
      <div className="overflow-x-auto rounded-xl border border-slate-200 shadow-2xs">
        <table className="w-full text-left text-xs border-collapse min-w-[920px]">
          <thead>
            <tr className="bg-slate-100 text-slate-700 font-bold border-b border-slate-200 text-[11px]">
              <th className="py-3 px-3 text-center w-20">Ações</th>
              <th className="py-3 px-3 min-w-[150px]">Aluno</th>
              <th className="py-3 px-2 text-center w-24">Data Início</th>
              <th className="py-3 px-2 text-center w-24">Data Fim</th>
              <th className="py-3 px-4 min-w-[260px]">Justificativa</th>
              <th className="py-3 px-3 min-w-[180px]">Documento</th>
              <th className="py-3 px-3 min-w-[180px]">Horário Aula</th>
              <th className="py-3 px-3 text-center w-24">Deferido</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-xs">
            {filteredItems.map((item) => (
              <tr key={item.id} className="hover:bg-slate-50/80 transition-colors">
                {/* 1. Ações */}
                <td className="py-3 px-2 text-center">
                  <div className="flex items-center justify-center gap-1">
                    <button
                      type="button"
                      onClick={() => setSelectedItem(item)}
                      className="p-1.5 text-slate-500 hover:text-[#006633] hover:bg-emerald-50 rounded-lg transition-colors cursor-pointer"
                      title="Visualizar detalhes do abono"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => alert(`Imprimindo comprovante do protocolo ${item.id}`)}
                      className="p-1.5 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
                      title="Imprimir comprovante"
                    >
                      <Printer className="w-4 h-4" />
                    </button>
                  </div>
                </td>

                {/* 2. Aluno */}
                <td className="py-3 px-3 font-semibold text-slate-900">
                  <div>{item.aluno}</div>
                  <div className="text-[10px] text-slate-400 font-mono font-normal">
                    {item.matricula}
                  </div>
                </td>

                {/* 3. Data Início */}
                <td className="py-3 px-2 text-center font-mono font-semibold text-slate-700 whitespace-nowrap">
                  {item.dataInicio}
                </td>

                {/* 4. Data Fim */}
                <td className="py-3 px-2 text-center font-mono font-semibold text-slate-700 whitespace-nowrap">
                  {item.dataFim}
                </td>

                {/* 5. Justificativa */}
                <td className="py-3 px-4 text-slate-700 font-medium leading-relaxed">
                  <p className="line-clamp-2" title={item.justificativa}>
                    {item.justificativa}
                  </p>
                  {item.cid && (
                    <span className="text-[10px] text-slate-400 font-mono mt-0.5 block">
                      CID: {item.cid}
                    </span>
                  )}
                </td>

                {/* 6. Documento */}
                <td className="py-3 px-3">
                  <button
                    type="button"
                    onClick={() => alert(`Baixando anexo comprobatório: ${item.documentoNome}`)}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-emerald-50 text-slate-700 hover:text-[#006633] border border-slate-200 transition-colors text-[11px] font-medium max-w-[190px] truncate cursor-pointer group"
                  >
                    <Paperclip className="w-3 h-3 text-slate-400 group-hover:text-[#006633] shrink-0" />
                    <span className="truncate">{item.documentoNome}</span>
                  </button>
                </td>

                {/* 7. Horário Aula */}
                <td className="py-3 px-3 text-slate-600 text-[11px]">
                  <span className="line-clamp-2" title={item.horarioAula}>
                    {item.horarioAula}
                  </span>
                </td>

                {/* 8. Deferido */}
                <td className="py-3 px-3 text-center whitespace-nowrap">
                  {getDeferidoBadge(item.deferido)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {filteredItems.length === 0 && (
        <div className="p-8 text-center text-xs text-slate-500 bg-slate-50 rounded-xl">
          Nenhuma justificativa encontrada com os filtros informados.
        </div>
      )}

      {/* Rodapé Informativo sobre Prazos Legais */}
      <div className="pt-3 border-t border-slate-200 text-[11px] text-slate-500 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <span className="flex items-center gap-1.5">
          <AlertCircle className="w-3.5 h-3.5 text-[#006633]" />
          Prazo regimental para anexar atestado: até <strong>72 horas</strong> após o término do afastamento.
        </span>
        <a
          href="https://suap.ifpb.edu.br"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#006633] hover:underline font-semibold flex items-center gap-1"
        >
          <span>Resolução nº 45/2022 CONSUPER/IFPB</span>
          <ExternalLink className="w-3 h-3" />
        </a>
      </div>

      {/* Modal de Detalhes da Justificativa Selecionada */}
      <AnimatePresence>
        {selectedItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedItem(null)}
              className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity"
            />

            {/* Container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ type: 'spring', damping: 25, stiffness: 260 }}
              className="relative w-full max-w-xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden z-10 flex flex-col"
            >
              {/* Header */}
              <div className="p-5 border-b border-slate-200 bg-slate-50/80 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-emerald-100 text-[#006633] flex items-center justify-center font-bold">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-slate-900">
                      Detalhes do Requerimento de Abono
                    </h3>
                    <p className="text-xs text-slate-500 font-mono">
                      Protocolo: {selectedItem.id}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setSelectedItem(null)}
                  className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Corpo */}
              <div className="p-6 space-y-4 text-xs text-slate-700">
                <div className="grid grid-cols-2 gap-3 p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate-400 block">Aluno</span>
                    <span className="font-bold text-slate-900">{selectedItem.aluno}</span>
                    <span className="text-[10px] text-slate-500 block font-mono">Matrícula: {selectedItem.matricula}</span>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate-400 block">Resultado do Parecer</span>
                    <div className="mt-0.5">{getDeferidoBadge(selectedItem.deferido)}</div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                    <span className="text-[10px] uppercase font-bold text-slate-400 block">Data de Início</span>
                    <span className="font-mono font-bold text-slate-900">{selectedItem.dataInicio}</span>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                    <span className="text-[10px] uppercase font-bold text-slate-400 block">Data de Fim</span>
                    <span className="font-mono font-bold text-slate-900">{selectedItem.dataFim}</span>
                  </div>
                </div>

                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Horário / Aulas Afetadas</span>
                  <p className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 font-medium">
                    {selectedItem.horarioAula}
                  </p>
                </div>

                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Justificativa Apresentada</span>
                  <p className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 leading-relaxed">
                    {selectedItem.justificativa}
                  </p>
                </div>

                {selectedItem.parecer && (
                  <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-950">
                    <span className="text-[10px] uppercase font-bold text-emerald-800 block mb-1">Despacho / Parecer da CAEST:</span>
                    <p className="leading-relaxed">{selectedItem.parecer}</p>
                  </div>
                )}

                <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="flex items-center gap-2">
                    <Paperclip className="w-4 h-4 text-slate-500" />
                    <div>
                      <span className="font-bold text-slate-900 block truncate max-w-[220px]">
                        {selectedItem.documentoNome}
                      </span>
                      <span className="text-[10px] text-slate-400">Anexo Comprobatório Original</span>
                    </div>
                  </div>
                  <button
                    onClick={() => alert(`Baixando ${selectedItem.documentoNome}`)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#006633] text-white text-xs font-semibold hover:bg-emerald-800 transition-colors cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Baixar</span>
                  </button>
                </div>
              </div>

              {/* Rodapé */}
              <div className="p-4 border-t border-slate-200 bg-slate-50 flex items-center justify-end">
                <button
                  type="button"
                  onClick={() => setSelectedItem(null)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-700 hover:bg-slate-200 transition-colors cursor-pointer"
                >
                  Fechar Detalhes
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

