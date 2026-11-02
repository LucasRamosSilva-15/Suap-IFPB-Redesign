'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import {
  ShieldAlert,
  Info,
  Utensils,
  Calendar,
  CheckCircle2,
  Clock,
  AlertTriangle,
  QrCode,
  ArrowRight,
  Sparkles,
} from 'lucide-react';

export function RestauranteAusentesView({ activeSubmenu = 'ausentes' }: { activeSubmenu?: string }) {
  const [showStudentModule, setShowStudentModule] = useState(false);

  return (
    <div className="space-y-6">
      {/* 1. Visão Oficial do SUAP (conforme imagem enviada pelo usuário) */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-5">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            Você não tem permissão para acessar essa página
          </h2>
        </div>

        {/* Caixa de Aviso Azul Oficial do SUAP */}
        <div className="bg-[#d9edf7] border border-[#bce8f1] text-[#31708f] rounded-xl px-4 py-3 text-xs leading-relaxed flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Info className="w-4 h-4 text-[#31708f] shrink-0" />
            <span>
              Você pode ir para a{' '}
              <Link href="/dashboard" className="font-bold underline hover:text-[#245269]">
                página inicial
              </Link>{' '}
              e tentar um outro endereço.
            </span>
          </div>

          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            type="button"
            onClick={() => setShowStudentModule(!showStudentModule)}
            className="text-[11px] font-bold px-3 py-1.5 rounded-lg bg-white/80 hover:bg-white text-[#31708f] border border-[#bce8f1] shadow-2xs transition-colors shrink-0 cursor-pointer"
          >
            {showStudentModule ? 'Ocultar Módulo Estudantil' : 'Ver Módulo Estudantil (RU)'}
          </motion.button>
        </div>
      </div>

      {/* 2. Módulo Acadêmico do Restaurante Universitário (RU) Integrado */}
      {showStudentModule && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-7 space-y-6"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-200">
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base sm:text-lg font-bold text-slate-900 flex items-center gap-2">
                  <Utensils className="w-5 h-5 text-[#006633]" />
                  <span>Restaurante Universitário & Benefício Alimentação</span>
                </h3>
                <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 text-[#006633] border border-emerald-200">
                  DAEST / PRAE
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                Acompanhamento de refeições agendadas, cardápio da semana e controle de ausências
              </p>
            </div>
          </div>

          {/* Cards de Status */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl bg-emerald-50/60 border border-emerald-200/80">
              <span className="text-[10px] font-bold text-emerald-800 uppercase tracking-wider block">
                Situação do Benefício
              </span>
              <span className="text-base font-extrabold text-[#006633] mt-1 block">
                Auxílio Alimentação Ativo
              </span>
              <span className="text-[11px] text-emerald-700 font-medium mt-0.5 block">
                Edital PRAE 2026/1 • Almoço + Jantar
              </span>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                Frequência no Mês
              </span>
              <span className="text-base font-extrabold text-slate-900 mt-1 block">
                95.2% (20 de 21 dias)
              </span>
              <span className="text-[11px] text-slate-500 font-medium mt-0.5 block">
                1 falta justificada em 14/10
              </span>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                Próxima Refeição
              </span>
              <span className="text-base font-extrabold text-slate-900 mt-1 block">
                Almoço de Hoje (11h30 - 13h30)
              </span>
              <span className="text-[11px] text-slate-500 font-medium mt-0.5 block">
                Confirmação biométrica / carteirinha
              </span>
            </div>
          </div>

          {/* Cardápio do Dia */}
          <div className="p-4 rounded-xl bg-slate-50/70 border border-slate-200 space-y-2">
            <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-[#006633]" />
              <span>Cardápio do Dia (Almoço)</span>
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 text-xs pt-1">
              <div className="p-2.5 bg-white rounded-lg border border-slate-200">
                <span className="text-[10px] text-slate-400 font-bold block uppercase">Prato Principal</span>
                <span className="font-semibold text-slate-800 mt-0.5 block">Frango grelhado ao molho de ervas</span>
              </div>
              <div className="p-2.5 bg-white rounded-lg border border-slate-200">
                <span className="text-[10px] text-slate-400 font-bold block uppercase">Opção Vegetariana</span>
                <span className="font-semibold text-slate-800 mt-0.5 block">Proteína de soja refogada com legumes</span>
              </div>
              <div className="p-2.5 bg-white rounded-lg border border-slate-200">
                <span className="text-[10px] text-slate-400 font-bold block uppercase">Guarnição</span>
                <span className="font-semibold text-slate-800 mt-0.5 block">Arroz integral, feijão carioca e purê</span>
              </div>
              <div className="p-2.5 bg-white rounded-lg border border-slate-200">
                <span className="text-[10px] text-slate-400 font-bold block uppercase">Salada & Sobremesa</span>
                <span className="font-semibold text-slate-800 mt-0.5 block">Alface, tomate e fruta da estação</span>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}

