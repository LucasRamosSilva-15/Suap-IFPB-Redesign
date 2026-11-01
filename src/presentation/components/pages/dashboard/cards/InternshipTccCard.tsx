'use client';

import React from 'react';
import { motion } from 'motion/react';
import { Briefcase, Users, Calendar, ChevronRight } from 'lucide-react';

export function InternshipTccCard() {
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
              <Briefcase className="w-4 h-4" />
            </motion.div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">
                Estágios & Trabalhos de Conclusão (TCC)
              </h3>
              <p className="text-[11px] text-slate-500">
                Mural de oportunidades e bancas acadêmicas
              </p>
            </div>
          </div>
          <span className="text-[10px] font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full">
            Coordenação de Estágio
          </span>
        </div>

        {/* 3 Blocos Rápidos: Meus Estágios, Vagas e Agenda TCC */}
        <div className="py-4 space-y-3">
          {/* Estágios */}
          <motion.div
            whileHover={{ scale: 1.012, x: 3 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/50 flex items-center justify-between hover:bg-slate-50 transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-emerald-100 text-[#006633] flex items-center justify-center font-bold">
                <Briefcase className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-900">
                  Meus Termos de Estágio
                </h4>
                <p className="text-[11px] text-slate-500">
                  Estágio Não-Obrigatório • Vigente até 12/2026
                </p>
              </div>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => alert('Consultando termo de compromisso e relatórios de estágio.')}
              className="text-xs font-bold text-[#006633] hover:underline cursor-pointer flex items-center gap-1 group"
            >
              <span>Gerenciar</span>
              <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </motion.button>
          </motion.div>

          {/* Ofertas de Estágio */}
          <motion.div
            whileHover={{ scale: 1.012, x: 3 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="p-3.5 rounded-xl border border-emerald-200 bg-emerald-50/30 flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-emerald-200/80 text-emerald-900 flex items-center justify-center font-bold">
                <Users className="w-4 h-4" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="text-xs font-bold text-slate-900">
                    Mural de Ofertas de Estágio
                  </h4>
                  <motion.span
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
                    className="text-[10px] font-bold px-1.5 py-0.2 bg-[#006633] text-white rounded-full shadow-2xs"
                  >
                    2 Novas
                  </motion.span>
                </div>
                <p className="text-[11px] text-slate-600">
                  Empresas de TI parceiras com convênio ativo no IFPB
                </p>
              </div>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => alert('Vagas em destaque: Desenvolvedor Front-end Jr (Softcom) e Suporte em Redes.')}
              className="text-xs font-bold text-[#006633] hover:underline cursor-pointer flex items-center gap-1 group"
            >
              <span>Ver Vagas</span>
              <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </motion.button>
          </motion.div>

          {/* Agenda de TCC */}
          <motion.div
            whileHover={{ scale: 1.012, x: 3 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/50 flex items-center justify-between hover:bg-slate-50 transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-slate-100 text-slate-700 flex items-center justify-center font-bold">
                <Calendar className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-900">
                  Agenda de Defesas de TCC
                </h4>
                <p className="text-[11px] text-slate-500">
                  Bancas públicas de avaliação abertas para ouvintes
                </p>
              </div>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => alert('Próxima banca de TSI: 04/11 às 14:00 - Miniauditório 1.')}
              className="text-xs font-bold text-[#006633] hover:underline cursor-pointer flex items-center gap-1 group"
            >
              <span>Calendário</span>
              <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </motion.button>
          </motion.div>
        </div>
      </div>

      <div className="pt-2 border-t border-slate-100 text-[11px] text-slate-400">
        Dúvidas sobre estágios: coord.estagios.jp@ifpb.edu.br
      </div>
    </div>
  );
}

