'use client';

import React, { useState } from 'react';
import { Mail, Phone, MapPin, Copy, Check, MessageCircle } from 'lucide-react';

export function ContatoCard() {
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
            <Mail className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-base font-bold text-[var(--ink-primary)] skeuo-letterpress-light">
              Informações de Contato & Endereço
            </h3>
            <p className="text-xs text-[var(--ink-secondary)]">
              Canais institucionais, telefones e domicílio cadastrado
            </p>
          </div>
        </div>

        <span className="skeuo-bevel-pill text-[10.5px] tabular-nums">
          Dados Atualizados 2026
        </span>
      </div>

      <hr className="skeuo-divider-etched mb-6" />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
        <div className="space-y-3">
          <div className="skeuo-card-inset is-static p-3.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[10px] font-bold text-[var(--ink-muted)] uppercase tracking-[0.06em] block">
                E-mail Acadêmico Institucional
              </span>
              <button
                type="button"
                onClick={() => copyText('email-inst', 'lucas.silva.1234@academico.ifpb.edu.br')}
                className="skeuo-icon-btn is-sm shrink-0"
                title="Copiar e-mail institucional"
                aria-label="Copiar e-mail institucional"
              >
                {copied === 'email-inst' ? (
                  <Check className="w-3.5 h-3.5 text-[var(--status-success)]" />
                ) : (
                  <Copy className="w-3.5 h-3.5 text-[var(--ink-secondary)]" />
                )}
              </button>
            </div>
            <span className="text-xs font-mono font-bold text-[var(--ink-primary)] mt-1 block truncate">
              lucas.silva.1234@academico.ifpb.edu.br
            </span>
            <span className="text-[10.5px] text-[var(--emerald-primary)] font-semibold mt-0.5 block">
              Google Workspace for Education Ativo
            </span>
          </div>

          <div className="skeuo-card-inset is-static p-3.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[10px] font-bold text-[var(--ink-muted)] uppercase tracking-[0.06em] block">
                E-mail Pessoal de Recuperação
              </span>
              <button
                type="button"
                onClick={() => copyText('email-pessoal', 'lucasramos.dev@gmail.com')}
                className="skeuo-icon-btn is-sm shrink-0"
                title="Copiar e-mail pessoal"
                aria-label="Copiar e-mail pessoal"
              >
                {copied === 'email-pessoal' ? (
                  <Check className="w-3.5 h-3.5 text-[var(--status-success)]" />
                ) : (
                  <Copy className="w-3.5 h-3.5 text-[var(--ink-secondary)]" />
                )}
              </button>
            </div>
            <span className="text-xs font-mono font-medium text-[var(--ink-primary)] mt-1 block truncate">
              lucasramos.dev@gmail.com
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <div className="skeuo-card-inset is-static p-3">
              <span className="text-[10px] font-bold text-[var(--ink-muted)] uppercase tracking-[0.06em] block">
                Celular / WhatsApp
              </span>
              <span className="text-xs font-mono font-bold text-[var(--ink-primary)] mt-1 flex items-center gap-1.5 tabular-nums">
                <MessageCircle className="w-3.5 h-3.5 text-[var(--emerald-primary)] shrink-0" />
                (83) 98765-4321
              </span>
            </div>

            <div className="skeuo-card-inset is-static p-3">
              <span className="text-[10px] font-bold text-[var(--ink-muted)] uppercase tracking-[0.06em] block">
                Telefone Residencial
              </span>
              <span className="text-xs font-mono font-semibold text-[var(--ink-secondary)] mt-1 flex items-center gap-1.5 tabular-nums">
                <Phone className="w-3.5 h-3.5 text-[var(--ink-muted)] shrink-0" />
                (83) 3321-9870
              </span>
            </div>
          </div>
        </div>

        <div className="skeuo-card-inset is-static p-4 flex flex-col justify-between space-y-3">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5">
              <span className="text-[10px] font-bold text-[var(--ink-muted)] uppercase tracking-[0.06em] flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[var(--emerald-primary)] shrink-0" />
                Endereço Residencial Cadastrado
              </span>
              <span className="skeuo-badge-semantic text-[10px]">
                Comprovante Validado
              </span>
            </div>

            <hr className="skeuo-divider-etched" />

            <div className="pt-3 space-y-2 text-xs text-[var(--ink-secondary)]">
              <div>
                <span className="text-[var(--ink-muted)] block text-[10px] uppercase font-bold tracking-[0.06em]">
                  Logradouro / Número
                </span>
                <span className="font-semibold text-[var(--ink-primary)]">
                  Rua João Suassuna, nº 420
                </span>
              </div>

              <div>
                <span className="text-[var(--ink-muted)] block text-[10px] uppercase font-bold tracking-[0.06em]">
                  Complemento
                </span>
                <span className="font-medium text-[var(--ink-primary)]">
                  Apto 302 • Residencial Solar da Colina
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-0.5">
                <div>
                  <span className="text-[var(--ink-muted)] block text-[10px] uppercase font-bold tracking-[0.06em]">
                    Bairro
                  </span>
                  <span className="font-medium text-[var(--ink-primary)]">Centro</span>
                </div>
                <div>
                  <span className="text-[var(--ink-muted)] block text-[10px] uppercase font-bold tracking-[0.06em]">
                    CEP
                  </span>
                  <span className="font-mono font-bold text-[var(--ink-primary)] tabular-nums">
                    58400-010
                  </span>
                </div>
              </div>

              <div className="pt-0.5">
                <span className="text-[var(--ink-muted)] block text-[10px] uppercase font-bold tracking-[0.06em]">
                  Cidade / UF
                </span>
                <span className="font-bold text-[var(--ink-primary)]">
                  Campina Grande - PB
                </span>
              </div>
            </div>
          </div>

          <div>
            <hr className="skeuo-divider-etched mb-2" />
            <div className="text-[10.5px] text-[var(--ink-muted)] flex items-center justify-between gap-2">
              <span>Zona Urbana • Domicílio próprio</span>
              <span className="text-[var(--ink-secondary)] font-medium">
                Cadastrado no ato da matrícula
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
