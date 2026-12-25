'use client';

import React, { useState } from 'react';
import {
  ExternalLink,
  Copy,
  Check,
  GraduationCap,
  Laptop,
  Mail,
} from 'lucide-react';

export function VirtualEnvironmentsCard() {
  const [copied, setCopied] = useState(false);
  const emailAcademico = 'lucas.silva.37@academico.ifpb.edu.br';

  const copyEmail = () => {
    navigator.clipboard.writeText(emailAcademico);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="skeuo-card h-full p-5 sm:p-6 flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between pb-4 gap-2">
          <div className="flex items-center gap-2.5">
            <div className="skeuo-icon-chip is-lg is-mint">
              <Laptop className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-[var(--ink-primary)] skeuo-letterpress-light">
                Ambientes Virtuais de Aprendizagem
              </h3>
              <p className="text-[11px] text-[var(--ink-muted)]">
                Acesso unificado com sua identidade institucional
              </p>
            </div>
          </div>
          <span className="skeuo-badge-semantic text-[10px] px-2.5 py-0.5">
            SSO Ativo
          </span>
        </div>

        <hr className="skeuo-divider-etched" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 py-4">
          <div className="skeuo-card-inset p-4 flex flex-col justify-between space-y-3">
            <div>
              <div className="flex items-center justify-between gap-2">
                <div className="skeuo-icon-chip skeuo-chip-amber">
                  <GraduationCap className="w-4 h-4" />
                </div>
                <span className="skeuo-bevel-pill skeuo-chip-amber text-[10px] px-2 py-0.5">
                  Google Workspace
                </span>
              </div>

              <h4 className="text-xs font-bold text-[var(--ink-primary)] skeuo-letterpress-light mt-2.5">
                Google Sala de Aula
              </h4>
              <p className="text-[11px] text-[var(--ink-secondary)] mt-0.5 leading-snug">
                Acesse suas turmas, materiais de aula e entregue trabalhos com sua conta Google for Education.
              </p>

              <div className="mt-3 px-2.5 py-1.5 skeuo-well flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 min-w-0">
                  <Mail className="w-3.5 h-3.5 text-[var(--ink-muted)] shrink-0" />
                  <span className="text-[11px] font-mono text-[var(--ink-primary)] truncate font-medium">
                    {emailAcademico}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="skeuo-aux-btn p-1 text-[var(--ink-muted)] hover:text-[var(--emerald-primary)] shrink-0 cursor-pointer"
                  title="Copiar e-mail acadêmico"
                  aria-label="Copiar e-mail acadêmico"
                >
                  {copied ? (
                    <Check className="w-3.5 h-3.5 text-[var(--status-success)]" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>
            </div>

            <a
              href="https://classroom.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="skeuo-btn-chrome w-full text-xs"
            >
              <span>Abrir Classroom</span>
              <ExternalLink className="w-3 h-3 text-[var(--ink-muted)]" />
            </a>
          </div>

          <div className="skeuo-card-inset is-mint p-4 flex flex-col justify-between space-y-3">
            <div>
              <div className="flex items-center justify-between gap-2">
                <div className="skeuo-icon-chip is-mint">
                  <Laptop className="w-4 h-4" />
                </div>
                <span className="skeuo-bevel-pill skeuo-chip-info text-[10px] px-2 py-0.5">
                  AVA Presencial
                </span>
              </div>

              <h4 className="text-xs font-bold text-[var(--ink-primary)] skeuo-letterpress-light mt-2.5">
                Cursos Presenciais (Moodle)
              </h4>
              <p className="text-[11px] text-[var(--ink-secondary)] mt-0.5 leading-snug">
                Ambiente de apoio às aulas presenciais do Campus João Pessoa com fóruns, tarefas e questionários.
              </p>

              <div className="mt-3 px-2.5 py-2 skeuo-well text-[11px] text-[var(--ink-secondary)] space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[var(--ink-secondary)]">Usuário:</span>
                  <span className="font-mono font-semibold text-[var(--ink-primary)] tabular-nums">
                    20241014040001
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[var(--ink-secondary)]">Autenticação:</span>
                  <span className="text-[var(--emerald-primary)] font-semibold">
                    Mesma senha do SUAP
                  </span>
                </div>
              </div>
            </div>

            <a
              href="https://presencial.ead.ifpb.edu.br"
              target="_blank"
              rel="noopener noreferrer"
              className="skeuo-btn-emerald w-full text-xs"
            >
              <span>Acessar Moodle IFPB</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>

      <div>
        <hr className="skeuo-divider-etched mb-2.5" />
        <div className="text-[11px] text-[var(--ink-muted)] flex items-center justify-between">
          <span>Sincronização automática com a base acadêmica do IFPB</span>
          <span className="text-[var(--emerald-primary)] font-semibold">Status: Conectado</span>
        </div>
      </div>
    </div>
  );
}
