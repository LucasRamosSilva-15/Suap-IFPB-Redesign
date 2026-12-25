'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Briefcase,
  UserCheck,
  FileCheck2,
  PlusCircle,
  X,
} from 'lucide-react';

interface Estagio {
  id: string;
  concedente: string;
  cnpj: string;
  tipo: 'Obrigatório' | 'Não Obrigatório';
  cargaSemanal: number;
  totalHoras: number;
  horasCumpridas: number;
  dataInicio: string;
  dataFim: string;
  orientador: string;
  supervisor: string;
  status: 'Vigente' | 'Concluído' | 'Em Homologação';
  relatorioParcial: 'Entregue' | 'Pendente';
  relatorioFinal: 'Entregue' | 'Pendente' | 'Dispensado';
}

const MOCK_ESTAGIOS: Estagio[] = [
  {
    id: 'est-01',
    concedente: 'Dataprev - Empresa de Tecnologia e Informações da Previdência Social',
    cnpj: '42.422.253/0001-01',
    tipo: 'Não Obrigatório',
    cargaSemanal: 20,
    totalHoras: 400,
    horasCumpridas: 280,
    dataInicio: '01/03/2025',
    dataFim: '31/12/2025',
    orientador: 'Prof. Carlos Eduardo Menezes',
    supervisor: 'Ingrid Vasconcelos (Engenheira de Software Senior)',
    status: 'Vigente',
    relatorioParcial: 'Entregue',
    relatorioFinal: 'Pendente',
  },
  {
    id: 'est-02',
    concedente: 'Pólo de Inovação IFPB - Laboratório de Sistemas Embarcados',
    cnpj: '10.783.898/0001-75',
    tipo: 'Obrigatório',
    cargaSemanal: 20,
    totalHoras: 200,
    horasCumpridas: 200,
    dataInicio: '01/08/2024',
    dataFim: '20/12/2024',
    orientador: 'Prof. Roberto Firmino',
    supervisor: 'Marcelo Pimentel (Pesquisador Líder)',
    status: 'Concluído',
    relatorioParcial: 'Entregue',
    relatorioFinal: 'Entregue',
  },
];

interface EstagiosAfinsViewProps {
  activeTab?: 'estagios' | 'jovem-aprendiz';
  onTabChange?: (tab: 'estagios' | 'jovem-aprendiz') => void;
}

