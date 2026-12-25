'use client';

import React, { useState } from 'react';
import { FileText, Eye, EyeOff, Copy, Check, CheckCircle2 } from 'lucide-react';

export function DocumentosCard() {
  const [showCpf, setShowCpf] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);

  const copyText = (key: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(key);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div className="skeuo-card p-6 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4">
        <div className="flex items-center gap-3">
          <div className="skeuo-icon-chip is-lg is-mint">
            <FileText className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-base font-bold text-[var(--ink-primary)] skeuo-letterpress-light">
              Documentos de Identificação
            </h3>
            <p className="text-xs text-[var(--ink-secondary)]">
              Documentos civis conferidos e validados pela Secretaria de Controle Acadêmico
            </p>
          </div>
        </div>

        <span className="skeuo-badge-semantic text-[10.5px]">
          <CheckCircle2 className="w-3 h-3" />
          Verificados
        </span>
      </div>

      <hr className="skeuo-divider-etched mb-6" />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
        <div className="skeuo-card-inset is-static p-3.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[10px] font-bold text-[var(--ink-muted)] uppercase tracking-[0.06em] block">
              Cadastro de Pessoa Física (CPF)
            </span>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => setShowCpf(!showCpf)}
                className="skeuo-icon-btn is-sm"
                title={showCpf ? 'Ocultar CPF' : 'Exibir CPF'}
                aria-label={showCpf ? 'Ocultar CPF' : 'Exibir CPF'}
              >
                {showCpf ? (
                  <EyeOff className="w-3.5 h-3.5 text-[var(--ink-secondary)]" />
                ) : (
                  <Eye className="w-3.5 h-3.5 text-[var(--ink-secondary)]" />
                )}
              </button>
              <button
                type="button"
                onClick={() => copyText('cpf', '08948290422')}
                className="skeuo-icon-btn is-sm"
                title="Copiar CPF"
                aria-label="Copiar CPF"
              >
                {copied === 'cpf' ? (
                  <Check className="w-3.5 h-3.5 text-[var(--status-success)]" />
                ) : (
                  <Copy className="w-3.5 h-3.5 text-[var(--ink-secondary)]" />
                )}
              </button>
            </div>
          </div>
          <span className="text-xs font-mono font-bold text-[var(--ink-primary)] mt-1 block tabular-nums">
            {showCpf ? '089.482.904-22' : '***.482.904-**'}
          </span>
          <span className="text-[10.5px] text-[var(--emerald-primary)] font-semibold mt-1 block">
            Regular na Receita Federal
          </span>
        </div>

        <div className="skeuo-card-inset is-static p-3.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[10px] font-bold text-[var(--ink-muted)] uppercase tracking-[0.06em] block">
              Identidade Civil (RG)
            </span>
            <button
              type="button"
              onClick={() => copyText('rg', '4.198.322')}
              className="skeuo-icon-btn is-sm shrink-0"
              title="Copiar RG"
              aria-label="Copiar RG"
            >
              {copied === 'rg' ? (
                <Check className="w-3.5 h-3.5 text-[var(--status-success)]" />
              ) : (
                <Copy className="w-3.5 h-3.5 text-[var(--ink-secondary)]" />
              )}
            </button>
          </div>
          <span className="text-xs font-mono font-bold text-[var(--ink-primary)] mt-1 block tabular-nums">
            4.198.322 - SSP/PB
          </span>
          <span className="text-[10.5px] text-[var(--ink-muted)] mt-1 block tabular-nums">
            Expedição: 14/05/2021
          </span>
        </div>

        <div className="skeuo-card-inset is-static p-3.5">
          <span className="text-[10px] font-bold text-[var(--ink-muted)] uppercase tracking-[0.06em] block">
            Título Eleitoral
          </span>
          <span className="text-xs font-mono font-semibold text-[var(--ink-primary)] mt-1 block tabular-nums">
            0892 4410 1928
          </span>
          <span className="text-[10.5px] text-[var(--ink-muted)] mt-1 block tabular-nums">
            Zona: 016 • Seção: 0214 • Campina Grande/PB
          </span>
        </div>

        <div className="skeuo-card-inset is-static p-3.5">
          <span className="text-[10px] font-bold text-[var(--ink-muted)] uppercase tracking-[0.06em] block">
            Certidão de Nascimento
          </span>
          <span className="text-xs font-mono font-medium text-[var(--ink-primary)] mt-1 block truncate tabular-nums">
            120481 01 55 2006 1 00124 182 0019283-42
          </span>
          <span className="text-[10.5px] text-[var(--ink-muted)] mt-1 block truncate">
            1º Cartório de Registro Civil de Pessoas Naturais
          </span>
        </div>

        <div className="skeuo-card-inset is-static p-3.5">
          <span className="text-[10px] font-bold text-[var(--ink-muted)] uppercase tracking-[0.06em] block">
            Serviço Militar Obrigatório
          </span>
          <span className="text-xs font-semibold text-[var(--ink-primary)] mt-1 block tabular-nums">
            Dispensado (CDI nº 2024-91823)
          </span>
          <span className="text-[10.5px] text-[var(--emerald-primary)] font-semibold mt-1 block">
            Situação Regularizada
          </span>
        </div>

        <div className="skeuo-card-inset is-static p-3.5">
          <span className="text-[10px] font-bold text-[var(--ink-muted)] uppercase tracking-[0.06em] block">
            Cartão SUS
          </span>
          <span className="text-xs font-mono font-semibold text-[var(--ink-primary)] mt-1 block tabular-nums">
            708 9012 3456 7890
          </span>
          <span className="text-[10.5px] text-[var(--ink-muted)] mt-1 block">
            Ministério da Saúde
          </span>
        </div>
      </div>
    </div>
  );
}
