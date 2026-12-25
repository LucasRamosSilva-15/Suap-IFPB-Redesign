'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  BookOpen,
  User,
  ExternalLink,
  Download,
  FileText,
  FolderOpen,
  X,
  Search,
} from 'lucide-react';

type BandClass = 'skeuo-band-emerald' | 'skeuo-band-info' | 'skeuo-band-slate';

interface TurmaVirtual {
  id: string;
  codigo: string;
  nome: string;
  professor: string;
  sala: string;
  horario: string;
  cargaHoraria: number;
  aulasMinistradas: number;
  frequencia: number;
  materiaisCount: number;
  avisosCount: number;
  bandClass: BandClass;
  plataforma: 'Moodle Presencial IFPB' | 'Google Classroom';
  topicos: { titulo: string; data: string; descricao: string }[];
}

const MOCK_TURMAS: TurmaVirtual[] = [
  {
    id: 'turma-web2',
    codigo: 'INF.042',
    nome: 'Desenvolvimento Web II',
    professor: 'Prof. Carlos Eduardo Menezes',
    sala: 'Lab Info 03 (Bloco C)',
    horario: 'Seg 07:00 - 08:40',
    cargaHoraria: 80,
    aulasMinistradas: 36,
    frequencia: 96,
    materiaisCount: 14,
    avisosCount: 3,
    bandClass: 'skeuo-band-emerald',
    plataforma: 'Moodle Presencial IFPB',
    topicos: [
      {
        titulo: 'Arquitetura de Microsserviços e APIs RESTful com Django',
        data: '28/10/2026',
        descricao: 'Princípios REST, serializadores avançados, paginação e autenticação JWT.',
      },
      {
        titulo: 'Single Page Applications com Next.js 15 e React Server Components',
        data: '21/10/2026',
        descricao: 'Roteamento moderno App Router, streaming SSR e Server Actions.',
      },
      {
        titulo: 'Gerenciamento de Estado e Testes Automatizados no Frontend',
        data: '14/10/2026',
        descricao: 'Zustand, React Query, Jest e Cypress para testes e2e.',
      },
    ],
  },
  {
    id: 'turma-bd2',
    codigo: 'INF.038',
    nome: 'Banco de Dados Avançado',
    professor: 'Prof. Roberto Firmino',
    sala: 'Lab Info 01 (Bloco C)',
    horario: 'Ter 07:00 - 08:40',
    cargaHoraria: 80,
    aulasMinistradas: 34,
    frequencia: 100,
    materiaisCount: 9,
    avisosCount: 2,
    bandClass: 'skeuo-band-info',
    plataforma: 'Moodle Presencial IFPB',
    topicos: [
      {
        titulo: 'Tuning de Consultas e Índices B-Tree / GIN no PostgreSQL',
        data: '29/10/2026',
        descricao: 'Análise de planos com EXPLAIN ANALYZE, vacuuming e particionamento de tabelas.',
      },
      {
        titulo: 'Procedimentos Armazenados e Gatilhos (PL/pgSQL)',
        data: '22/10/2026',
        descricao: 'Criação de funções, triggers de auditoria e transações ACID.',
      },
    ],
  },
  {
    id: 'turma-es',
    codigo: 'INF.045',
    nome: 'Engenharia de Software',
    professor: 'Profª. Mariana Albuquerque',
    sala: 'Sala 14 (Bloco Acadêmico II)',
    horario: 'Qua 07:00 - 08:40',
    cargaHoraria: 60,
    aulasMinistradas: 28,
    frequencia: 93,
    materiaisCount: 11,
    avisosCount: 1,
    bandClass: 'skeuo-band-slate',
    plataforma: 'Google Classroom',
    topicos: [
      {
        titulo: 'Modelagem Ágil com Scrum e User Stories',
        data: '30/10/2026',
        descricao: 'Critérios de aceitação, cerimônias de sprint e estimativas com Planning Poker.',
      },
      {
        titulo: 'Padrões de Projeto (Gang of Four) e Clean Architecture',
        data: '23/10/2026',
        descricao: 'Inversão de dependência, Factory, Strategy e Observer.',
      },
    ],
  },
  {
    id: 'turma-redes2',
    codigo: 'INF.049',
    nome: 'Redes de Computadores II',
    professor: 'Prof. Alexandre Santos',
    sala: 'Lab Redes (Bloco C)',
    horario: 'Qui 07:00 - 08:40',
    cargaHoraria: 80,
    aulasMinistradas: 32,
    frequencia: 98,
    materiaisCount: 8,
    avisosCount: 4,
    bandClass: 'skeuo-band-emerald',
    plataforma: 'Moodle Presencial IFPB',
    topicos: [
      {
        titulo: 'Roteamento Dinâmico com OSPF e BGP',
        data: '31/10/2026',
        descricao: 'Configuração prática em roteadores físicos e simulação no Cisco Packet Tracer.',
      },
      {
        titulo: 'Segurança em Redes: Firewalls, ACLs e VPNs IPsec',
        data: '24/10/2026',
        descricao: 'Inspeção de pacotes e túneis criptografados.',
      },
    ],
  },
];

