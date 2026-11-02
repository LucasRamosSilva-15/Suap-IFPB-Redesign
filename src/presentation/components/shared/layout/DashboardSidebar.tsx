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
    <aside
      className={`fixed top-0 left-0 bottom-0 z-40 bg-[#0b3820] text-emerald-50 transition-all duration-300 ease-in-out flex flex-col border-r border-[#082a17] shadow-lg ${
        collapsed ? 'w-20' : 'w-64'
      }`}
    >
      {/* Topo do Sidebar: Logo SUAP IFPB & Botão Recolher */}
      <div className="h-16 flex items-center justify-between px-4 border-b border-[#062413] bg-[#082d19]">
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
              <span className="text-[10px] uppercase font-bold text-emerald-300 tracking-wider">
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
          className={`p-1.5 rounded-lg text-emerald-200/80 hover:text-white hover:bg-[#0e4827] transition-colors cursor-pointer ${
            collapsed ? 'hidden sm:block absolute -right-3 top-5 bg-[#0b3820] border border-emerald-700/60 shadow-md rounded-full text-white' : ''
          }`}
          title={collapsed ? 'Expandir Menu' : 'Recolher Menu'}
        >
          {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </div>

      {/* Card do Usuário Logado com Link Direto para o Perfil */}
      <Link
        href="/dashboard/perfil"
        className="p-3 border-b border-[#062413] bg-[#082d19]/80 hover:bg-[#072716] transition-colors block group cursor-pointer"
        title="Visualizar Meus Dados & Perfil Acadêmico"
      >
        <div className={`flex items-center ${collapsed ? 'justify-center' : 'gap-3'}`}>
          <div className="relative">
            <div className="w-10 h-10 rounded-full bg-[#006633] text-white font-bold text-sm shadow-xs border border-emerald-400/40 flex items-center justify-center group-hover:scale-105 transition-transform">
              LR
            </div>
            <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-400 border-2 border-[#0b3820] rounded-full" />
          </div>

          {!collapsed && (
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-semibold text-white truncate leading-tight group-hover:text-emerald-200 transition-colors">
                  Lucas Ramos
                </h4>
                <span className="text-[10px] text-emerald-300 font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                  Ver →
                </span>
              </div>
              <p className="text-[11px] text-emerald-200/80 truncate">
                TSI • 4º Período
              </p>
              <div className="mt-1 flex items-center gap-1.5">
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#051d0f] text-emerald-200 font-medium border border-[#0e4827]">
                  Matrícula 20241014040001
                </span>
              </div>
            </div>
          )}
        </div>
      </Link>

      {/* Campo de Busca de Menus Institucional */}
      {!collapsed && (
        <div className="px-3 pt-3 pb-2">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-emerald-300/60 absolute left-2.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Buscar item de menu..."
              className="w-full pl-8 pr-3 py-1.5 text-xs bg-[#072615] border border-[#0e4827] rounded-lg text-white placeholder-emerald-300/40 focus:outline-hidden focus:border-emerald-400 focus:bg-[#051d0f] transition-colors"
            />
          </div>
        </div>
      )}

      {/* Lista de Navegação Principal */}
      <div className="flex-1 overflow-y-auto px-2 py-2 space-y-1 custom-scrollbar">
        {filteredItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeItem === item.id;

          const content = (
            <>
              <Icon
                className={`w-4 h-4 shrink-0 transition-transform group-hover:scale-105 ${
                  isActive ? 'text-[#0b3820]' : 'text-emerald-300/80 group-hover:text-white'
                }`}
              />
              {!collapsed && (
                <div className="flex-1 flex items-center justify-between text-left">
                  <span>{item.label}</span>
                  {item.badge && (
                    <span
                      className={`text-[10px] px-1.5 py-0.2 rounded-full font-semibold border ${
                        isActive
                          ? 'bg-emerald-100 text-[#0b3820] border-emerald-300'
                          : 'bg-[#051d0f] text-emerald-200 border-[#0e4827]'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </div>
              )}
            </>
          );

          const className = `w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs transition-all group relative cursor-pointer ${
            isActive
              ? 'bg-white text-[#0b3820] font-extrabold shadow-sm'
              : 'text-emerald-100/85 hover:bg-[#12482a] hover:text-white font-medium'
          } ${collapsed ? 'justify-center px-0' : ''}`;

          if (item.href) {
            return (
              <Link
                key={item.id}
                href={item.href}
                onClick={() => onSelectItem(item.id)}
                className={className}
                title={collapsed ? item.label : undefined}
              >
                {content}
              </Link>
            );
          }

          return (
            <button
              key={item.id}
              onClick={() => onSelectItem(item.id)}
              className={className}
              title={collapsed ? item.label : undefined}
            >
              {content}
            </button>
          );
        })}

        {filteredItems.length === 0 && !collapsed && (
          <div className="p-4 text-center text-xs text-emerald-300/60">
            Nenhum item encontrado.
          </div>
        )}
      </div>

      {/* Widget de Sessão Segura Institucional */}
      {!collapsed && (
        <div className="mx-3 mb-2 p-2.5 rounded-xl bg-[#082d19]/80 border border-[#0e4827] text-[11px] text-emerald-200/80 flex items-center gap-2">
          <Clock className="w-4 h-4 text-emerald-300 shrink-0" />
          <div className="flex-1 leading-tight">
            <span className="font-semibold text-white">Sessão Segura</span>
            <p className="text-[10px] text-emerald-300/70">4 horas de inatividade</p>
          </div>
        </div>
      )}

      {/* Rodapé do Sidebar: Sair do Sistema */}
      <div className="p-2 border-t border-[#062413] bg-[#072615]/70">
        <Link
          href="/"
          className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold text-emerald-200/80 hover:bg-rose-950/40 hover:text-rose-200 transition-colors ${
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
