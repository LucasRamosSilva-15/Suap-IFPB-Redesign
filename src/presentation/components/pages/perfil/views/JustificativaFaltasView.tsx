'use client';

import React, { useState, useEffect } from 'react';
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
  AlertCircle,
  Paperclip,
  X,
  ExternalLink,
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

  useEffect(() => {
    if (!selectedItem) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedItem(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedItem]);

  const [justificativas] = useState<JustificativaItem[]>([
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
      parecer:
        'Atestado emitido por profissional habilitado em conformidade com o Art. 14 da Resolução nº 45/2022. Falta devidamente abonada.',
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
      parecer:
        'A justificativa apresentada não encontra respaldo nas hipóteses taxativas de abono previstas no Regulamento Acadêmico do IFPB.',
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
          <span className="skeuo-badge-semantic text-[10.5px]">
            <CheckCircle2 className="w-3 h-3" />
            Sim
          </span>
        );
      case 'Em Análise':
        return (
          <span className="skeuo-badge-semantic is-warning text-[10.5px]">
            <Clock className="w-3 h-3" />
            Em Análise
          </span>
        );
      case 'Não':
        return (
          <span className="skeuo-badge-semantic is-alert text-[10.5px]">
            <XCircle className="w-3 h-3" />
            Não
          </span>
        );
    }
  };

  return (
    <div className="skeuo-card p-5 sm:p-7 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="text-base sm:text-lg font-bold text-[var(--ink-primary)] skeuo-letterpress-light">
              Justificativa de Faltas
            </h3>
            <span className="skeuo-bevel-pill text-[var(--emerald-deep)] text-[10.5px] tabular-nums">
              17 Registros
            </span>
          </div>
          <p className="text-xs text-[var(--ink-secondary)] mt-0.5">
            Protocolo e acompanhamento de abono de faltas regulamentado pela Coordenação de Apoio ao Estudante (CAEST)
          </p>
        </div>

        <button
          onClick={onSolicitarNovo}
          type="button"
          className="skeuo-btn-emerald is-sm self-start sm:self-auto"
        >
          <PlusCircle className="w-3.5 h-3.5" />
          <span>Solicitar Justificativa de Falta</span>
        </button>
      </div>

      <hr className="skeuo-divider-etched" />

      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 text-xs">
        <div className="relative flex-1 max-w-md">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Buscar por motivo, data, disciplina ou arquivo..."
            className="skeuo-input peer pl-9 pr-3"
          />
          <Search className="w-3.5 h-3.5 text-[var(--ink-muted)] peer-focus:text-[var(--emerald-primary)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none transition-colors motion-reduce:transition-none" />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto [scrollbar-width:none] py-0.5">
          <span className="text-[var(--ink-muted)] text-[11px] font-semibold mr-1 shrink-0">
            Status:
          </span>
          {(['todos', 'Sim', 'Em Análise', 'Não'] as const).map((st) => {
            const isActive = statusFilter === st;
            return (
              <button
                key={st}
                type="button"
                aria-pressed={isActive}
                onClick={() => setStatusFilter(st)}
                className={`skeuo-filter-pill shrink-0 ${isActive ? 'is-active' : ''}`}
              >
                {st === 'todos'
                  ? 'Todos (17)'
                  : st === 'Sim'
                  ? 'Deferidos'
                  : st === 'Em Análise'
                  ? 'Em Análise'
                  : 'Indeferidos'}
              </button>
            );
          })}
        </div>
      </div>

      <div className="skeuo-table-wrap">
        <table className="skeuo-table min-w-[920px]">
          <thead>
            <tr>
              <th className="text-center w-24">Ações</th>
              <th className="min-w-[150px]">Aluno</th>
              <th className="text-center w-24">Data Início</th>
              <th className="text-center w-24">Data Fim</th>
              <th className="min-w-[260px]">Justificativa</th>
              <th className="min-w-[180px]">Documento</th>
              <th className="min-w-[180px]">Horário Aula</th>
              <th className="text-center w-28">Deferido</th>
            </tr>
          </thead>
          <tbody>
            {filteredItems.map((item) => (
              <tr key={item.id}>
                <td className="text-center">
                  <div className="flex items-center justify-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setSelectedItem(item)}
                      className="skeuo-icon-btn is-sm"
                      title="Visualizar detalhes do abono"
                      aria-label={`Visualizar detalhes ${item.id}`}
                    >
                      <Eye className="w-3.5 h-3.5 text-[var(--emerald-primary)]" />
                    </button>
                    <button
                      type="button"
                      onClick={() => alert(`Imprimindo comprovante do protocolo ${item.id}`)}
                      className="skeuo-icon-btn is-sm"
                      title="Imprimir comprovante"
                      aria-label={`Imprimir comprovante ${item.id}`}
                    >
                      <Printer className="w-3.5 h-3.5 text-[var(--ink-secondary)]" />
                    </button>
                  </div>
                </td>

                <td className="font-semibold text-[var(--ink-primary)]">
                  <div>{item.aluno}</div>
                  <div className="text-[10.5px] text-[var(--ink-muted)] font-mono font-normal tabular-nums">
                    {item.matricula}
                  </div>
                </td>

                <td className="text-center font-mono font-semibold text-[var(--ink-primary)] whitespace-nowrap tabular-nums">
                  {item.dataInicio}
                </td>

                <td className="text-center font-mono font-semibold text-[var(--ink-primary)] whitespace-nowrap tabular-nums">
                  {item.dataFim}
                </td>

                <td className="text-[var(--ink-primary)] font-medium leading-relaxed">
                  <p className="line-clamp-2" title={item.justificativa}>
                    {item.justificativa}
                  </p>
                  {item.cid && (
                    <span className="text-[10.5px] text-[var(--ink-muted)] font-mono mt-0.5 block">
                      CID: {item.cid}
                    </span>
                  )}
                </td>

                <td>
                  <button
                    type="button"
                    onClick={() => alert(`Baixando anexo comprobatório: ${item.documentoNome}`)}
                    className="skeuo-btn-chrome is-sm max-w-[190px]"
                  >
                    <Paperclip className="w-3 h-3 text-[var(--emerald-primary)] shrink-0" />
                    <span className="truncate">{item.documentoNome}</span>
                  </button>
                </td>

                <td className="text-[var(--ink-secondary)] text-[11px]">
                  <span className="line-clamp-2" title={item.horarioAula}>
                    {item.horarioAula}
                  </span>
                </td>

                <td className="text-center whitespace-nowrap">
                  {getDeferidoBadge(item.deferido)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {filteredItems.length === 0 && (
        <div className="skeuo-well p-8 text-center text-xs text-[var(--ink-muted)]">
          Nenhuma justificativa encontrada com os filtros informados.
        </div>
      )}

      <div>
        <hr className="skeuo-divider-etched mb-3" />
        <div className="text-[11px] text-[var(--ink-secondary)] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <span className="flex items-center gap-1.5">
            <AlertCircle className="w-3.5 h-3.5 text-[var(--emerald-primary)] shrink-0" />
            <span>
              Prazo regimental para anexar atestado: até <strong>72 horas</strong> após o término do afastamento.
            </span>
          </span>
          <a
            href="https://suap.ifpb.edu.br"
            target="_blank"
            rel="noopener noreferrer"
            className="skeuo-aux-btn text-[var(--emerald-primary)] hover:underline font-semibold inline-flex items-center gap-1 px-1"
          >
            <span>Resolução nº 45/2022 CONSUPER/IFPB</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>

      <AnimatePresence>
        {selectedItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedItem(null)}
              className="fixed inset-0 skeuo-backdrop"
            />

            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={`Detalhes do Requerimento ${selectedItem.id}`}
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ type: 'spring', damping: 25, stiffness: 260 }}
              className="relative w-full max-w-xl skeuo-floating-panel is-modal overflow-hidden z-10 flex flex-col max-h-[90vh] overflow-y-auto"
            >
              <div className="p-5 skeuo-drawer-header flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="skeuo-icon-chip is-lg is-mint">
                    <FileText className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[var(--ink-primary)] skeuo-letterpress-light">
                      Detalhes do Requerimento de Abono
                    </h3>
                    <p className="text-xs text-[var(--ink-secondary)] font-mono tabular-nums">
                      Protocolo: {selectedItem.id}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedItem(null)}
                  aria-label="Fechar detalhes"
                  className="skeuo-icon-btn is-sm shrink-0"
                >
                  <X className="w-4 h-4 text-[var(--ink-secondary)]" />
                </button>
              </div>

              <hr className="skeuo-divider-etched" />

              <div className="p-6 space-y-4 text-xs text-[var(--ink-secondary)]">
                <div className="grid grid-cols-2 gap-3 p-3.5 skeuo-well">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-[var(--ink-muted)] block">
                      Aluno
                    </span>
                    <span className="font-bold text-[var(--ink-primary)]">{selectedItem.aluno}</span>
                    <span className="text-[10.5px] text-[var(--ink-secondary)] block font-mono tabular-nums">
                      Matrícula: {selectedItem.matricula}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-[var(--ink-muted)] block">
                      Resultado do Parecer
                    </span>
                    <div className="mt-1">{getDeferidoBadge(selectedItem.deferido)}</div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 skeuo-card-inset is-static">
                    <span className="text-[10px] uppercase font-bold text-[var(--ink-muted)] block">
                      Data de Início
                    </span>
                    <span className="font-mono font-bold text-[var(--ink-primary)] tabular-nums">
                      {selectedItem.dataInicio}
                    </span>
                  </div>
                  <div className="p-3 skeuo-card-inset is-static">
                    <span className="text-[10px] uppercase font-bold text-[var(--ink-muted)] block">
                      Data de Fim
                    </span>
                    <span className="font-mono font-bold text-[var(--ink-primary)] tabular-nums">
                      {selectedItem.dataFim}
                    </span>
                  </div>
                </div>

                <div>
                  <span className="text-[10px] uppercase font-bold text-[var(--ink-muted)] block mb-1">
                    Horário / Aulas Afetadas
                  </span>
                  <p className="p-3 skeuo-well text-[var(--ink-primary)] font-medium">
                    {selectedItem.horarioAula}
                  </p>
                </div>

                <div>
                  <span className="text-[10px] uppercase font-bold text-[var(--ink-muted)] block mb-1">
                    Justificativa Apresentada
                  </span>
                  <p className="p-3 skeuo-well text-[var(--ink-primary)] leading-relaxed">
                    {selectedItem.justificativa}
                  </p>
                </div>

                {selectedItem.parecer && (
                  <div className="skeuo-alert-banner is-success flex-col gap-1">
                    <span className="text-[10px] uppercase font-bold block">
                      Despacho / Parecer da CAEST:
                    </span>
                    <p className="leading-relaxed">{selectedItem.parecer}</p>
                  </div>
                )}

                <div className="flex items-center justify-between gap-2 p-3 skeuo-card-inset is-static">
                  <div className="flex items-center gap-2 min-w-0">
                    <Paperclip className="w-4 h-4 text-[var(--ink-secondary)] shrink-0" />
                    <div className="min-w-0">
                      <span className="font-bold text-[var(--ink-primary)] block truncate max-w-[220px]">
                        {selectedItem.documentoNome}
                      </span>
                      <span className="text-[10.5px] text-[var(--ink-muted)]">
                        Anexo Comprobatório Original
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => alert(`Baixando ${selectedItem.documentoNome}`)}
                    className="skeuo-btn-emerald is-sm shrink-0"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Baixar</span>
                  </button>
                </div>
              </div>

              <hr className="skeuo-divider-etched" />

              <div className="p-4 skeuo-drawer-footer flex items-center justify-end">
                <button
                  type="button"
                  onClick={() => setSelectedItem(null)}
                  className="skeuo-btn-chrome is-sm"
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
