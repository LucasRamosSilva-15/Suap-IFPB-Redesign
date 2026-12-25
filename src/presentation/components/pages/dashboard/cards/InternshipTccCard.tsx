'use client';

import React from 'react';
import { Briefcase, Users, Calendar, ChevronRight } from 'lucide-react';

export function InternshipTccCard() {
  return (
    <div className="skeuo-card h-full p-5 sm:p-6 flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between pb-4 gap-2">
          <div className="flex items-center gap-2.5">
            <div className="skeuo-icon-chip is-lg is-mint">
              <Briefcase className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-[var(--ink-primary)] skeuo-letterpress-light">
                Estágios & Trabalhos de Conclusão (TCC)
              </h3>
              <p className="text-[11px] text-[var(--ink-muted)]">
                Mural de oportunidades e bancas acadêmicas
              </p>
            </div>
          </div>
          <span className="skeuo-bevel-pill text-[10px]">
            Coordenação de Estágio
          </span>
        </div>

        <hr className="skeuo-divider-etched" />

        <div className="py-4 space-y-3">
          <div className="skeuo-card-inset p-3.5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="skeuo-icon-chip is-lg is-mint">
                <Briefcase className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <h4 className="text-xs font-bold text-[var(--ink-primary)] skeuo-letterpress-light">
                  Meus Termos de Estágio
                </h4>
                <p className="text-[11px] text-[var(--ink-secondary)]">
                  Estágio Não-Obrigatório • Vigente até 12/2026
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => alert('Consultando termo de compromisso e relatórios de estágio.')}
              className="skeuo-aux-btn text-xs font-bold text-[var(--emerald-primary)] hover:underline cursor-pointer flex items-center gap-1 group shrink-0 px-1"
            >
              <span>Gerenciar</span>
              <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform motion-reduce:transition-none" />
            </button>
          </div>

          <div className="skeuo-card-inset is-mint p-3.5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="skeuo-icon-chip is-lg is-emerald">
                <Users className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <h4 className="text-xs font-bold text-[var(--ink-primary)] skeuo-letterpress-light">
                    Mural de Ofertas de Estágio
                  </h4>
                  <span className="skeuo-badge-semantic text-[10px] px-2 py-0.5">
                    2 Novas
                  </span>
                </div>
                <p className="text-[11px] text-[var(--ink-secondary)]">
                  Empresas de TI parceiras com convênio ativo no IFPB
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => alert('Vagas em destaque: Desenvolvedor Front-end Jr (Softcom) e Suporte em Redes.')}
              className="skeuo-aux-btn text-xs font-bold text-[var(--emerald-primary)] hover:underline cursor-pointer flex items-center gap-1 group shrink-0 px-1"
            >
              <span>Ver Vagas</span>
              <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform motion-reduce:transition-none" />
            </button>
          </div>

          <div className="skeuo-card-inset p-3.5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="skeuo-icon-chip is-lg">
                <Calendar className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <h4 className="text-xs font-bold text-[var(--ink-primary)] skeuo-letterpress-light">
                  Agenda de Defesas de TCC
                </h4>
                <p className="text-[11px] text-[var(--ink-secondary)]">
                  Bancas públicas de avaliação abertas para ouvintes
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => alert('Próxima banca de TSI: 04/11 às 14:00 - Miniauditório 1.')}
              className="skeuo-aux-btn text-xs font-bold text-[var(--emerald-primary)] hover:underline cursor-pointer flex items-center gap-1 group shrink-0 px-1"
            >
              <span>Calendário</span>
              <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform motion-reduce:transition-none" />
            </button>
          </div>
        </div>
      </div>

      <div>
        <hr className="skeuo-divider-etched mb-2.5" />
        <div className="text-[11px] text-[var(--ink-muted)]">
          Dúvidas sobre estágios: coord.estagios.jp@ifpb.edu.br
        </div>
      </div>
    </div>
  );
}
