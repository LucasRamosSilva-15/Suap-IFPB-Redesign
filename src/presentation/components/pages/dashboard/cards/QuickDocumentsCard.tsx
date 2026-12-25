'use client';

import React from 'react';
import {
  Printer,
  Award,
  BookOpen,
  History,
  ShieldCheck,
  ChevronRight,
} from 'lucide-react';

interface QuickDocumentsCardProps {
  onOpenBoletim: () => void;
  onOpenDeclaracao: () => void;
}

export function QuickDocumentsCard({
  onOpenBoletim,
  onOpenDeclaracao,
}: QuickDocumentsCardProps) {
  const documents = [
    {
      id: 'declaracao',
      title: 'Declaração de Matrícula',
      desc: 'Comprovante com autenticação e validação digital',
      icon: ShieldCheck,
      action: onOpenDeclaracao,
      badge: 'Autenticada',
    },
    {
      id: 'rdm',
      title: 'Relação de Disciplinas (RDM)',
      desc: 'Comprovante de matrícula em componentes 2026.1',
      icon: BookOpen,
      action: onOpenDeclaracao,
      badge: 'Atualizado',
    },
    {
      id: 'historico',
      title: 'Histórico Escolar Analítico',
      desc: 'Histórico completo de notas, médias e CRA',
      icon: History,
      action: onOpenBoletim,
      badge: 'Oficial',
    },
    {
      id: 'boletim',
      title: 'Boletim Escolar (2026.1)',
      desc: 'Notas parciais, faltas e situação do período',
      icon: Award,
      action: onOpenBoletim,
      badge: '2026.1',
    },
  ];

  return (
    <div className="skeuo-card h-full p-5 sm:p-6 flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between pb-4 gap-2">
          <div className="flex items-center gap-2.5">
            <div className="skeuo-icon-chip is-lg is-mint">
              <Printer className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-[var(--ink-primary)] skeuo-letterpress-light">
                Imprimir Documentos Oficiais
              </h3>
              <p className="text-[11px] text-[var(--ink-muted)]">
                Emissão instantânea com assinatura digital válida
              </p>
            </div>
          </div>
          <span className="text-[10px] uppercase font-bold tracking-[0.06em] text-[var(--ink-muted)]">
            SUAP Acadêmico
          </span>
        </div>

        <hr className="skeuo-divider-etched" />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 py-4">
          {documents.map((doc) => {
            const Icon = doc.icon;
            return (
              <button
                type="button"
                key={doc.id}
                onClick={doc.action}
                className="skeuo-card-inset p-3.5 text-left group flex flex-col justify-between cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="skeuo-icon-chip is-mint group-hover:scale-105 transition-transform motion-reduce:transition-none duration-150">
                      <Icon className="w-3.5 h-3.5" />
                    </div>
                    <span className="skeuo-bevel-pill text-[10px] px-2 py-0.5">
                      {doc.badge}
                    </span>
                  </div>

                  <h4 className="text-xs font-bold text-[var(--ink-primary)] skeuo-letterpress-light mt-2.5 group-hover:text-[var(--emerald-primary)] transition-colors motion-reduce:transition-none">
                    {doc.title}
                  </h4>
                  <p className="text-[11px] text-[var(--ink-secondary)] mt-0.5 leading-snug">
                    {doc.desc}
                  </p>
                </div>

                <div className="mt-3">
                  <hr className="skeuo-divider-etched mb-2" />
                  <div className="flex items-center justify-between text-[11px] font-bold text-[var(--emerald-primary)]">
                    <span>Visualizar & Baixar</span>
                    <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform motion-reduce:transition-none" />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <hr className="skeuo-divider-etched mb-3" />
        <div className="text-[11px] text-[var(--ink-muted)] flex items-center justify-between gap-2">
          <span>Assinatura eletrônica em conformidade com ICP-Brasil</span>
          <button
            type="button"
            onClick={() => alert('Validador de documentos: suap.ifpb.edu.br/autenticacao')}
            className="skeuo-aux-btn text-[var(--emerald-primary)] hover:underline font-semibold cursor-pointer px-1"
          >
            Validar Documento
          </button>
        </div>
      </div>
    </div>
  );
}
