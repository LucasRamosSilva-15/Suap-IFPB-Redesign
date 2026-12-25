'use client';

import React, { useState } from 'react';
import { BookOpen, Clock, RefreshCw, FileText, ExternalLink, ShieldCheck } from 'lucide-react';

export function SystemManualsAndSessionCard() {
  const [minutesRemaining, setMinutesRemaining] = useState(238);
  const [isRenewing, setIsRenewing] = useState(false);

  const handleRenewSession = () => {
    setIsRenewing(true);
    setMinutesRemaining(240);
    setTimeout(() => {
      setIsRenewing(false);
      alert('Sua sessão no SUAP foi renovada por mais 4 horas!');
    }, 600);
  };

  const hours = Math.floor(minutesRemaining / 60);
  const mins = minutesRemaining % 60;

  return (
    <div className="skeuo-card p-5 sm:p-6 flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between pb-4">
          <div className="flex items-center gap-2.5">
            <div className="skeuo-icon-chip is-lg is-mint">
              <BookOpen className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-[var(--ink-primary)] skeuo-letterpress-light">
                Manuais do Sistema & Sessão
              </h3>
              <p className="text-[11px] text-[var(--ink-muted)]">
                Guias de uso e segurança de acesso do usuário
              </p>
            </div>
          </div>
        </div>

        <hr className="skeuo-divider-etched" />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-4">
          <div className="space-y-2.5">
            <span className="text-[10px] font-bold text-[var(--ink-muted)] uppercase tracking-[0.06em] skeuo-letterpress-light block">
              Manuais & Tutoriais
            </span>

            <button
              type="button"
              onClick={() => alert('Abrindo Manual de Diárias e Passagens')}
              className="skeuo-helper-strip group"
            >
              <div className="flex items-center gap-2">
                <FileText className="w-3.5 h-3.5 text-[var(--emerald-primary)]" />
                <span className="text-xs font-semibold text-[var(--ink-primary)] group-hover:text-[var(--emerald-primary)] transition-colors motion-reduce:transition-none">
                  Diárias e Passagens
                </span>
              </div>
              <ExternalLink className="w-3 h-3 text-[var(--ink-muted)] group-hover:text-[var(--emerald-primary)] transition-colors motion-reduce:transition-none" />
            </button>

            <button
              type="button"
              onClick={() => alert('Abrindo Guia Acadêmico do Estudante SUAP')}
              className="skeuo-helper-strip group"
            >
              <div className="flex items-center gap-2">
                <BookOpen className="w-3.5 h-3.5 text-[var(--emerald-primary)]" />
                <span className="text-xs font-semibold text-[var(--ink-primary)] group-hover:text-[var(--emerald-primary)] transition-colors motion-reduce:transition-none">
                  Guia do Estudante SUAP
                </span>
              </div>
              <ExternalLink className="w-3 h-3 text-[var(--ink-muted)] group-hover:text-[var(--emerald-primary)] transition-colors motion-reduce:transition-none" />
            </button>

            <a
              href="https://suap.ifpb.edu.br/manuais"
              target="_blank"
              rel="noopener noreferrer"
              className="skeuo-aux-btn text-[11px] font-bold text-[var(--emerald-primary)] hover:underline inline-block pt-1 px-1"
            >
              Ver todos os manuais do sistema →
            </a>
          </div>

          <div className="skeuo-card-inset p-4 flex flex-col justify-between text-center">
            <div>
              <div className="skeuo-icon-chip is-lg is-emerald mx-auto mb-2">
                <Clock className="w-4 h-4" />
              </div>
              <h4 className="text-xs font-bold text-[var(--ink-primary)] skeuo-letterpress-light">
                Logout Automático
              </h4>
              <p className="text-[11px] text-[var(--ink-secondary)] mt-0.5">
                Tempo restante após inatividade:
              </p>
              <div className="mt-2 skeuo-well font-mono font-bold text-sm text-[var(--ink-primary)] py-1.5 px-3.5 inline-block tabular-nums">
                {hours}h {mins}min
              </div>
            </div>

            <button
              type="button"
              onClick={handleRenewSession}
              disabled={isRenewing}
              className="skeuo-btn-chrome is-sm mt-3 w-full"
            >
              <RefreshCw className={`w-3 h-3 text-[var(--ink-secondary)] ${isRenewing ? 'animate-spin motion-reduce:animate-none' : ''}`} />
              <span>{isRenewing ? 'Renovando...' : 'Estender Sessão'}</span>
            </button>
          </div>
        </div>
      </div>

      <div>
        <hr className="skeuo-divider-etched mb-2.5" />
        <div className="text-[11px] text-[var(--ink-muted)] flex items-center justify-between flex-wrap gap-2">
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-[var(--emerald-primary)]" />
            Conexão criptografada TLS 1.3
          </span>
          <span className="tabular-nums">SIAPE extraído em 19/10/2026</span>
        </div>
      </div>
    </div>
  );
}
