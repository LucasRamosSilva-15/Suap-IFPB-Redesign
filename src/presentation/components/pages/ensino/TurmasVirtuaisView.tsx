'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  BookOpen,
  User,
  Clock,
  MapPin,
  ExternalLink,
  Download,
  FileText,
  Video,
  CheckCircle2,
  Calendar,
  AlertCircle,
  Share2,
  FolderOpen,
  X,
  Search,
} from 'lucide-react';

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
  cor: string;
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
    cor: 'from-emerald-600 to-teal-700',
    plataforma: 'Moodle Presencial IFPB',
    topicos: [
      { titulo: 'Arquitetura de Microsserviços e APIs RESTful com Django', data: '28/10/2026', descricao: 'Princípios REST, serializadores avançados, paginação e autenticação JWT.' },
      { titulo: 'Single Page Applications com Next.js 15 e React Server Components', data: '21/10/2026', descricao: 'Roteamento moderno App Router, streaming SSR e Server Actions.' },
      { titulo: 'Gerenciamento de Estado e Testes Automatizados no Frontend', data: '14/10/2026', descricao: 'Zustand, React Query, Jest e Cypress para testes e2e.' },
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
    cor: 'from-blue-600 to-indigo-700',
    plataforma: 'Moodle Presencial IFPB',
    topicos: [
      { titulo: 'Tuning de Consultas e Índices B-Tree / GIN no PostgreSQL', data: '29/10/2026', descricao: 'Análise de planos com EXPLAIN ANALYZE, vacuuming e particionamento de tabelas.' },
      { titulo: 'Procedimentos Armazenados e Gatilhos (PL/pgSQL)', data: '22/10/2026', descricao: 'Criação de funções, triggers de auditoria e transações ACID.' },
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
    cor: 'from-purple-600 to-violet-700',
    plataforma: 'Google Classroom',
    topicos: [
      { titulo: 'Modelagem Ágil com Scrum e User Stories', data: '30/10/2026', descricao: 'Critérios de aceitação, cerimônias de sprint e estimativas com Planning Poker.' },
      { titulo: 'Padrões de Projeto (Gang of Four) e Clean Architecture', data: '23/10/2026', descricao: 'Inversão de dependência, Factory, Strategy e Observer.' },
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
    cor: 'from-teal-600 to-emerald-700',
    plataforma: 'Moodle Presencial IFPB',
    topicos: [
      { titulo: 'Roteamento Dinâmico com OSPF e BGP', data: '31/10/2026', descricao: 'Configuração prática em roteadores físicos e simulação no Cisco Packet Tracer.' },
      { titulo: 'Segurança em Redes: Firewalls, ACLs e VPNs IPsec', data: '24/10/2026', descricao: 'Inspeção de pacotes e túneis criptografados.' },
    ],
  },
];

export function TurmasVirtuaisView() {
  const [turmas] = useState<TurmaVirtual[]>(MOCK_TURMAS);
  const [selectedTurma, setSelectedTurma] = useState<TurmaVirtual | null>(null);
  const [searchTurma, setSearchTurma] = useState('');

  const turmasFiltradas = turmas.filter(
    (t) =>
      t.nome.toLowerCase().includes(searchTurma.toLowerCase()) ||
      t.professor.toLowerCase().includes(searchTurma.toLowerCase()) ||
      t.codigo.toLowerCase().includes(searchTurma.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header do Módulo */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-xl md:text-2xl font-black text-slate-800 tracking-tight">
              Turmas Virtuais
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-[#006633] border border-emerald-200">
              Período 2026.1
            </span>
          </div>
          <p className="text-xs md:text-sm text-slate-500 mt-1">
            Espaço digital integrado com materiais de aula, diários de classe e ambientes virtuais de aprendizagem
          </p>
        </div>

        <div className="relative w-full md:w-64">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchTurma}
            onChange={(e) => setSearchTurma(e.target.value)}
            placeholder="Buscar componente ou docente..."
            className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#006633]/30 focus:border-[#006633]"
          />
        </div>
      </div>

      {/* Grid de Cards de Turmas */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {turmasFiltradas.map((turma) => (
          <motion.div
            key={turma.id}
            whileHover={{ y: -3 }}
            transition={{ type: 'spring', stiffness: 400, damping: 25 }}
            className="bg-white rounded-2xl border border-slate-200/80 shadow-xs hover:border-emerald-300 transition-all overflow-hidden flex flex-col justify-between"
          >
            {/* Header com Gradiente */}
            <div className={`p-5 bg-gradient-to-r ${turma.cor} text-white space-y-2`}>
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-0.5 rounded-md text-[11px] font-extrabold bg-black/20 border border-white/20">
                  {turma.codigo}
                </span>
                <span className="text-[11px] font-semibold bg-white/20 px-2 py-0.5 rounded-md backdrop-blur-xs">
                  {turma.plataforma}
                </span>
              </div>

              <div>
                <h3 className="text-base font-black tracking-tight leading-snug">
                  {turma.nome}
                </h3>
                <p className="text-xs text-emerald-100 flex items-center gap-1.5 mt-1 font-medium">
                  <User className="w-3.5 h-3.5 shrink-0" />
                  <span>{turma.professor}</span>
                </p>
              </div>
            </div>

            {/* Conteúdo e Métricas */}
            <div className="p-5 space-y-4 flex-1">
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="space-y-0.5">
                  <span className="text-slate-400 font-semibold text-[11px] block">Horário e Sala</span>
                  <span className="font-bold text-slate-800 block">{turma.horario}</span>
                  <span className="text-slate-500 text-[10.5px] block">{turma.sala}</span>
                </div>

                <div className="space-y-0.5 text-right">
                  <span className="text-slate-400 font-semibold text-[11px] block">Frequência do Aluno</span>
                  <span className="font-mono font-black text-sm text-[#006633] block">
                    {turma.frequencia}%
                  </span>
                  <span className="text-[10px] text-emerald-700 font-semibold">Sem risco de reprovação</span>
                </div>
              </div>

              {/* Barra de Progresso de Aulas */}
              <div className="space-y-1">
                <div className="flex justify-between text-[11px] font-semibold text-slate-500">
                  <span>Progresso do Semestre ({turma.aulasMinistradas} de {turma.cargaHoraria}h)</span>
                  <span>{Math.round((turma.aulasMinistradas / turma.cargaHoraria) * 100)}%</span>
                </div>
                <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className="h-full bg-[#006633] rounded-full"
                    style={{ width: `${(turma.aulasMinistradas / turma.cargaHoraria) * 100}%` }}
                  />
                </div>
              </div>

              {/* Badges de Atividades e Materiais */}
              <div className="flex items-center gap-2 pt-1">
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 text-xs font-semibold">
                  <FileText className="w-3 h-3 text-slate-500" />
                  {turma.materiaisCount} Materiais
                </span>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-50 text-[#006633] text-xs font-semibold">
                  <BookOpen className="w-3 h-3 text-[#006633]" />
                  {turma.avisosCount} Avisos
                </span>
              </div>
            </div>

            {/* Footer com Ações */}
            <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => setSelectedTurma(turma)}
                className="px-3.5 py-2 rounded-xl text-xs font-bold text-slate-700 hover:text-slate-900 hover:bg-slate-200/70 transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                <FolderOpen className="w-3.5 h-3.5" />
                <span>Ver Materiais da Turma</span>
              </button>

              <a
                href="https://presencial.ifpb.edu.br"
                target="_blank"
                rel="noreferrer"
                className="px-3.5 py-2 rounded-xl text-xs font-bold text-white bg-[#006633] hover:bg-[#084d29] shadow-2xs transition-colors flex items-center gap-1.5"
              >
                <span>Acessar Ambiente</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Modal de Tópicos e Materiais da Turma */}
      <AnimatePresence>
        {selectedTurma && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 15 }}
              className="bg-white rounded-3xl p-6 sm:p-7 max-w-2xl w-full max-h-[85vh] overflow-y-auto border border-slate-200 shadow-2xl relative"
            >
              <div className="flex items-start justify-between pb-4 border-b border-slate-100 mb-4">
                <div>
                  <span className="px-2.5 py-0.5 rounded-md text-[11px] font-mono font-bold bg-emerald-100 text-[#006633]">
                    {selectedTurma.codigo}
                  </span>
                  <h3 className="text-lg font-black text-slate-900 mt-1">
                    {selectedTurma.nome}
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Docente: {selectedTurma.professor} • {selectedTurma.sala}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedTurma(null)}
                  className="p-1 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Tópicos de Aula Ministrados */}
              <div className="space-y-4">
                <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-[#006633]" />
                  Tópicos de Aula e Materiais Disponíveis
                </h4>

                <div className="space-y-3">
                  {selectedTurma.topicos.map((topico, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-black text-slate-900">
                          {topico.titulo}
                        </span>
                        <span className="text-[11px] font-semibold text-slate-400">
                          {topico.data}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        {topico.descricao}
                      </p>
                      <div className="pt-1 flex items-center gap-2">
                        <button
                          type="button"
                          className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 hover:border-[#006633] text-[#006633] text-[11px] font-bold flex items-center gap-1 shadow-2xs"
                        >
                          <Download className="w-3 h-3" />
                          <span>Baixar Slides / Exercícios</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-6 border-t border-slate-100 mt-6">
                <button
                  type="button"
                  onClick={() => setSelectedTurma(null)}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100"
                >
                  Fechar
                </button>
                <a
                  href="https://presencial.ifpb.edu.br"
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-[#006633] hover:bg-[#084d29] text-white flex items-center gap-1.5"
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

