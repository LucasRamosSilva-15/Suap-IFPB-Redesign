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
import { ShieldCheck, PlusCircle, Printer, PieChart, Sparkles } from 'lucide-react';

export default function AdministracaoPage() {
  const [collapsed, setCollapsed] = useState(false);
  const [activeSection, setActiveSection] = useState<AdminSubmenuId>('boletins');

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
        activeItem="administracao"
        onSelectItem={(item) => {
          if (item === 'inicio') window.location.href = '/dashboard';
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

        {/* Main Content com Animação Orquestrada */}
        <motion.main
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto space-y-6"
        >
          {/* Header Card de Administração */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="p-6 sm:p-7 bg-white rounded-2xl border border-slate-200 shadow-sm relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-bl from-emerald-100/50 via-teal-50/20 to-transparent pointer-events-none rounded-full blur-3xl -z-0" />

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative z-10">
              <div>
                <div className="flex items-center gap-2 text-xs text-slate-500 mb-1">
                  <span>Início</span>
                  <span>›</span>
                  <span className="font-semibold text-slate-800">Administração</span>
                </div>

                <div className="flex items-center gap-2.5">
                  <motion.div
                    whileHover={{ rotate: 90 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                    className="w-9 h-9 rounded-xl bg-slate-900 text-white flex items-center justify-center font-bold shadow-xs cursor-pointer"
                  >
                    <PieChart className="w-5 h-5 text-emerald-400" />
                  </motion.div>
                  <div>
                    <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                      Administração & Processos
                    </h1>
                    <p className="text-xs text-slate-500">
                      Boletins de serviço, documentos eletrônicos, processos digitais e protocolo do IFPB
                    </p>
                  </div>
                </div>
              </div>

              {/* Ações Rápidas */}
              <div className="flex items-center gap-2 shrink-0">
                <motion.button
                  whileHover={{ scale: 1.03, y: -1 }}
                  whileTap={{ scale: 0.97 }}
                  type="button"
                  onClick={() => setIsRequerimentoOpen(true)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#006633] hover:bg-emerald-800 text-white text-xs font-bold shadow-xs transition-colors cursor-pointer"
                >
                  <PlusCircle className="w-3.5 h-3.5" />
                  <span>Novo Requerimento</span>
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.03, y: -1 }}
                  whileTap={{ scale: 0.97 }}
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold border border-slate-200 transition-colors cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Imprimir</span>
                </motion.button>
              </div>
            </div>
          </motion.div>

          {/* Bento Grid Stats */}
          <AdministracaoStatsCards />

          {/* Layout Principal em 2 Colunas: Menu Tree Oficial (à esquerda) + Visualização do Módulo (à direita) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Coluna da Esquerda: Menu Tree idêntico à imagem enviada */}
            <div className="lg:col-span-4 xl:col-span-3 lg:sticky lg:top-20">
              <AdministracaoNavTree
                activeId={activeSection}
                onSelect={(id) => setActiveSection(id)}
              />
            </div>

            {/* Coluna da Direita: Módulo Ativo com Transições Fluidas */}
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
                    <BoletinsServicoView initialTab={activeSection} />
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
                    key={`docs-view-${activeSection}`}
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
                    />
                  </motion.div>
                ) : activeSection === 'processos' || activeSection === 'processos-requerimentos' ? (
                  <motion.div
                    key={`processos-view-${activeSection}`}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <ProcessosEletronicosView initialType={activeSection} />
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

        {/* Rodapé Institucional */}
        <footer className="border-t border-slate-200 bg-white py-6 px-4 sm:px-8 text-xs text-slate-500 mt-auto">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#006633]" />
              <span>
                SUAP • Módulo de Administração & Processos • Instituto Federal da Paraíba
              </span>
            </div>

            <div className="flex items-center gap-3 text-slate-400">
              <span>ICP-Brasil / ICP-Edu Ativo</span>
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

