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
  Clock,
  ShieldCheck,
  FileCheck,
} from 'lucide-react';

interface DisciplinaResumo {
  codigo?: string;
  nome?: string;
  [key: string]: unknown;
}

export default function EnsinoPage() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<EnsinoSubmenuId>('turmas-virtuais');

  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [isBoletimOpen, setIsBoletimOpen] = useState(false);
  const [isDeclaracaoOpen, setIsDeclaracaoOpen] = useState(false);
  const [isRequerimentoOpen, setIsRequerimentoOpen] = useState(false);
  const [disciplinas, setDisciplinas] = useState<DisciplinaResumo[]>([]);

  useEffect(() => {
    getBoletimAluno('202410040002').then((res) => {
      if (res && res.disciplinas) {
        setDisciplinas(res.disciplinas);
      }
    });
  }, []);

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
    <div className="relative min-h-screen skeuo-canvas-linen flex selection:bg-[var(--emerald-primary)] selection:text-white">
      <DashboardSidebar
        collapsed={collapsed}
        onToggleCollapse={() => setCollapsed(!collapsed)}
        activeItem="ensino"
        onSelectItem={() => {}}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      <div
        className={`flex-1 flex flex-col min-h-screen transition-[margin] motion-reduce:transition-none duration-300 ease-in-out ${
          collapsed ? 'md:ml-20' : 'md:ml-64'
        }`}
      >
        <DashboardTopbar
          collapsed={collapsed}
          onOpenNotifications={() => setIsNotificationsOpen(true)}
          unreadCount={3}
          onOpenSearch={() => setIsCommandPaletteOpen(true)}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
        />

        <motion.main
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto space-y-6"
        >
          <div className="skeuo-card is-hero p-6 sm:p-7">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <div className="skeuo-icon-chip is-lg is-emerald">
                  <BookOpen className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="skeuo-bevel-pill text-[var(--emerald-deep)] text-[10.5px]">
                      Módulo Acadêmico
                    </span>
                    <span className="text-xs text-[var(--ink-muted)]">•</span>
                    <span className="text-xs text-[var(--ink-secondary)] font-medium">
                      Campus Campina Grande
                    </span>
                  </div>
                  <h1 className="text-xl sm:text-2xl font-extrabold text-[var(--ink-primary)] skeuo-letterpress-light tracking-tight mt-1">
                    Ensino & Registro Acadêmico
                  </h1>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0 flex-wrap">
                <button
                  type="button"
                  onClick={() => setIsDeclaracaoOpen(true)}
                  className="skeuo-btn-emerald text-xs font-bold"
                >
                  <FileCheck className="w-3.5 h-3.5" />
                  <span>Declaração de Matrícula</span>
                </button>

                <button
                  type="button"
                  onClick={() => setIsBoletimOpen(true)}
                  className="skeuo-btn-chrome text-xs"
                >
                  <Award className="w-3.5 h-3.5 text-[var(--ink-secondary)]" />
                  <span>Boletim</span>
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <motion.div
              whileHover={{ y: -2 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="skeuo-card p-4 sm:p-5 flex items-center gap-3.5"
            >
              <div className="skeuo-icon-chip is-lg is-mint">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10.5px] font-bold text-[var(--ink-muted)] uppercase tracking-[0.06em] skeuo-letterpress-light block">
                  CRE Acumulado
                </span>
                <span className="text-lg font-extrabold text-[var(--emerald-primary)] skeuo-letterpress-light tabular-nums block">
                  81,71
                </span>
              </div>
            </motion.div>

            <motion.div
              whileHover={{ y: -2 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="skeuo-card p-4 sm:p-5 flex items-center gap-3.5"
            >
              <div className="skeuo-icon-chip is-lg is-info">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10.5px] font-bold text-[var(--ink-muted)] uppercase tracking-[0.06em] skeuo-letterpress-light block">
                  Integralização
                </span>
                <span className="text-lg font-extrabold text-[var(--ink-primary)] skeuo-letterpress-light tabular-nums block">
                  37,6% (1.280h)
                </span>
              </div>
            </motion.div>

            <motion.div
              whileHover={{ y: -2 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="skeuo-card p-4 sm:p-5 flex items-center gap-3.5"
            >
              <div className="skeuo-icon-chip is-lg is-mint">
                <BookOpen className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10.5px] font-bold text-[var(--ink-muted)] uppercase tracking-[0.06em] skeuo-letterpress-light block">
                  Turmas Virtuais
                </span>
                <span className="text-lg font-extrabold text-[var(--ink-primary)] skeuo-letterpress-light tabular-nums block">
                  4 Ativas (2026.1)
                </span>
              </div>
            </motion.div>

            <motion.div
              whileHover={{ y: -2 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="skeuo-card p-4 sm:p-5 flex items-center gap-3.5"
            >
              <div className="skeuo-icon-chip is-lg is-amber">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10.5px] font-bold text-[var(--ink-muted)] uppercase tracking-[0.06em] skeuo-letterpress-light block">
                  Frequência Média
                </span>
                <span className="text-lg font-extrabold text-[var(--ink-primary)] skeuo-letterpress-light tabular-nums block">
                  97,2%
                </span>
              </div>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-4 xl:col-span-3 lg:sticky lg:top-20">
              <EnsinoNavTree
                activeId={activeSection}
                onSelect={(id) => setActiveSection(id)}
              />
            </div>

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

                {(activeSection === 'estagios' || activeSection === 'jovem-aprendiz') && (
                  <motion.div
                    key="estagios-afins"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <EstagiosAfinsView
                      activeTab={activeSection}
                      onTabChange={(nextTab) => setActiveSection(nextTab)}
                    />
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

        <footer className="skeuo-footer py-6 px-4 sm:px-8 text-xs mt-auto">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 skeuo-letterpress-dark">
              <ShieldCheck className="w-4 h-4 text-[var(--emerald-led)] shrink-0" />
              <span>
                SUAP • Diretoria de Ensino (DEN) • Instituto Federal da Paraíba
              </span>
            </div>

            <div className="flex items-center gap-3 text-[var(--skeuo-footer-ink-muted)] skeuo-letterpress-dark">
              <span>Portaria Normativa IFPB</span>
              <span>•</span>
              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="skeuo-aux-btn hover:text-white text-[var(--skeuo-footer-ink)] font-semibold cursor-pointer px-1"
              >
                Topo da página ↑
              </button>
            </div>
          </div>
        </footer>
      </div>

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
