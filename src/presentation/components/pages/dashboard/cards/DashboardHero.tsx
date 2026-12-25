'use client';

import React from 'react';
import { motion } from 'motion/react';
import {
  GraduationCap,
  FileText,
  Award,
  ChevronRight,
  TrendingUp,
} from 'lucide-react';

interface DashboardHeroProps {
  onOpenBoletim: () => void;
  onOpenDeclaracao: () => void;
  onOpenRequerimento: () => void;
}

export function DashboardHero({
  onOpenBoletim,
  onOpenDeclaracao,
  onOpenRequerimento,
}: DashboardHeroProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="relative overflow-hidden skeuo-card is-hero p-6 sm:p-7"
    >
      <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="skeuo-badge-semantic">
              <span className="skeuo-led-dot" />
              <span>Matriculado Regularmente</span>
            </span>
            <span className="text-xs text-[var(--ink-muted)]">•</span>
            <span className="text-xs font-semibold text-[var(--ink-secondary)] skeuo-letterpress-light">
              Ano Letivo 2026.1
            </span>
          </div>

          <div className="space-y-1">
            <h1 className="text-2xl sm:text-[28px] font-extrabold tracking-tight text-[var(--ink-primary)] skeuo-letterpress-light">
              Olá, <span className="text-[var(--emerald-primary)]">Lucas Ramos</span>!
            </h1>
            <p className="text-xs sm:text-sm text-[var(--ink-secondary)] max-w-2xl font-normal leading-relaxed">
              Bem-vindo ao seu ambiente acadêmico unificado do Instituto Federal da Paraíba. Acompanhe suas notas, frequências, turmas virtuais e documentos em um só lugar.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 pt-1 text-xs">
            <div className="skeuo-bevel-pill text-[var(--ink-primary)]">
              <GraduationCap className="w-3.5 h-3.5 text-[var(--emerald-primary)]" />
              <span>Sistemas para Internet (4º Período)</span>
            </div>

            <div className="skeuo-bevel-pill text-[var(--ink-primary)] font-mono tabular-nums">
              <span className="text-[var(--ink-muted)]">Matrícula:</span>
              <strong>20241014040001</strong>
            </div>

            <div className="skeuo-bevel-pill text-[var(--emerald-deep)] tabular-nums">
              <TrendingUp className="w-3.5 h-3.5 text-[var(--emerald-primary)]" />
              <span>CRA: 87.50</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onOpenBoletim}
            className="skeuo-btn-emerald justify-between gap-4 font-bold text-xs"
          >
            <div className="flex items-center gap-2">
              <Award className="w-4 h-4" />
              <span>Visualizar Boletim 2026.1</span>
            </div>
            <ChevronRight className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={onOpenDeclaracao}
            className="skeuo-btn-chrome justify-between gap-4 font-bold text-xs"
          >
            <div className="flex items-center gap-2">
              <FileText className="w-4 h-4 text-[var(--ink-secondary)]" />
              <span>Emitir Declaração de Matrícula</span>
            </div>
            <ChevronRight className="w-4 h-4 text-[var(--ink-muted)]" />
          </button>

          <button
            type="button"
            onClick={onOpenRequerimento}
            className="skeuo-btn-ghost justify-between gap-4 font-semibold text-xs"
          >
            <div className="flex items-center gap-2">
              <span className="skeuo-tab-counter text-[var(--emerald-primary)]">+</span>
              <span>Protocolar Requerimento</span>
            </div>
            <ChevronRight className="w-4 h-4 text-[var(--ink-muted)]" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
