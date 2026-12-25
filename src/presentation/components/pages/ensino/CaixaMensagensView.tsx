'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Search,
  Send,
  CheckCircle2,
  Inbox,
  User,
  ArrowRight,
  X,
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
    resumo:
      'Prezados alunos, disponibilizei na turma virtual o guia prático para configuração de VLANs e roteamento inter-VLAN...',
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
    resumo:
      'Informamos a todos os discentes que o período de solicitação de ajuste e trancamento parcial de componentes encerra-se nesta sexta...',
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
    resumo:
      'As notas e comentários da 1ª avaliação teórica-prática de modelagem e consultas SQL foram lançadas no boletim...',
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
    resumo:
      'Consta pendência de envio do comprovante de residência atualizado para discentes com bolsa permanência ativa...',
    conteudo: `Atenção alunos contemplados com programas de assistência estudantil:

Solicitamos o comparecimento ao setor de Serviço Social munidos dos comprovantes listados na chamada institucional até o dia 10 deste mês para evitar suspensão do benefício.

Atenciosamente,
Diretoria de Assistência Estudantil`,
    data: '25 de Outubro',
    lida: true,
    categoria: 'geral',
  },
];

type FiltroCategoria = 'todas' | 'nao-lidas' | 'turma' | 'coordenacao';