export function EstagiosAfinsView({
  activeTab = 'estagios',
  onTabChange,
}: EstagiosAfinsViewProps) {
  const [internalTab, setInternalTab] = useState<'estagios' | 'jovem-aprendiz'>(activeTab);
  const [prevActiveTab, setPrevActiveTab] = useState(activeTab);
  const [estagios, setEstagios] = useState<Estagio[]>(MOCK_ESTAGIOS);
  const [selectedEstagio, setSelectedEstagio] = useState<Estagio | null>(null);
  const [isNovoModalOpen, setIsNovoModalOpen] = useState(false);
  const [novoEstagio, setNovoEstagio] = useState({
    concedente: '',
    cnpj: '',
    tipo: 'Não Obrigatório' as 'Obrigatório' | 'Não Obrigatório',
    cargaSemanal: 20,
    dataInicio: '',
    dataFim: '',
    supervisor: '',
  });

  if (activeTab !== prevActiveTab) {
    setPrevActiveTab(activeTab);
    setInternalTab(activeTab);
  }

  const tab = onTabChange ? activeTab : internalTab;

  const handleTabSelect = (nextTab: 'estagios' | 'jovem-aprendiz') => {
    setInternalTab(nextTab);
    onTabChange?.(nextTab);
  };

  useEffect(() => {
    if (!isNovoModalOpen && !selectedEstagio) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (isNovoModalOpen) {
          setIsNovoModalOpen(false);
        } else if (selectedEstagio) {
          setSelectedEstagio(null);
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isNovoModalOpen, selectedEstagio]);

  const handleCadastrarEstagio = (e: React.FormEvent) => {
    e.preventDefault();
    if (!novoEstagio.concedente) return;

    const novo: Estagio = {
      id: `est-${Date.now()}`,
      concedente: novoEstagio.concedente,
      cnpj: novoEstagio.cnpj || '00.000.000/0001-00',
      tipo: novoEstagio.tipo,
      cargaSemanal: Number(novoEstagio.cargaSemanal),
      totalHoras: 300,
      horasCumpridas: 0,
      dataInicio: novoEstagio.dataInicio || '01/01/2026',
      dataFim: novoEstagio.dataFim || '31/12/2026',
      orientador: 'Coordenação de Estágio - COMERE',
      supervisor: novoEstagio.supervisor || 'Responsável Técnico',
      status: 'Em Homologação',
      relatorioParcial: 'Pendente',
      relatorioFinal: 'Pendente',
    };

    setEstagios([novo, ...estagios]);
    setIsNovoModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="skeuo-card p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5 flex-wrap">
            <h1 className="text-lg sm:text-xl font-extrabold text-[var(--ink-primary)] skeuo-letterpress-light tracking-tight">
              {tab === 'estagios' ? 'Estágios Curriculares' : 'Jovem Aprendiz'}
            </h1>
            <span className="skeuo-bevel-pill text-[var(--emerald-deep)] text-[10.5px]">
              COMERE / IFPB
            </span>
          </div>
          <p className="text-xs text-[var(--ink-secondary)] mt-1">
            Gestão de Termos de Compromisso de Estágio (TCE), seguros e programas de aprendizagem profissional
          </p>
        </div>

        <div role="tablist" className="skeuo-segmented-track self-start lg:self-auto">
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'estagios'}
            onClick={() => handleTabSelect('estagios')}
            className={`skeuo-segmented-tab ${tab === 'estagios' ? 'is-active-emerald' : ''}`}
          >
            <Briefcase className="w-3.5 h-3.5" />
            <span>Estágios ({estagios.length})</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={tab === 'jovem-aprendiz'}
            onClick={() => handleTabSelect('jovem-aprendiz')}
            className={`skeuo-segmented-tab ${tab === 'jovem-aprendiz' ? 'is-active-emerald' : ''}`}
          >
            <UserCheck className="w-3.5 h-3.5" />
            <span>Jovem Aprendiz</span>
          </button>
        </div>
      </div>

      {tab === 'estagios' ? (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
            <div className="skeuo-card-inset is-mint is-static px-4 py-2.5 text-xs text-[var(--emerald-deep)]">
              <span className="font-bold">Horas de Estágio Homologadas: </span>
              <span className="font-mono font-extrabold text-sm tabular-nums">480h</span>
            </div>

            <button
              type="button"
              onClick={() => setIsNovoModalOpen(true)}
              className="skeuo-btn-emerald is-sm self-start sm:self-auto"
            >
              <PlusCircle className="w-3.5 h-3.5" />
              <span>Novo Termo de Compromisso (TCE)</span>
            </button>
          </div>

          <div className="space-y-4">
            {estagios.map((est) => (
              <motion.div
                key={est.id}
                whileHover={{ y: -2 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="skeuo-card p-5 sm:p-6 space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-sm sm:text-base font-bold text-[var(--ink-primary)] skeuo-letterpress-light">
                          {est.concedente}
                        </span>
                        <span className="skeuo-bevel-pill text-[10.5px]">
                          {est.tipo}
                        </span>
                        <span
                          className={`skeuo-badge-semantic text-[10.5px] ${
                            est.status === 'Vigente'
                              ? ''
                              : est.status === 'Concluído'
                              ? 'is-info'
                              : 'is-warning'
                          }`}
                        >
                          {est.status}
                        </span>
                      </div>
                      <span className="text-xs text-[var(--ink-muted)] font-mono tabular-nums block">
                        CNPJ: {est.cnpj}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedEstagio(est)}
                      className="skeuo-btn-chrome is-sm self-start sm:self-auto shrink-0"
                    >
                      Ver Detalhes do TCE
                    </button>
                  </div>

                  <hr className="skeuo-divider-etched" />

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
                    <div>
                      <span className="text-[var(--ink-muted)] font-semibold block">Vigência</span>
                      <span className="font-bold text-[var(--ink-primary)] mt-0.5 block tabular-nums">
                        {est.dataInicio} até {est.dataFim}
                      </span>
                    </div>
                    <div>
                      <span className="text-[var(--ink-muted)] font-semibold block">Carga Horária</span>
                      <span className="font-bold text-[var(--ink-primary)] mt-0.5 block tabular-nums">
                        {est.cargaSemanal}h / semana ({est.horasCumpridas}h cumpridas)
                      </span>
                    </div>
                    <div>
                      <span className="text-[var(--ink-muted)] font-semibold block">Professor Orientador</span>
                      <span className="font-bold text-[var(--ink-primary)] mt-0.5 block">
                        {est.orientador}
                      </span>
                    </div>
                    <div>
                      <span className="text-[var(--ink-muted)] font-semibold block">Relatório Final</span>
                      <span
                        className={`font-bold mt-0.5 block ${
                          est.relatorioFinal === 'Entregue'
                            ? 'text-[var(--emerald-primary)]'
                            : 'text-[var(--cal-letivo-text)]'
                        }`}
                      >
                        {est.relatorioFinal}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-1.5 pt-1">
                    <div className="flex justify-between text-[11px] font-semibold text-[var(--ink-secondary)] tabular-nums">
                      <span>
                        Cumprimento de Carga: {est.horasCumpridas}h de {est.totalHoras}h
                      </span>
                      <span>{Math.round((est.horasCumpridas / est.totalHoras) * 100)}%</span>
                    </div>
                    <div className="skeuo-progress-track">
                      <div
                        className="skeuo-progress-fill"
                        style={{ width: `${(est.horasCumpridas / est.totalHoras) * 100}%` }}
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      ) : (
        <div className="skeuo-card p-6 sm:p-8 space-y-6">
          <div className="skeuo-card-inset is-mint is-static p-5 flex items-start gap-4">
            <div className="skeuo-icon-chip is-lg is-emerald">
              <UserCheck className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <h3 className="text-sm font-bold text-[var(--ink-primary)] skeuo-letterpress-light">
                Programa Jovem Aprendiz (Lei 10.097/2000)
              </h3>
              <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
                O programa de aprendizagem profissional proporciona formação técnico-profissional metódica compatível com o desenvolvimento físico, moral e psicológico do jovem estudante do IFPB.
              </p>
            </div>
          </div>

          <div className="skeuo-well p-6 text-center space-y-3">
            <div className="skeuo-icon-chip is-lg is-mint mx-auto">
              <FileCheck2 className="w-5 h-5" />
            </div>
            <h4 className="text-sm font-bold text-[var(--ink-primary)] skeuo-letterpress-light">
              Nenhum Contrato de Jovem Aprendiz Vinculado Atualmente
            </h4>
            <p className="text-xs text-[var(--ink-secondary)] max-w-md mx-auto leading-relaxed">
              Caso você tenha sido selecionado por uma empresa parceira como Jovem Aprendiz, apresente a minuta de contrato à Diretoria de Ensino ou Coordenação de Estágio para homologação no SUAP.
            </p>
            <div className="pt-1">
              <button
                type="button"
                onClick={() => alert('Consultando editais de aprendizagem abertos no IFPB.')}
                className="skeuo-btn-chrome is-sm"
              >
                Consultar Editais de Aprendizagem Abertos
              </button>
            </div>
          </div>
        </div>
      )}

      <AnimatePresence>
        {selectedEstagio && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedEstagio(null)}
              className="fixed inset-0 skeuo-backdrop"
            />

            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={`Detalhes do TCE: ${selectedEstagio.concedente}`}
              initial={{ scale: 0.95, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 15 }}
              className="relative z-10 skeuo-floating-panel is-modal p-6 sm:p-7 max-w-lg w-full max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-start justify-between gap-3 pb-4">
                <div>
                  <span className="skeuo-bevel-pill text-[var(--emerald-deep)] text-[10.5px]">
                    {selectedEstagio.tipo}
                  </span>
                  <h3 className="text-base font-bold text-[var(--ink-primary)] skeuo-letterpress-light mt-2">
                    {selectedEstagio.concedente}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedEstagio(null)}
                  aria-label="Fechar"
                  className="skeuo-icon-btn is-sm shrink-0"
                >
                  <X className="w-4 h-4 text-[var(--ink-secondary)]" />
                </button>
              </div>

              <hr className="skeuo-divider-etched mb-4" />

              <div className="skeuo-well p-4 space-y-2 text-xs">
                <div className="flex justify-between gap-3">
                  <span className="text-[var(--ink-secondary)] font-semibold">CNPJ Concedente:</span>
                  <span className="font-mono font-bold text-[var(--ink-primary)] tabular-nums">
                    {selectedEstagio.cnpj}
                  </span>
                </div>
                <div className="flex justify-between gap-3">
                  <span className="text-[var(--ink-secondary)] font-semibold">Supervisor Técnico:</span>
                  <span className="font-semibold text-[var(--ink-primary)] text-right">
                    {selectedEstagio.supervisor}
                  </span>
                </div>
                <div className="flex justify-between gap-3">
                  <span className="text-[var(--ink-secondary)] font-semibold">Orientador IFPB:</span>
                  <span className="font-semibold text-[var(--emerald-primary)] text-right">
                    {selectedEstagio.orientador}
                  </span>
                </div>
                <div className="flex justify-between gap-3">
                  <span className="text-[var(--ink-secondary)] font-semibold">Relatório Parcial / Final:</span>
                  <span className="font-semibold text-[var(--ink-primary)]">
                    {selectedEstagio.relatorioParcial} / {selectedEstagio.relatorioFinal}
                  </span>
                </div>
              </div>

              <hr className="skeuo-divider-etched my-5" />

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => setSelectedEstagio(null)}
                  className="skeuo-btn-chrome is-sm"
                >
                  Fechar
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isNovoModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsNovoModalOpen(false)}
              className="fixed inset-0 skeuo-backdrop"
            />

            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Cadastrar Termo de Compromisso de Estágio"
              initial={{ scale: 0.95, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 15 }}
              className="relative z-10 skeuo-floating-panel is-modal p-6 sm:p-7 max-w-lg w-full max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between pb-4">
                <h3 className="text-base font-bold text-[var(--ink-primary)] skeuo-letterpress-light">
                  Cadastrar Termo de Compromisso de Estágio (TCE)
                </h3>
                <button
                  type="button"
                  onClick={() => setIsNovoModalOpen(false)}
                  aria-label="Fechar"
                  className="skeuo-icon-btn is-sm shrink-0"
                >
                  <X className="w-4 h-4 text-[var(--ink-secondary)]" />
                </button>
              </div>

              <hr className="skeuo-divider-etched mb-4" />

              <form onSubmit={handleCadastrarEstagio} className="space-y-4 text-xs">
                <div>
                  <label className="block text-[11px] font-bold text-[var(--ink-secondary)] uppercase tracking-[0.06em] mb-1.5">
                    Empresa Concedente (Razão Social)
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Ex: Stefanini IT Solutions / DATAPREV"
                    value={novoEstagio.concedente}
                    onChange={(e) =>
                      setNovoEstagio({ ...novoEstagio, concedente: e.target.value })
                    }
                    className="skeuo-input"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-[var(--ink-secondary)] uppercase tracking-[0.06em] mb-1.5">
                      CNPJ
                    </label>
                    <input
                      type="text"
                      placeholder="00.000.000/0001-00"
                      value={novoEstagio.cnpj}
                      onChange={(e) =>
                        setNovoEstagio({ ...novoEstagio, cnpj: e.target.value })
                      }
                      className="skeuo-input font-mono tabular-nums"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-[var(--ink-secondary)] uppercase tracking-[0.06em] mb-1.5">
                      Tipo de Estágio
                    </label>
                    <select
                      value={novoEstagio.tipo}
                      onChange={(e) =>
                        setNovoEstagio({
                          ...novoEstagio,
                          tipo: e.target.value as 'Obrigatório' | 'Não Obrigatório',
                        })
                      }
                      className="skeuo-select"
                    >
                      <option value="Não Obrigatório">Não Obrigatório</option>
                      <option value="Obrigatório">Obrigatório</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-[var(--ink-secondary)] uppercase tracking-[0.06em] mb-1.5">
                      Data Início
                    </label>
                    <input
                      type="date"
                      value={novoEstagio.dataInicio}
                      onChange={(e) =>
                        setNovoEstagio({ ...novoEstagio, dataInicio: e.target.value })
                      }
                      className="skeuo-input tabular-nums"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-[var(--ink-secondary)] uppercase tracking-[0.06em] mb-1.5">
                      Data Previsão Término
                    </label>
                    <input
                      type="date"
                      value={novoEstagio.dataFim}
                      onChange={(e) =>
                        setNovoEstagio({ ...novoEstagio, dataFim: e.target.value })
                      }
                      className="skeuo-input tabular-nums"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-[var(--ink-secondary)] uppercase tracking-[0.06em] mb-1.5">
                    Supervisor na Empresa (Nome e Cargo)
                  </label>
                  <input
                    type="text"
                    placeholder="Ex: Fulano da Silva - Coordenador de TI"
                    value={novoEstagio.supervisor}
                    onChange={(e) =>
                      setNovoEstagio({ ...novoEstagio, supervisor: e.target.value })
                    }
                    className="skeuo-input"
                  />
                </div>

                <hr className="skeuo-divider-etched" />

                <div className="flex justify-end gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => setIsNovoModalOpen(false)}
                    className="skeuo-btn-ghost"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="skeuo-btn-emerald"
                  >
                    Submeter TCE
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
