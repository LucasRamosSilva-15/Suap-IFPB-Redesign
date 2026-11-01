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

// Dados da API Clean Architecture
import { getBoletimAluno, getRequerimentosAluno } from '@/presentation/lib/api';
import { ShieldCheck, Heart } from 'lucide-react';

export default function DashboardPage() {
  const [collapsed, setCollapsed] = useState(false);
  const [activeItem, setActiveItem] = useState('inicio');

  // Modals & Drawers
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isBoletimOpen, setIsBoletimOpen] = useState(false);
  const [isDeclaracaoOpen, setIsDeclaracaoOpen] = useState(false);
  const [isRequerimentoOpen, setIsRequerimentoOpen] = useState(false);
  const [reqModalType, setReqModalType] = useState('Justificativa de Falta');
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);

  // Dados do Aluno
  const [disciplinas, setDisciplinas] = useState<any[]>([]);
  const [requerimentos, setRequerimentos] = useState<any[]>([]);

  useEffect(() => {
    // Carrega boletim e requerimentos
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

  const handleOpenRequerimento = (type?: string) => {
    if (type) setReqModalType(type);
    setIsRequerimentoOpen(true);
  };

  const handleRequerimentoCreated = (newReq: any) => {
    setRequerimentos((prev) => [newReq, ...prev]);
  };

  return (
    <div className="relative min-h-screen bg-[#f8fafc] text-slate-900 flex">
      {/* Barra Lateral / Sidebar */}
      <DashboardSidebar
        collapsed={collapsed}
        onToggleCollapse={() => setCollapsed(!collapsed)}
        activeItem={activeItem}
        onSelectItem={(item) => setActiveItem(item)}
      />

      {/* Conteúdo Principal */}
      <div
        className={`flex-1 flex flex-col min-h-screen transition-all duration-300 ease-in-out ${
          collapsed ? 'ml-20' : 'ml-64'
        }`}
      >
        {/* Barra Superior / Topbar */}
        <DashboardTopbar
          collapsed={collapsed}
          onOpenNotifications={() => setIsNotificationsOpen(true)}
          unreadCount={3}
          onOpenSearch={() => setIsCommandPaletteOpen(true)}
        />

        {/* Canvas da Dashboard com Animação de Entrada Orquestrada e Escalonada */}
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
          {/* Card Hero com Saudação e Resumo Acadêmico */}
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

          {/* Bento Grid: Linha 1 (Aulas de Hoje & Documentos Oficiais) */}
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

          {/* Bento Grid: Linha 2 (Processos/Requerimentos & Ambientes Virtuais) */}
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

          {/* Bento Grid: Linha 3 (Estágio e TCC & Assistência Estudantil) */}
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

          {/* Bento Grid: Linha 4 (Calendário Acadêmico & Notícias do Portal) */}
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

          {/* Bento Grid: Linha 5 (Manuais do Sistema & Logout Automático) */}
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

        {/* Rodapé da Dashboard (Fiel ao rodapé oficial do SUAP) */}
        <footer className="border-t border-slate-200 bg-white py-6 px-4 sm:px-8 text-xs text-slate-500 mt-auto">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#006633]" />
              <span>
                Desenvolvimento IFRN / IFPB • Diretoria de Tecnologia da Informação (DTI)
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-3 text-slate-400">
              <span>Última extração do SIAPE: 19/10/2026 19:04:14</span>
              <span>•</span>
              <button
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="hover:text-slate-800 text-[#006633] font-semibold cursor-pointer"
              >
                Topo da página ↑
              </button>
            </div>
          </div>
        </footer>
      </div>

      {/* Modais Globais Interativos */}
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

