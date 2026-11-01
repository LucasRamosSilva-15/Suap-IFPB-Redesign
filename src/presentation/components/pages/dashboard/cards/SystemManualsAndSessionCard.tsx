'use client';

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { BookOpen, Clock, RefreshCw, FileText, ExternalLink, ShieldCheck } from 'lucide-react';

export function SystemManualsAndSessionCard() {
  const [minutesRemaining, setMinutesRemaining] = useState(238); // ~4 horas
  const [isRenewing, setIsRenewing] = useState(false);

  const handleRenewSession = () => {
    setIsRenewing(true);
    setMinutesRemaining(240);
    setTimeout(() => {
      setIsRenewing(false);
      alert('Sua sessão no SUAP foi renovada por mais 4 horas!');
    }, 600);
  };

  const hours = Math.floor(minutesRemaining / 60);
  const mins = minutesRemaining % 60;

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm flex flex-col justify-between">
      <div>
        {/* Cabeçalho */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div className="flex items-center gap-2.5">
            <motion.div
              whileHover={{ rotate: 10, scale: 1.1 }}
              transition={{ type: 'spring', stiffness: 400, damping: 17 }}
              className="w-8 h-8 rounded-xl bg-emerald-50 text-[#006633] flex items-center justify-center font-bold"
            >
              <BookOpen className="w-4 h-4" />
            </motion.div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">
                Manuais do Sistema & Sessão
              </h3>
              <p className="text-[11px] text-slate-500">
                Guias de uso e segurança de acesso do usuário
              </p>
            </div>
          </div>
        </div>

        {/* 2 Colunas Internas: Manuais e Widget de Logout Automático */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-4">
          {/* Manuais */}
          <div className="space-y-2">
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
              Manuais & Tutoriais
            </span>

            <motion.button
              whileHover={{ x: 3, scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              onClick={() => alert('Abrindo Manual de Diárias e Passagens')}
              className="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50/60 hover:bg-slate-50 text-left transition-colors flex items-center justify-between group cursor-pointer"
            >
              <div className="flex items-center gap-2">
                <FileText className="w-3.5 h-3.5 text-emerald-700" />
                <span className="text-xs font-semibold text-slate-800 group-hover:text-[#006633] transition-colors">
                  Diárias e Passagens
                </span>
              </div>
              <ExternalLink className="w-3 h-3 text-slate-400 group-hover:text-[#006633] group-hover:translate-x-0.5 transition-all" />
            </motion.button>

            <motion.button
              whileHover={{ x: 3, scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              onClick={() => alert('Abrindo Guia Acadêmico do Estudante SUAP')}
              className="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50/60 hover:bg-slate-50 text-left transition-colors flex items-center justify-between group cursor-pointer"
            >
              <div className="flex items-center gap-2">
                <BookOpen className="w-3.5 h-3.5 text-emerald-700" />
                <span className="text-xs font-semibold text-slate-800 group-hover:text-[#006633] transition-colors">
                  Guia do Estudante SUAP
                </span>
              </div>
              <ExternalLink className="w-3 h-3 text-slate-400 group-hover:text-[#006633] group-hover:translate-x-0.5 transition-all" />
            </motion.button>

            <motion.a
              href="https://suap.ifpb.edu.br/manuais"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ x: 2 }}
              className="text-[11px] font-bold text-[#006633] hover:underline block pt-1"
            >
              Ver todos os manuais do sistema →
            </motion.a>
          </div>

          {/* Widget de Logout Automático */}
          <div className="p-3.5 rounded-xl border border-slate-200 bg-slate-50 flex flex-col justify-between text-center">
            <div>
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.8, ease: 'easeInOut' }}
                className="w-10 h-10 rounded-full bg-slate-800 text-white flex items-center justify-center mx-auto mb-2 shadow-xs cursor-pointer"
              >
                <Clock className="w-5 h-5 text-emerald-400" />
              </motion.div>
              <h4 className="text-xs font-bold text-slate-800">
                Logout Automático
              </h4>
              <p className="text-[11px] text-slate-500 mt-0.5">
                Tempo restante após inatividade:
              </p>
              <div className="mt-1 font-mono font-bold text-sm text-slate-900 bg-white py-1 px-2.5 rounded-lg border border-slate-200 inline-block shadow-2xs">
                {hours}h {mins}min
              </div>
            </div>

            <motion.button
              type="button"
              whileHover={{ scale: 1.025, y: -1 }}
              whileTap={{ scale: 0.975 }}
              onClick={handleRenewSession}
              disabled={isRenewing}
              className="mt-3 w-full inline-flex items-center justify-center gap-1.5 py-1.5 px-3 rounded-lg bg-white hover:bg-slate-100 text-slate-700 text-xs font-semibold border border-slate-200 shadow-2xs transition-colors cursor-pointer disabled:opacity-50"
            >
              <RefreshCw className={`w-3 h-3 text-slate-500 ${isRenewing ? 'animate-spin' : ''}`} />
              <span>{isRenewing ? 'Renovando...' : 'Estender Sessão'}</span>
            </motion.button>
          </div>
        </div>
      </div>

      <div className="pt-2 border-t border-slate-100 text-[11px] text-slate-400 flex items-center justify-between">
        <span className="flex items-center gap-1">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
          Conexão criptografada TLS 1.3
        </span>
        <span>SIAPE extraído em 19/10/2026</span>
      </div>
    </div>
  );
}

