'use client';

import React from 'react';
import { motion } from 'motion/react';
import { Users, Phone, Briefcase, UserCheck } from 'lucide-react';

export function DadosFamiliaresCard() {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-7">
      {/* Cabeçalho */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-6">
        <div className="flex items-center gap-3">
          <motion.div
            whileHover={{ rotate: 10, scale: 1.1 }}
            transition={{ type: 'spring', stiffness: 400, damping: 17 }}
            className="w-9 h-9 rounded-xl bg-emerald-50 text-[#006633] flex items-center justify-center font-bold"
          >
            <Users className="w-5 h-5" />
          </motion.div>
          <div>
            <h3 className="text-base font-bold text-slate-900">
              Dados Familiares
            </h3>
            <p className="text-xs text-slate-500">
              Filiação, responsáveis legais e contatos familiares de emergência
            </p>
          </div>
        </div>

        <span className="text-[11px] font-semibold text-slate-600 bg-slate-100 px-2.5 py-1 rounded-full border border-slate-200">
          Responsáveis Registrados
        </span>
      </div>

      {/* Grid com 2 colunas principais (Filiação 1 e Filiação 2) + Bloco de Emergência */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
        {/* Filiação 1 (Mãe) */}
        <motion.div
          whileHover={{ y: -2, scale: 1.008 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="p-4 rounded-xl bg-slate-50/70 border border-slate-200/80 space-y-2.5 hover:bg-slate-50 transition-colors"
        >
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
              Filiação 1 (Mãe)
            </span>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-emerald-100 text-[#006633]">
              Responsável Legal
            </span>
          </div>

          <div>
            <span className="text-sm font-bold text-slate-900 block">
              Maria Helena Ramos Silva
            </span>
            <div className="flex items-center gap-1.5 text-slate-500 text-[11px] mt-1">
              <Briefcase className="w-3.5 h-3.5 text-slate-400" />
              <span>Profissão: <strong>Servidora Pública Estadual</strong></span>
            </div>
            <div className="flex items-center gap-1.5 text-slate-500 text-[11px] mt-1">
              <Phone className="w-3.5 h-3.5 text-[#006633]" />
              <span className="font-mono text-slate-800 font-semibold">(83) 99821-4455</span>
            </div>
          </div>
        </motion.div>

        {/* Filiação 2 (Pai) */}
        <motion.div
          whileHover={{ y: -2, scale: 1.008 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="p-4 rounded-xl bg-slate-50/70 border border-slate-200/80 space-y-2.5 hover:bg-slate-50 transition-colors"
        >
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
              Filiação 2 (Pai)
            </span>
            <span className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-slate-200/80 text-slate-700">
              Filiação Registrada
            </span>
          </div>

          <div>
            <span className="text-sm font-bold text-slate-900 block">
              Carlos Eduardo da Silva
            </span>
            <div className="flex items-center gap-1.5 text-slate-500 text-[11px] mt-1">
              <Briefcase className="w-3.5 h-3.5 text-slate-400" />
              <span>Profissão: <strong>Engenheiro Civil</strong></span>
            </div>
            <div className="flex items-center gap-1.5 text-slate-500 text-[11px] mt-1">
              <Phone className="w-3.5 h-3.5 text-[#006633]" />
              <span className="font-mono text-slate-800 font-semibold">(83) 98842-1190</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bloco de Contato de Emergência Familiar */}
      <motion.div
        whileHover={{ y: -2, scale: 1.005 }}
        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className="mt-4 p-4 rounded-xl bg-emerald-50/50 border border-emerald-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
      >
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-emerald-100 text-[#006633] flex items-center justify-center font-bold shrink-0">
            <UserCheck className="w-4 h-4" />
          </div>
          <div>
            <span className="text-[10px] font-bold text-[#006633] uppercase tracking-wider block">
              Contato Prioritário de Emergência Médica / Institucional
            </span>
            <span className="text-xs font-bold text-slate-900 mt-0.5 block">
              Maria Helena Ramos Silva (Mãe) • <span className="font-mono font-bold text-[#006633]">(83) 99821-4455</span>
            </span>
          </div>
        </div>

        <span className="text-[11px] text-emerald-800 font-medium">
          Autorizado para comunicados acadêmicos
        </span>
      </motion.div>
    </div>
  );
}