export function TurmasVirtuaisView() {
  const [turmas] = useState<TurmaVirtual[]>(MOCK_TURMAS);
  const [selectedTurma, setSelectedTurma] = useState<TurmaVirtual | null>(null);
  const [searchTurma, setSearchTurma] = useState('');

  useEffect(() => {
    if (!selectedTurma) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedTurma(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedTurma]);

  const turmasFiltradas = turmas.filter(
    (t) =>
      t.nome.toLowerCase().includes(searchTurma.toLowerCase()) ||
      t.professor.toLowerCase().includes(searchTurma.toLowerCase()) ||
      t.codigo.toLowerCase().includes(searchTurma.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="skeuo-card p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5 flex-wrap">
            <h1 className="text-lg sm:text-xl font-extrabold text-[var(--ink-primary)] skeuo-letterpress-light tracking-tight">
              Turmas Virtuais
            </h1>
            <span className="skeuo-bevel-pill text-[var(--emerald-deep)] text-[10.5px] tabular-nums">
              Período 2026.1
            </span>
          </div>
          <p className="text-xs text-[var(--ink-secondary)] mt-1">
            Espaço digital integrado com materiais de aula, diários de classe e ambientes virtuais de aprendizagem
          </p>
        </div>

        <div className="relative w-full md:w-64">
          <input
            type="text"
            value={searchTurma}
            onChange={(e) => setSearchTurma(e.target.value)}
            placeholder="Buscar componente ou docente..."
            className="skeuo-input peer pl-9 pr-3"
          />
          <Search className="w-3.5 h-3.5 text-[var(--ink-muted)] peer-focus:text-[var(--emerald-primary)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none transition-colors motion-reduce:transition-none" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {turmasFiltradas.map((turma) => (
          <motion.div
            key={turma.id}
            whileHover={{ y: -3 }}
            transition={{ type: 'spring', stiffness: 400, damping: 25 }}
          >
            <div className="skeuo-card h-full overflow-hidden flex flex-col justify-between">
              <div className={`p-5 ${turma.bandClass} space-y-2`}>
                <div className="flex items-center justify-between gap-2">
                  <span className="skeuo-dark-pill font-mono text-[11px] tabular-nums">
                    {turma.codigo}
                  </span>
                  <span className="skeuo-dark-pill text-[10.5px]">
                    {turma.plataforma}
                  </span>
                </div>

                <div>
                  <h3 className="text-base font-extrabold tracking-tight leading-snug skeuo-letterpress-dark">
                    {turma.nome}
                  </h3>
                  <p className="text-xs text-[var(--ink-on-dark-muted)] flex items-center gap-1.5 mt-1 font-medium">
                    <User className="w-3.5 h-3.5 shrink-0" />
                    <span>{turma.professor}</span>
                  </p>
                </div>
              </div>

              <div className="p-5 space-y-4 flex-1">
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="space-y-0.5">
                    <span className="text-[var(--ink-muted)] font-semibold text-[11px] block">
                      Horário e Sala
                    </span>
                    <span className="font-bold text-[var(--ink-primary)] block tabular-nums">
                      {turma.horario}
                    </span>
                    <span className="text-[var(--ink-secondary)] text-[10.5px] block">
                      {turma.sala}
                    </span>
                  </div>

                  <div className="space-y-0.5 text-right">
                    <span className="text-[var(--ink-muted)] font-semibold text-[11px] block">
                      Frequência do Aluno
                    </span>
                    <span className="font-mono font-extrabold text-sm text-[var(--emerald-primary)] block tabular-nums">
                      {turma.frequencia}%
                    </span>
                    <span className="text-[10.5px] text-[var(--emerald-primary)] font-semibold block">
                      Sem risco de reprovação
                    </span>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between text-[11px] font-semibold text-[var(--ink-secondary)] tabular-nums">
                    <span>
                      Progresso do Semestre ({turma.aulasMinistradas} de {turma.cargaHoraria}h)
                    </span>
                    <span>{Math.round((turma.aulasMinistradas / turma.cargaHoraria) * 100)}%</span>
                  </div>
                  <div className="skeuo-progress-track">
                    <div
                      className="skeuo-progress-fill"
                      style={{ width: `${(turma.aulasMinistradas / turma.cargaHoraria) * 100}%` }}
                    />
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <span className="skeuo-bevel-pill text-[10.5px] tabular-nums">
                    <FileText className="w-3 h-3 text-[var(--ink-secondary)]" />
                    {turma.materiaisCount} Materiais
                  </span>
                  <span className="skeuo-bevel-pill text-[var(--emerald-deep)] text-[10.5px] tabular-nums">
                    <BookOpen className="w-3 h-3 text-[var(--emerald-primary)]" />
                    {turma.avisosCount} Avisos
                  </span>
                </div>
              </div>

              <div>
                <hr className="skeuo-divider-etched" />
                <div className="p-4 skeuo-drawer-footer flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedTurma(turma)}
                    className="skeuo-btn-ghost text-xs px-3"
                  >
                    <FolderOpen className="w-3.5 h-3.5" />
                    <span>Ver Materiais da Turma</span>
                  </button>

                  <a
                    href="https://presencial.ifpb.edu.br"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="skeuo-btn-emerald is-sm shrink-0"
                  >
                    <span>Acessar Ambiente</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {selectedTurma && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedTurma(null)}
              className="fixed inset-0 skeuo-backdrop"
            />

            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={selectedTurma.nome}
              initial={{ scale: 0.95, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 15 }}
              className="relative z-10 skeuo-floating-panel is-modal p-6 sm:p-7 max-w-2xl w-full max-h-[85vh] overflow-y-auto"
            >
              <div className="flex items-start justify-between gap-3 pb-4">
                <div>
                  <span className="skeuo-bevel-pill text-[var(--emerald-deep)] font-mono text-[10.5px] tabular-nums">
                    {selectedTurma.codigo}
                  </span>
                  <h3 className="text-lg font-extrabold text-[var(--ink-primary)] skeuo-letterpress-light mt-1.5">
                    {selectedTurma.nome}
                  </h3>
                  <p className="text-xs text-[var(--ink-secondary)] mt-0.5">
                    Docente: {selectedTurma.professor} • {selectedTurma.sala}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedTurma(null)}
                  aria-label="Fechar"
                  className="skeuo-icon-btn is-sm shrink-0"
                >
                  <X className="w-4 h-4 text-[var(--ink-secondary)]" />
                </button>
              </div>

              <hr className="skeuo-divider-etched mb-4" />

              <div className="space-y-4">
                <h4 className="text-[11px] font-bold text-[var(--ink-primary)] uppercase tracking-[0.06em] flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-[var(--emerald-primary)]" />
                  Tópicos de Aula e Materiais Disponíveis
                </h4>

                <div className="space-y-3">
                  {selectedTurma.topicos.map((topico, idx) => (
                    <div
                      key={idx}
                      className="skeuo-well p-4 space-y-2"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-[var(--ink-primary)]">
                          {topico.titulo}
                        </span>
                        <span className="text-[11px] font-semibold text-[var(--ink-muted)] tabular-nums shrink-0">
                          {topico.data}
                        </span>
                      </div>
                      <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
                        {topico.descricao}
                      </p>
                      <div className="pt-1">
                        <button
                          type="button"
                          onClick={() => alert(`Baixando slides de ${topico.titulo}`)}
                          className="skeuo-btn-chrome is-sm"
                        >
                          <Download className="w-3 h-3 text-[var(--emerald-primary)]" />
                          <span>Baixar Slides / Exercícios</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <hr className="skeuo-divider-etched my-5" />

              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedTurma(null)}
                  className="skeuo-btn-ghost"
                >
                  Fechar
                </button>
                <a
                  href="https://presencial.ifpb.edu.br"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="skeuo-btn-emerald"
                >
                  <span>Abrir no Moodle IFPB</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
