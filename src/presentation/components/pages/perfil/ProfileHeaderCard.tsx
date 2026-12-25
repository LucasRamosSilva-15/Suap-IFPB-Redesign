'use client';

import React, { useState } from 'react';
import {
  Edit3,
  Printer,
  Copy,
  Check,
  Award,
} from 'lucide-react';

interface ProfileHeaderCardProps {
  onEdit: () => void;
  onPrint: () => void;
}

export function ProfileHeaderCard({ onEdit, onPrint }: ProfileHeaderCardProps) {
  const [copiedMatricula, setCopiedMatricula] = useState(false);

  const copyMatricula = () => {
    navigator.clipboard.writeText('202410040007');
    setCopiedMatricula(true);
    setTimeout(() => setCopiedMatricula(false), 2000);
  };

  return (
    <div className="skeuo-card is-hero p-6 sm:p-7">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--ink-muted)] skeuo-letterpress-light mb-1.5">
            <span>Início</span>
            <span>›</span>
            <span>Alunos</span>
            <span>›</span>
            <span className="font-semibold text-[var(--ink-primary)] tabular-nums">
              Lucas Ramos Silva (202410040007)
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-[var(--ink-primary)] skeuo-letterpress-light tracking-tight flex flex-wrap items-center gap-2.5">
            <span>Lucas Ramos Silva</span>
            <span className="skeuo-well px-2.5 py-0.5 text-xs font-mono font-bold text-[var(--emerald-deep)] tabular-nums">
              202410040007
            </span>
          </h1>
        </div>

        <div className="flex items-center gap-2 shrink-0 flex-wrap">
          <button
            onClick={onEdit}
            type="button"
            className="skeuo-btn-chrome is-sm"
          >
            <Edit3 className="w-3.5 h-3.5 text-[var(--ink-secondary)]" />
            <span>Editar Dados</span>
          </button>

          <button
            onClick={onPrint}
            type="button"
            className="skeuo-btn-emerald is-sm"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Ficha Cadastral</span>
          </button>
        </div>
      </div>

      <hr className="skeuo-divider-etched" />

      <div className="pt-6 flex flex-col md:flex-row items-start gap-6">
        <div className="flex flex-col items-center shrink-0 self-center md:self-start">
          <div className="relative">
            <div className="skeuo-photo-frame w-28 h-36 sm:w-32 sm:h-40 flex flex-col items-center justify-center p-2.5 text-center">
              <div className="skeuo-avatar-emerald w-16 h-16 text-xl mb-2">
                LR
              </div>
              <span className="text-[11px] font-semibold text-[var(--ink-on-dark)] skeuo-letterpress-dark">
                Lucas Ramos
              </span>
              <span className="text-[10px] text-[var(--ink-on-dark-subtle)]">
                Foto Institucional
              </span>
            </div>
            <span
              className="skeuo-led-dot absolute bottom-2 right-2"
              title="Vínculo Regular Ativo"
            />
          </div>

          <span className="mt-2 text-[10.5px] text-[var(--ink-muted)] font-medium text-center tabular-nums">
            Atualizada em 2024
          </span>
        </div>

        <div className="flex-1 w-full space-y-3.5">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="skeuo-card-inset is-static p-3">
              <span className="text-[10px] font-bold text-[var(--ink-muted)] uppercase tracking-[0.06em] block">
                Nome Completo
              </span>
              <span className="text-xs font-bold text-[var(--ink-primary)] mt-0.5 block truncate">
                Lucas Ramos Silva
              </span>
            </div>

            <div className="skeuo-card-inset is-static p-3">
              <span className="text-[10px] font-bold text-[var(--ink-muted)] uppercase tracking-[0.06em] block">
                CPF
              </span>
              <span className="text-xs font-mono font-semibold text-[var(--ink-primary)] mt-0.5 block tabular-nums">
                ***.482.904-**
              </span>
            </div>

            <div className="skeuo-card-inset is-static p-3 flex items-center justify-between gap-2">
              <div className="min-w-0">
                <span className="text-[10px] font-bold text-[var(--ink-muted)] uppercase tracking-[0.06em] block">
                  Matrícula
                </span>
                <span className="text-xs font-mono font-bold text-[var(--ink-primary)] mt-0.5 block tabular-nums">
                  202410040007
                </span>
              </div>
              <button
                type="button"
                onClick={copyMatricula}
                className="skeuo-icon-btn is-sm shrink-0"
                title="Copiar matrícula"
                aria-label="Copiar matrícula"
              >
                {copiedMatricula ? (
                  <Check className="w-3.5 h-3.5 text-[var(--status-success)]" />
                ) : (
                  <Copy className="w-3.5 h-3.5 text-[var(--ink-secondary)]" />
                )}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="skeuo-card-inset is-static p-3">
              <span className="text-[10px] font-bold text-[var(--ink-muted)] uppercase tracking-[0.06em] block">
                Situação
              </span>
              <div className="mt-1.5">
                <span className="skeuo-badge-semantic text-[10.5px]">
                  <span className="skeuo-led-dot" />
                  Matriculado
                </span>
              </div>
            </div>

            <div className="skeuo-card-inset is-static p-3">
              <span className="text-[10px] font-bold text-[var(--ink-muted)] uppercase tracking-[0.06em] block">
                Último Período
              </span>
              <div className="mt-1.5">
                <span className="skeuo-badge-semantic is-info text-[10.5px] tabular-nums">
                  Matriculado (2026/1)
                </span>
              </div>
            </div>

            <div className="skeuo-card-inset is-static p-3">
              <span className="text-[10px] font-bold text-[var(--ink-muted)] uppercase tracking-[0.06em] block">
                Vínculo
              </span>
              <div className="mt-1.5">
                <span className="skeuo-badge-semantic text-[10.5px]">
                  Regular
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="skeuo-card-inset is-static p-3">
              <span className="text-[10px] font-bold text-[var(--ink-muted)] uppercase tracking-[0.06em] block">
                Ingresso
              </span>
              <span className="text-xs font-semibold text-[var(--ink-primary)] mt-0.5 block tabular-nums">
                2024/1 (Processo Seletivo)
              </span>
            </div>

            <div className="skeuo-card-inset is-static p-3">
              <span className="text-[10px] font-bold text-[var(--ink-muted)] uppercase tracking-[0.06em] block">
                Período de Referência
              </span>
              <span className="text-xs font-bold text-[var(--ink-primary)] mt-0.5 block">
                3º Período Letivo
              </span>
            </div>

            <div className="skeuo-card-inset is-mint is-static p-3">
              <span className="text-[10px] font-bold text-[var(--emerald-deep)] uppercase tracking-[0.06em] flex items-center justify-between">
                <span>CRE / CRA Acumulado</span>
                <Award className="w-3.5 h-3.5 text-[var(--emerald-primary)]" />
              </span>
              <span className="font-mono font-extrabold text-[var(--emerald-primary)] mt-1 block text-base leading-none tabular-nums">
                81,71
              </span>
            </div>
          </div>

          <div className="skeuo-well p-3.5 space-y-2 text-xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
              <span className="text-[var(--ink-secondary)] font-medium">Curso:</span>
              <span className="font-bold text-[var(--ink-primary)] text-left sm:text-right">
                004 - Técnico em Informática Integrado - Campina Grande (CAMPUS CAMPINA GRANDE)
              </span>
            </div>
            <hr className="skeuo-divider-etched" />
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
              <span className="text-[var(--ink-secondary)] font-medium">Matriz Curricular:</span>
              <span className="font-semibold text-[var(--ink-primary)] text-left sm:text-right text-[11px] tabular-nums">
                578 - Técnico em Informática Integrado (2020.1) • Criação: 2020
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-1 text-[11px]">
            <span className="skeuo-badge-semantic text-[10.5px]">
              Situação sistêmica: Matriculado no SUAP
            </span>
            <span className="skeuo-bevel-pill text-[10.5px]">
              Migração forçada: Não
            </span>
            <span className="skeuo-bevel-pill text-[10.5px]">
              Adaptação curricular: Não
            </span>
            <span className="skeuo-bevel-pill text-[10.5px]">
              Diploma emitido: Não
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
