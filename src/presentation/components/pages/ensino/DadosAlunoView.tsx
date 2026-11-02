'use client';

import React from 'react';
import { motion } from 'motion/react';
import Link from 'next/link';
import {
  User,
  GraduationCap,
  Award,
  BookOpen,
  CheckCircle2,
  FileCheck,
  Printer,
  ExternalLink,
  ShieldCheck,
  Building,
  Calendar,
  Sparkles,
} from 'lucide-react';

interface DadosAlunoViewProps {
  onOpenDeclaracao?: () => void;
  onOpenBoletim?: () => void;
}

export function DadosAlunoView({ onOpenDeclaracao, onOpenBoletim }: DadosAlunoViewProps) {
  return (
    <div className="space-y-6">
      {/* Header do Módulo */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-xl md:text-2xl font-black text-slate-800 tracking-tight">
              Dados do Aluno
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-[#006633] border border-emerald-200">
              Prontuário Discente
            </span>
          </div>
          <p className="text-xs md:text-sm text-slate-500 mt-1">
            Registro acadêmico institucional, matriz curricular e dados de integralização do discente
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/dashboard/perfil"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-bold shadow-2xs transition-colors"
          >
            <User className="w-4 h-4 text-slate-500" />
            <span>Ver Perfil Completo</span>
            <ExternalLink className="w-3 h-3 text-slate-400" />
          </Link>

          {onOpenDeclaracao && (
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="button"
              onClick={onOpenDeclaracao}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#006633] hover:bg-[#084d29] text-white text-xs font-bold shadow-xs transition-colors cursor-pointer"
            >
              <FileCheck className="w-4 h-4" />
              <span>Declaração de Matrícula</span>
            </motion.button>
          )}
        </div>
      </div>

      {/* Cartão de Identificação Principal */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs">
        <div className="flex flex-col md:flex-row items-start md:items-center gap-5 pb-6 border-b border-slate-100">
          <div className="w-16 h-16 rounded-2xl bg-[#006633] text-white font-black text-xl flex items-center justify-center shrink-0 shadow-md">
            LR
          </div>

          <div className="flex-1 space-y-1">
            <div className="flex flex-wrap items-center gap-2.5">
              <h2 className="text-lg md:text-xl font-black text-slate-900">
                Lucas Ramos Silva
              </h2>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 border border-emerald-300 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                Matriculado
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-slate-100 text-slate-700 border border-slate-200">
                Regular
              </span>
            </div>

            <p className="text-xs text-slate-500 font-medium">
              004 - Técnico em Informática Integrado - Campina Grande (CAMPUS CAMPINA GRANDE)
            </p>
            <p className="text-[11px] text-slate-400">
              Matriz Curricular: 578 - Técnico em Informática Integrado (2020.1) • Criação: 2020
            </p>
          </div>

          <div className="flex flex-col items-start md:items-end gap-1 shrink-0">
            <span className="text-[11px] uppercase tracking-wider text-slate-400 font-bold">
              Matrícula Institucional
            </span>
            <span className="text-base font-mono font-extrabold text-[#006633] bg-emerald-50 px-3 py-1 rounded-lg border border-emerald-200">
              202410040007
            </span>
          </div>
        </div>

        {/* Grade de Informações Cadastrais */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 pt-6">
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
              CPF
            </span>
            <span className="text-xs font-bold text-slate-800 font-mono mt-1 block">
              ***.482.904-**
            </span>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
              Ano / Período Ingresso
            </span>
            <span className="text-xs font-bold text-slate-800 mt-1 block">
              2024/1 (Processo Seletivo)
            </span>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
              Período de Referência
            </span>
            <span className="text-xs font-bold text-slate-800 mt-1 block">
              3º Período Letivo
            </span>
          </div>

          <div className="p-3.5 rounded-xl bg-emerald-50/60 border border-emerald-200/80">
            <span className="text-[11px] font-bold text-[#006633] uppercase tracking-wider block">
              CRE / IRA Acumulado
            </span>
            <span className="text-base font-black text-[#006633] mt-0.5 block">
              81,71
            </span>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
              Situação Sistêmica
            </span>
            <span className="text-xs font-bold text-emerald-700 mt-1 block">
              Matriculado no SUAP
            </span>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
              Adaptação Curricular
            </span>
            <span className="text-xs font-bold text-slate-700 mt-1 block">
              Não
            </span>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
              Migração Forçada
            </span>
            <span className="text-xs font-bold text-slate-700 mt-1 block">
              Não
            </span>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
              Diploma Emitido
            </span>
            <span className="text-xs font-bold text-slate-700 mt-1 block">
              Não
            </span>
          </div>
        </div>
      </div>

      {/* Integralização Curricular e Progresso */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <Award className="w-4 h-4 text-[#006633]" />
              Integralização de Carga Horária
            </h3>
            <span className="text-xs font-extrabold text-[#006633] bg-emerald-50 px-2 py-0.5 rounded-md">
              37,6% Concluído
            </span>
          </div>

          <div className="w-full h-3 rounded-full bg-slate-100 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: '37.6%' }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="h-full bg-[#006633] rounded-full"
            />
          </div>

          <div className="grid grid-cols-3 gap-2 text-center pt-2">
            <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100">
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Exigida</span>
              <span className="text-xs font-black text-slate-800 mt-0.5 block">3.400h</span>
            </div>
            <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-100">
              <span className="text-[10px] uppercase font-bold text-emerald-700 block">Cumprida</span>
              <span className="text-xs font-black text-[#006633] mt-0.5 block">1.280h</span>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100">
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Restante</span>
              <span className="text-xs font-black text-slate-700 mt-0.5 block">2.120h</span>
            </div>
          </div>
        </div>

        {/* Estrutura de Gestão Acadêmica */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs space-y-3.5">
          <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <Building className="w-4 h-4 text-[#006633]" />
            Coordenação e Gestão Pedagógica
          </h3>

          <div className="space-y-2 text-xs">
            <div className="flex items-center justify-between py-2 border-b border-slate-100">
              <span className="text-slate-500 font-medium">Campus</span>
              <span className="font-bold text-slate-800">Campus Campina Grande</span>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-slate-100">
              <span className="text-slate-500 font-medium">Diretoria Acadêmica</span>
              <span className="font-bold text-slate-800">Diretoria de Ensino (DEN)</span>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-slate-100">
              <span className="text-slate-500 font-medium">Coordenadora do Curso</span>
              <span className="font-bold text-slate-800">Profª. Mariana Albuquerque</span>
            </div>
            <div className="flex items-center justify-between py-2">
              <span className="text-slate-500 font-medium">Orientador Acadêmico</span>
              <span className="font-bold text-[#006633]">Prof. Roberto Firmino</span>
            </div>
          </div>
        </div>
      </div>

      {/* Documentos Pessoais Arquivados */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs">
        <h3 className="text-sm font-bold text-slate-900 mb-4 flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-[#006633]" />
          Documentos Arquivados no Prontuário Escolar
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { nome: 'Documento de Identidade (RG)', status: 'Homologado' },
            { nome: 'Cadastro de Pessoa Física (CPF)', status: 'Homologado' },
            { nome: 'Histórico Escolar Ensino Fundamental', status: 'Homologado' },
            { nome: 'Certidão de Nascimento', status: 'Homologado' },
          ].map((doc, i) => (
            <div
              key={i}
              className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between"
            >
              <div>
                <span className="text-xs font-bold text-slate-800 block">{doc.nome}</span>
                <span className="text-[10px] text-emerald-700 font-semibold flex items-center gap-1 mt-0.5">
                  <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                  {doc.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

