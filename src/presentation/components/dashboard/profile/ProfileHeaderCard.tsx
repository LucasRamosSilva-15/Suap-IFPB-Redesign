'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';
import {
  User,
  GraduationCap,
  Calendar,
  Building,
  Edit3,
  Printer,
  ShieldCheck,
  Award,
  ChevronDown,
  Copy,
  Check,
  Sparkles,
} from 'lucide-react';

interface ProfileHeaderCardProps {
  onEdit: () => void;
  onPrint: () => void;
}

export function ProfileHeaderCard({ onEdit, onPrint }: ProfileHeaderCardProps) {
  const [copiedMatricula, setCopiedMatricula] = React.useState(false);

  const copyMatricula = () => {
    navigator.clipboard.writeText('202410040002');
    setCopiedMatricula(true);
    setTimeout(() => setCopiedMatricula(false), 2000);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-7 relative overflow-hidden">
      {/* Gradiente institucional sutil de fundo */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-emerald-50/60 via-transparent to-transparent pointer-events-none rounded-full blur-2xl" />

      {/* Topo: Breadcrumb / Título do Aluno & Ações */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-100 relative z-10">
        <div>
          <div className="flex items-center gap-2 text-xs text-slate-500 mb-1">
            <span>Início</span>
            <span>›</span>
            <span>Alunos</span>
            <span>›</span>
            <span className="font-semibold text-slate-800">Lucas Ramos Silva (202410040002)</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2.5">
            Lucas Ramos Silva
            <span className="text-xs font-mono font-bold px-2 py-0.5 rounded-lg bg-slate-100 text-slate-700 border border-slate-200">
              202410040002
            </span>
          </h1>
        </div>

        {/* Botões de Ação estilo SUAP Pro */}
        <div className="flex items-center gap-2 shrink-0">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onEdit}
            type="button"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200/80 text-slate-800 text-xs font-bold border border-slate-200 transition-all cursor-pointer"
          >
            <Edit3 className="w-3.5 h-3.5 text-slate-600" />
            <span>Editar Dados</span>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onPrint}
            type="button"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#006633] hover:bg-emerald-800 text-white text-xs font-bold shadow-xs transition-all cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Ficha Cadastral</span>
          </motion.button>
        </div>
      </div>

      {/* Corpo Principal: Foto + Metadados Institucionais Oficiais */}
      <div className="pt-6 flex flex-col md:flex-row items-start gap-6 relative z-10">
        {/* Bloco da Foto do Aluno */}
        <div className="flex flex-col items-center shrink-0 self-center md:self-start">
          <div className="relative group">
            <div className="w-28 h-36 sm:w-32 sm:h-40 rounded-2xl bg-gradient-to-b from-slate-100 to-slate-200 border-2 border-slate-200 overflow-hidden shadow-sm flex items-center justify-center text-slate-400">
              {/* Avatar Estilizado Institucional */}
              <div className="w-full h-full flex flex-col items-center justify-center bg-slate-800 text-white p-2 text-center">
                <div className="w-16 h-16 rounded-full bg-emerald-600/90 text-white font-bold text-xl flex items-center justify-center shadow-inner mb-2">
                  LR
                </div>
                <span className="text-[11px] font-semibold text-slate-300">Lucas Ramos</span>
                <span className="text-[10px] text-emerald-400">Foto Institucional</span>
              </div>
            </div>
            <span className="absolute bottom-2 right-2 w-3.5 h-3.5 rounded-full bg-emerald-500 border-2 border-white shadow-xs" title="Vínculo Regular Ativo" />
          </div>

          <span className="mt-2 text-[10px] text-slate-400 font-medium text-center">
            Atualizada em 2024
          </span>
        </div>

        {/* Grade de Metadados Institucionais (conforme o print do SUAP) */}
        <div className="flex-1 w-full space-y-4">
          {/* Linha 1: Nome, CPF, Matrícula */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="p-2.5 rounded-xl bg-slate-50/70 border border-slate-200/80">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Nome Completo</span>
              <span className="text-xs font-bold text-slate-900 mt-0.5 block truncate">Lucas Ramos Silva</span>
            </div>

            <div className="p-2.5 rounded-xl bg-slate-50/70 border border-slate-200/80">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">CPF</span>
              <span className="text-xs font-mono font-semibold text-slate-800 mt-0.5 block">***.482.904-**</span>
            </div>

            <div className="p-2.5 rounded-xl bg-slate-50/70 border border-slate-200/80 flex items-center justify-between">
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Matrícula</span>
                <span className="text-xs font-mono font-bold text-slate-900 mt-0.5 block">202410040002</span>
              </div>
              <button
                type="button"
                onClick={copyMatricula}
                className="p-1.5 text-slate-400 hover:text-[#006633] hover:bg-white rounded-lg transition-colors cursor-pointer"
                title="Copiar matrícula"
              >
                {copiedMatricula ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>

          {/* Linha 2: Situação, Último Período, Vínculo */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="p-2.5 rounded-xl bg-slate-50/70 border border-slate-200/80">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Situação</span>
              <span className="inline-flex items-center gap-1.5 mt-1 text-xs font-bold px-2 py-0.5 rounded-md bg-emerald-100 text-[#006633]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#006633] animate-pulse" />
                Matriculado
              </span>
            </div>

            <div className="p-2.5 rounded-xl bg-slate-50/70 border border-slate-200/80">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Último Período</span>
              <span className="inline-flex items-center gap-1 mt-1 text-xs font-semibold px-2 py-0.5 rounded-md bg-blue-50 text-blue-700 border border-blue-200">
                Matriculado (2026/1)
              </span>
            </div>

            <div className="p-2.5 rounded-xl bg-slate-50/70 border border-slate-200/80">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Vínculo</span>
              <span className="inline-flex items-center gap-1 mt-1 text-xs font-bold px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200">
                Regular
              </span>
            </div>
          </div>

          {/* Linha 3: Ingresso, Período de Referência, CRE/CRA */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="p-2.5 rounded-xl bg-slate-50/70 border border-slate-200/80">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Ingresso</span>
              <span className="text-xs font-semibold text-slate-800 mt-0.5 block">2024/1 (Processo Seletivo)</span>
            </div>

            <div className="p-2.5 rounded-xl bg-slate-50/70 border border-slate-200/80">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Período de Referência</span>
              <span className="text-xs font-bold text-slate-800 mt-0.5 block">3º Período Letivo</span>
            </div>

            <div className="p-2.5 rounded-xl bg-emerald-50/60 border border-emerald-200/80">
              <span className="text-[10px] font-bold text-emerald-800 uppercase tracking-wider block">CRE / CRA Acumulado</span>
              <span className="text-xs font-mono font-bold text-[#006633] mt-0.5 block text-base leading-none pt-0.5">
                81,71
              </span>
            </div>
          </div>

          {/* Linha 4: Curso & Matriz Curricular */}
          <div className="p-3 rounded-xl bg-slate-50/70 border border-slate-200/80 space-y-1.5 text-xs">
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
          </div>

          {/* Badges Sistêmicos (Situação Sistêmica, Adaptação, Diploma) */}
          <div className="flex flex-wrap items-center gap-2 pt-1 text-[11px]">
            <span className="px-2.5 py-1 rounded-lg bg-emerald-100 text-[#006633] font-semibold border border-emerald-200">
              Situação sistêmica: Matriculado no SUAP
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-600 font-medium border border-slate-200">
              Migração forçada: Não
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-600 font-medium border border-slate-200">
              Adaptação curricular: Não
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-600 font-medium border border-slate-200">
              Diploma emitido: Não
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

