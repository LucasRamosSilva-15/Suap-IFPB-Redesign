'use client';

import React from 'react';
import { motion } from 'motion/react';
import {
  GraduationCap,
  Calendar,
  Sparkles,
  FileText,
  Clock,
  Award,
  CheckCircle2,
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
      className="relative overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-sm p-6 sm:p-7"
    >
      {/* Detalhe de fundo institucional sutil com gradiente em esmeralda */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-emerald-50/80 via-transparent to-transparent pointer-events-none rounded-full blur-2xl" />

      <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        {/* Lado Esquerdo: Saudação e Dados do Estudante */}
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-100 text-[#006633] border border-emerald-200">
              <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
              Matriculado Regularmente
            </span>
            <span className="text-xs text-slate-400">•</span>
            <span className="text-xs font-semibold text-slate-600">
              Ano Letivo 2026.1
            </span>
          </div>

          <div className="space-y-1">
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
              Olá, <span className="text-[#006633]">Lucas Ramos</span>!
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 max-w-2xl font-normal leading-relaxed">
              Bem-vindo ao seu ambiente acadêmico unificado do Instituto Federal da Paraíba. Acompanhe suas notas, frequências, turmas virtuais e documentos em um só lugar.
            </p>
          </div>

          {/* Badges de Status Acadêmico com Efeito Micro-Interativo */}
          <div className="flex flex-wrap items-center gap-3 pt-2 text-xs">
            <motion.div
              whileHover={{ y: -2, scale: 1.02 }}
              transition={{ duration: 0.2 }}
              className="flex items-center gap-2 px-3 py-1.5 bg-slate-50 hover:bg-slate-100/80 border border-slate-200/80 rounded-xl text-slate-700 font-medium transition-colors shadow-2xs"
            >
              <GraduationCap className="w-4 h-4 text-[#006633]" />
              <span>Sistemas para Internet (4º Período)</span>
            </motion.div>

            <motion.div
              whileHover={{ y: -2, scale: 1.02 }}
              transition={{ duration: 0.2 }}
              className="flex items-center gap-2 px-3 py-1.5 bg-slate-50 hover:bg-slate-100/80 border border-slate-200/80 rounded-xl text-slate-700 font-medium font-mono transition-colors shadow-2xs"
            >
              <span className="text-slate-400">Matrícula:</span>
              <strong className="text-slate-900">20241014040001</strong>
            </motion.div>

            <motion.div
              whileHover={{ y: -2, scale: 1.02 }}
              transition={{ duration: 0.2 }}
              className="flex items-center gap-2 px-3 py-1.5 bg-emerald-50/60 hover:bg-emerald-50 border border-emerald-200/80 rounded-xl text-emerald-900 font-semibold transition-colors shadow-2xs"
            >
              <TrendingUp className="w-4 h-4 text-[#006633]" />
              <span>CRA: 87.50</span>
            </motion.div>
          </div>
        </div>

        {/* Lado Direito: Ações Rápidas Mais Utilizadas com Micro-Animações */}
        <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5 shrink-0">
          <motion.button
            whileHover={{ scale: 1.025, y: -1 }}
            whileTap={{ scale: 0.975 }}
            onClick={onOpenBoletim}
            className="inline-flex items-center justify-between gap-3 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#006633] to-[#005229] hover:from-[#00592e] hover:to-[#004724] text-white text-xs font-bold shadow-md shadow-emerald-950/15 transition-all cursor-pointer group"
          >
            <div className="flex items-center gap-2">
              <Award className="w-4 h-4 text-emerald-200 group-hover:rotate-6 transition-transform" />
              <span>Visualizar Boletim 2026.1</span>
            </div>
            <ChevronRight className="w-4 h-4 text-emerald-200 group-hover:translate-x-1 transition-transform" />
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.02, y: -1 }}
            whileTap={{ scale: 0.98 }}
            onClick={onOpenDeclaracao}
            className="inline-flex items-center justify-between gap-3 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200/90 text-slate-800 text-xs font-bold border border-slate-200 shadow-2xs transition-all cursor-pointer group"
          >
            <div className="flex items-center gap-2">
              <FileText className="w-4 h-4 text-slate-600 group-hover:text-[#006633] transition-colors" />
              <span>Emitir Declaração de Matrícula</span>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-1 group-hover:text-slate-700 transition-all" />
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.02, y: -1 }}
            whileTap={{ scale: 0.98 }}
            onClick={onOpenRequerimento}
            className="inline-flex items-center justify-between gap-3 px-4 py-2.5 rounded-xl bg-slate-50 hover:bg-emerald-50/60 text-slate-700 hover:text-emerald-900 text-xs font-semibold border border-slate-200/80 hover:border-emerald-300 transition-all cursor-pointer group"
          >
            <div className="flex items-center gap-2">
              <span className="w-4 h-4 rounded-full bg-emerald-100 text-[#006633] font-bold text-[10px] flex items-center justify-center group-hover:scale-110 transition-transform">
                +
              </span>
              <span>Protocolar Requerimento</span>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-1 group-hover:text-emerald-800 transition-all" />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}

