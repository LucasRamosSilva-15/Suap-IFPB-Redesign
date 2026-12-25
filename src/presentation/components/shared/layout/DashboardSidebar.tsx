'use client';

import React, { useState, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Home,
  Briefcase,
  GraduationCap,
  Headphones,
  BookOpen,
  Share2,
  Users,
  FlaskConical,
  HeartPulse,
  LogOut,
  Search,
  ChevronLeft,
  ChevronRight,
  Clock,
  Sparkles,
  X,
} from 'lucide-react';

interface DashboardSidebarProps {
  collapsed: boolean;
  onToggleCollapse: () => void;
  activeItem: string;
  onSelectItem: (item: string) => void;
  onOpenNovoRequerimento?: () => void;
  mobileOpen?: boolean;
  onCloseMobile?: () => void;
}

export function DashboardSidebar({
  collapsed,
  onToggleCollapse,
  activeItem,
  onSelectItem,
  mobileOpen = false,
  onCloseMobile,
}: DashboardSidebarProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [showInsight, setShowInsight] = useState(true);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const isCompact = collapsed && !mobileOpen;

  const menuItems = [
    { id: 'inicio', label: 'Início', icon: Home, badge: undefined, href: '/dashboard' },
    { id: 'administracao', label: 'Administração', icon: Briefcase, badge: undefined, href: '/dashboard/administracao' },
    { id: 'atividades-estudantis', label: 'Atividades Estudantis', icon: GraduationCap, badge: undefined, href: '/dashboard/atividades-estudantis' },
    { id: 'central-servicos', label: 'Central de Serviços', icon: Headphones, badge: undefined, href: '/dashboard/central-servicos' },
    { id: 'ensino', label: 'Ensino', icon: BookOpen, badge: '4 turmas', href: '/dashboard/ensino' },
    { id: 'extensao', label: 'Extensão', icon: Share2, badge: undefined },
    { id: 'gestao-pessoas', label: 'Gestão de Pessoas', icon: Users, badge: undefined },
    { id: 'pesquisa', label: 'Pesquisa', icon: FlaskConical, badge: undefined },
    { id: 'saude', label: 'Saúde', icon: HeartPulse, badge: undefined },
  ];

  const filteredItems = menuItems.filter((item) =>
    item.label.toLowerCase().includes(searchTerm.toLowerCase().trim())
  );

  return (
    <>
      {mobileOpen && onCloseMobile && (
        <div
          onClick={onCloseMobile}
          aria-hidden="true"
          className="fixed inset-0 z-30 skeuo-backdrop md:hidden"
        />
      )}

      <aside
        className={`fixed top-0 left-0 bottom-0 z-40 skeuo-sidebar transition-[width,transform] motion-reduce:transition-none duration-300 ease-in-out flex flex-col ${
          isCompact ? 'w-20' : 'w-64'
        } ${mobileOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}
      >
        <div
          className={`skeuo-sidebar-header flex items-center relative ${
            isCompact ? 'justify-center px-2' : 'justify-between px-4'
          }`}
        >
          {!isCompact ? (
            <>
              <Link
                href="/dashboard"
                onClick={() => onCloseMobile?.()}
                className="skeuo-aux-btn flex items-center min-w-0 py-1"
                title="Ir para o Início do SUAP"
              >
                <Image
                  src="/IFPB_SUAP_Dashboard.svg"
                  alt="SUAP IFPB"
                  width={512}
                  height={196}
                  priority
                  className="h-9 w-auto select-none"
                />
              </Link>

              <button
                key="collapse-btn"
                type="button"
                onClick={() => {
                  if (mobileOpen && onCloseMobile) {
                    onCloseMobile();
                  } else {
                    onToggleCollapse();
                  }
                }}
                aria-label={mobileOpen ? 'Fechar Menu' : 'Recolher Menu'}
                className="skeuo-aux-btn p-1.5 text-[var(--ink-on-dark-muted)] hover:text-white cursor-pointer"
                title={mobileOpen ? 'Fechar Menu' : 'Recolher Menu'}
              >
                {mobileOpen ? <X className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
              </button>
            </>
          ) : (
            <Link
              href="/dashboard"
              className="skeuo-aux-btn flex items-center justify-center p-1"
              title="Ir para o Início do SUAP"
            >
              <Image
                src="/IFPB_SUAP_Dashboard_Icon.svg"
                alt="SUAP IFPB"
                width={142}
                height={196}
                priority
                className="h-9 w-auto select-none"
              />
            </Link>
          )}
        </div>

        {isCompact && (
          <div className="px-2 pt-2.5 pb-2 flex justify-center">
            <button
              key="expand-btn"
              type="button"
              onClick={onToggleCollapse}
              aria-label="Expandir Menu"
              title="Expandir Menu"
              className="skeuo-icon-btn is-sm is-round"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}

        <Link
          href="/dashboard/perfil"
          onClick={() => onCloseMobile?.()}
          className="p-3 skeuo-sidebar-profile group cursor-pointer"
          title="Visualizar Meus Dados & Perfil Acadêmico"
        >
          <div className={`flex items-center ${isCompact ? 'justify-center' : 'gap-3'}`}>
            <div className="relative shrink-0">
              <div className="skeuo-avatar-emerald w-10 h-10 text-sm">
                LR
              </div>
              <span className="skeuo-led-dot absolute bottom-0 right-0" />
            </div>

            {!isCompact && (
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="text-sm font-semibold truncate leading-tight skeuo-letterpress-dark">
                    Lucas Ramos
                  </h4>
                  <span className="text-[10px] text-[var(--emerald-led)] font-bold opacity-0 group-hover:opacity-100 transition-opacity motion-reduce:transition-none">
                    Ver →
                  </span>
                </div>
                <p className="text-[11px] text-[var(--ink-on-dark-subtle)] truncate mt-0.5">
                  TSI • 4º Período
                </p>
                <div className="mt-1.5 flex items-center gap-1.5">
                  <span className="skeuo-sidebar-badge">
                    Matrícula 20241014040001
                  </span>
                </div>
              </div>
            )}
          </div>
        </Link>

        {!isCompact ? (
          <div className="px-3 pt-3 pb-2">
            <div className="relative">
              <input
                ref={searchInputRef}
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Buscar item de menu..."
                className="skeuo-input-dark peer pl-8 pr-3"
              />
              <Search className="w-3.5 h-3.5 text-[var(--ink-on-dark-subtle)] peer-focus:text-white absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none transition-colors motion-reduce:transition-none" />
            </div>
          </div>
        ) : (
          <div className="px-3 pt-3 pb-1 flex justify-center">
            <button
              type="button"
              onClick={() => {
                onToggleCollapse();
                setTimeout(() => searchInputRef.current?.focus(), 60);
              }}
              aria-label="Buscar item de menu"
              title="Buscar item de menu..."
              className="skeuo-input-dark is-compact"
            >
              <Search className="w-4 h-4" />
            </button>
          </div>
        )}

        <div className="flex-1 overflow-y-auto px-2.5 py-2 space-y-1.5">
          {filteredItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeItem === item.id;
            const compactBadgeCount = item.badge?.match(/\d+/)?.[0];

            const content = (
              <>
                <span className="relative inline-flex items-center justify-center shrink-0">
                  <Icon
                    className={`w-4 h-4 ${
                      isActive ? 'text-[var(--emerald-deep)]' : 'text-[var(--ink-on-dark-subtle)]'
                    }`}
                  />
                  {isCompact && item.badge && (
                    <span className="skeuo-sidebar-compact-count" aria-hidden="true">
                      {compactBadgeCount ?? '•'}
                    </span>
                  )}
                </span>
                {!isCompact && (
                  <div className="flex-1 flex items-center justify-between text-left gap-2 min-w-0">
                    <span className="truncate">{item.label}</span>
                    {item.badge && (
                      <span className="skeuo-sidebar-badge shrink-0">
                        {item.badge}
                      </span>
                    )}
                  </div>
                )}
              </>
            );

            const itemClassName = `skeuo-sidebar-item ${isActive ? 'is-active' : ''} ${
              isCompact ? 'is-compact' : ''
            }`;

            const compactTitle = isCompact
              ? item.badge
                ? `${item.label} (${item.badge})`
                : item.label
              : undefined;

            if (item.href) {
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  onClick={() => {
                    onSelectItem(item.id);
                    onCloseMobile?.();
                  }}
                  className={itemClassName}
                  title={compactTitle}
                  aria-label={compactTitle}
                >
                  {content}
                </Link>
              );
            }

            return (
              <button
                type="button"
                key={item.id}
                onClick={() => {
                  onSelectItem(item.id);
                  onCloseMobile?.();
                }}
                className={itemClassName}
                title={compactTitle}
                aria-label={compactTitle}
              >
                {content}
              </button>
            );
          })}

          {filteredItems.length === 0 && !isCompact && (
            <div className="p-4 text-center text-xs text-[var(--ink-on-dark-subtle)]">
              Nenhum item encontrado.
            </div>
          )}
        </div>

        {!isCompact ? (
          <div className="px-3 pb-2 space-y-2">
            {showInsight && (
              <div className="skeuo-sidebar-insight px-2.5 py-2 flex items-center justify-between gap-2 text-[11px]">
                <div className="flex items-center gap-2 min-w-0">
                  <Sparkles className="w-3.5 h-3.5 shrink-0" />
                  <span className="font-semibold truncate">1 Insight • CRA +1,4%</span>
                </div>
                <button
                  type="button"
                  onClick={() => setShowInsight(false)}
                  aria-label="Dispensar insight"
                  className="skeuo-aux-btn p-0.5 opacity-80 hover:opacity-100 cursor-pointer"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            )}

            <div className="skeuo-sidebar-session p-2.5 text-[11px] flex items-center gap-2">
              <Clock className="w-4 h-4 text-[var(--emerald-led)] shrink-0" />
              <div className="flex-1 leading-tight">
                <span className="font-semibold skeuo-letterpress-dark">Sessão Segura</span>
                <p className="text-[10px] text-[var(--ink-on-dark-subtle)]">4 horas de inatividade</p>
              </div>
            </div>
          </div>
        ) : (
          <div className="px-3 pb-2.5 space-y-2 flex flex-col items-center">
            {showInsight && (
              <button
                type="button"
                onClick={onToggleCollapse}
                title="1 Insight • CRA +1,4%"
                aria-label="1 Insight • CRA +1,4%"
                className="skeuo-sidebar-insight w-11 h-9 flex items-center justify-center cursor-pointer"
              >
                <Sparkles className="w-4 h-4 shrink-0" />
              </button>
            )}

            <div
              title="Sessão Segura • 4 horas de inatividade"
              aria-label="Sessão Segura • 4 horas de inatividade"
              className="skeuo-sidebar-session w-11 h-9 flex items-center justify-center"
            >
              <Clock className="w-4 h-4 text-[var(--emerald-led)] shrink-0" />
            </div>
          </div>
        )}

        <div className="p-2 skeuo-sidebar-header is-footer">
          <Link
            href="/"
            onClick={() => onCloseMobile?.()}
            className={`skeuo-sidebar-logout ${isCompact ? 'is-compact' : ''}`}
            title="Sair do SUAP"
            aria-label={isCompact ? 'Sair do SUAP' : undefined}
          >
            <LogOut className="w-4 h-4 shrink-0" />
            {!isCompact && <span>Sair do SUAP</span>}
          </Link>
        </div>
      </aside>
    </>
  );
}
