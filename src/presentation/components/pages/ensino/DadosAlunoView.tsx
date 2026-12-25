'use client';

import React from 'react';
import { motion } from 'motion/react';
import Link from 'next/link';
import {
  User,
  Award,
  CheckCircle2,
  FileCheck,
  ExternalLink,
  ShieldCheck,
  Building,
} from 'lucide-react';

interface DadosAlunoViewProps {
  onOpenDeclaracao?: () => void;
  onOpenBoletim?: () => void;
}

export function DadosAlunoView({ onOpenDeclaracao, onOpenBoletim }: DadosAlunoViewProps) {
  return (
    <div className="space-y-6">
      <div className="skeuo-card p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5 flex-wrap">
            <h1 className="text-lg sm:text-xl font-extrabold text-[var(--ink-primary)] skeuo-letterpress-light tracking-tight">
              Dados do Aluno
            </h1>
            <span className="skeuo-bevel-pill text-[var(--emerald-deep)] text-[10.5px]">
              Prontuário Discente
            </span>
          </div>
          <p className="text-xs text-[var(--ink-secondary)] mt-1">
            Registro acadêmico institucional, matriz curricular e dados de integralização do discente
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap shrink-0">
          <Link
            href="/dashboard/perfil"
            className="skeuo-btn-chrome is-sm"
          >
            <User className="w-3.5 h-3.5 text-[var(--ink-secondary)]" />
            <span>Ver Perfil Completo</span>
            <ExternalLink className="w-3 h-3 text-[var(--ink-muted)]" />
          </Link>

          {onOpenBoletim && (
            <button
              type="button"
              onClick={onOpenBoletim}
              className="skeuo-btn-chrome is-sm"
            >
              <Award className="w-3.5 h-3.5 text-[var(--emerald-primary)]" />
              <span>Boletim</span>
            </button>
          )}

          {onOpenDeclaracao && (
            <button
              type="button"
              onClick={onOpenDeclaracao}
              className="skeuo-btn-emerald is-sm"
            >
              <FileCheck className="w-3.5 h-3.5" />
              <span>Declaração de Matrícula</span>
            </button>
          )}
        </div>
      </div>

      <div className="skeuo-card p-5 sm:p-6">
        <div className="flex flex-col md:flex-row items-start md:items-center gap-5 pb-5">
          <div className="skeuo-avatar-emerald w-16 h-16 text-xl">
            LR
          </div>

          <div className="flex-1 space-y-1.5">
            <div className="flex flex-wrap items-center gap-2.5">
              <h2 className="text-lg font-extrabold text-[var(--ink-primary)] skeuo-letterpress-light">
                Lucas Ramos Silva
              </h2>
              <span className="skeuo-badge-semantic text-[10.5px]">
                <span className="skeuo-led-dot" />
                Matriculado
              </span>
              <span className="skeuo-bevel-pill text-[10.5px]">
                Regular
              </span>
            </div>

            <p className="text-xs text-[var(--ink-secondary)] font-medium">
              004 - Técnico em Informática Integrado - Campina Grande (CAMPUS CAMPINA GRANDE)
            </p>
            <p className="text-[11px] text-[var(--ink-muted)]">
              Matriz Curricular: 578 - Técnico em Informática Integrado (2020.1) • Criação: 2020
            </p>
          </div>

          <div className="flex flex-col items-start md:items-end gap-1.5 shrink-0">
            <span className="text-[10px] uppercase tracking-[0.06em] text-[var(--ink-muted)] font-bold">
              Matrícula Institucional
            </span>
            <span className="skeuo-well px-3 py-1.5 text-sm font-mono font-bold text-[var(--emerald-deep)] tabular-nums">
              202410040007
            </span>
          </div>
        </div>

        <hr className="skeuo-divider-etched" />

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5 pt-5">
          <div className="skeuo-card-inset is-static p-3.5">
            <span className="text-[10px] font-bold text-[var(--ink-muted)] uppercase tracking-[0.06em] block">
              CPF
            </span>
            <span className="text-xs font-bold text-[var(--ink-primary)] font-mono mt-1 block tabular-nums">
              ***.482.904-**
            </span>
          </div>

          <div className="skeuo-card-inset is-static p-3.5">
            <span className="text-[10px] font-bold text-[var(--ink-muted)] uppercase tracking-[0.06em] block">
              Ano / Período Ingresso
            </span>
            <span className="text-xs font-bold text-[var(--ink-primary)] mt-1 block tabular-nums">
              2024/1 (Processo Seletivo)
            </span>
          </div>

          <div className="skeuo-card-inset is-static p-3.5">
            <span className="text-[10px] font-bold text-[var(--ink-muted)] uppercase tracking-[0.06em] block">
              Período de Referência
            </span>
            <span className="text-xs font-bold text-[var(--ink-primary)] mt-1 block">
              3º Período Letivo
            </span>
          </div>

          <div className="skeuo-card-inset is-mint is-static p-3.5">
            <span className="text-[10px] font-bold text-[var(--emerald-deep)] uppercase tracking-[0.06em] block">
              CRE / IRA Acumulado
            </span>
            <span className="text-base font-extrabold text-[var(--emerald-primary)] mt-0.5 block tabular-nums">
              81,71
            </span>
          </div>

          <div className="skeuo-card-inset is-static p-3.5">
            <span className="text-[10px] font-bold text-[var(--ink-muted)] uppercase tracking-[0.06em] block">
              Situação Sistêmica
            </span>
            <span className="text-xs font-bold text-[var(--emerald-primary)] mt-1 block">
              Matriculado no SUAP
            </span>
          </div>

          <div className="skeuo-card-inset is-static p-3.5">
            <span className="text-[10px] font-bold text-[var(--ink-muted)] uppercase tracking-[0.06em] block">
              Adaptação Curricular
            </span>
            <span className="text-xs font-bold text-[var(--ink-secondary)] mt-1 block">
              Não
            </span>
          </div>

          <div className="skeuo-card-inset is-static p-3.5">
            <span className="text-[10px] font-bold text-[var(--ink-muted)] uppercase tracking-[0.06em] block">
              Migração Forçada
            </span>
            <span className="text-xs font-bold text-[var(--ink-secondary)] mt-1 block">
              Não
            </span>
          </div>

          <div className="skeuo-card-inset is-static p-3.5">
            <span className="text-[10px] font-bold text-[var(--ink-muted)] uppercase tracking-[0.06em] block">
              Diploma Emitido
            </span>
            <span className="text-xs font-bold text-[var(--ink-secondary)] mt-1 block">
              Não
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="skeuo-card p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-bold text-[var(--ink-primary)] skeuo-letterpress-light flex items-center gap-2">
              <span className="skeuo-icon-chip is-mint">
                <Award className="w-3.5 h-3.5" />
              </span>
              <span>Integralização de Carga Horária</span>
            </h3>
            <span className="skeuo-bevel-pill text-[var(--emerald-deep)] text-[10.5px] tabular-nums">
              37,6% Concluído
            </span>
          </div>

          <div className="skeuo-progress-track">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: '37.6%' }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="skeuo-progress-fill"
            />
          </div>

          <div className="grid grid-cols-3 gap-2.5 text-center pt-1">
            <div className="skeuo-well p-2.5">
              <span className="text-[10px] uppercase font-bold text-[var(--ink-muted)] block">
                Exigida
              </span>
              <span className="text-xs font-extrabold text-[var(--ink-primary)] mt-0.5 block tabular-nums">
                3.400h
              </span>
            </div>
            <div className="skeuo-card-inset is-mint is-static p-2.5">
              <span className="text-[10px] uppercase font-bold text-[var(--emerald-deep)] block">
                Cumprida
              </span>
              <span className="text-xs font-extrabold text-[var(--emerald-primary)] mt-0.5 block tabular-nums">
                1.280h
              </span>
            </div>
            <div className="skeuo-well p-2.5">
              <span className="text-[10px] uppercase font-bold text-[var(--ink-muted)] block">
                Restante
              </span>
              <span className="text-xs font-extrabold text-[var(--ink-secondary)] mt-0.5 block tabular-nums">
                2.120h
              </span>
            </div>
          </div>
        </div>

        <div className="skeuo-card p-5 sm:p-6 space-y-3.5">
          <h3 className="text-sm font-bold text-[var(--ink-primary)] skeuo-letterpress-light flex items-center gap-2">
            <span className="skeuo-icon-chip is-mint">
              <Building className="w-3.5 h-3.5" />
            </span>
            <span>Coordenação e Gestão Pedagógica</span>
          </h3>

          <hr className="skeuo-divider-etched" />

          <div className="space-y-2 text-xs">
            <div className="flex items-center justify-between py-1.5">
              <span className="text-[var(--ink-muted)] font-medium">Campus</span>
              <span className="font-bold text-[var(--ink-primary)]">Campus Campina Grande</span>
            </div>
            <hr className="skeuo-divider-etched" />
            <div className="flex items-center justify-between py-1.5">
              <span className="text-[var(--ink-muted)] font-medium">Diretoria Acadêmica</span>
              <span className="font-bold text-[var(--ink-primary)]">Diretoria de Ensino (DEN)</span>
            </div>
            <hr className="skeuo-divider-etched" />
            <div className="flex items-center justify-between py-1.5">
              <span className="text-[var(--ink-muted)] font-medium">Coordenadora do Curso</span>
              <span className="font-bold text-[var(--ink-primary)]">Profª. Mariana Albuquerque</span>
            </div>
            <hr className="skeuo-divider-etched" />
            <div className="flex items-center justify-between py-1.5">
              <span className="text-[var(--ink-muted)] font-medium">Orientador Acadêmico</span>
              <span className="font-bold text-[var(--emerald-primary)]">Prof. Roberto Firmino</span>
            </div>
          </div>
        </div>
      </div>

      <div className="skeuo-card p-5 sm:p-6 space-y-4">
        <h3 className="text-sm font-bold text-[var(--ink-primary)] skeuo-letterpress-light flex items-center gap-2">
          <span className="skeuo-icon-chip is-mint">
            <ShieldCheck className="w-3.5 h-3.5" />
          </span>
          <span>Documentos Arquivados no Prontuário Escolar</span>
        </h3>

        <hr className="skeuo-divider-etched" />

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { nome: 'Documento de Identidade (RG)', status: 'Homologado' },
            { nome: 'Cadastro de Pessoa Física (CPF)', status: 'Homologado' },
            { nome: 'Histórico Escolar Ensino Fundamental', status: 'Homologado' },
            { nome: 'Certidão de Nascimento', status: 'Homologado' },
          ].map((doc, i) => (
            <div
              key={i}
              className="skeuo-card-inset is-static p-3.5 flex items-center justify-between"
            >
              <div>
                <span className="text-xs font-bold text-[var(--ink-primary)] block leading-snug">
                  {doc.nome}
                </span>
                <span className="text-[10.5px] text-[var(--emerald-primary)] font-semibold flex items-center gap-1 mt-1">
                  <CheckCircle2 className="w-3 h-3 text-[var(--status-success)] shrink-0" />
                  {doc.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
