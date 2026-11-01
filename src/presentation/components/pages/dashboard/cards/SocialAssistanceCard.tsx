'use client';

import React from 'react';
import { motion } from 'motion/react';
import { HeartHandshake, CheckSquare, Accessibility, ChevronRight, Info } from 'lucide-react';

export function SocialAssistanceCard() {
  const actions = [
    {
      id: 1,
      title: 'Caracterização Socioeconômica',
      desc: 'Atualize seus dados familiares e de renda para editais de assistência.',
      icon: CheckSquare,
      status: 'Preenchida (2026.1)',
      statusColor: 'text-emerald-700 bg-emerald-50 border-emerald-200',
    },
    {
      id: 2,
      title: 'Inscrever-se em Programas Sociais',
      desc: 'Auxílio Alimentação, Moradia, Conectividade e Transporte estudantil.',
      icon: HeartHandshake,
      status: 'Edital Aberto',
      statusColor: 'text-amber-800 bg-amber-50 border-amber-200',
    },
    {
      id: 3,
      title: 'Solicitar Atendimento Especial (NAPNE)',
      desc: 'Suporte a estudantes com necessidades específicas e acessibilidade.',
      icon: Accessibility,
      status: 'Disponível',
      statusColor: 'text-slate-600 bg-slate-100 border-slate-200',
    },
  ];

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
              <HeartHandshake className="w-4 h-4" />
            </motion.div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">
                Assistência Estudantil & Serviço Social
              </h3>
              <p className="text-[11px] text-slate-500">
                Coordenação de Apoio ao Estudante (CAEST)
              </p>
            </div>
          </div>
          <span className="text-[10px] font-bold text-[#006633] bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
            PRAE / IFPB
          </span>
        </div>

        {/* 3 Ações Principais */}
        <div className="py-4 space-y-3">
          {actions.map((act) => {
            const Icon = act.icon;
            return (
              <motion.div
                key={act.id}
                whileHover={{ scale: 1.012, x: 2.5 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/50 hover:bg-slate-50 transition-colors flex items-center justify-between gap-3 group"
              >
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-emerald-100 text-[#006633] flex items-center justify-center font-bold shrink-0 mt-0.5 group-hover:scale-105 transition-transform">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="text-xs font-bold text-slate-900">
                        {act.title}
                      </h4>
                      <span className={`text-[10px] font-semibold px-2 py-0.2 rounded-full border ${act.statusColor}`}>
                        {act.status}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">
                      {act.desc}
                    </p>
                  </div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.15, x: 2 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => alert(`Acessando ${act.title}.`)}
                  className="p-2 text-slate-400 hover:text-[#006633] hover:bg-emerald-50 rounded-lg transition-colors shrink-0 cursor-pointer"
                  title="Acessar"
                >
                  <ChevronRight className="w-4 h-4" />
                </motion.button>
              </motion.div>
            );
          })}
        </div>
      </div>

      <div className="pt-2 border-t border-slate-100 text-[11px] text-slate-400 flex items-center gap-1.5">
        <Info className="w-3.5 h-3.5 text-slate-400 shrink-0" />
        <span>Plantão do Serviço Social: Segunda a sexta, das 08h às 18h no Bloco Administrativo.</span>
      </div>
    </div>
  );
}

