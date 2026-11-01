'use client';

import React from 'react';
import { motion } from 'motion/react';
import {
  FileText,
  PlusCircle,
  Printer,
  Info,
  CheckCircle2,
  Clock,
  ExternalLink,
  Download,
  AlertCircle,
  HelpCircle,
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
  linhas: Array<Record<string, any>>;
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
    <div className="space-y-3 bg-white p-4 sm:p-5 rounded-2xl border border-slate-200 shadow-xs">
      {/* Cabeçalho do Módulo (Padrão SUAP) */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2.5">
        <h2 className="text-xs sm:text-sm font-bold text-slate-800 flex items-center gap-1.5">
          <span className="text-slate-400">-</span>
          <span>{titulo}</span>
        </h2>

        <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
          {botaoAcaoLabel && (
            <motion.button
              whileHover={{ scale: 1.03, y: -1 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 400, damping: 20 }}
              onClick={onBotaoAcao}
              className="px-3 py-1.5 text-xs font-semibold bg-[#006633] hover:bg-emerald-800 text-white rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer shadow-xs"
            >
              <PlusCircle className="w-3.5 h-3.5" />
              <span>{botaoAcaoLabel}</span>
            </motion.button>
          )}

          <motion.button
            whileHover={{ scale: 1.03, y: -1 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 400, damping: 20 }}
            onClick={() => window.print()}
            className="px-2.5 py-1.5 text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg transition-colors flex items-center gap-1 cursor-pointer border border-slate-200"
            title="Imprimir visualização desta tabela"
          >
            <Printer className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Imprimir</span>
          </motion.button>
        </div>
      </div>

      {/* Caixa Informativa Azul Oficial SUAP */}
      <div className="bg-[#d9edf7] border border-[#bce8f1] text-[#31708f] rounded-lg px-3 py-2 text-[11px] leading-relaxed flex items-center gap-2">
        <Info className="w-4 h-4 text-[#31708f] shrink-0" />
        <span>{avisoInformativo}</span>
      </div>

      {/* Tabela de Dados Oficial */}
      <div className="border border-slate-200 rounded-xl overflow-hidden shadow-2xs bg-white">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-[11px]">
            <thead>
              <tr className="bg-[#f5f5f5] text-slate-700 font-semibold border-b border-slate-200">
                {colunas.map((col) => (
                  <th
                    key={col.key}
                    style={{ width: col.width }}
                    className={`px-3 py-2 border-r border-slate-200 last:border-r-0 ${col.align === 'center'
                        ? 'text-center'
                        : col.align === 'right'
                          ? 'text-right'
                          : 'text-left'
                      }`}
                  >
                    {col.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {linhas.length === 0 ? (
                <tr>
                  <td
                    colSpan={colunas.length}
                    className="py-12 text-center text-slate-500 bg-slate-50/40"
                  >
                    <div className="flex flex-col items-center justify-center gap-2">
                      <FileText className="w-7 h-7 text-slate-300" />
                      <span className="text-xs font-semibold text-slate-700">{mensagemVazio}</span>
                      <span className="text-[10px] text-slate-400 max-w-sm">
                        Nenhum registro encontrado no SUAP para esta seção. Utilize o botão acima para submeter novas solicitações.
                      </span>
                    </div>
                  </td>
                </tr>
              ) : (
                linhas.map((row, idx) => (
                  <tr
                    key={idx}
                    className={`hover:bg-amber-50/50 transition-colors ${idx % 2 === 1 ? 'bg-slate-50/40' : 'bg-white'
                      }`}
                  >
                    {colunas.map((col) => {
                      const val = row[col.key];

                      return (
                        <td
                          key={col.key}
                          className={`px-3 py-2 border-r border-b border-slate-200 last:border-r-0 ${col.align === 'center'
                              ? 'text-center'
                              : col.align === 'right'
                                ? 'text-right'
                                : 'text-left'
                            }`}
                        >
                          {col.key === 'acoes' ? (
                            <div className="flex items-center justify-center gap-1.5">
                              <button
                                className="text-[#006633] hover:text-emerald-800 p-0.5 hover:bg-emerald-50 rounded cursor-pointer"
                                title="Visualizar Detalhes"
                              >
                                <ExternalLink className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          ) : col.key === 'situacao' || col.key === 'status' ? (
                            <span
                              className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold ${String(val).toLowerCase().includes('conclu') ||
                                  String(val).toLowerCase().includes('aprov') ||
                                  String(val).toLowerCase().includes('defer')
                                  ? 'bg-emerald-100 text-emerald-800'
                                  : String(val).toLowerCase().includes('andamento') ||
                                    String(val).toLowerCase().includes('análise')
                                    ? 'bg-blue-100 text-blue-800'
                                    : 'bg-amber-100 text-amber-800'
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

            {/* Rodapé Totalizador */}
            {resumoRodape && (
              <tfoot>
                <tr className="bg-slate-100/80 font-bold border-t border-slate-300 text-slate-800">
                  <td
                    colSpan={colunas.length}
                    className="px-3 py-2 text-right text-[11px] space-x-4"
                  >
                    {resumoRodape.infoExtra && (
                      <span className="text-slate-600 font-normal">
                        {resumoRodape.infoExtra}
                      </span>
                    )}
                    {resumoRodape.totalLabel && (
                      <span>
                        {resumoRodape.totalLabel}:{' '}
                        <strong className="text-[#006633]">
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
    </div>
  );
}

