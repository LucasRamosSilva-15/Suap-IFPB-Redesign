'use client';

import React from 'react';
import { motion } from 'motion/react';
import { User, Calendar, Heart, Flag, MapPin } from 'lucide-react';

export function DadosGeraisCard() {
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
            <User className="w-5 h-5" />
          </motion.div>
          <div>
            <h3 className="text-base font-bold text-slate-900">
              Dados Gerais
            </h3>
            <p className="text-xs text-slate-500">
              Identificação civil, registro e características individuais
            </p>
          </div>
        </div>

        <span className="text-[11px] font-semibold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
          Dados Auditados
        </span>
      </div>

      {/* Grade de Informações em Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
        {/* Nome Civil */}
        <motion.div
          whileHover={{ y: -2, scale: 1.01 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="p-3.5 rounded-xl bg-slate-50/70 border border-slate-200/80 hover:bg-slate-50 transition-colors"
        >
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
            Nome Civil Completo
          </span>
          <span className="text-sm font-bold text-slate-900 mt-1 block">
            Lucas Ramos Silva
          </span>
        </motion.div>

        {/* Nome Social */}
        <motion.div
          whileHover={{ y: -2, scale: 1.01 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="p-3.5 rounded-xl bg-slate-50/70 border border-slate-200/80 hover:bg-slate-50 transition-colors"
        >
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
            Nome Social
          </span>
          <span className="text-xs text-slate-500 mt-1 block italic">
            Não cadastrado
          </span>
          <span className="text-[10px] text-slate-400 mt-0.5 block">
            Uso em docs oficiais: <strong>Não</strong>
          </span>
        </motion.div>

        {/* Data de Nascimento */}
        <motion.div
          whileHover={{ y: -2, scale: 1.01 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="p-3.5 rounded-xl bg-slate-50/70 border border-slate-200/80 hover:bg-slate-50 transition-colors"
        >
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
            Nascimento / Idade
          </span>
          <span className="text-xs font-bold text-slate-900 mt-1 block flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-[#006633]" />
            12/03/2006 (20 anos)
          </span>
        </motion.div>

        {/* Estado Civil */}
        <motion.div
          whileHover={{ y: -2, scale: 1.01 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="p-3.5 rounded-xl bg-slate-50/70 border border-slate-200/80 hover:bg-slate-50 transition-colors"
        >
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
            Estado Civil
          </span>
          <span className="text-xs font-semibold text-slate-800 mt-1 block">
            Solteiro(a)
          </span>
        </motion.div>

        {/* Sexo */}
        <motion.div
          whileHover={{ y: -2, scale: 1.01 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="p-3.5 rounded-xl bg-slate-50/70 border border-slate-200/80 hover:bg-slate-50 transition-colors"
        >
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
            Sexo Biológico
          </span>
          <span className="text-xs font-semibold text-slate-800 mt-1 block">
            Masculino
          </span>
        </motion.div>

        {/* Etnia / Raça */}
        <motion.div
          whileHover={{ y: -2, scale: 1.01 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="p-3.5 rounded-xl bg-slate-50/70 border border-slate-200/80 hover:bg-slate-50 transition-colors"
        >
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
            Cor / Raça / Etnia
          </span>
          <span className="text-xs font-semibold text-slate-800 mt-1 block">
            Branca (Autodeclarada)
          </span>
        </motion.div>

        {/* Tipo Sanguíneo */}
        <motion.div
          whileHover={{ y: -2, scale: 1.01 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="p-3.5 rounded-xl bg-slate-50/70 border border-slate-200/80 hover:bg-slate-50 transition-colors"
        >
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
            Tipo Sanguíneo / Fator RH
          </span>
          <span className="text-xs font-bold text-red-700 mt-1 inline-flex items-center gap-1.5">
            <Heart className="w-3.5 h-3.5 fill-red-500 text-red-500" />
            O Positivo (O+)
          </span>
        </motion.div>

        {/* Nacionalidade */}
        <motion.div
          whileHover={{ y: -2, scale: 1.01 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="p-3.5 rounded-xl bg-slate-50/70 border border-slate-200/80 hover:bg-slate-50 transition-colors"
        >
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
            Nacionalidade
          </span>
          <span className="text-xs font-semibold text-slate-800 mt-1 flex items-center gap-1.5">
            <Flag className="w-3.5 h-3.5 text-[#006633]" />
            Brasileira (Nato)
          </span>
        </motion.div>

        {/* Naturalidade */}
        <motion.div
          whileHover={{ y: -2, scale: 1.01 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="p-3.5 rounded-xl bg-slate-50/70 border border-slate-200/80 hover:bg-slate-50 transition-colors"
        >
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
            Naturalidade
          </span>
          <span className="text-xs font-semibold text-slate-800 mt-1 flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-emerald-600" />
            Campina Grande - PB
          </span>
        </motion.div>
      </div>
    </div>
  );
}

