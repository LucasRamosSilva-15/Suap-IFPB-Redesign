'use client';

import React from 'react';
import {
  FileText,
  PlusCircle,
  Printer,
  Info,
  ExternalLink,
} from 'lucide-react';

export interface TabelaColuna {
  key: string;
  label: string;
  align?: 'left' | 'center' | 'right';
  width?: string;
}

export interface TabTableConfig {
  id: string;
  titulo: string;
  botaoAcaoLabel?: string;
  onBotaoAcao?: () => void;
  avisoInformativo: string;
  colunas: TabelaColuna[];
  linhas: Array<Record<string, string | number | undefined>>;
  mensagemVazio: string;
  resumoRodape?: {
    totalLabel?: string;
    totalValor?: string;
    infoExtra?: string;
  };
}

interface TabTableViewProps {
  config: TabTableConfig;
}

export function TabTableView({ config }: TabTableViewProps) {
  const {
    titulo,
    botaoAcaoLabel,
    onBotaoAcao,
    avisoInformativo,
    colunas,
    linhas,
    mensagemVazio,
    resumoRodape,
  } = config;

  return (
    <div className="space-y-4 skeuo-card p-5 sm:p-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2.5">
        <h2 className="text-sm sm:text-base font-bold text-[var(--ink-primary)] skeuo-letterpress-light flex items-center gap-1.5">
          <span className="text-[var(--ink-muted)]">—</span>
          <span>{titulo}</span>
        </h2>

        <div className="flex items-center gap-2 w-full sm:w-auto justify-end flex-wrap">
          {botaoAcaoLabel && (
            <button
              type="button"
              onClick={onBotaoAcao}
              className="skeuo-btn-emerald is-sm"
            >
              <PlusCircle className="w-3.5 h-3.5" />
              <span>{botaoAcaoLabel}</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => window.print()}
            className="skeuo-btn-chrome is-sm"
            title="Imprimir visualização desta tabela"
          >
            <Printer className="w-3.5 h-3.5 text-[var(--ink-secondary)]" />
            <span className="hidden sm:inline">Imprimir</span>
          </button>
        </div>
      </div>

      <hr className="skeuo-divider-etched" />

      <div className="skeuo-alert-banner is-info text-[11px] leading-relaxed">
        <Info className="w-4 h-4 shrink-0 mt-0.5" />
        <span>{avisoInformativo}</span>
      </div>

      <div className="skeuo-table-wrap">
        <table className="skeuo-table">
          <thead>
            <tr>
              {colunas.map((col) => (
                <th
                  key={col.key}
                  style={{ width: col.width }}
                  className={
                    col.align === 'center'
                      ? 'text-center'
                      : col.align === 'right'
                      ? 'text-right'
                      : 'text-left'
                  }
                >
                  {col.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {linhas.length === 0 ? (
              <tr>
                <td colSpan={colunas.length} className="py-12 text-center">
                  <div className="flex flex-col items-center justify-center gap-2">
                    <div className="skeuo-icon-chip is-lg">
                      <FileText className="w-4 h-4" />
                    </div>
                    <span className="text-xs font-bold text-[var(--ink-primary)]">
                      {mensagemVazio}
                    </span>
                    <span className="text-[11px] text-[var(--ink-muted)] max-w-sm">
                      Nenhum registro encontrado no SUAP para esta seção. Utilize o botão acima para submeter novas solicitações.
                    </span>
                  </div>
                </td>
              </tr>
            ) : (
              linhas.map((row, idx) => (
                <tr key={idx}>
                  {colunas.map((col) => {
                    const val = row[col.key];
                    const valStr = String(val ?? '').toLowerCase();

                    return (
                      <td
                        key={col.key}
                        className={
                          col.align === 'center'
                            ? 'text-center tabular-nums'
                            : col.align === 'right'
                            ? 'text-right tabular-nums'
                            : 'text-left'
                        }
                      >
                        {col.key === 'acoes' ? (
                          <div className="flex items-center justify-center">
                            <button
                              type="button"
                              onClick={onBotaoAcao}
                              className="skeuo-icon-btn is-sm"
                              title="Visualizar Detalhes"
                              aria-label="Visualizar Detalhes"
                            >
                              <ExternalLink className="w-3.5 h-3.5 text-[var(--emerald-primary)]" />
                            </button>
                          </div>
                        ) : col.key === 'situacao' || col.key === 'status' ? (
                          <span
                            className={`skeuo-badge-semantic text-[10px] px-2.5 py-0.5 ${
                              valStr.includes('conclu') ||
                              valStr.includes('aprov') ||
                              valStr.includes('defer') ||
                              valStr.includes('regular')
                                ? ''
                                : valStr.includes('andamento') ||
                                  valStr.includes('análise') ||
                                  valStr.includes('cursando')
                                ? 'is-info'
                                : 'is-warning'
                            }`}
                          >
                            {val}
                          </span>
                        ) : (
                          <span>{val ?? '-'}</span>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))
            )}
          </tbody>

          {resumoRodape && (
            <tfoot>
              <tr>
                <td
                  colSpan={colunas.length}
                  className="text-right text-[11px] space-x-4 tabular-nums"
                >
                  {resumoRodape.infoExtra && (
                    <span className="text-[var(--ink-secondary)] font-normal">
                      {resumoRodape.infoExtra}
                    </span>
                  )}
                  {resumoRodape.totalLabel && (
                    <span>
                      {resumoRodape.totalLabel}:{' '}
                      <strong className="text-[var(--emerald-primary)]">
                        {resumoRodape.totalValor}
                      </strong>
                    </span>
                  )}
                </td>
              </tr>
            </tfoot>
          )}
        </table>
      </div>
    </div>
  );
}
