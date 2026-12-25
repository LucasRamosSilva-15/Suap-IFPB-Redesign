'use client';

import React from 'react';
import { School, CheckCircle2, Calendar, MapPin, Building2 } from 'lucide-react';

export function DadosEscolaresAnterioresCard() {
  return (
    <div className="skeuo-card p-6 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4">
        <div className="flex items-center gap-3">
          <div className="skeuo-icon-chip is-lg is-mint">
            <School className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-base font-bold text-[var(--ink-primary)] skeuo-letterpress-light">
              Dados Escolares Anteriores
            </h3>
            <p className="text-xs text-[var(--ink-secondary)]">
              Formação de base, escola de origem e histórico de ingresso no IFPB
            </p>
          </div>
        </div>

        <span className="skeuo-badge-semantic text-[10.5px]">
          <CheckCircle2 className="w-3 h-3" />
          Homologado
        </span>
      </div>

      <hr className="skeuo-divider-etched mb-6" />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
        <div className="skeuo-card-inset is-static p-3.5">
          <span className="text-[10px] font-bold text-[var(--ink-muted)] uppercase tracking-[0.06em] block">
            Instituição de Ensino de Origem
          </span>
          <span className="text-xs font-bold text-[var(--ink-primary)] mt-1 block">
            Escola Municipal San Duarte
          </span>
          <span className="text-[10.5px] text-[var(--ink-muted)] mt-0.5 block">
            Etapa: Ensino Fundamental Completo
          </span>
        </div>

        <div className="skeuo-card-inset is-static p-3.5">
          <span className="text-[10px] font-bold text-[var(--ink-muted)] uppercase tracking-[0.06em] block">
            Dependência Administrativa
          </span>
          <div className="mt-1.5">
            <span className="skeuo-bevel-pill text-[var(--emerald-deep)] text-[10.5px]">
              <Building2 className="w-3 h-3 text-[var(--emerald-primary)]" />
              Pública (Municipal)
            </span>
          </div>
        </div>

        <div className="skeuo-card-inset is-static p-3.5">
          <span className="text-[10px] font-bold text-[var(--ink-muted)] uppercase tracking-[0.06em] block">
            Ano de Conclusão Anterior
          </span>
          <span className="text-xs font-mono font-bold text-[var(--ink-primary)] mt-1 flex items-center gap-1.5 tabular-nums">
            <Calendar className="w-3.5 h-3.5 text-[var(--emerald-primary)] shrink-0" />
            2023
          </span>
        </div>

        <div className="skeuo-card-inset is-static p-3.5">
          <span className="text-[10px] font-bold text-[var(--ink-muted)] uppercase tracking-[0.06em] block">
            Município / UF de Conclusão
          </span>
          <span className="text-xs font-semibold text-[var(--ink-primary)] mt-1 flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-[var(--emerald-primary)] shrink-0" />
            Campina Grande - PB
          </span>
        </div>

        <div className="skeuo-card-inset is-static p-3.5">
          <span className="text-[10px] font-bold text-[var(--ink-muted)] uppercase tracking-[0.06em] block">
            Forma de Ingresso Institucional
          </span>
          <span className="text-xs font-bold text-[var(--ink-primary)] mt-1 block tabular-nums">
            Processo Seletivo Unificado (PSU 2024/1)
          </span>
          <span className="text-[10.5px] text-[var(--ink-muted)] mt-0.5 block">
            Cota / Vaga: Ampla Concorrência
          </span>
        </div>

        <div className="skeuo-card-inset is-static p-3.5">
          <span className="text-[10px] font-bold text-[var(--ink-muted)] uppercase tracking-[0.06em] block">
            Comprovação Documental
          </span>
          <span className="text-xs font-semibold text-[var(--emerald-primary)] mt-1 flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
            Certificado e Histórico Entregues
          </span>
          <span className="text-[10.5px] text-[var(--ink-muted)] mt-0.5 block">
            Validado pela CCA do Campus
          </span>
        </div>
      </div>
    </div>
  );
}
