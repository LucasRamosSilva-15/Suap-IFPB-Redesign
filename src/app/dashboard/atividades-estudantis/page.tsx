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
  AtividadesEstudantisNavTree,
  AtividadesSubmenuId,
  RestauranteAusentesView,
} from '@/presentation/components/pages/atividades-estudantis';
import {
  BoletimModal,
  DeclaracaoMatriculaModal,
  NovoRequerimentoModal,
} from '@/presentation/components/pages/dashboard';
import { getBoletimAluno } from '@/presentation/lib/api';
import { ShieldCheck, GraduationCap } from 'lucide-react';

export default function AtividadesEstudantisPage() {
  const [collapsed, setCollapsed] = useState(false);
  const [activeSection, setActiveSection] = useState<AtividadesSubmenuId>('ausentes');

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

  return (
    <div className="relative min-h-screen bg-[#f8fafc] text-slate-900 flex">
      {/* Sidebar do SUAP */}
      <DashboardSidebar
        collapsed={collapsed}
        onToggleCollapse={() => setCollapsed(!collapsed)}
        activeItem="atividades-estudantis"
        onSelectItem={(item) => {
          if (item === 'inicio') window.location.href = '/dashboard';
          if (item === 'administracao') window.location.href = '/dashboard/administracao';
          if (item === 'central-servicos') window.location.href = '/dashboard/central-servicos';
          if (item === 'ensino') window.location.href = '/dashboard/perfil';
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

        {/* Main Content */}
        <motion.main
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto space-y-6"
        >
          {/* Breadcrumb e Título */}
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <span>Início</span>
            <span>›</span>
            <span>Atividades Estudantis</span>
            <span>›</span>
            <span>Restaurante</span>
            <span>›</span>
            <span className="font-semibold text-slate-800">Ausentes</span>
          </div>

          {/* Layout Principal: NavTree à esquerda + Conteúdo à direita */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-4 xl:col-span-3 lg:sticky lg:top-20">
              <AtividadesEstudantisNavTree
                activeId={activeSection}
                onSelect={(id) => setActiveSection(id)}
              />
            </div>

            <div className="lg:col-span-8 xl:col-span-9">
              <RestauranteAusentesView activeSubmenu={activeSection} />
            </div>
          </div>
        </motion.main>

        {/* Rodapé Institucional */}
        <footer className="border-t border-slate-200 bg-white py-6 px-4 sm:px-8 text-xs text-slate-500 mt-auto">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#006633]" />
              <span>
                SUAP • Atividades Estudantis • Instituto Federal da Paraíba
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

