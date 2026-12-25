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
  AdministracaoNavTree,
  AdminSubmenuId,
  AdministracaoStatsCards,
  BoletinsServicoView,
  CertificadosDigitaisView,
  DocumentosEletronicosView,
  ProcessosEletronicosView,
  ProtocoloView,
} from '@/presentation/components/pages/administracao';
import {
  BoletimModal,
  DeclaracaoMatriculaModal,
  NovoRequerimentoModal,
} from '@/presentation/components/pages/dashboard';
import { getBoletimAluno } from '@/presentation/lib/api';
import { ShieldCheck, PlusCircle, Printer, PieChart } from 'lucide-react';

interface DisciplinaResumo {
  codigo?: string;
  nome?: string;
  [key: string]: unknown;
}

export default function AdministracaoPage() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<AdminSubmenuId>('boletins');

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
        activeItem="administracao"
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
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="p-6 sm:p-7 skeuo-card is-hero relative overflow-hidden"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative z-10">
                <div>
                  <div className="flex items-center gap-2 text-xs text-[var(--ink-muted)] mb-1.5">
                    <span>Início</span>
                    <span>›</span>
                    <span className="font-semibold text-[var(--ink-primary)]">Administração</span>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="skeuo-icon-chip is-lg is-emerald">
                      <PieChart className="w-5 h-5" />
                    </div>
                    <div>
                      <h1 className="text-xl sm:text-2xl font-extrabold text-[var(--ink-primary)] skeuo-letterpress-light tracking-tight">
                        Administração & Processos
                      </h1>
                      <p className="text-xs text-[var(--ink-secondary)]">
                        Boletins de serviço, documentos eletrônicos, processos digitais e protocolo do IFPB
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setIsRequerimentoOpen(true)}
                    className="skeuo-btn-emerald text-xs font-bold"
                  >
                    <PlusCircle className="w-3.5 h-3.5" />
                    <span>Novo Requerimento</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="skeuo-btn-chrome text-xs"
                  >
                    <Printer className="w-3.5 h-3.5 text-[var(--ink-secondary)]" />
                    <span className="hidden sm:inline">Imprimir</span>
                  </button>
                </div>
              </div>
            </motion.div>

            <AdministracaoStatsCards />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-4 xl:col-span-3 lg:sticky lg:top-20">
                <AdministracaoNavTree
                  activeId={activeSection}
                  onSelect={(id) => setActiveSection(id)}
                />
              </div>

              <div className="lg:col-span-8 xl:col-span-9">
                <AnimatePresence mode="wait">
                  {activeSection === 'boletins' || activeSection === 'boletins-programados' ? (
                    <motion.div
                      key="boletins-view"
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -12 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <BoletinsServicoView
                        initialTab={activeSection}
                        onTabChange={(nextTab) => setActiveSection(nextTab)}
                      />
                    </motion.div>
                  ) : activeSection === 'certificados-digitais' ? (
                    <motion.div
                      key="certificados-view"
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -12 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <CertificadosDigitaisView />
                    </motion.div>
                  ) : activeSection === 'docs-cadastros' ||
                    activeSection === 'docs-dashboard' ||
                    activeSection === 'docs-documentos' ||
                    activeSection === 'docs-permissoes' ? (
                    <motion.div
                      key="docs-view"
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -12 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <DocumentosEletronicosView
                        initialSubTab={
                          activeSection === 'docs-cadastros'
                            ? 'cadastros'
                            : activeSection === 'docs-dashboard'
                            ? 'dashboard'
                            : activeSection === 'docs-permissoes'
                            ? 'permissoes'
                            : 'documentos'
                        }
                        onSubTabChange={(nextSubTab) => {
                          setActiveSection(
                            nextSubTab === 'cadastros'
                              ? 'docs-cadastros'
                              : nextSubTab === 'dashboard'
                              ? 'docs-dashboard'
                              : nextSubTab === 'permissoes'
                              ? 'docs-permissoes'
                              : 'docs-documentos'
                          );
                        }}
                      />
                    </motion.div>
                  ) : activeSection === 'processos' || activeSection === 'processos-requerimentos' ? (
                    <motion.div
                      key="processos-view"
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -12 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <ProcessosEletronicosView
                        initialType={activeSection}
                        onTypeChange={(nextType) => setActiveSection(nextType)}
                      />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="protocolo-view"
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -12 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <ProtocoloView />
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
                  SUAP • Módulo de Administração & Processos • Instituto Federal da Paraíba
                </span>
              </div>

              <div className="flex items-center gap-3 text-[var(--skeuo-footer-ink-muted)] skeuo-letterpress-dark">
                <span>ICP-Brasil / ICP-Edu Ativo</span>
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
