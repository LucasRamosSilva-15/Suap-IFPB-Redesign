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
  CentralServicosNavTree,
  CentralSubmenuId,
  ListarAreasServicoView,
  MeusChamadosView,
  NovoChamadoModal,
  AreaServico,
} from '@/presentation/components/pages/central-servicos';
import {
  BoletimModal,
  DeclaracaoMatriculaModal,
  NovoRequerimentoModal,
} from '@/presentation/components/pages/dashboard';
import { getBoletimAluno } from '@/presentation/lib/api';
import { ShieldCheck, Headphones, PlusCircle } from 'lucide-react';

export default function CentralServicosPage() {
  const [collapsed, setCollapsed] = useState(false);
  const [activeSection, setActiveSection] = useState<CentralSubmenuId>('abrir-chamado');

  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [isBoletimOpen, setIsBoletimOpen] = useState(false);
  const [isDeclaracaoOpen, setIsDeclaracaoOpen] = useState(false);
  const [isRequerimentoOpen, setIsRequerimentoOpen] = useState(false);

  const [isNovoChamadoOpen, setIsNovoChamadoOpen] = useState(false);
  const [selectedArea, setSelectedArea] = useState<AreaServico | null>(null);

  const [disciplinas, setDisciplinas] = useState<any[]>([]);

  useEffect(() => {
    getBoletimAluno('202410040002').then((res) => {
      if (res && res.disciplinas) {
        setDisciplinas(res.disciplinas);
      }
    });
  }, []);

  const handleSelectAreaForTicket = (area: AreaServico) => {
    setSelectedArea(area);
    setIsNovoChamadoOpen(true);
  };

  return (
    <div className="relative min-h-screen bg-[#f8fafc] text-slate-900 flex">
      <DashboardSidebar
        collapsed={collapsed}
        onToggleCollapse={() => setCollapsed(!collapsed)}
        activeItem="central-servicos"
        onSelectItem={(item) => {
          if (item === 'inicio') window.location.href = '/dashboard';
          if (item === 'administracao') window.location.href = '/dashboard/administracao';
          if (item === 'atividades-estudantis') window.location.href = '/dashboard/atividades-estudantis';
          if (item === 'ensino') window.location.href = '/dashboard/perfil';
        }}
      />

      <div
        className={`flex-1 flex flex-col min-h-screen transition-all duration-300 ease-in-out ${
          collapsed ? 'ml-20' : 'ml-64'
        }`}
      >
        <DashboardTopbar
          collapsed={collapsed}
          onOpenNotifications={() => setIsNotificationsOpen(true)}
          unreadCount={3}
          onOpenSearch={() => setIsCommandPaletteOpen(true)}
        />

        <motion.main
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto space-y-6"
        >
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <span>Início</span>
            <span>›</span>
            <span>Central de Serviços</span>
            <span>›</span>
            <span className="font-semibold text-slate-800">
              {activeSection === 'abrir-chamado'
                ? 'Abrir Chamado'
                : activeSection === 'meus-chamados'
                ? 'Meus Chamados'
                : 'Perguntas Frequentes'}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-4 xl:col-span-3 lg:sticky lg:top-20">
              <CentralServicosNavTree
                activeId={activeSection}
                onSelect={(id) => setActiveSection(id)}
              />
            </div>

            <div className="lg:col-span-8 xl:col-span-9">
              <AnimatePresence mode="wait">
                {activeSection === 'abrir-chamado' ? (
                  <motion.div
                    key="abrir-chamado"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <ListarAreasServicoView
                      modo="abrir-chamado"
                      onSelectAreaForTicket={handleSelectAreaForTicket}
                    />
                  </motion.div>
                ) : activeSection === 'perguntas-frequentes' ? (
                  <motion.div
                    key="perguntas-frequentes"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <ListarAreasServicoView
                      modo="perguntas-frequentes"
                      onSelectAreaForTicket={handleSelectAreaForTicket}
                    />
                  </motion.div>
                ) : (
                  <motion.div
                    key="meus-chamados"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <MeusChamadosView onAbrirNovo={() => setActiveSection('abrir-chamado')} />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.main>

        <footer className="border-t border-slate-200 bg-white py-6 px-4 sm:px-8 text-xs text-slate-500 mt-auto">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#006633]" />
              <span>
                SUAP • Central de Serviços & Atendimento • Instituto Federal da Paraíba
              </span>
            </div>

            <div className="flex items-center gap-3 text-slate-400">
              <button
                onClick={() => window.print()}
                className="hover:text-slate-800 cursor-pointer"
              >
                Imprimir
              </button>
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

      <NovoChamadoModal
        isOpen={isNovoChamadoOpen}
        onClose={() => setIsNovoChamadoOpen(false)}
        area={selectedArea}
        onCreated={() => setActiveSection('meus-chamados')}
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

