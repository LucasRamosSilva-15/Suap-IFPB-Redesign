'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import {
  DashboardSidebar,
  DashboardTopbar,
  NotificationsDrawer,
  CommandPaletteModal,
} from '@/presentation/components/shared';
import {
  DashboardHero,
  TodayScheduleCard,
  QuickDocumentsCard,
  RequestsProcessesCard,
  VirtualEnvironmentsCard,
  InternshipTccCard,
  SocialAssistanceCard,
  AcademicCalendarCard,
  InstitutionalNewsCard,
  SystemManualsAndSessionCard,
  BoletimModal,
  DeclaracaoMatriculaModal,
  NovoRequerimentoModal,
} from '@/presentation/components/pages/dashboard';

import { getBoletimAluno, getRequerimentosAluno } from '@/presentation/lib/api';
import { ShieldCheck } from 'lucide-react';

interface DisciplinaResumo {
  codigo?: string;
  nome?: string;
  [key: string]: unknown;
}

interface RequerimentoResumo {
  id: string;
  tipo: string;
  assunto: string;
  status: string;
  dataCriacao: string;
  setor: string;
  resposta?: string;
}

export default function DashboardPage() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeItem, setActiveItem] = useState('inicio');

  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isBoletimOpen, setIsBoletimOpen] = useState(false);
  const [isDeclaracaoOpen, setIsDeclaracaoOpen] = useState(false);
  const [isRequerimentoOpen, setIsRequerimentoOpen] = useState(false);
  const [reqModalType, setReqModalType] = useState('Justificativa de Falta');
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);

  const [disciplinas, setDisciplinas] = useState<DisciplinaResumo[]>([]);
  const [requerimentos, setRequerimentos] = useState<RequerimentoResumo[]>([]);

  useEffect(() => {
    getBoletimAluno('20241014040001').then((res) => {
      if (res && res.disciplinas) {
        setDisciplinas(res.disciplinas);
      }
    });

    getRequerimentosAluno('20241014040001').then((res) => {
      if (res && Array.isArray(res)) {
        setRequerimentos(res);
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

  const handleOpenRequerimento = (type?: string) => {
    if (type) setReqModalType(type);
    setIsRequerimentoOpen(true);
  };

  const handleRequerimentoCreated = (newReq: RequerimentoResumo) => {
    setRequerimentos((prev) => [newReq, ...prev]);
  };

  return (
    <div className="relative min-h-screen skeuo-canvas-linen flex selection:bg-[var(--emerald-primary)] selection:text-white">
      <DashboardSidebar
        collapsed={collapsed}
        onToggleCollapse={() => setCollapsed(!collapsed)}
        activeItem={activeItem}
        onSelectItem={(item) => setActiveItem(item)}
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
          initial="hidden"
          animate="show"
          variants={{
            hidden: { opacity: 0 },
            show: {
              opacity: 1,
              transition: {
                staggerChildren: 0.07,
                delayChildren: 0.05,
              },
            },
          }}
          className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto space-y-6"
        >
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 16 },
              show: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] },
              },
            }}
          >
            <DashboardHero
              onOpenBoletim={() => setIsBoletimOpen(true)}
              onOpenDeclaracao={() => setIsDeclaracaoOpen(true)}
              onOpenRequerimento={() => handleOpenRequerimento('Justificativa de Falta')}
            />
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 16 },
                show: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] },
                },
              }}
              whileHover={{ y: -3, transition: { duration: 0.2 } }}
              className="h-full"
            >
              <TodayScheduleCard />
            </motion.div>

            <motion.div
              variants={{
                hidden: { opacity: 0, y: 16 },
                show: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] },
                },
              }}
              whileHover={{ y: -3, transition: { duration: 0.2 } }}
              className="h-full"
            >
              <QuickDocumentsCard
                onOpenBoletim={() => setIsBoletimOpen(true)}
                onOpenDeclaracao={() => setIsDeclaracaoOpen(true)}
              />
            </motion.div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 16 },
                show: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] },
                },
              }}
              whileHover={{ y: -3, transition: { duration: 0.2 } }}
              className="h-full"
            >
              <RequestsProcessesCard
                requerimentos={requerimentos}
                onOpenNovoRequerimento={handleOpenRequerimento}
              />
            </motion.div>

            <motion.div
              variants={{
                hidden: { opacity: 0, y: 16 },
                show: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] },
                },
              }}
              whileHover={{ y: -3, transition: { duration: 0.2 } }}
              className="h-full"
            >
              <VirtualEnvironmentsCard />
            </motion.div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 16 },
                show: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] },
                },
              }}
              whileHover={{ y: -3, transition: { duration: 0.2 } }}
              className="h-full"
            >
              <InternshipTccCard />
            </motion.div>

            <motion.div
              variants={{
                hidden: { opacity: 0, y: 16 },
                show: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] },
                },
              }}
              whileHover={{ y: -3, transition: { duration: 0.2 } }}
              className="h-full"
            >
              <SocialAssistanceCard />
            </motion.div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 16 },
                show: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] },
                },
              }}
              whileHover={{ y: -3, transition: { duration: 0.2 } }}
              className="h-full"
            >
              <AcademicCalendarCard />
            </motion.div>

            <motion.div
              variants={{
                hidden: { opacity: 0, y: 16 },
                show: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] },
                },
              }}
              whileHover={{ y: -3, transition: { duration: 0.2 } }}
              className="h-full"
            >
              <InstitutionalNewsCard />
            </motion.div>
          </div>

          <motion.div
            variants={{
              hidden: { opacity: 0, y: 16 },
              show: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] },
              },
            }}
            whileHover={{ y: -2, transition: { duration: 0.2 } }}
          >
            <SystemManualsAndSessionCard />
          </motion.div>
        </motion.main>

        <footer className="skeuo-footer py-6 px-4 sm:px-8 text-xs mt-auto">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 skeuo-letterpress-dark">
              <ShieldCheck className="w-4 h-4 text-[var(--emerald-led)] shrink-0" />
              <span>
                Desenvolvimento IFRN / IFPB • Diretoria de Tecnologia da Informação (DTI)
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
        initialType={reqModalType}
        onCreated={handleRequerimentoCreated}
      />

      <CommandPaletteModal
        isOpen={isCommandPaletteOpen}
        onClose={() => setIsCommandPaletteOpen(false)}
        onOpenBoletim={() => setIsBoletimOpen(true)}
        onOpenDeclaracao={() => setIsDeclaracaoOpen(true)}
        onOpenRequerimento={handleOpenRequerimento}
      />

      <NotificationsDrawer
        isOpen={isNotificationsOpen}
        onClose={() => setIsNotificationsOpen(false)}
      />
    </div>
  );
}

