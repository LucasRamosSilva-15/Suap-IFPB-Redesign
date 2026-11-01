'use client';

import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  ExternalLink,
  Copy,
  Check,
  GraduationCap,
  Laptop,
  Mail,
  Sparkles,
} from 'lucide-react';

export function VirtualEnvironmentsCard() {
  const [copied, setCopied] = useState(false);
  const emailAcademico = 'lucas.silva.37@academico.ifpb.edu.br';

  const copyEmail = () => {
    navigator.clipboard.writeText(emailAcademico);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm flex flex-col justify-between">
      <div>
        {/* Cabeçalho */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-emerald-50 text-[#006633] flex items-center justify-center font-bold">
              <Laptop className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">
                Ambientes Virtuais de Aprendizagem
              </h3>
              <p className="text-[11px] text-slate-500">
                Acesso unificado com sua identidade institucional
              </p>
            </div>
          </div>
          <span className="text-[10px] font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
            SSO Ativo
          </span>
        </div>

        {/* 2 Blocos: Google Sala de Aula & Moodle */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 py-4">
          {/* Card Google Classroom */}
          <motion.div
            whileHover={{ y: -4, scale: 1.015 }}
            transition={{ duration: 0.2 }}
            className="p-4 rounded-xl border border-slate-200/90 bg-gradient-to-br from-slate-50 to-white flex flex-col justify-between space-y-3 shadow-2xs hover:shadow-xs hover:border-amber-300 transition-all cursor-pointer"
          >
            <div>
              <div className="flex items-center justify-between">
                <div className="w-8 h-8 rounded-lg bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-700 font-bold">
                  <GraduationCap className="w-4 h-4" />
                </div>
                <span className="text-[10px] font-bold text-amber-800 bg-amber-50 px-2 py-0.5 rounded-md border border-amber-200">
                  Google Workspace
                </span>
              </div>

              <h4 className="text-xs font-bold text-slate-900 mt-2">
                Google Sala de Aula
              </h4>
              <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">
                Acesse suas turmas, materiais de aula e entregue trabalhos com sua conta Google for Education.
              </p>

              {/* Box de E-mail Acadêmico com Copiar */}
              <div className="mt-3 p-2 rounded-lg bg-white border border-slate-200 flex items-center justify-between gap-2 shadow-2xs">
                <div className="flex items-center gap-1.5 min-w-0">
                  <Mail className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span className="text-[11px] font-mono text-slate-700 truncate font-medium">
                    {emailAcademico}
                  </span>
                </div>
                <motion.button
                  whileHover={{ scale: 1.15 }}
                  whileTap={{ scale: 0.9 }}
                  type="button"
                  onClick={copyEmail}
                  className="p-1 text-slate-400 hover:text-emerald-700 rounded transition-colors shrink-0 cursor-pointer"
                  title="Copiar e-mail acadêmico"
                >
                  {copied ? (
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </motion.button>
              </div>
            </div>

            <motion.a
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              href="https://classroom.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold shadow-xs transition-colors"
            >
              <span>Abrir Classroom</span>
              <ExternalLink className="w-3 h-3 text-slate-400" />
            </motion.a>
          </motion.div>

          {/* Card Moodle IFPB */}
          <motion.div
            whileHover={{ y: -4, scale: 1.015 }}
            transition={{ duration: 0.2 }}
            className="p-4 rounded-xl border border-slate-200/90 bg-gradient-to-br from-slate-50 to-white flex flex-col justify-between space-y-3 shadow-2xs hover:shadow-xs hover:border-emerald-300 transition-all cursor-pointer"
          >
            <div>
              <div className="flex items-center justify-between">
                <div className="w-8 h-8 rounded-lg bg-orange-50 border border-orange-200 flex items-center justify-center text-orange-700 font-bold">
                  <Laptop className="w-4 h-4" />
                </div>
                <span className="text-[10px] font-bold text-orange-800 bg-orange-50 px-2 py-0.5 rounded-md border border-orange-200">
                  AVA Presencial
                </span>
              </div>

              <h4 className="text-xs font-bold text-slate-900 mt-2">
                Cursos Presenciais (Moodle)
              </h4>
              <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">
                Ambiente de apoio às aulas presenciais do Campus João Pessoa com fóruns, tarefas e questionários.
              </p>

              <div className="mt-3 p-2 rounded-lg bg-white border border-slate-200 text-[11px] text-slate-600 space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Usuário:</span>
                  <span className="font-mono font-semibold text-slate-800">20241014040001</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Autenticação:</span>
                  <span className="text-emerald-700 font-medium">Mesma senha do SUAP</span>
                </div>
              </div>
            </div>

            <motion.a
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              href="https://presencial.ead.ifpb.edu.br"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-[#006633] hover:bg-emerald-800 text-white text-xs font-semibold shadow-xs transition-colors"
            >
              <span>Acessar Moodle IFPB</span>
              <ExternalLink className="w-3 h-3 text-emerald-200" />
            </motion.a>
          </motion.div>
        </div>
      </div>

      <div className="pt-2 border-t border-slate-100 text-[11px] text-slate-400 flex items-center justify-between">
        <span>Sincronização automática com a base acadêmica do IFPB</span>
        <span className="text-slate-500 font-medium">Status: Conectado</span>
      </div>
    </div>
  );
}

