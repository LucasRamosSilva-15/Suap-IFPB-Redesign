'use client';

import React from 'react';
import { User, Calendar, Heart, Flag, MapPin } from 'lucide-react';

export function DadosGeraisCard() {
  return (
    <div className="skeuo-card p-6 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4">
        <div className="flex items-center gap-3">
          <div className="skeuo-icon-chip is-lg is-mint">
            <User className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-base font-bold text-[var(--ink-primary)] skeuo-letterpress-light">
              Dados Gerais
            </h3>
            <p className="text-xs text-[var(--ink-secondary)]">
              Identificação civil, registro e características individuais
            </p>
          </div>
        </div>

        <span className="skeuo-bevel-pill text-[var(--emerald-deep)] text-[10.5px]">
          Dados Auditados
        </span>
      </div>

      <hr className="skeuo-divider-etched mb-6" />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
        <div className="skeuo-card-inset is-static p-3.5">
          <span className="text-[10px] font-bold text-[var(--ink-muted)] uppercase tracking-[0.06em] block">
            Nome Civil Completo
          </span>
          <span className="text-sm font-bold text-[var(--ink-primary)] mt-1 block">
            Lucas Ramos Silva
          </span>
        </div>

        <div className="skeuo-card-inset is-static p-3.5">
          <span className="text-[10px] font-bold text-[var(--ink-muted)] uppercase tracking-[0.06em] block">
            Nome Social
          </span>
          <span className="text-xs text-[var(--ink-secondary)] mt-1 block italic">
            Não cadastrado
          </span>
          <span className="text-[10.5px] text-[var(--ink-muted)] mt-0.5 block">
            Uso em docs oficiais: <strong className="text-[var(--ink-secondary)]">Não</strong>
          </span>
        </div>

        <div className="skeuo-card-inset is-static p-3.5">
          <span className="text-[10px] font-bold text-[var(--ink-muted)] uppercase tracking-[0.06em] block">
            Nascimento / Idade
          </span>
          <span className="text-xs font-bold text-[var(--ink-primary)] mt-1 flex items-center gap-1.5 tabular-nums">
            <Calendar className="w-3.5 h-3.5 text-[var(--emerald-primary)] shrink-0" />
            12/03/2006 (20 anos)
          </span>
        </div>

        <div className="skeuo-card-inset is-static p-3.5">
          <span className="text-[10px] font-bold text-[var(--ink-muted)] uppercase tracking-[0.06em] block">
            Estado Civil
          </span>
          <span className="text-xs font-semibold text-[var(--ink-primary)] mt-1 block">
            Solteiro(a)
          </span>
        </div>

        <div className="skeuo-card-inset is-static p-3.5">
          <span className="text-[10px] font-bold text-[var(--ink-muted)] uppercase tracking-[0.06em] block">
            Sexo Biológico
          </span>
          <span className="text-xs font-semibold text-[var(--ink-primary)] mt-1 block">
            Masculino
          </span>
        </div>

        <div className="skeuo-card-inset is-static p-3.5">
          <span className="text-[10px] font-bold text-[var(--ink-muted)] uppercase tracking-[0.06em] block">
            Cor / Raça / Etnia
          </span>
          <span className="text-xs font-semibold text-[var(--ink-primary)] mt-1 block">
            Branca (Autodeclarada)
          </span>
        </div>

        <div className="skeuo-card-inset is-static p-3.5">
          <span className="text-[10px] font-bold text-[var(--ink-muted)] uppercase tracking-[0.06em] block">
            Tipo Sanguíneo / Fator RH
          </span>
          <span className="text-xs font-bold text-[var(--status-alert)] mt-1 inline-flex items-center gap-1.5">
            <Heart className="w-3.5 h-3.5 fill-current shrink-0" />
            O Positivo (O+)
          </span>
        </div>

        <div className="skeuo-card-inset is-static p-3.5">
          <span className="text-[10px] font-bold text-[var(--ink-muted)] uppercase tracking-[0.06em] block">
            Nacionalidade
          </span>
          <span className="text-xs font-semibold text-[var(--ink-primary)] mt-1 flex items-center gap-1.5">
            <Flag className="w-3.5 h-3.5 text-[var(--emerald-primary)] shrink-0" />
            Brasileira (Nato)
          </span>
        </div>

        <div className="skeuo-card-inset is-static p-3.5">
          <span className="text-[10px] font-bold text-[var(--ink-muted)] uppercase tracking-[0.06em] block">
            Naturalidade
          </span>
          <span className="text-xs font-semibold text-[var(--ink-primary)] mt-1 flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-[var(--emerald-primary)] shrink-0" />
            Campina Grande - PB
          </span>
        </div>
      </div>
    </div>
  );
}
