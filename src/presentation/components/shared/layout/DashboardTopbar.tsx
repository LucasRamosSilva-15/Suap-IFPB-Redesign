'use client';

import React from 'react';
import Link from 'next/link';
import {
  Bell,
  Search,
  Building,
  Calendar,
  LogOut,
  ExternalLink,
  Menu,
} from 'lucide-react';

interface DashboardTopbarProps {
  collapsed: boolean;
  onOpenNotifications: () => void;
  unreadCount?: number;
  onOpenSearch: () => void;
  onOpenMobileMenu?: () => void;
}

export function DashboardTopbar({
  onOpenNotifications,
  unreadCount = 3,
  onOpenSearch,
  onOpenMobileMenu,
}: DashboardTopbarProps) {
  return (
    <header className="sticky top-0 z-30 w-full h-16 skeuo-topbar px-4 sm:px-8 flex items-center justify-between gap-3">
      <div className="flex items-center gap-2.5 min-w-0">
        {onOpenMobileMenu && (
          <button
            type="button"
            onClick={onOpenMobileMenu}
            className="skeuo-icon-btn is-sm md:hidden shrink-0"
            title="Abrir menu"
            aria-label="Abrir menu"
          >
            <Menu className="w-4 h-4 text-[var(--ink-primary)]" />
          </button>
        )}

        <div className="hidden xl:inline-flex skeuo-bevel-pill text-[var(--emerald-deep)]">
          <Building className="w-3.5 h-3.5 text-[var(--emerald-primary)]" />
          <span>IFPB • Campus João Pessoa</span>
        </div>

        <div className="skeuo-bevel-pill text-[var(--ink-primary)] tabular-nums">
          <Calendar className="w-3.5 h-3.5 text-[var(--ink-secondary)]" />
          <span>Período 2026.1</span>
        </div>
      </div>

      <div className="flex-1 min-w-0 max-w-md mx-3 hidden md:block">
        <button
          type="button"
          onClick={onOpenSearch}
          className="skeuo-input is-pill flex items-center justify-between px-3.5 text-left cursor-pointer group"
        >
          <div className="flex items-center gap-2 min-w-0">
            <Search className="w-3.5 h-3.5 text-[var(--ink-muted)] group-hover:text-[var(--emerald-primary)] transition-colors motion-reduce:transition-none shrink-0" />
            <span className="text-xs text-[var(--ink-muted)] truncate">
              Buscar turmas, notas, processos...
            </span>
          </div>
          <kbd className="skeuo-kbd hidden lg:inline-flex shrink-0">
            Ctrl K
          </kbd>
        </button>
      </div>

      <div className="flex items-center gap-2 sm:gap-2.5">
        <button
          type="button"
          onClick={onOpenSearch}
          className="skeuo-icon-btn is-sm md:hidden"
          title="Buscar"
          aria-label="Buscar"
        >
          <Search className="w-4 h-4 text-[var(--ink-secondary)]" />
        </button>

        <a
          href="https://www.ifpb.edu.br"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden lg:inline-flex skeuo-btn-chrome is-sm"
        >
          <span>Portal IFPB</span>
          <ExternalLink className="w-3 h-3 text-[var(--ink-muted)]" />
        </a>

        <div className="relative inline-flex">
          <button
            type="button"
            onClick={onOpenNotifications}
            className="skeuo-icon-btn is-sm"
            title="Avisos e Notificações"
            aria-label="Avisos e Notificações"
          >
            <Bell className="w-4 h-4 text-[var(--ink-primary)]" />
          </button>
          {unreadCount > 0 && (
            <span className="skeuo-alert-counter absolute -top-1.5 -right-1.5 pointer-events-none">
              {unreadCount}
            </span>
          )}
        </div>

        <div className="h-6 w-px bg-[var(--bevel-groove)] mx-0.5 hidden sm:block" />

        <Link
          href="/dashboard/perfil"
          className="skeuo-aux-btn flex items-center gap-2.5 px-1.5 py-1 group cursor-pointer"
          title="Ver Meu Perfil (Dados Gerais, Familiares, Documentos)"
        >
          <div className="skeuo-avatar-emerald w-8 h-8 text-xs">
            LR
          </div>
          <div className="hidden sm:flex flex-col text-left">
            <span className="text-xs font-semibold text-[var(--ink-primary)] group-hover:text-[var(--emerald-primary)] skeuo-letterpress-light leading-tight transition-colors motion-reduce:transition-none">
              Lucas Ramos
            </span>
            <span className="text-[10px] text-[var(--ink-muted)] font-medium leading-none mt-0.5">
              Meus Dados • Perfil
            </span>
          </div>
        </Link>

        <Link
          href="/"
          className="skeuo-icon-btn is-sm ml-0.5"
          title="Sair"
          aria-label="Sair"
        >
          <LogOut className="w-3.5 h-3.5 text-[var(--ink-secondary)]" />
        </Link>
      </div>
    </header>
  );
}
