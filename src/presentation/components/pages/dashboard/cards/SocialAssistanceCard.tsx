'use client';

import React from 'react';
import { HeartHandshake, CheckSquare, Accessibility, ChevronRight, Info } from 'lucide-react';

export function SocialAssistanceCard() {
  const actions = [
    {
      id: 1,
      title: 'Caracterização Socioeconômica',
      desc: 'Atualize seus dados familiares e de renda para editais de assistência.',
      icon: CheckSquare,
      status: 'Preenchida (2026.1)',
      badgeVariant: 'success' as const,
    },
    {
      id: 2,
      title: 'Inscrever-se em Programas Sociais',
      desc: 'Auxílio Alimentação, Moradia, Conectividade e Transporte estudantil.',
      icon: HeartHandshake,
      status: 'Edital Aberto',
      badgeVariant: 'warning' as const,
    },
    {
      id: 3,
      title: 'Solicitar Atendimento Especial (NAPNE)',
      desc: 'Suporte a estudantes com necessidades específicas e acessibilidade.',
      icon: Accessibility,
      status: 'Disponível',
      badgeVariant: 'bevel' as const,
    },
  ];

  return (
    <div className="skeuo-card h-full p-5 sm:p-6 flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between pb-4 gap-2">
          <div className="flex items-center gap-2.5">
            <div className="skeuo-icon-chip is-lg is-mint">
              <HeartHandshake className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-[var(--ink-primary)] skeuo-letterpress-light">
                Assistência Estudantil & Serviço Social
              </h3>
              <p className="text-[11px] text-[var(--ink-muted)]">
                Coordenação de Apoio ao Estudante (CAEST)
              </p>
            </div>
          </div>
          <span className="skeuo-bevel-pill text-[var(--emerald-deep)] text-[10px]">
            PRAE / IFPB
          </span>
        </div>

        <hr className="skeuo-divider-etched" />

        <div className="py-4 space-y-3">
          {actions.map((act) => {
            const Icon = act.icon;
            return (
              <div
                key={act.id}
                className="skeuo-card-inset p-3.5 flex items-center justify-between gap-3 group"
              >
                <div className="flex items-start gap-3 min-w-0">
                  <div className="skeuo-icon-chip is-lg is-mint shrink-0 mt-0.5">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h4 className="text-xs font-bold text-[var(--ink-primary)] skeuo-letterpress-light">
                        {act.title}
                      </h4>
                      {act.badgeVariant === 'success' ? (
                        <span className="skeuo-badge-semantic text-[10px] px-2 py-0.5">
                          {act.status}
                        </span>
                      ) : act.badgeVariant === 'warning' ? (
                        <span className="skeuo-badge-semantic is-warning text-[10px] px-2 py-0.5">
                          {act.status}
                        </span>
                      ) : (
                        <span className="skeuo-bevel-pill text-[10px] px-2 py-0.5">
                          {act.status}
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-[var(--ink-secondary)] mt-0.5 leading-snug">
                      {act.desc}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => alert(`Acessando ${act.title}.`)}
                  className="skeuo-icon-btn is-sm shrink-0"
                  title="Acessar"
                  aria-label={`Acessar ${act.title}`}
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            );
          })}
        </div>
      </div>

      <div>
        <hr className="skeuo-divider-etched mb-2.5" />
        <div className="text-[11px] text-[var(--ink-muted)] flex items-center gap-1.5">
          <Info className="w-3.5 h-3.5 text-[var(--ink-muted)] shrink-0" />
          <span>Plantão do Serviço Social: Segunda a sexta, das 08h às 18h no Bloco Administrativo.</span>
        </div>
      </div>
    </div>
  );
}
