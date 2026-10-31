'use client';

import React, { useState } from 'react';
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
  ShieldCheck,
  User,
  Clock,
  ExternalLink,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface DashboardSidebarProps {
  collapsed: boolean;
  onToggleCollapse: () => void;
  activeItem: string;
  onSelectItem: (item: string) => void;
  onOpenNovoRequerimento?: () => void;
}

export function DashboardSidebar({
  collapsed,
  onToggleCollapse,
  activeItem,
  onSelectItem,
}: DashboardSidebarProps) {
  const [searchTerm, setSearchTerm] = useState('');

  const menuItems = [
    { id: 'inicio', label: 'Início', icon: Home, badge: undefined },
    { id: 'administracao', label: 'Administração', icon: Briefcase, badge: undefined },
    { id: 'atividades-estudantis', label: 'Atividades Estudantis', icon: GraduationCap, badge: undefined },
    { id: 'central-servicos', label: 'Central de Serviços', icon: Headphones, badge: undefined },
    { id: 'ensino', label: 'Ensino', icon: BookOpen, badge: '4 turmas' },
    { id: 'extensao', label: 'Extensão', icon: Share2, badge: undefined },
    { id: 'gestao-pessoas', label: 'Gestão de Pessoas', icon: Users, badge: undefined },
    { id: 'pesquisa', label: 'Pesquisa', icon: FlaskConical, badge: undefined },
    { id: 'saude', label: 'Saúde', icon: HeartPulse, badge: undefined },
  ];

  const filteredItems = menuItems.filter((item) =>
    item.label.toLowerCase().includes(searchTerm.toLowerCase().trim())
  );

  return (
    <aside
      className={`fixed top-0 left-0 bottom-0 z-40 bg-[#0f172a] text-slate-200 transition-all duration-300 ease-in-out flex flex-col border-r border-slate-800 shadow-xl ${
        collapsed ? 'w-20' : 'w-64'
      }`}
    >
      {/* Topo do Sidebar: Logo SUAP IFPB & Botão Recolher */}
      <div className="h-16 flex items-center justify-between px-4 border-b border-slate-800/80 bg-slate-950/40">
        {!collapsed && (
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-white p-1 flex items-center justify-center shadow-xs">
              <Image
                src="/2523928.png"
                alt="IFPB"
                width={28}
                height={28}
                className="object-contain"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold tracking-tight text-white text-base leading-none">
                suap<span className="text-emerald-400">.</span>
              </span>
              <span className="text-[10px] uppercase font-bold text-emerald-400 tracking-wider">
                IFPB João Pessoa
              </span>
            </div>
          </div>
        )}

        {collapsed && (
          <div className="mx-auto">
            <div className="w-8 h-8 rounded-lg bg-white p-1 flex items-center justify-center shadow-xs">
              <Image
                src="/2523928.png"
                alt="IFPB"
                width={28}
                height={28}
                className="object-contain"
              />
            </div>
          </div>
        )}

        {/* Botão de Toggle Expand/Collapse */}
        <button
          onClick={onToggleCollapse}
          className={`p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer ${
            collapsed ? 'hidden sm:block absolute -right-3 top-5 bg-slate-900 border border-slate-700 shadow-md rounded-full' : ''
          }`}
          title={collapsed ? 'Expandir Menu' : 'Recolher Menu'}
        >
          {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </div>

      {/* Card do Usuário Logado com Link Direto para o Perfil */}
      <Link
        href="/dashboard/perfil"
        className="p-3 border-b border-slate-800/60 bg-slate-900/50 hover:bg-slate-900 transition-colors block group cursor-pointer"
        title="Visualizar Meus Dados & Perfil Acadêmico"
      >
        <div className={`flex items-center ${collapsed ? 'justify-center' : 'gap-3'}`}>
          <div className="relative">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-500 to-emerald-700 flex items-center justify-center text-white font-bold text-sm shadow-md border-2 border-emerald-400/40 group-hover:scale-105 transition-transform">
              LR
            </div>
            <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-slate-900 rounded-full" />
          </div>

          {!collapsed && (
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-semibold text-white truncate leading-tight group-hover:text-emerald-400 transition-colors">
                  Lucas Ramos
                </h4>
                <span className="text-[10px] text-emerald-400 font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                  Ver →
                </span>
              </div>
              <p className="text-[11px] text-slate-400 truncate">
                TSI • 4º Período
              </p>
              <div className="mt-1 flex items-center gap-1.5">
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-950/80 text-emerald-300 font-medium border border-emerald-800/60">
                  Matrícula 20241014040001
                </span>
              </div>
            </div>
          )}
        </div>
      </Link>

      {/* Campo de Busca de Menus (presente no SUAP original) */}
      {!collapsed && (
        <div className="px-3 pt-3 pb-2">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Buscar item de menu..."
              className="w-full pl-8 pr-3 py-1.5 text-xs bg-slate-900/80 border border-slate-800 rounded-lg text-slate-200 placeholder-slate-500 focus:outline-hidden focus:border-emerald-500 transition-colors"
            />
          </div>
        </div>
      )}

      {/* Lista de Navegação Principal */}
      <div className="flex-1 overflow-y-auto px-2 py-2 space-y-1 custom-scrollbar">
        {filteredItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeItem === item.id;

          return (
            <button
              key={item.id}
              onClick={() => onSelectItem(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all group relative cursor-pointer ${
                isActive
                  ? 'bg-[#006633] text-white shadow-md shadow-emerald-900/30 font-bold'
                  : 'text-slate-300 hover:bg-slate-800/70 hover:text-white'
              } ${collapsed ? 'justify-center px-0' : ''}`}
              title={collapsed ? item.label : undefined}
            >
              <Icon
                className={`w-4 h-4 shrink-0 transition-transform group-hover:scale-110 ${
                  isActive ? 'text-white' : 'text-slate-400 group-hover:text-emerald-400'
                }`}
              />
              {!collapsed && (
                <div className="flex-1 flex items-center justify-between text-left">
                  <span>{item.label}</span>
                  {item.badge && (
                    <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                      {item.badge}
                    </span>
                  )}
                </div>
              )}
              {/* Barra lateral ativa sutil */}
              {isActive && (
                <motion.div
                  layoutId="activeSidebarIndicator"
                  className="absolute left-0 top-1.5 bottom-1.5 w-1 bg-emerald-300 rounded-r"
                />
              )}
            </button>
          );
        })}

        {filteredItems.length === 0 && !collapsed && (
          <div className="p-4 text-center text-xs text-slate-500">
            Nenhum item encontrado.
          </div>
        )}
      </div>

      {/* Widget de Sessão Segura / Logout Automático (Inspirado no SUAP) */}
      {!collapsed && (
        <div className="mx-3 mb-2 p-2.5 rounded-xl bg-slate-900/80 border border-slate-800/80 text-[11px] text-slate-400 flex items-center gap-2">
          <Clock className="w-4 h-4 text-emerald-400 shrink-0 animate-pulse" />
          <div className="flex-1 leading-tight">
            <span className="font-semibold text-slate-200">Sessão Segura</span>
            <p className="text-[10px] text-slate-400">4 horas de inatividade</p>
          </div>
        </div>
      )}

      {/* Rodapé do Sidebar: Sair do Sistema */}
      <div className="p-2 border-t border-slate-800/80 bg-slate-950/60">
        <Link
          href="/"
          className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-colors ${
            collapsed ? 'justify-center px-0' : ''
          }`}
          title="Sair do SUAP"
        >
          <LogOut className="w-4 h-4 shrink-0" />
          {!collapsed && <span>Sair do SUAP</span>}
        </Link>
      </div>
    </aside>
  );
}