export function CaixaMensagensView() {
  const [mensagens, setMensagens] = useState<MensagemItem[]>(MOCK_MENSAGENS);
  const [selectedMessage, setSelectedMessage] = useState<MensagemItem | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filtroCategoria, setFiltroCategoria] = useState<FiltroCategoria>('todas');
  const [isNovoModalOpen, setIsNovoModalOpen] = useState(false);
  const [novaMsg, setNovaMsg] = useState({ destinatario: '', assunto: '', mensagem: '' });
  const [alertaSucesso, setAlertaSucesso] = useState(false);

  useEffect(() => {
    if (!selectedMessage && !isNovoModalOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (isNovoModalOpen) {
          setIsNovoModalOpen(false);
        } else if (selectedMessage) {
          setSelectedMessage(null);
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedMessage, isNovoModalOpen]);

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
      <AnimatePresence>
        {alertaSucesso && (
          <motion.div
            key="msg-success"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="skeuo-alert-banner is-success items-center font-semibold"
          >
            <CheckCircle2 className="w-5 h-5 text-[var(--status-success)] shrink-0" />
            <span>Sua mensagem foi transmitida com sucesso aos canais institucionais!</span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="skeuo-card p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5 flex-wrap">
            <h1 className="text-lg sm:text-xl font-extrabold text-[var(--ink-primary)] skeuo-letterpress-light tracking-tight">
              Caixa de Mensagens
            </h1>
            <span className="skeuo-bevel-pill text-[var(--emerald-deep)] text-[10.5px]">
              Ensino Oficial
            </span>
            {naoLidasCount > 0 && (
              <span className="skeuo-alert-counter tabular-nums">
                {naoLidasCount} nova{naoLidasCount > 1 ? 's' : ''}
              </span>
            )}
          </div>
          <p className="text-xs text-[var(--ink-secondary)] mt-1">
            Comunicados acadêmicos, avisos de turmas presenciais e correspondência institucional do IFPB
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsNovoModalOpen(true)}
          className="skeuo-btn-emerald is-sm shrink-0 self-start md:self-auto"
        >
          <Send className="w-3.5 h-3.5" />
          <span>Escrever Mensagem</span>
        </button>
      </div>

      <div className="skeuo-card p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div role="tablist" className="flex flex-wrap items-center gap-2">
          {(
            [
              { id: 'todas', label: 'Todas' },
              { id: 'nao-lidas', label: 'Não Lidas', count: naoLidasCount },
              { id: 'turma', label: 'Turmas' },
              { id: 'coordenacao', label: 'Coordenação' },
            ] as const
          ).map((tab) => {
            const isActive = filtroCategoria === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setFiltroCategoria(tab.id)}
                className={`skeuo-tab-pill shrink-0 ${isActive ? 'is-active' : ''}`}
              >
                <span>{tab.label}</span>
                {'count' in tab && typeof tab.count === 'number' && (
                  <span className="skeuo-tab-counter">{tab.count}</span>
                )}
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-72">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Buscar assunto ou docente..."
            className="skeuo-input peer pl-9 pr-3"
          />
          <Search className="w-3.5 h-3.5 text-[var(--ink-muted)] peer-focus:text-[var(--emerald-primary)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none transition-colors motion-reduce:transition-none" />
        </div>
      </div>

      <div className="space-y-3">
        {mensagensFiltradas.length === 0 ? (
          <div className="skeuo-card p-12 text-center">
            <div className="skeuo-icon-chip is-lg mx-auto mb-3">
              <Inbox className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-bold text-[var(--ink-primary)] skeuo-letterpress-light">
              Nenhuma mensagem encontrada
            </h3>
            <p className="text-xs text-[var(--ink-muted)] mt-1 max-w-sm mx-auto">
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
            >
              <div
                className={`skeuo-card-inset relative overflow-hidden p-4 sm:p-5 ${
                  !msg.lida ? 'is-mint' : ''
                }`}
              >
                {!msg.lida && <span className="skeuo-unread-rail" aria-hidden="true" />}

                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => handleOpenMessage(msg)}
                    className="flex items-start gap-3 text-left flex-1 min-w-0 group cursor-pointer"
                  >
                    <div
                      className={`w-10 h-10 text-xs shrink-0 ${
                        !msg.lida
                          ? 'skeuo-avatar-emerald'
                          : 'skeuo-icon-chip is-lg font-bold'
                      }`}
                    >
                      {msg.remetente.slice(0, 2).toUpperCase()}
                    </div>

                    <div className="space-y-1 min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-bold text-xs sm:text-sm text-[var(--ink-primary)] skeuo-letterpress-light group-hover:text-[var(--emerald-primary)] transition-colors motion-reduce:transition-none">
                          {msg.remetente}
                        </span>
                        {msg.disciplina && (
                          <span className="skeuo-bevel-pill text-[var(--emerald-deep)] text-[10.5px]">
                            {msg.disciplina}
                          </span>
                        )}
                        {msg.anexos && msg.anexos.length > 0 && (
                          <span className="skeuo-bevel-pill text-[10.5px] tabular-nums">
                            <Paperclip className="w-3 h-3" />
                            {msg.anexos.length} anexo{msg.anexos.length > 1 ? 's' : ''}
                          </span>
                        )}
                      </div>

                      <h4
                        className={`text-xs sm:text-sm leading-snug ${
                          !msg.lida
                            ? 'font-bold text-[var(--ink-primary)]'
                            : 'font-semibold text-[var(--ink-secondary)]'
                        }`}
                      >
                        {msg.assunto}
                      </h4>

                      <p className="text-xs text-[var(--ink-secondary)] line-clamp-2 max-w-2xl">
                        {msg.resumo}
                      </p>
                    </div>
                  </button>

                  <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-start gap-2 text-xs shrink-0">
                    <span className="font-medium text-[11px] text-[var(--ink-muted)] tabular-nums">
                      {msg.data}
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={(e) => toggleLida(msg.id, e)}
                        title={msg.lida ? 'Marcar como não lida' : 'Marcar como lida'}
                        aria-label={msg.lida ? 'Marcar como não lida' : 'Marcar como lida'}
                        className="skeuo-icon-btn is-sm"
                      >
                        <CheckCircle2
                          className={`w-3.5 h-3.5 ${
                            msg.lida
                              ? 'text-[var(--ink-muted)]'
                              : 'text-[var(--emerald-primary)]'
                          }`}
                        />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleOpenMessage(msg)}
                        aria-label={`Abrir mensagem: ${msg.assunto}`}
                        className="skeuo-icon-btn is-sm group"
                      >
                        <ArrowRight className="w-3.5 h-3.5 text-[var(--emerald-primary)] group-hover:translate-x-0.5 transition-transform motion-reduce:transition-none" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))
        )}
      </div>

      <AnimatePresence>
        {selectedMessage && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedMessage(null)}
              className="fixed inset-0 skeuo-backdrop"
            />

            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={selectedMessage.assunto}
              initial={{ scale: 0.95, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 15 }}
              className="relative z-10 skeuo-floating-panel is-modal p-6 sm:p-7 max-w-2xl w-full max-h-[85vh] overflow-y-auto"
            >
              <div className="flex items-start justify-between gap-3 pb-4">
                <div>
                  <span className="skeuo-bevel-pill text-[var(--emerald-deep)] text-[10.5px]">
                    {selectedMessage.categoria === 'coordenacao'
                      ? 'Coordenação do Curso'
                      : selectedMessage.categoria === 'turma'
                      ? 'Turma Presencial'
                      : 'Comunicado Geral'}
                  </span>
                  <h2 className="text-lg font-bold text-[var(--ink-primary)] skeuo-letterpress-light mt-2">
                    {selectedMessage.assunto}
                  </h2>
                  <div className="flex flex-wrap items-center gap-2 mt-1 text-xs text-[var(--ink-muted)]">
                    <User className="w-3.5 h-3.5 text-[var(--ink-secondary)]" />
                    <span className="font-semibold text-[var(--ink-secondary)]">
                      {selectedMessage.remetente}
                    </span>
                    <span>•</span>
                    <span className="tabular-nums">{selectedMessage.data}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedMessage(null)}
                  aria-label="Fechar mensagem"
                  className="skeuo-icon-btn is-sm shrink-0"
                >
                  <X className="w-4 h-4 text-[var(--ink-secondary)]" />
                </button>
              </div>

              <hr className="skeuo-divider-etched mb-4" />

              <div className="text-sm text-[var(--ink-secondary)] whitespace-pre-line leading-relaxed mb-6">
                {selectedMessage.conteudo}
              </div>

              {selectedMessage.anexos && selectedMessage.anexos.length > 0 && (
                <div className="mb-6 p-4 skeuo-well space-y-2.5">
                  <h4 className="text-[11px] font-bold text-[var(--ink-primary)] uppercase tracking-[0.06em] flex items-center gap-2">
                    <Paperclip className="w-3.5 h-3.5 text-[var(--emerald-primary)]" />
                    Anexos Disponíveis ({selectedMessage.anexos.length})
                  </h4>
                  <div className="space-y-2">
                    {selectedMessage.anexos.map((anexo, i) => (
                      <div
                        key={i}
                        className="flex items-center justify-between p-2.5 skeuo-card-inset is-static text-xs"
                      >
                        <span className="font-mono font-medium text-[var(--ink-primary)]">
                          {anexo}
                        </span>
                        <button
                          type="button"
                          onClick={() => alert(`Baixando anexo ${anexo}`)}
                          className="skeuo-btn-chrome is-sm"
                        >
                          Baixar
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <hr className="skeuo-divider-etched mb-4" />

              <div className="flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedMessage(null)}
                  className="skeuo-btn-ghost"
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
                  className="skeuo-btn-emerald"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Responder</span>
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
              aria-label="Nova Mensagem Institucional"
              initial={{ scale: 0.95, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 15 }}
              className="relative z-10 skeuo-floating-panel is-modal p-6 sm:p-7 max-w-lg w-full max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between pb-4">
                <h3 className="text-base font-bold text-[var(--ink-primary)] skeuo-letterpress-light">
                  Nova Mensagem Institucional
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

              <form onSubmit={handleEnviarMensagem} className="space-y-4">
                <div>
                  <label className="block text-[11px] font-bold text-[var(--ink-secondary)] uppercase tracking-[0.06em] mb-1.5">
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
                    className="skeuo-input"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-[var(--ink-secondary)] uppercase tracking-[0.06em] mb-1.5">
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
                    className="skeuo-input"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-[var(--ink-secondary)] uppercase tracking-[0.06em] mb-1.5">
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
                    className="skeuo-textarea"
                  />
                </div>

                <hr className="skeuo-divider-etched" />

                <div className="flex items-center justify-end gap-2 pt-1">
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
