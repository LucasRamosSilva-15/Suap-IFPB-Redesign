'use client';

import React from 'react';
import { motion } from 'motion/react';
import { School, CheckCircle2, Calendar, MapPin, Building2 } from 'lucide-react';

export function DadosEscolaresAnterioresCard() {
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
            <School className="w-5 h-5" />
          </motion.div>
          <div>
            <h3 className="text-base font-bold text-slate-900">
              Dados Escolares Anteriores
            </h3>
            <p className="text-xs text-slate-500">
              Formação de base, escola de origem e histórico de ingresso no IFPB
            </p>
          </div>
        </div>

        <span className="text-[11px] font-semibold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200 flex items-center gap-1.5">
          <CheckCircle2 className="w-3.5 h-3.5 text-[#006633]" />
          Homologado
        </span>
      </div>

      {/* Grid com Dados Escolares */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
        {/* Escola de Origem */}
        <motion.div
          whileHover={{ y: -2, scale: 1.01 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="p-3.5 rounded-xl bg-slate-50/70 border border-slate-200/80 hover:bg-slate-50 transition-colors"
        >
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
            Instituição de Ensino de Origem
          </span>
          <span className="text-xs font-bold text-slate-900 mt-1 block">
            Escola Municipal San Duarte
          </span>
          <span className="text-[10px] text-slate-500 mt-0.5 block">
            Etapa: Ensino Fundamental Completo
          </span>
        </motion.div>

        {/* Tipo de Rede / Dependência Administrativa */}
        <motion.div
          whileHover={{ y: -2, scale: 1.01 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="p-3.5 rounded-xl bg-slate-50/70 border border-slate-200/80 hover:bg-slate-50 transition-colors"
        >
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
            Dependência Administrativa
          </span>
          <span className="inline-flex items-center gap-1.5 mt-1 text-xs font-bold px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-800 border border-emerald-200">
            <Building2 className="w-3.5 h-3.5 text-emerald-700" />
            Pública (Municipal)
          </span>
        </motion.div>

        {/* Ano de Conclusão */}
        <motion.div
          whileHover={{ y: -2, scale: 1.01 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="p-3.5 rounded-xl bg-slate-50/70 border border-slate-200/80 hover:bg-slate-50 transition-colors"
        >
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
            Ano de Conclusão Anterior
          </span>
          <span className="text-xs font-mono font-bold text-slate-900 mt-1 flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-[#006633]" />
            2023
          </span>
        </motion.div>

        {/* Localização da Escola de Origem */}
        <motion.div
          whileHover={{ y: -2, scale: 1.01 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="p-3.5 rounded-xl bg-slate-50/70 border border-slate-200/80 hover:bg-slate-50 transition-colors"
        >
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
            Município / UF de Conclusão
          </span>
          <span className="text-xs font-semibold text-slate-800 mt-1 flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-emerald-600" />
            Campina Grande - PB
          </span>
        </motion.div>

        {/* Modalidade de Ingresso */}
        <motion.div
          whileHover={{ y: -2, scale: 1.01 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="p-3.5 rounded-xl bg-slate-50/70 border border-slate-200/80 hover:bg-slate-50 transition-colors"
        >
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
            Forma de Ingresso Institucional
          </span>
          <span className="text-xs font-bold text-slate-900 mt-1 block">
            Processo Seletivo Unificado (PSU 2024/1)
          </span>
          <span className="text-[10px] text-slate-500 mt-0.5 block">
            Cota / Vaga: Ampla Concorrência
          </span>
        </motion.div>

        {/* Histórico Escolar Comprobatório */}
        <motion.div
          whileHover={{ y: -2, scale: 1.01 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="p-3.5 rounded-xl bg-slate-50/70 border border-slate-200/80 hover:bg-slate-50 transition-colors"
        >
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
            Comprovação Documental
          </span>
          <span className="text-xs font-semibold text-emerald-700 mt-1 flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5" />
            Certificado e Histórico Entregues
          </span>
          <span className="text-[10px] text-slate-400 mt-0.5 block">
            Validado pela CCA do Campus
          </span>
        </motion.div>
      </div>
    </div>
  );
}

