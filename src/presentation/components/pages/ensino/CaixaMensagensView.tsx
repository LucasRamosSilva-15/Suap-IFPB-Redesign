'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Mail,
  Search,
  Filter,
  Send,
  CheckCircle2,
  Inbox,
  AlertCircle,
  Clock,
  User,
  BookOpen,
  ArrowRight,
  X,
  FileText,
  Paperclip,
} from 'lucide-react';

interface MensagemItem {
  id: string;
  remetente: string;
  cargo: string;
  disciplina?: string;
  assunto: string;
  resumo: string;
  conteudo: string;
  data: string;
  lida: boolean;
  categoria: 'turma' | 'coordenacao' | 'geral';
  anexos?: string[];
}

const MOCK_MENSAGENS: MensagemItem[] = [
  {
    id: 'msg-1',
    remetente: 'Prof. Carlos Eduardo Menezes',
    cargo: 'Docente de Redes de Computadores',
    disciplina: 'Redes de Computadores II',
    assunto: 'Orientações para o Roteiro Prático de Laboratório (Cisco Packet Tracer)',
    resumo: 'Prezados alunos, disponibilizei na turma virtual o guia prático para configuração de VLANs e roteamento inter-VLAN...',
    conteudo: `Prezados alunos,

Disponibilizei no ambiente virtual o guia prático detalhado para o laboratório de configuração de VLANs e roteamento inter-VLAN que realizaremos na próxima terça-feira no Lab 03.

Favor baixar a topologia base no formato .pkt antes de comparecer à aula prática. Aqueles que desejarem utilizar seus próprios notebooks devem verificar a versão 8.2+ do simulador.

Atenciosamente,
Prof. Carlos Eduardo Menezes
DTI / IFPB Campus Campina Grande`,
    data: 'Hoje, 08:30',
    lida: false,
    categoria: 'turma',
    anexos: ['topologia_vlan_lab03.pkt', 'roteiro_pratico_02.pdf'],
  },
  {
    id: 'msg-2',
    remetente: 'Coordenação de Curso - Profª. Mariana Albuquerque',
    cargo: 'Coordenadora do Curso Técnico em Informática',
    assunto: 'Aviso sobre o Cronograma de Matrículas e Ajustes de Turmas 2026.1',
    resumo: 'Informamos a todos os discentes que o período de solicitação de ajuste e trancamento parcial de componentes encerra-se nesta sexta...',
    conteudo: `Prezados(as) discentes do Curso Técnico Integrado,

Relembramos que o prazo improrrogável para solicitação de ajuste de matrícula e inclusão em componentes curriculares optativos se encerra nesta sexta-feira às 18:00 através da Central de Serviços.

Em caso de divergências cadastrais no boletim ou sobreposição de horários, procurem a coordenação ou abram requerimento no SUAP.

Atenciosamente,
Coordenação do Curso Técnico em Informática Integrado
IFPB - Campus Campina Grande`,
    data: 'Ontem, 16:45',
    lida: false,
    categoria: 'coordenacao',
  },
  {
    id: 'msg-3',
    remetente: 'Prof. Roberto Firmino',
    cargo: 'Docente de Banco de Dados',
    disciplina: 'Banco de Dados Avançado',
    assunto: 'Feedback da Avaliação Prática de PostgreSQL e Índices',
    resumo: 'As notas e comentários da 1ª avaliação teórica-prática de modelagem e consultas SQL foram lançadas no boletim...',
    conteudo: `Olá pessoal,

As notas referentes à Prova 1 (Consultas complexas, junções e plano de execução no PostgreSQL) já estão disponíveis na aba Boletim.

Os discentes que desejarem revisão de prova poderão comparecer ao gabinete 12 do bloco acadêmico nesta quarta-feira, das 14h às 16h.

Um abraço,
Prof. Roberto`,
    data: '29 de Outubro',
    lida: true,
    categoria: 'turma',
  },
  {
    id: 'msg-4',
    remetente: 'Secretaria Acadêmica (DAEST/CRA)',
    cargo: 'Controle Acadêmico IFPB',
    assunto: 'Convocação para Validação de Documentação de Renovação',
    resumo: 'Consta pendência de envio do comprovante de residência atualizado para discentes com bolsa permanência ativa...',
    conteudo: `Atenção alunos contemplados com programas de assistência estudantil:

Solicitamos o comparecimento ao setor de Serviço Social munidos dos comprovantes listados na chamada institucional até o dia 10 deste mês para evitar suspensão do benefício.

Atenciosamente,
Diretoria de Assistência Estudantil`,
    data: '25 de Outubro',
    lida: true,
    categoria: 'geral',
  },
];

