'use client';

import React from 'react';
import { motion } from 'motion/react';
import {
  Edit3,
  Printer,
  Copy,
  Check,
  Award,
  Sparkles,
} from 'lucide-react';

interface ProfileHeaderCardProps {
  onEdit: () => void;
  onPrint: () => void;
}

export function ProfileHeaderCard({ onEdit, onPrint }: ProfileHeaderCardProps) {
  const [copiedMatricula, setCopiedMatricula] = React.useState(false);

  const copyMatricula = () => {
    navigator.clipboard.writeText('202410040007');
    setCopiedMatricula(true);
    setTimeout(() => setCopiedMatricula(false), 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-7 relative overflow-hidden"
    >
      {/* Gradiente institucional sutil de fundo com pulso suave */}
      <motion.div
        animate={{ scale: [1, 1.08, 1], opacity: [0.6, 0.8, 0.6] }}
        transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
        className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-emerald-100/50 via-teal-50/30 to-transparent pointer-events-none rounded-full blur-3xl -z-0"
      />

      {/* Topo: Breadcrumb / Título do Aluno & Ações */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-100 relative z-10">
        <div>
          <div className="flex items-center gap-2 text-xs text-slate-500 mb-1">
            <span>Início</span>
            <span>›</span>
            <span>Alunos</span>
            <span>›</span>
            <span className="font-semibold text-slate-800">Lucas Ramos Silva (202410040007)</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2.5">
            Lucas Ramos Silva
            <motion.span
              whileHover={{ scale: 1.06 }}
              className="text-xs font-mono font-bold px-2.5 py-0.5 rounded-lg bg-slate-100 text-slate-700 border border-slate-200/90 shadow-2xs inline-block"
            >
              202410040007
            </motion.span>
          </h1>
        </div>

        {/* Botões de Ação estilo SUAP Pro */}
        <div className="flex items-center gap-2 shrink-0">
          <motion.button
            whileHover={{ scale: 1.03, y: -1 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 400, damping: 20 }}
            onClick={onEdit}
            type="button"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200/80 text-slate-800 text-xs font-bold border border-slate-200 transition-colors cursor-pointer shadow-2xs"
          >
            <Edit3 className="w-3.5 h-3.5 text-slate-600" />
            <span>Editar Dados</span>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.03, y: -1 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 400, damping: 20 }}
            onClick={onPrint}
            type="button"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#006633] hover:bg-emerald-800 text-white text-xs font-bold shadow-xs transition-colors cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Ficha Cadastral</span>
          </motion.button>
        </div>
      </div>

      {/* Corpo Principal: Foto + Metadados Institucionais Oficiais */}
      <div className="pt-6 flex flex-col md:flex-row items-start gap-6 relative z-10">
        {/* Bloco da Foto do Aluno */}
        <motion.div
          whileHover={{ y: -3 }}
          transition={{ type: 'spring', stiffness: 350, damping: 22 }}
          className="flex flex-col items-center shrink-0 self-center md:self-start"
        >
          <div className="relative group cursor-pointer">
            <div className="w-28 h-36 sm:w-32 sm:h-40 rounded-2xl bg-gradient-to-b from-slate-100 to-slate-200 border-2 border-slate-200 overflow-hidden shadow-sm flex items-center justify-center text-slate-400 group-hover:border-emerald-500 transition-colors">
              {/* Avatar Estilizado Institucional */}
              <div className="w-full h-full flex flex-col items-center justify-center bg-slate-800 text-white p-2 text-center">
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 15 }}
                  className="w-16 h-16 rounded-full bg-emerald-600/90 text-white font-bold text-xl flex items-center justify-center shadow-inner mb-2"
                >
                  LR
                </motion.div>
                <span className="text-[11px] font-semibold text-slate-300">Lucas Ramos</span>
                <span className="text-[10px] text-emerald-400">Foto Institucional</span>
              </div>
            </div>
            <motion.span
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ repeat: Infinity, duration: 2.5, ease: 'easeInOut' }}
              className="absolute bottom-2 right-2 w-3.5 h-3.5 rounded-full bg-emerald-500 border-2 border-white shadow-xs"
              title="Vínculo Regular Ativo"
            />
          </div>

          <span className="mt-2 text-[10px] text-slate-400 font-medium text-center">
            Atualizada em 2024
          </span>
        </motion.div>

        {/* Grade de Metadados Institucionais */}
        <div className="flex-1 w-full space-y-4">
          {/* Linha 1: Nome, CPF, Matrícula */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <motion.div
              whileHover={{ y: -2, borderColor: 'rgb(16 185 129 / 0.4)' }}
              transition={{ duration: 0.2 }}
              className="p-2.5 rounded-xl bg-slate-50/70 border border-slate-200/80 transition-colors"
            >
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Nome Completo</span>
              <span className="text-xs font-bold text-slate-900 mt-0.5 block truncate">Lucas Ramos Silva</span>
            </motion.div>

            <motion.div
              whileHover={{ y: -2, borderColor: 'rgb(16 185 129 / 0.4)' }}
              transition={{ duration: 0.2 }}
              className="p-2.5 rounded-xl bg-slate-50/70 border border-slate-200/80 transition-colors"
            >
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">CPF</span>
              <span className="text-xs font-mono font-semibold text-slate-800 mt-0.5 block">***.482.904-**</span>
            </motion.div>

            <motion.div
              whileHover={{ y: -2, borderColor: 'rgb(16 185 129 / 0.4)' }}
              transition={{ duration: 0.2 }}
              className="p-2.5 rounded-xl bg-slate-50/70 border border-slate-200/80 flex items-center justify-between transition-colors"
            >
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Matrícula</span>
                <span className="text-xs font-mono font-bold text-slate-900 mt-0.5 block">202410040007</span>
              </div>
              <motion.button
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.9 }}
                type="button"
                onClick={copyMatricula}
                className="p-1.5 text-slate-400 hover:text-[#006633] hover:bg-white rounded-lg transition-colors cursor-pointer"
                title="Copiar matrícula"
              >
                {copiedMatricula ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
              </motion.button>
            </motion.div>
          </div>

          {/* Linha 2: Situação, Último Período, Vínculo */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <motion.div
              whileHover={{ y: -2 }}
              transition={{ duration: 0.2 }}
              className="p-2.5 rounded-xl bg-slate-50/70 border border-slate-200/80"
            >
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Situação</span>
              <span className="inline-flex items-center gap-1.5 mt-1 text-xs font-bold px-2 py-0.5 rounded-md bg-emerald-100 text-[#006633]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#006633] animate-pulse" />
                Matriculado
              </span>
            </motion.div>

            <motion.div
              whileHover={{ y: -2 }}
              transition={{ duration: 0.2 }}
              className="p-2.5 rounded-xl bg-slate-50/70 border border-slate-200/80"
            >
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Último Período</span>
              <span className="inline-flex items-center gap-1 mt-1 text-xs font-semibold px-2 py-0.5 rounded-md bg-blue-50 text-blue-700 border border-blue-200">
                Matriculado (2026/1)
              </span>
            </motion.div>

            <motion.div
              whileHover={{ y: -2 }}
              transition={{ duration: 0.2 }}
              className="p-2.5 rounded-xl bg-slate-50/70 border border-slate-200/80"
            >
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Vínculo</span>
              <span className="inline-flex items-center gap-1 mt-1 text-xs font-bold px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200">
                Regular
              </span>
            </motion.div>
          </div>

          {/* Linha 3: Ingresso, Período de Referência, CRE/CRA */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <motion.div
              whileHover={{ y: -2 }}
              transition={{ duration: 0.2 }}
              className="p-2.5 rounded-xl bg-slate-50/70 border border-slate-200/80"
            >
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Ingresso</span>
              <span className="text-xs font-semibold text-slate-800 mt-0.5 block">2024/1 (Processo Seletivo)</span>
            </motion.div>

            <motion.div
              whileHover={{ y: -2 }}
              transition={{ duration: 0.2 }}
              className="p-2.5 rounded-xl bg-slate-50/70 border border-slate-200/80"
            >
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Período de Referência</span>
              <span className="text-xs font-bold text-slate-800 mt-0.5 block">3º Período Letivo</span>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.025, y: -2 }}
              transition={{ type: 'spring', stiffness: 400, damping: 25 }}
              className="p-2.5 rounded-xl bg-emerald-50/70 border border-emerald-300/80 shadow-2xs"
            >
              <span className="text-[10px] font-bold text-emerald-800 uppercase tracking-wider block flex items-center justify-between">
                <span>CRE / CRA Acumulado</span>
                <Award className="w-3.5 h-3.5 text-[#006633]" />
              </span>
              <span className="text-xs font-mono font-extrabold text-[#006633] mt-0.5 block text-base leading-none pt-0.5">
                81,71
              </span>
            </motion.div>
          </div>

          {/* Linha 4: Curso & Matriz Curricular */}
          <motion.div
            whileHover={{ y: -1.5 }}
            transition={{ duration: 0.2 }}
            className="p-3 rounded-xl bg-slate-50/70 border border-slate-200/80 space-y-1.5 text-xs"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
              <span className="text-slate-500 font-medium">Curso:</span>
              <span className="font-bold text-slate-900 text-left sm:text-right">
                004 - Técnico em Informática Integrado - Campina Grande (CAMPUS CAMPINA GRANDE)
              </span>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 border-t border-slate-200/60 pt-1.5">
              <span className="text-slate-500 font-medium">Matriz Curricular:</span>
              <span className="font-semibold text-slate-700 text-left sm:text-right text-[11px]">
                578 - Técnico em Informática Integrado (2020.1) • Criação: 2020
              </span>
            </div>
          </motion.div>

          {/* Badges Sistêmicos (Situação Sistêmica, Adaptação, Diploma) */}
          <div className="flex flex-wrap items-center gap-2 pt-1 text-[11px]">
            <motion.span
              whileHover={{ scale: 1.04 }}
              className="px-2.5 py-1 rounded-lg bg-emerald-100 text-[#006633] font-semibold border border-emerald-200 shadow-2xs cursor-default"
            >
              Situação sistêmica: Matriculado no SUAP
            </motion.span>
            <motion.span
              whileHover={{ scale: 1.04 }}
              className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-600 font-medium border border-slate-200 cursor-default"
            >
              Migração forçada: Não
            </motion.span>
            <motion.span
              whileHover={{ scale: 1.04 }}
              className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-600 font-medium border border-slate-200 cursor-default"
            >
              Adaptação curricular: Não
            </motion.span>
            <motion.span
              whileHover={{ scale: 1.04 }}
              className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-600 font-medium border border-slate-200 cursor-default"
            >
              Diploma emitido: Não
            </motion.span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

