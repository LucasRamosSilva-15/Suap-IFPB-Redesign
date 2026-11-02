'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Briefcase,
  UserCheck,
  Building2,
  Clock,
  Calendar,
  FileCheck2,
  PlusCircle,
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  ChevronRight,
  FileText,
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
}

export function EstagiosAfinsView({ activeTab = 'estagios' }: EstagiosAfinsViewProps) {
  const [tab, setTab] = useState<'estagios' | 'jovem-aprendiz'>(activeTab);
  const [estagios, setEstagios] = useState<Estagio[]>(MOCK_ESTAGIOS);
  const [selectedEstagio, setSelectedEstagio] = useState<Estagio | null>(null);
  const [isNovoModalOpen, setIsNovoModalOpen] = useState(false);
  const [novoEstagio, setNovoEstagio] = useState({
    concedente: '',
    cnpj: '',
    tipo: 'Não Obrigatório',
    cargaSemanal: 20,
    dataInicio: '',
    dataFim: '',
    supervisor: '',
  });

  const handleCadastrarEstagio = (e: React.FormEvent) => {
    e.preventDefault();
    if (!novoEstagio.concedente) return;

    const novo: Estagio = {
      id: `est-${Date.now()}`,
      concedente: novoEstagio.concedente,
      cnpj: novoEstagio.cnpj || '00.000.000/0001-00',
      tipo: novoEstagio.tipo as any,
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
      {/* Header do Módulo */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-xl md:text-2xl font-black text-slate-800 tracking-tight">
              {tab === 'estagios' ? 'Estágios Curriculares' : 'Jovem Aprendiz'}
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-[#006633] border border-emerald-200">
              COMERE / IFPB
            </span>
          </div>
          <p className="text-xs md:text-sm text-slate-500 mt-1">
            Gestão de Termos de Compromisso de Estágio (TCE), seguros e programas de aprendizagem profissional
          </p>
        </div>

        {/* Tab Switcher com Z-index Seguro */}
        <div className="flex items-center gap-1.5 p-1 bg-slate-100/90 rounded-xl w-fit border border-slate-200/60">
          <button
            type="button"
            onClick={() => setTab('estagios')}
            className={`relative px-4 py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
              tab === 'estagios' ? 'text-white' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {tab === 'estagios' && (
              <motion.div
                layoutId="activeTabEstagios"
                className="absolute inset-0 bg-[#006633] rounded-lg z-0 shadow-xs"
                transition={{ type: 'spring', stiffness: 500, damping: 35 }}
              />
            )}
            <span className="relative z-10 flex items-center gap-1.5">
              <Briefcase className="w-3.5 h-3.5" />
              Estágios ({estagios.length})
            </span>
          </button>

          <button
            type="button"
            onClick={() => setTab('jovem-aprendiz')}
            className={`relative px-4 py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
              tab === 'jovem-aprendiz' ? 'text-white' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {tab === 'jovem-aprendiz' && (
              <motion.div
                layoutId="activeTabEstagios"
                className="absolute inset-0 bg-[#006633] rounded-lg z-0 shadow-xs"
                transition={{ type: 'spring', stiffness: 500, damping: 35 }}
              />
            )}
            <span className="relative z-10 flex items-center gap-1.5">
              <UserCheck className="w-3.5 h-3.5" />
              Jovem Aprendiz
            </span>
          </button>
        </div>
      </div>

      {tab === 'estagios' ? (
        <div className="space-y-6">
          {/* Ações e Estatísticas */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800">
                <span className="font-bold">Horas de Estágio Homologadas: </span>
                <span className="font-mono font-black text-sm">480h</span>
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="button"
              onClick={() => setIsNovoModalOpen(true)}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#006633] hover:bg-[#084d29] text-white rounded-xl text-xs font-bold shadow-xs transition-colors cursor-pointer"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Novo Termo de Compromisso (TCE)</span>
            </motion.button>
          </div>

          {/* Cards de Estágios */}
          <div className="space-y-4">
            {estagios.map((est) => (
              <motion.div
                key={est.id}
                whileHover={{ y: -2 }}
                transition={{ duration: 0.2 }}
                className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200/80 shadow-xs hover:border-emerald-300 transition-all space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-base font-bold text-slate-900">
                        {est.concedente}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-slate-100 text-slate-700 border border-slate-200">
                        {est.tipo}
                      </span>
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                          est.status === 'Vigente'
                            ? 'bg-emerald-100 text-[#006633] border border-emerald-300'
                            : est.status === 'Concluído'
                            ? 'bg-blue-100 text-blue-700 border border-blue-300'
                            : 'bg-amber-100 text-amber-800 border border-amber-300'
                        }`}
                      >
                        {est.status}
                      </span>
                    </div>
                    <span className="text-xs text-slate-400 font-mono">
                      CNPJ: {est.cnpj}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedEstagio(est)}
                    className="self-start sm:self-auto px-3.5 py-1.5 rounded-xl border border-slate-200 hover:border-[#006633] text-xs font-bold text-[#006633] hover:bg-emerald-50 transition-colors"
                  >
                    Ver Detalhes do TCE
                  </button>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
                  <div>
                    <span className="text-slate-400 font-semibold block">Vigência</span>
                    <span className="font-bold text-slate-800 mt-0.5 block">
                      {est.dataInicio} até {est.dataFim}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-400 font-semibold block">Carga Horária</span>
                    <span className="font-bold text-slate-800 mt-0.5 block">
                      {est.cargaSemanal}h / semana ({est.horasCumpridas}h cumpridas)
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-400 font-semibold block">Professor Orientador</span>
                    <span className="font-bold text-slate-800 mt-0.5 block">
                      {est.orientador}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-400 font-semibold block">Relatório Final</span>
                    <span
                      className={`font-bold mt-0.5 block ${
                        est.relatorioFinal === 'Entregue'
                          ? 'text-emerald-700'
                          : 'text-amber-600'
                      }`}
                    >
                      {est.relatorioFinal}
                    </span>
                  </div>
                </div>

                {/* Barra de Progresso de Horas */}
                <div className="space-y-1.5 pt-1">
                  <div className="flex justify-between text-[11px] font-semibold text-slate-500">
                    <span>Cumprimento de Carga: {est.horasCumpridas}h de {est.totalHoras}h</span>
                    <span>{Math.round((est.horasCumpridas / est.totalHoras) * 100)}%</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className="h-full bg-[#006633] rounded-full transition-all duration-500"
                      style={{ width: `${(est.horasCumpridas / est.totalHoras) * 100}%` }}
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      ) : (
        /* Aba Jovem Aprendiz */
        <div className="bg-white rounded-2xl p-8 border border-slate-200/80 shadow-xs space-y-6">
          <div className="flex items-start gap-4 p-5 rounded-2xl bg-slate-50 border border-slate-200">
            <div className="w-10 h-10 rounded-xl bg-[#006633] text-white flex items-center justify-center shrink-0">
              <UserCheck className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <h3 className="text-sm font-bold text-slate-900">
                Programa Jovem Aprendiz (Lei 10.097/2000)
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                O programa de aprendizagem profissional proporciona formação técnico-profissional metódica compatível com o desenvolvimento físico, moral e psicológico do jovem estudante do IFPB.
              </p>
            </div>
          </div>

          <div className="p-6 rounded-2xl border border-dashed border-slate-200 text-center space-y-2">
            <div className="w-12 h-12 rounded-full bg-emerald-50 text-[#006633] mx-auto flex items-center justify-center">
              <FileCheck2 className="w-6 h-6" />
            </div>
            <h4 className="text-sm font-bold text-slate-800">
              Nenhum Contrato de Jovem Aprendiz Vinculado Atualmente
            </h4>
            <p className="text-xs text-slate-500 max-w-md mx-auto">
              Caso você tenha sido selecionado por uma empresa parceira como Jovem Aprendiz, apresente a minuta de contrato à Diretoria de Ensino ou Coordenação de Estágio para homologação no SUAP.
            </p>
            <div className="pt-2">
              <button
                type="button"
                className="px-4 py-2 rounded-xl text-xs font-bold text-[#006633] bg-emerald-50 hover:bg-emerald-100 transition-colors"
              >
                Consultar Editais de Aprendizagem Abertos
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal Novo Termo */}
      <AnimatePresence>
        {isNovoModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 15 }}
              className="bg-white rounded-3xl p-6 sm:p-7 max-w-lg w-full border border-slate-200 shadow-2xl relative"
            >
              <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-4">
                <h3 className="text-base font-bold text-slate-900">
                  Cadastrar Termo de Compromisso de Estágio (TCE)
                </h3>
                <button
                  type="button"
                  onClick={() => setIsNovoModalOpen(false)}
                  className="p-1 rounded-full text-slate-400 hover:text-slate-700"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleCadastrarEstagio} className="space-y-4 text-xs">
                <div>
                  <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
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
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#006633]/30 focus:border-[#006633]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                      CNPJ
                    </label>
                    <input
                      type="text"
                      placeholder="00.000.000/0001-00"
                      value={novoEstagio.cnpj}
                      onChange={(e) =>
                        setNovoEstagio({ ...novoEstagio, cnpj: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#006633]/30 focus:border-[#006633]"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                      Tipo de Estágio
                    </label>
                    <select
                      value={novoEstagio.tipo}
                      onChange={(e) =>
                        setNovoEstagio({ ...novoEstagio, tipo: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-slate-800 bg-white focus:outline-none focus:ring-2 focus:ring-[#006633]/30 focus:border-[#006633]"
                    >
                      <option value="Não Obrigatório">Não Obrigatório</option>
                      <option value="Obrigatório">Obrigatório</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                      Data Início
                    </label>
                    <input
                      type="date"
                      value={novoEstagio.dataInicio}
                      onChange={(e) =>
                        setNovoEstagio({ ...novoEstagio, dataInicio: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#006633]/30 focus:border-[#006633]"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                      Data Previsão Término
                    </label>
                    <input
                      type="date"
                      value={novoEstagio.dataFim}
                      onChange={(e) =>
                        setNovoEstagio({ ...novoEstagio, dataFim: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#006633]/30 focus:border-[#006633]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Supervisor na Empresa (Nome e Cargo)
                  </label>
                  <input
                    type="text"
                    placeholder="Ex: Fulano da Silva - Coordenador de TI"
                    value={novoEstagio.supervisor}
                    onChange={(e) =>
                      setNovoEstagio({ ...novoEstagio, supervisor: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#006633]/30 focus:border-[#006633]"
                  />
                </div>

                <div className="flex justify-end gap-2 pt-4 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => setIsNovoModalOpen(false)}
                    className="px-4 py-2 rounded-xl font-bold text-slate-600 hover:bg-slate-100"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-xl font-bold bg-[#006633] hover:bg-[#084d29] text-white shadow-xs"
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

