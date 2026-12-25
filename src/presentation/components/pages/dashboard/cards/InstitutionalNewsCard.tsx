'use client';

import React from 'react';
import { Newspaper, ExternalLink } from 'lucide-react';

export function InstitutionalNewsCard() {
  const news = [
    {
      id: 1,
      title: 'IFPB abre inscrições para intercâmbio acadêmico e cooperação internacional',
      date: '30 de Outubro de 2026',
      tag: 'Internacional',
      tagStyle: 'skeuo-badge-semantic',
      url: 'https://www.ifpb.edu.br',
    },
    {
      id: 2,
      title: 'Semana de Ciência e Tecnologia do Campus João Pessoa reúne mais de 1.500 estudantes',
      date: '28 de Outubro de 2026',
      tag: 'Eventos',
      tagStyle: 'skeuo-badge-semantic is-info',
      url: 'https://www.ifpb.edu.br',
    },
    {
      id: 3,
      title: 'Diretoria de Tecnologia da Informação atualiza plataforma SUAP com novas ferramentas',
      date: '25 de Outubro de 2026',
      tag: 'Institucional',
      tagStyle: 'skeuo-bevel-pill',
      url: 'https://www.ifpb.edu.br',
    },
  ];

  return (
    <div className="skeuo-card h-full p-5 sm:p-6 flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between pb-4 gap-2">
          <div className="flex items-center gap-2.5">
            <div className="skeuo-icon-chip is-lg is-mint">
              <Newspaper className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-[var(--ink-primary)] skeuo-letterpress-light">
                Notícias do Portal do IFPB
              </h3>
              <p className="text-[11px] text-[var(--ink-muted)]">
                Atualizações, editais e acontecimentos do campus
              </p>
            </div>
          </div>

          <a
            href="https://www.ifpb.edu.br/noticias"
            target="_blank"
            rel="noopener noreferrer"
            className="skeuo-aux-btn text-xs font-semibold text-[var(--emerald-primary)] hover:underline flex items-center gap-1 group px-1 shrink-0"
          >
            <span>Ver Todas</span>
            <ExternalLink className="w-3 h-3 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform motion-reduce:transition-none" />
          </a>
        </div>

        <hr className="skeuo-divider-etched" />

        <div className="py-4 space-y-3">
          {news.map((item) => (
            <a
              key={item.id}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="skeuo-card-inset block p-3.5 group"
            >
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className={`${item.tagStyle} text-[10px] px-2 py-0.5`}>
                  {item.tag}
                </span>
                <span className="text-[10px] text-[var(--ink-muted)] font-medium tabular-nums">
                  {item.date}
                </span>
              </div>
              <h4 className="text-xs font-bold text-[var(--ink-primary)] skeuo-letterpress-light group-hover:text-[var(--emerald-primary)] transition-colors motion-reduce:transition-none line-clamp-2 leading-snug">
                {item.title}
              </h4>
            </a>
          ))}
        </div>
      </div>

      <div>
        <hr className="skeuo-divider-etched mb-2.5" />
        <div className="text-[11px] text-[var(--ink-muted)]">
          <span>Fonte: Assessoria de Comunicação e Marketing (ASCOM / IFPB)</span>
        </div>
      </div>
    </div>
  );
}
