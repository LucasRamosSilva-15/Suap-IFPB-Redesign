'use client';

import React from 'react';
import { Users, Phone, Briefcase, UserCheck } from 'lucide-react';

export function DadosFamiliaresCard() {
  return (
    <div className="skeuo-card p-6 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4">
        <div className="flex items-center gap-3">
          <div className="skeuo-icon-chip is-lg is-mint">
            <Users className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-base font-bold text-[var(--ink-primary)] skeuo-letterpress-light">
              Dados Familiares
            </h3>
            <p className="text-xs text-[var(--ink-secondary)]">
              Filiação, responsáveis legais e contatos familiares de emergência
            </p>
          </div>
        </div>

        <span className="skeuo-bevel-pill text-[10.5px]">
          Responsáveis Registrados
        </span>
      </div>

      <hr className="skeuo-divider-etched mb-6" />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
        <div className="skeuo-card-inset is-static p-4 space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[10px] font-bold text-[var(--ink-muted)] uppercase tracking-[0.06em] block">
              Filiação 1 (Mãe)
            </span>
            <span className="skeuo-badge-semantic text-[10px]">
              Responsável Legal
            </span>
          </div>

          <div>
            <span className="text-sm font-bold text-[var(--ink-primary)] block">
              Maria Helena Ramos Silva
            </span>
            <div className="flex items-center gap-1.5 text-[var(--ink-secondary)] text-[11px] mt-1">
              <Briefcase className="w-3.5 h-3.5 text-[var(--ink-muted)] shrink-0" />
              <span>
                Profissão: <strong className="text-[var(--ink-primary)]">Servidora Pública Estadual</strong>
              </span>
            </div>
            <div className="flex items-center gap-1.5 text-[var(--ink-secondary)] text-[11px] mt-1">
              <Phone className="w-3.5 h-3.5 text-[var(--emerald-primary)] shrink-0" />
              <span className="font-mono text-[var(--ink-primary)] font-semibold tabular-nums">
                (83) 99821-4455
              </span>
            </div>
          </div>
        </div>

        <div className="skeuo-card-inset is-static p-4 space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[10px] font-bold text-[var(--ink-muted)] uppercase tracking-[0.06em] block">
              Filiação 2 (Pai)
            </span>
            <span className="skeuo-bevel-pill text-[10px]">
              Filiação Registrada
            </span>
          </div>

          <div>
            <span className="text-sm font-bold text-[var(--ink-primary)] block">
              Carlos Eduardo da Silva
            </span>
            <div className="flex items-center gap-1.5 text-[var(--ink-secondary)] text-[11px] mt-1">
              <Briefcase className="w-3.5 h-3.5 text-[var(--ink-muted)] shrink-0" />
              <span>
                Profissão: <strong className="text-[var(--ink-primary)]">Engenheiro Civil</strong>
              </span>
            </div>
            <div className="flex items-center gap-1.5 text-[var(--ink-secondary)] text-[11px] mt-1">
              <Phone className="w-3.5 h-3.5 text-[var(--emerald-primary)] shrink-0" />
              <span className="font-mono text-[var(--ink-primary)] font-semibold tabular-nums">
                (83) 98842-1190
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 skeuo-card-inset is-mint is-static p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-3">
          <div className="skeuo-icon-chip is-lg is-emerald shrink-0">
            <UserCheck className="w-4 h-4" />
          </div>
          <div>
            <span className="text-[10px] font-bold text-[var(--emerald-deep)] uppercase tracking-[0.06em] block">
              Contato Prioritário de Emergência Médica / Institucional
            </span>
            <span className="text-xs font-bold text-[var(--ink-primary)] mt-0.5 block">
              Maria Helena Ramos Silva (Mãe) •{' '}
              <span className="font-mono font-bold text-[var(--emerald-primary)] tabular-nums">
                (83) 99821-4455
              </span>
            </span>
          </div>
        </div>

        <span className="text-[11px] text-[var(--emerald-deep)] font-semibold">
          Autorizado para comunicados acadêmicos
        </span>
      </div>
    </div>
  );
}
