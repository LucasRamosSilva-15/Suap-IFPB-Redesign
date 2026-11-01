'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { DashboardSidebar } from '../../../presentation/components/dashboard/DashboardSidebar';
import { DashboardTopbar } from '../../../presentation/components/dashboard/DashboardTopbar';
import { ProfileHeaderCard } from '../../../presentation/components/dashboard/profile/ProfileHeaderCard';
import { ProfileTabsNav } from '../../../presentation/components/dashboard/profile/ProfileTabsNav';
import { DadosGeraisCard } from '../../../presentation/components/dashboard/profile/DadosGeraisCard';
import { DadosFamiliaresCard } from '../../../presentation/components/dashboard/profile/DadosFamiliaresCard';
import { DocumentosCard } from '../../../presentation/components/dashboard/profile/DocumentosCard';
import { ContatoCard } from '../../../presentation/components/dashboard/profile/ContatoCard';
import { DadosEscolaresAnterioresCard } from '../../../presentation/components/dashboard/profile/DadosEscolaresAnterioresCard';
import { EditProfileModal } from '../../../presentation/components/dashboard/profile/EditProfileModal';
import { BoletimCompletoView } from '../../../presentation/components/dashboard/boletim/BoletimCompletoView';
import { JustificativaFaltasView } from '../../../presentation/components/dashboard/faltas/JustificativaFaltasView';

// Modais Globais
import { CommandPaletteModal } from '../../../presentation/components/dashboard/modals/CommandPaletteModal';
import { NotificationsDrawer } from '../../../presentation/components/dashboard/modals/NotificationsDrawer';
import { BoletimModal } from '../../../presentation/components/dashboard/modals/BoletimModal';
import { DeclaracaoMatriculaModal } from '../../../presentation/components/dashboard/modals/DeclaracaoMatriculaModal';
import { NovoRequerimentoModal } from '../../../presentation/components/dashboard/modals/NovoRequerimentoModal';
import { getBoletimAluno } from '../../../presentation/lib/api';
import { ShieldCheck, BookOpen, GraduationCap, History, Layers } from 'lucide-react';

export default function PerfilPage() {
  const [collapsed, setCollapsed] = useState(false);
  const [activeTab, setActiveTab] = useState('dados-pessoais');

  // Modais
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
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
      {/* Sidebar */}
      <DashboardSidebar
        collapsed={collapsed}
        onToggleCollapse={() => setCollapsed(!collapsed)}
        activeItem="ensino"
        onSelectItem={(item) => {
          if (item === 'inicio') window.location.href = '/dashboard';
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
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto space-y-6"
        >
          {/* Card Hero com Foto e Metadados do Aluno */}
          <ProfileHeaderCard
            onEdit={() => setIsEditModalOpen(true)}
            onPrint={() => window.print()}
          />

          {/* Navegação por Abas do SUAP */}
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

          {/* Conteúdo da Aba Ativa */}
          <AnimatePresence mode="wait">
            {activeTab === 'dados-pessoais' ? (
              <motion.div
                key="dados-pessoais"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="space-y-6"
              >
                {/* 1. Dados Gerais */}
                <DadosGeraisCard />

                {/* 2. Dados Familiares */}
                <DadosFamiliaresCard />

                {/* 3. Documentos */}
                <DocumentosCard />

                {/* 4. Contato & Endereço */}
                <ContatoCard />

                {/* 5. Dados Escolares Anteriores */}
                <DadosEscolaresAnterioresCard />
              </motion.div>
            ) : activeTab === 'boletins' ? (
              <motion.div
                key="boletins"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
              >
                <BoletimCompletoView />
              </motion.div>
            ) : activeTab === 'justificativa-faltas' ? (
              <motion.div
                key="justificativa-faltas"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
              >
                <JustificativaFaltasView onSolicitarNovo={() => setIsRequerimentoOpen(true)} />
              </motion.div>
            ) : (
              <motion.div
                key="outra-aba"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="bg-white rounded-2xl border border-slate-200 p-8 text-center space-y-4 shadow-sm"
              >
                <div className="w-12 h-12 rounded-full bg-emerald-100 text-[#006633] flex items-center justify-center mx-auto">
                  <BookOpen className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900">
                    Módulo de Consulta: {activeTab.toUpperCase()}
                  </h3>
                  <p className="text-xs text-slate-500 max-w-md mx-auto mt-1">
                    Os registros acadêmicos integrados desta seção estão sincronizados com a base oficial do SUAP IFPB.
                  </p>
                </div>
                <div className="pt-2 flex justify-center gap-2">
                  <button
                    onClick={() => setActiveTab('dados-pessoais')}
                    className="px-4 py-2 bg-[#006633] text-white text-xs font-bold rounded-xl hover:bg-emerald-800 transition-colors cursor-pointer"
                  >
                    Voltar aos Dados Pessoais
                  </button>
                  <button
                    onClick={() => setIsBoletimOpen(true)}
                    className="px-4 py-2 bg-slate-100 text-slate-700 text-xs font-semibold rounded-xl hover:bg-slate-200 transition-colors cursor-pointer"
                  >
                    Abrir Boletim
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.main>

        {/* Rodapé Institucional */}
        <footer className="border-t border-slate-200 bg-white py-6 px-4 sm:px-8 text-xs text-slate-500 mt-auto">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#006633]" />
              <span>
                SUAP • Sistema Unificado de Administração Pública • Instituto Federal da Paraíba
              </span>
            </div>

            <div className="flex items-center gap-3 text-slate-400">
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

      {/* Modais */}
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

