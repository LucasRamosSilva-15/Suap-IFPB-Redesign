'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  DashboardSidebar,
  DashboardTopbar,
  NotificationsDrawer,
  CommandPaletteModal,
} from '@/presentation/components/shared';
import {
  EnsinoNavTree,
  EnsinoSubmenuId,
  CaixaMensagensView,
  DadosAlunoView,
  EgressosView,
  EstagiosAfinsView,
  LocaisHorariosAulaView,
  ProjetosFinaisView,
  TurmasVirtuaisView,
} from '@/presentation/components/pages/ensino';
import {
  BoletimModal,
  DeclaracaoMatriculaModal,
  NovoRequerimentoModal,
} from '@/presentation/components/pages/dashboard';
import { getBoletimAluno } from '@/presentation/lib/api';
import {
  BookOpen,
  GraduationCap,
  Award,
  Calendar,
  Clock,
  Printer,
  ShieldCheck,
  Sparkles,
  FileCheck,
} from 'lucide-react';

export default function EnsinoPage() {
  const [collapsed, setCollapsed] = useState(false);
  const [activeSection, setActiveSection] = useState<EnsinoSubmenuId>('turmas-virtuais');

  // Modais
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [isBoletimOpen, setIsBoletimOpen] = useState(false);
  const [isDeclaracaoOpen, setIsDeclaracaoOpen] = useState(false);
  const [isRequerimentoOpen, setIsRequerimentoOpen] = useState(false);
  const [disciplinas, setDisciplinas] = useState<any[]>([]);

  useEffect(() => {
    getBoletimAluno('202410040002').then((res) => {
      if (res && res.disciplinas) {
        setDisciplinas(res.disciplinas);
      }
    });
  }, []);

  // Atalho de Teclado Global: Ctrl+K / Cmd+K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsCommandPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="relative min-h-screen bg-[#f8fafc] text-slate-900 flex">
      {/* Sidebar do SUAP */}
      <DashboardSidebar
        collapsed={collapsed}
        onToggleCollapse={() => setCollapsed(!collapsed)}
        activeItem="ensino"
        onSelectItem={(item) => {
          if (item === 'inicio') window.location.href = '/dashboard';
          if (item === 'administracao') window.location.href = '/dashboard/administracao';
          if (item === 'atividades-estudantis') window.location.href = '/dashboard/atividades-estudantis';
          if (item === 'central-servicos') window.location.href = '/dashboard/central-servicos';
        }}
      />

      {/* Conteúdo Principal */}
      <div
        className={`flex-1 flex flex-col min-h-screen transition-all duration-300 ease-in-out ${
          collapsed ? 'ml-20' : 'ml-64'
        }`}
      >
        {/* Topbar */}
        <DashboardTopbar
          collapsed={collapsed}
          onOpenNotifications={() => setIsNotificationsOpen(true)}
          unreadCount={3}
          onOpenSearch={() => setIsCommandPaletteOpen(true)}
        />

        {/* Main Content com Animações */}
        <motion.main
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto space-y-6"
        >
          {/* Header Institucional de Ensino */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200/80 shadow-xs"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-2xl bg-[#006633] text-white flex items-center justify-center shrink-0 shadow-md">
                  <BookOpen className="w-6 h-6" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#006633] bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                      Módulo Acadêmico
                    </span>
                    <span className="text-xs text-slate-400">•</span>
                    <span className="text-xs text-slate-500 font-medium">Campus Campina Grande</span>
                  </div>
                  <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight mt-0.5">
                    Ensino & Registro Acadêmico
                  </h1>
                </div>
              </div>

              {/* Botões Rápidos */}
              <div className="flex items-center gap-2 shrink-0">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="button"
                  onClick={() => setIsDeclaracaoOpen(true)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#006633] hover:bg-[#084d29] text-white text-xs font-bold shadow-xs transition-colors cursor-pointer"
                >
                  <FileCheck className="w-3.5 h-3.5" />
                  <span>Declaração de Matrícula</span>
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="button"
                  onClick={() => setIsBoletimOpen(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold border border-slate-200 transition-colors cursor-pointer"
                >
                  <Award className="w-3.5 h-3.5 text-slate-600" />
                  <span>Boletim</span>
                </motion.button>
              </div>
            </div>
          </motion.div>

          {/* Bento Stats Cards de Ensino */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <motion.div
              whileHover={{ y: -2 }}
              className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/80 shadow-xs flex items-center gap-3.5"
            >
              <div className="w-10 h-10 rounded-xl bg-emerald-50 text-[#006633] flex items-center justify-center shrink-0 border border-emerald-200">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                  CRE Acumulado
                </span>
                <span className="text-lg font-black text-[#006633] block">
                  81,71
                </span>
              </div>
            </motion.div>

            <motion.div
              whileHover={{ y: -2 }}
              className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/80 shadow-xs flex items-center gap-3.5"
            >
              <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center shrink-0 border border-blue-200">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                  Integralização
                </span>
                <span className="text-lg font-black text-slate-800 block">
                  37,6% (1.280h)
                </span>
              </div>
            </motion.div>

            <motion.div
              whileHover={{ y: -2 }}
              className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/80 shadow-xs flex items-center gap-3.5"
            >
              <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center shrink-0 border border-teal-200">
                <BookOpen className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                  Turmas Virtuais
                </span>
                <span className="text-lg font-black text-slate-800 block">
                  4 Ativas (2026.1)
                </span>
              </div>
            </motion.div>

            <motion.div
              whileHover={{ y: -2 }}
              className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/80 shadow-xs flex items-center gap-3.5"
            >
              <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center shrink-0 border border-amber-200">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                  Frequência Média
                </span>
                <span className="text-lg font-black text-slate-800 block">
                  97,2%
                </span>
              </div>
            </motion.div>
          </div>

          {/* Layout Principal em 2 Colunas: Menu Tree Institucional (à esquerda) + Visualização do Módulo (à direita) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Coluna da Esquerda: Menu Tree de Ensino */}
            <div className="lg:col-span-4 xl:col-span-3 lg:sticky lg:top-20">
              <EnsinoNavTree
                activeId={activeSection}
                onSelect={(id) => setActiveSection(id)}
              />
            </div>

            {/* Coluna da Direita: Módulo Ativo */}
            <div className="lg:col-span-8 xl:col-span-9">
              <AnimatePresence mode="wait">
                {activeSection === 'caixa-mensagens' && (
                  <motion.div
                    key="caixa-mensagens"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <CaixaMensagensView />
                  </motion.div>
                )}

                {activeSection === 'dados-aluno' && (
                  <motion.div
                    key="dados-aluno"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <DadosAlunoView
                      onOpenDeclaracao={() => setIsDeclaracaoOpen(true)}
                      onOpenBoletim={() => setIsBoletimOpen(true)}
                    />
                  </motion.div>
                )}

                {activeSection === 'pesquisas-egresso' && (
                  <motion.div
                    key="pesquisas-egresso"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <EgressosView />
                  </motion.div>
                )}

                {activeSection === 'estagios' && (
                  <motion.div
                    key="estagios"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <EstagiosAfinsView activeTab="estagios" />
                  </motion.div>
                )}

                {activeSection === 'jovem-aprendiz' && (
                  <motion.div
                    key="jovem-aprendiz"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <EstagiosAfinsView activeTab="jovem-aprendiz" />
                  </motion.div>
                )}

                {activeSection === 'locais-horarios' && (
                  <motion.div
                    key="locais-horarios"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <LocaisHorariosAulaView />
                  </motion.div>
                )}

                {activeSection === 'projetos-finais' && (
                  <motion.div
                    key="projetos-finais"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <ProjetosFinaisView />
                  </motion.div>
                )}

                {activeSection === 'turmas-virtuais' && (
                  <motion.div
                    key="turmas-virtuais"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <TurmasVirtuaisView />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.main>

        {/* Rodapé Institucional */}
        <footer className="border-t border-slate-200 bg-white py-6 px-4 sm:px-8 text-xs text-slate-500 mt-auto">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#006633]" />
              <span>
                SUAP • Diretoria de Ensino (DEN) • Instituto Federal da Paraíba
              </span>
            </div>

            <div className="flex items-center gap-3 text-slate-400">
              <span>Portaria Normativa IFPB</span>
              <span>•</span>
              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="hover:text-slate-800 text-[#006633] font-semibold cursor-pointer"
              >
                Topo da página ↑
              </button>
            </div>
          </div>
        </footer>
      </div>

      {/* Modais Globais */}
      <CommandPaletteModal
        isOpen={isCommandPaletteOpen}
        onClose={() => setIsCommandPaletteOpen(false)}
        onOpenBoletim={() => setIsBoletimOpen(true)}
        onOpenDeclaracao={() => setIsDeclaracaoOpen(true)}
        onOpenRequerimento={() => setIsRequerimentoOpen(true)}
      />

      <NotificationsDrawer
        isOpen={isNotificationsOpen}
        onClose={() => setIsNotificationsOpen(false)}
      />

      <BoletimModal
        isOpen={isBoletimOpen}
        onClose={() => setIsBoletimOpen(false)}
        disciplinas={disciplinas}
      />

      <DeclaracaoMatriculaModal
        isOpen={isDeclaracaoOpen}
        onClose={() => setIsDeclaracaoOpen(false)}
      />

      <NovoRequerimentoModal
        isOpen={isRequerimentoOpen}
        onClose={() => setIsRequerimentoOpen(false)}
      />
    </div>
  );
}

