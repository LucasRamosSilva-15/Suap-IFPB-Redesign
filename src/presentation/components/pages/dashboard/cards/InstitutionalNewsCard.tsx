'use client';

import React from 'react';
import { motion } from 'motion/react';
import { Newspaper, ExternalLink } from 'lucide-react';

export function InstitutionalNewsCard() {
  const news = [
    {
      id: 1,
      title: 'IFPB abre inscrições para intercâmbio acadêmico e cooperação internacional',
      date: '30 de Outubro de 2026',
      tag: 'Internacional',
      tagColor: 'bg-emerald-50 text-[#006633] border-emerald-200',
      url: 'https://www.ifpb.edu.br',
    },
    {
      id: 2,
      title: 'Semana de Ciência e Tecnologia do Campus João Pessoa reúne mais de 1.500 estudantes',
      date: '28 de Outubro de 2026',
      tag: 'Eventos',
      tagColor: 'bg-blue-50 text-blue-700 border-blue-200',
      url: 'https://www.ifpb.edu.br',
    },
    {
      id: 3,
      title: 'Diretoria de Tecnologia da Informação atualiza plataforma SUAP com novas ferramentas',
      date: '25 de Outubro de 2026',
      tag: 'Institucional',
      tagColor: 'bg-purple-50 text-purple-700 border-purple-200',
      url: 'https://www.ifpb.edu.br',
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
              <Newspaper className="w-4 h-4" />
            </motion.div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">
                Notícias do Portal do IFPB
              </h3>
              <p className="text-[11px] text-slate-500">
                Atualizações, editais e acontecimentos do campus
              </p>
            </div>
          </div>

          <motion.a
            href="https://www.ifpb.edu.br/noticias"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ x: 2 }}
            className="text-xs font-semibold text-[#006633] hover:underline flex items-center gap-1 group"
          >
            <span>Ver Todas</span>
            <ExternalLink className="w-3 h-3 text-[#006633] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </motion.a>
        </div>

        {/* Lista de Notícias */}
        <div className="py-4 space-y-3">
          {news.map((item) => (
            <motion.a
              key={item.id}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -2, scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="block p-3 rounded-xl border border-slate-200/90 bg-slate-50/40 hover:bg-emerald-50/30 hover:border-emerald-300 transition-all group"
            >
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md border ${item.tagColor}`}>
                  {item.tag}
                </span>
                <span className="text-[10px] text-slate-400 font-medium">
                  {item.date}
                </span>
              </div>
              <h4 className="text-xs font-bold text-slate-900 group-hover:text-[#006633] transition-colors line-clamp-2 leading-snug">
                {item.title}
              </h4>
            </motion.a>
          ))}
        </div>
      </div>

      <div className="pt-2 border-t border-slate-100 text-[11px] text-slate-400 flex items-center justify-between">
        <span>Fonte: Assessoria de Comunicação e Marketing (ASCOM / IFPB)</span>
      </div>
    </div>
  );
}

