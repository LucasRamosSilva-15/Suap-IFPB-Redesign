'use client';

import React from 'react';
import Link from 'next/link';
import {
  Bell,
  Search,
  Grid,
  Building,
  Calendar,
  LogOut,
  HelpCircle,
  ExternalLink,
  Sparkles,
} from 'lucide-react';
import { motion } from 'motion/react';

interface DashboardTopbarProps {
  collapsed: boolean;
  onOpenNotifications: () => void;
  unreadCount?: number;
  onOpenSearch: () => void;
}

export function DashboardTopbar({
  collapsed,
  onOpenNotifications,
  unreadCount = 3,
  onOpenSearch,
}: DashboardTopbarProps) {
  return (
    <header className="sticky top-0 z-30 w-full h-16 bg-white/95 backdrop-blur-md border-b border-slate-200 px-4 sm:px-8 flex items-center justify-between">
      {/* Esquerda: Identificação do Campus e Período */}
      <div className="flex items-center gap-3">
        <div className="hidden sm:flex items-center gap-2 px-2.5 py-1 rounded-lg bg-emerald-50 border border-emerald-200/70 text-xs font-semibold text-[#006633]">
          <Building className="w-3.5 h-3.5 text-[#006633]" />
          <span>IFPB • Campus João Pessoa</span>
        </div>

        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-100 border border-slate-200 text-xs font-semibold text-slate-700">
          <Calendar className="w-3.5 h-3.5 text-slate-500" />
          <span>Período 2026.1</span>
        </div>
      </div>

      {/* Centro: Barra de Busca Rápida (Command Palette Shortcut) */}
      <div className="flex-1 max-w-md mx-4 hidden md:block">
        <button
          type="button"
          onClick={onOpenSearch}
          className="w-full flex items-center justify-between px-3.5 py-1.5 rounded-xl bg-slate-100/80 hover:bg-slate-100 border border-slate-200/80 text-xs text-slate-500 hover:text-slate-800 transition-all cursor-pointer group"
        >
          <div className="flex items-center gap-2">
            <Search className="w-3.5 h-3.5 text-slate-400 group-hover:text-emerald-600 transition-colors" />
            <span>Buscar turmas, notas, processos...</span>
          </div>
          <kbd className="hidden lg:inline-flex items-center gap-0.5 px-1.5 py-0.5 text-[10px] font-semibold text-slate-500 bg-white border border-slate-200 rounded-md shadow-2xs">
            Ctrl K
          </kbd>
        </button>
      </div>

      {/* Direita: Ações Rápidas, Notificações e Perfil */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Botão de Busca Mobile */}
        <button
          onClick={onOpenSearch}
          className="md:hidden p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-colors cursor-pointer"
          title="Buscar"
        >
          <Search className="w-4 h-4" />
        </button>

        {/* Portal IFPB */}
        <a
          href="https://www.ifpb.edu.br"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden lg:flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:text-[#006633] hover:bg-emerald-50/50 rounded-xl transition-colors"
        >
          <span>Portal IFPB</span>
          <ExternalLink className="w-3 h-3 text-slate-400" />
        </a>

        {/* Notificações com Badge */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onOpenNotifications}
          className="relative p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-colors cursor-pointer"
          title="Avisos e Notificações"
        >
          <Bell className="w-4 h-4 text-slate-700" />
          {unreadCount > 0 && (
            <span className="absolute top-1 right-1 min-w-[18px] h-[18px] bg-[#de3831] text-white text-[10px] font-bold rounded-full flex items-center justify-center px-1 shadow-xs animate-in zoom-in-75">
              {unreadCount}
            </span>
          )}
        </motion.button>

        {/* Divisor */}
        <div className="h-6 w-px bg-slate-200 mx-1 hidden sm:block" />

        {/* Perfil Compacto com Link para a Página de Perfil */}
        <Link
          href="/dashboard/perfil"
          className="flex items-center gap-2.5 pl-1 p-1 rounded-xl hover:bg-slate-100/80 transition-colors group cursor-pointer"
          title="Ver Meu Perfil (Dados Gerais, Familiares, Documentos)"
        >
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#006633] to-emerald-500 text-white font-bold text-xs flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform">
            LR
          </div>
          <div className="hidden sm:flex flex-col text-left">
            <span className="text-xs font-semibold text-slate-800 group-hover:text-[#006633] leading-tight transition-colors">
              Lucas Ramos
            </span>
            <span className="text-[10px] text-slate-500 font-medium leading-none">
              Meus Dados • Perfil
            </span>
          </div>
        </Link>

        <Link
          href="/"
          className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors ml-1 cursor-pointer"
          title="Sair"
        >
          <LogOut className="w-4 h-4" />
        </Link>
      </div>
    </header>
  );
}