export function CaixaMensagensView() {
  const [mensagens, setMensagens] = useState<MensagemItem[]>(MOCK_MENSAGENS);
  const [selectedMessage, setSelectedMessage] = useState<MensagemItem | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filtroCategoria, setFiltroCategoria] = useState<'todas' | 'nao-lidas' | 'turma' | 'coordenacao'>('todas');
  const [isNovoModalOpen, setIsNovoModalOpen] = useState(false);
  const [novaMsg, setNovaMsg] = useState({ destinatario: '', assunto: '', mensagem: '' });
  const [alertaSucesso, setAlertaSucesso] = useState(false);

  const toggleLida = (id: string, e?: React.MouseEvent) => {
    e?.stopPropagation();
    setMensagens((prev) =>
      prev.map((m) => (m.id === id ? { ...m, lida: !m.lida } : m))
    );
    if (selectedMessage?.id === id) {
      setSelectedMessage((prev) => (prev ? { ...prev, lida: !prev.lida } : null));
    }
  };

  const handleOpenMessage = (msg: MensagemItem) => {
    if (!msg.lida) {
      setMensagens((prev) =>
        prev.map((m) => (m.id === msg.id ? { ...m, lida: true } : m))
      );
      setSelectedMessage({ ...msg, lida: true });
    } else {
      setSelectedMessage(msg);
    }
  };

  const handleEnviarMensagem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!novaMsg.destinatario || !novaMsg.assunto) return;

    const nova: MensagemItem = {
      id: `msg-${Date.now()}`,
      remetente: 'Você (Lucas Ramos Silva)',
      cargo: 'Discente - Matrícula 202410040007',
      assunto: novaMsg.assunto,
      resumo: novaMsg.mensagem.slice(0, 100) + '...',
      conteudo: novaMsg.mensagem,
      data: 'Agora',
      lida: true,
      categoria: 'turma',
    };

    setMensagens([nova, ...mensagens]);
    setNovaMsg({ destinatario: '', assunto: '', mensagem: '' });
    setIsNovoModalOpen(false);
    setAlertaSucesso(true);
    setTimeout(() => setAlertaSucesso(false), 3500);
  };

  const mensagensFiltradas = mensagens.filter((m) => {
    const matchSearch =
      m.remetente.toLowerCase().includes(searchTerm.toLowerCase()) ||
      m.assunto.toLowerCase().includes(searchTerm.toLowerCase()) ||
      m.resumo.toLowerCase().includes(searchTerm.toLowerCase());

    if (!matchSearch) return false;
    if (filtroCategoria === 'nao-lidas') return !m.lida;
    if (filtroCategoria === 'turma') return m.categoria === 'turma';
    if (filtroCategoria === 'coordenacao') return m.categoria === 'coordenacao';
    return true;
  });

  const naoLidasCount = mensagens.filter((m) => !m.lida).length;

  return (
    <div className="space-y-6">
      {/* Alerta de Sucesso */}
      <AnimatePresence>
        {alertaSucesso && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="p-4 rounded-xl bg-emerald-50 border border-emerald-300 text-emerald-800 text-sm font-medium flex items-center justify-between shadow-xs"
          >
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
              <span>Sua mensagem foi transmitida com sucesso aos canais institucionais!</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header do Módulo */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-xl md:text-2xl font-black text-slate-800 tracking-tight">
              Caixa de Mensagens
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-[#006633] border border-emerald-200">
              Ensino Oficial
            </span>
            {naoLidasCount > 0 && (
              <span className="px-2 py-0.5 rounded-full text-xs font-black bg-rose-500 text-white shadow-xs">
                {naoLidasCount} nova{naoLidasCount > 1 ? 's' : ''}
              </span>
            )}
          </div>
          <p className="text-xs md:text-sm text-slate-500 mt-1">
            Comunicados acadêmicos, avisos de turmas presenciais e correspondência institucional do IFPB
          </p>
        </div>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          type="button"
          onClick={() => setIsNovoModalOpen(true)}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#006633] hover:bg-[#084d29] text-white rounded-xl text-xs md:text-sm font-bold shadow-sm transition-colors cursor-pointer"
        >
          <Send className="w-4 h-4" />
          <span>Escrever Mensagem</span>
        </motion.button>
      </div>

      {/* Barra de Filtros e Busca */}
      <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-3">
        {/* Tabs de Filtro */}
        <div className="flex items-center gap-1.5 p-1 bg-slate-100/80 rounded-xl w-full sm:w-auto overflow-x-auto [scrollbar-width:none]">
          {[
            { id: 'todas', label: 'Todas' },
            { id: 'nao-lidas', label: `Não Lidas (${naoLidasCount})` },
            { id: 'turma', label: 'Turmas' },
            { id: 'coordenacao', label: 'Coordenação' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFiltroCategoria(tab.id as any)}
              className={`relative px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                filtroCategoria === tab.id
                  ? 'text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {filtroCategoria === tab.id && (
                <motion.div
                  layoutId="activeFilterCaixaMensagens"
                  className="absolute inset-0 bg-[#006633] rounded-lg z-0 shadow-xs"
                  transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                />
              )}
              <span className="relative z-10">{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Input de Busca */}
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Buscar assunto ou docente..."
            className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#006633]/30 focus:border-[#006633] transition-all"
          />
        </div>
      </div>

      {/* Lista de Mensagens */}
      <div className="space-y-3">
        {mensagensFiltradas.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center border border-slate-200/80">
            <Inbox className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <h3 className="text-base font-bold text-slate-700">Nenhuma mensagem encontrada</h3>
            <p className="text-xs text-slate-400 mt-1 max-w-sm mx-auto">
              Nenhuma mensagem corresponde aos critérios de pesquisa ou filtros selecionados.
            </p>
          </div>
        ) : (
          mensagensFiltradas.map((msg, index) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.04 }}
              onClick={() => handleOpenMessage(msg)}
              className={`group bg-white rounded-2xl p-4 sm:p-5 border transition-all cursor-pointer relative overflow-hidden ${
                !msg.lida
                  ? 'border-emerald-300 shadow-md bg-emerald-50/20 hover:border-emerald-500'
                  : 'border-slate-200/80 hover:border-slate-300 hover:shadow-xs'
              }`}
            >
              {!msg.lida && (
                <div className="absolute top-0 left-0 w-1.5 h-full bg-[#006633]" />
              )}

              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 font-black text-xs ${
                      !msg.lida
                        ? 'bg-[#006633] text-white'
                        : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {msg.remetente.slice(0, 2).toUpperCase()}
                  </div>

                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-bold text-sm text-slate-900 group-hover:text-[#006633] transition-colors">
                        {msg.remetente}
                      </span>
                      {msg.disciplina && (
                        <span className="px-2 py-0.5 rounded-md text-[11px] font-semibold bg-emerald-50 text-[#006633] border border-emerald-200">
                          {msg.disciplina}
                        </span>
                      )}
                      {msg.anexos && msg.anexos.length > 0 && (
                        <span className="inline-flex items-center gap-1 text-[11px] text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md">
                          <Paperclip className="w-3 h-3" />
                          {msg.anexos.length} anexo{msg.anexos.length > 1 ? 's' : ''}
                        </span>
                      )}
                    </div>

                    <h4 className={`text-sm ${!msg.lida ? 'font-bold text-slate-900' : 'font-medium text-slate-700'}`}>
                      {msg.assunto}
                    </h4>

                    <p className="text-xs text-slate-500 line-clamp-2 max-w-2xl">
                      {msg.resumo}
                    </p>
                  </div>
                </div>

                <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-start gap-2 text-xs text-slate-400 shrink-0">
                  <span className="font-medium text-[11px]">{msg.data}</span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={(e) => toggleLida(msg.id, e)}
                      title={msg.lida ? 'Marcar como não lida' : 'Marcar como lida'}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-[#006633] hover:bg-emerald-50 transition-colors"
                    >
                      <CheckCircle2
                        className={`w-4 h-4 ${msg.lida ? 'text-slate-300' : 'text-[#006633]'}`}
                      />
                    </button>
                    <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-[#006633] group-hover:translate-x-1 transition-all" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))
        )}
      </div>

      {/* Modal / Painel de Leitura da Mensagem */}
      <AnimatePresence>
        {selectedMessage && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 15 }}
              className="bg-white rounded-3xl p-6 sm:p-7 max-w-2xl w-full max-h-[85vh] overflow-y-auto border border-slate-200 shadow-2xl relative"
            >
              <div className="flex items-start justify-between pb-4 border-b border-slate-100 mb-4">
                <div>
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-[#006633] border border-emerald-200">
                    {selectedMessage.categoria === 'coordenacao'
                      ? 'Coordenação do Curso'
                      : selectedMessage.categoria === 'turma'
                      ? 'Turma Presencial'
                      : 'Comunicado Geral'}
                  </span>
                  <h2 className="text-lg font-bold text-slate-900 mt-2">
                    {selectedMessage.assunto}
                  </h2>
                  <div className="flex items-center gap-2 mt-1 text-xs text-slate-500">
                    <User className="w-3.5 h-3.5 text-slate-400" />
                    <span className="font-semibold text-slate-700">{selectedMessage.remetente}</span>
                    <span>•</span>
                    <span>{selectedMessage.data}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedMessage(null)}
                  className="p-1.5 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="text-sm text-slate-700 whitespace-pre-line leading-relaxed mb-6 font-sans">
                {selectedMessage.conteudo}
              </div>

              {selectedMessage.anexos && selectedMessage.anexos.length > 0 && (
                <div className="mb-6 p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2 flex items-center gap-2">
                    <Paperclip className="w-3.5 h-3.5 text-slate-500" />
                    Anexos Disponíveis ({selectedMessage.anexos.length})
                  </h4>
                  <div className="space-y-1.5">
                    {selectedMessage.anexos.map((anexo, i) => (
                      <div
                        key={i}
                        className="flex items-center justify-between p-2 rounded-lg bg-white border border-slate-200 text-xs"
                      >
                        <span className="font-medium text-slate-800">{anexo}</span>
                        <button
                          type="button"
                          className="text-[#006633] font-bold hover:underline"
                        >
                          Baixar
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setSelectedMessage(null)}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100 transition-colors"
                >
                  Fechar
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedMessage(null);
                    setNovaMsg({
                      destinatario: selectedMessage.remetente,
                      assunto: `Re: ${selectedMessage.assunto}`,
                      mensagem: '',
                    });
                    setIsNovoModalOpen(true);
                  }}
                  className="px-5 py-2 rounded-xl text-xs font-bold bg-[#006633] hover:bg-[#084d29] text-white shadow-xs transition-colors flex items-center gap-2"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Responder</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Modal de Nova Mensagem */}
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
                  Nova Mensagem Institucional
                </h3>
                <button
                  type="button"
                  onClick={() => setIsNovoModalOpen(false)}
                  className="p-1 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleEnviarMensagem} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Destinatário (Docente ou Coordenação)
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Ex: Prof. Carlos Eduardo Menezes ou Coordenação"
                    value={novaMsg.destinatario}
                    onChange={(e) =>
                      setNovaMsg({ ...novaMsg, destinatario: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#006633]/30 focus:border-[#006633]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Assunto
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Ex: Dúvida sobre o laboratório / entrega de projeto"
                    value={novaMsg.assunto}
                    onChange={(e) =>
                      setNovaMsg({ ...novaMsg, assunto: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#006633]/30 focus:border-[#006633]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Mensagem
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Digite o texto da sua mensagem institucional..."
                    value={novaMsg.mensagem}
                    onChange={(e) =>
                      setNovaMsg({ ...novaMsg, mensagem: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#006633]/30 focus:border-[#006633] resize-none"
                  />
                </div>

                <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => setIsNovoModalOpen(false)}
                    className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-xl text-xs font-bold bg-[#006633] hover:bg-[#084d29] text-white shadow-xs flex items-center gap-2"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Enviar Mensagem</span>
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

