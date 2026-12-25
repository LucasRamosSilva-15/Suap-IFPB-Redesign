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
  ProfileHeaderCard,
  ProfileTabsNav,
  EditProfileModal,
  DadosGeraisCard,
  DadosFamiliaresCard,
  DocumentosCard,
  ContatoCard,
  DadosEscolaresAnterioresCard,
  BoletimCompletoView,
  JustificativaFaltasView,
  TabTableView,
  TAB_CONFIGS,
} from '@/presentation/components/pages/perfil';
import {
  BoletimModal,
  DeclaracaoMatriculaModal,
  NovoRequerimentoModal,
} from '@/presentation/components/pages/dashboard';
import { getBoletimAluno } from '@/presentation/lib/api';
import { ShieldCheck, BookOpen } from 'lucide-react';

interface DisciplinaResumo {
  codigo?: string;
  nome?: string;
  [key: string]: unknown;
}

export default function PerfilPage() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('dados-pessoais');

  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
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
        activeItem=""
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
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto space-y-6"
        >
          <ProfileHeaderCard
            onEdit={() => setIsEditModalOpen(true)}
            onPrint={() => window.print()}
          />

          <ProfileTabsNav
            activeTab={activeTab}
            onTabChange={(tab) => {
              if (tab === 'historico') {
                setIsDeclaracaoOpen(true);
              } else {
                setActiveTab(tab);
              }
            }}
          />

          <AnimatePresence mode="wait">
            {activeTab === 'dados-pessoais' ? (
              <motion.div
                key="dados-pessoais"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-6"
              >
                <DadosGeraisCard />

                <DadosFamiliaresCard />

                <DocumentosCard />

                <ContatoCard />

                <DadosEscolaresAnterioresCard />
              </motion.div>
            ) : activeTab === 'boletins' ? (
              <motion.div
                key="boletins"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              >
                <BoletimCompletoView />
              </motion.div>
            ) : activeTab === 'justificativa-faltas' ? (
              <motion.div
                key="justificativa-faltas"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              >
                <JustificativaFaltasView onSolicitarNovo={() => setIsRequerimentoOpen(true)} />
              </motion.div>
            ) : TAB_CONFIGS[activeTab] ? (
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              >
                <TabTableView
                  config={{
                    ...TAB_CONFIGS[activeTab],
                    onBotaoAcao: () => setIsRequerimentoOpen(true),
                  }}
                />
              </motion.div>
            ) : (
              <motion.div
                key="outra-aba"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="skeuo-card p-8 text-center space-y-4"
              >
                <div className="skeuo-icon-chip is-lg is-mint mx-auto">
                  <BookOpen className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-[var(--ink-primary)] skeuo-letterpress-light">
                    Módulo de Consulta: {activeTab.toUpperCase()}
                  </h3>
                  <p className="text-xs text-[var(--ink-secondary)] max-w-md mx-auto mt-1">
                    Os registros acadêmicos integrados desta seção estão sincronizados com a base oficial do SUAP IFPB.
                  </p>
                </div>
                <div className="pt-2 flex justify-center gap-2 flex-wrap">
                  <button
                    type="button"
                    onClick={() => setActiveTab('dados-pessoais')}
                    className="skeuo-btn-emerald is-sm"
                  >
                    Voltar aos Dados Pessoais
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsBoletimOpen(true)}
                    className="skeuo-btn-chrome is-sm"
                  >
                    Abrir Boletim
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.main>

        <footer className="skeuo-footer py-6 px-4 sm:px-8 text-xs mt-auto">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 skeuo-letterpress-dark">
              <ShieldCheck className="w-4 h-4 text-[var(--emerald-led)] shrink-0" />
              <span>
                SUAP • Sistema Unificado de Administração Pública • Instituto Federal da Paraíba
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-3 text-[var(--skeuo-footer-ink-muted)] skeuo-letterpress-dark">
              <span>Última extração do SIAPE: 19/10/2026 19:04:14</span>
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

      <EditProfileModal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
      />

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
