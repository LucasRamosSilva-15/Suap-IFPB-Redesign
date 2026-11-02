'use client';

import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Search,
  Filter,
  CheckCircle2,
  Clock,
  ExternalLink,
  PlusCircle,
  FileText,
  AlertCircle,
} from 'lucide-react';

interface ChamadoItem {
  id: string;
  assunto: string;
  area: string;
  status: 'Aberto' | 'Em Atendimento' | 'Resolvido';
  dataAbertura: string;
  ultimaAtualizacao: string;
}

interface MeusChamadosViewProps {
  onAbrirNovo: () => void;
}

export function MeusChamadosView({ onAbrirNovo }: MeusChamadosViewProps) {
  // Filtros conforme imagem do SUAP
  const [filterId, setFilterId] = useState('');
  const [dataInicio, setDataInicio] = useState('');
  const [dataFim, setDataFim] = useState('');
  const [situacao, setSituacao] = useState('Todas as Situações');
  const [papel, setPapel] = useState<'requisitante' | 'interessado' | 'outros' | 'qualquer'>('qualquer');
  const [patrimonio, setPatrimonio] = useState('');

  // Lista com chamados simulados
  const [chamados, setChamados] = useState<ChamadoItem[]>([
    {
      id: 'CHAM-2026-0814',
      assunto: 'Dificuldade de autenticação na rede Wi-Fi eduroam no bloco acadêmico',
      area: 'Tecnologia da Informação - DGTI',
      status: 'Resolvido',
      dataAbertura: '22/10/2026',
      ultimaAtualizacao: '23/10/2026 às 15:40',
    },
    {
      id: 'CHAM-2026-0921',
      assunto: 'Emissão e validação de carteira de identificação estudantil 2026/1',
      area: 'Assistência Estudantil - DAEST',
      status: 'Em Atendimento',
      dataAbertura: '29/10/2026',
      ultimaAtualizacao: '30/10/2026 às 11:20',
    },
  ]);

  const [hasSearched, setHasSearched] = useState(false);

  const handleFiltrar = (e: React.FormEvent) => {
    e.preventDefault();
    setHasSearched(true);
  };

  const filteredChamados = chamados.filter((c) => {
    if (filterId && !c.id.toLowerCase().includes(filterId.toLowerCase())) return false;
    if (situacao !== 'Todas as Situações' && c.status !== situacao) return false;
    return true;
  });

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-6">
      {/* Topo Oficial SUAP */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            Meus Chamados
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Acompanhamento de solicitações abertas à Central de Atendimento e Serviços
          </p>
        </div>

        <motion.button
          whileHover={{ scale: 1.03, y: -1 }}
          whileTap={{ scale: 0.97 }}
          type="button"
          onClick={onAbrirNovo}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#006633] hover:bg-emerald-800 text-white text-xs font-bold shadow-xs transition-colors cursor-pointer self-start sm:self-auto"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Abrir Novo Chamado</span>
        </motion.button>
      </div>

      {/* Seção - Filtros (conforme imagem oficial do SUAP) */}
      <div className="space-y-3">
        <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
          <span>- Filtros</span>
        </h3>

        <form onSubmit={handleFiltrar} className="p-4 sm:p-5 rounded-xl border border-slate-200 bg-slate-50/60 space-y-4 text-xs">
          {/* Linha 1: ID, Data Inicial, Data Final, Situação */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <div>
              <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                ID:
              </label>
              <input
                type="text"
                value={filterId}
                onChange={(e) => setFilterId(e.target.value)}
                placeholder="Ex: CHAM-2026..."
                className="w-full px-3 py-1.5 bg-white border border-slate-300 rounded-lg text-xs text-slate-800 focus:outline-hidden focus:border-[#006633]"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                Data Inicial:
              </label>
              <input
                type="date"
                value={dataInicio}
                onChange={(e) => setDataInicio(e.target.value)}
                className="w-full px-3 py-1.5 bg-white border border-slate-300 rounded-lg text-xs text-slate-800 focus:outline-hidden focus:border-[#006633]"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                Data Final:
              </label>
              <input
                type="date"
                value={dataFim}
                onChange={(e) => setDataFim(e.target.value)}
                className="w-full px-3 py-1.5 bg-white border border-slate-300 rounded-lg text-xs text-slate-800 focus:outline-hidden focus:border-[#006633]"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                Situação:
              </label>
              <select
                value={situacao}
                onChange={(e) => setSituacao(e.target.value)}
                className="w-full px-3 py-1.5 bg-white border border-slate-300 rounded-lg text-xs text-slate-800 focus:outline-hidden focus:border-[#006633] cursor-pointer"
              >
                <option value="Todas as Situações">Todas as Situações</option>
                <option value="Aberto">Aberto</option>
                <option value="Em Atendimento">Em Atendimento</option>
                <option value="Resolvido">Resolvido</option>
              </select>
            </div>
          </div>

          {/* Linha 2: Considerar apenas quando eu for (Radio buttons) */}
          <div className="pt-2 border-t border-slate-200/80 flex flex-col sm:flex-row sm:items-center gap-3">
            <span className="text-[11px] font-semibold text-slate-600">
              Considerar apenas quando eu for:
            </span>

            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-700">
              <label className="flex items-center gap-1.5 cursor-pointer">
                <input
                  type="radio"
                  name="papel"
                  value="requisitante"
                  checked={papel === 'requisitante'}
                  onChange={() => setPapel('requisitante')}
                  className="accent-[#006633]"
                />
                <span>Requisitante</span>
              </label>

              <label className="flex items-center gap-1.5 cursor-pointer">
                <input
                  type="radio"
                  name="papel"
                  value="interessado"
                  checked={papel === 'interessado'}
                  onChange={() => setPapel('interessado')}
                  className="accent-[#006633]"
                />
                <span>Interessado</span>
              </label>

              <label className="flex items-center gap-1.5 cursor-pointer">
                <input
                  type="radio"
                  name="papel"
                  value="outros"
                  checked={papel === 'outros'}
                  onChange={() => setPapel('outros')}
                  className="accent-[#006633]"
                />
                <span>Outros Interessados</span>
              </label>

              <label className="flex items-center gap-1.5 cursor-pointer font-bold text-[#006633]">
                <input
                  type="radio"
                  name="papel"
                  value="qualquer"
                  checked={papel === 'qualquer'}
                  onChange={() => setPapel('qualquer')}
                  className="accent-[#006633]"
                />
                <span>Qualquer</span>
              </label>
            </div>
          </div>

          {/* Linha 3: Patrimônio e Botão Enviar */}
          <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2 max-w-xs">
              <label className="text-[11px] font-semibold text-slate-600 shrink-0">
                Patrimônio:
              </label>
              <input
                type="text"
                value={patrimonio}
                onChange={(e) => setPatrimonio(e.target.value)}
                placeholder="Ex: 319201"
                className="w-full px-3 py-1.5 bg-white border border-slate-300 rounded-lg text-xs text-slate-800 focus:outline-hidden focus:border-[#006633]"
              />
            </div>

            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              type="submit"
              className="px-5 py-1.5 rounded-lg bg-[#5cb85c] hover:bg-[#4cae4c] text-white text-xs font-bold shadow-xs transition-colors cursor-pointer self-start sm:self-auto"
            >
              Enviar
            </motion.button>
          </div>
        </form>
      </div>

      {/* Seção - Meus Chamados (Resultados) */}
      <div className="space-y-3 pt-2">
        <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider">
          <span>- Meus Chamados</span>
        </h3>

        {/* Alerta Amarelo Oficial SUAP quando a busca não retorna itens ou lista vazia */}
        {filteredChamados.length === 0 ? (
          <div className="p-3.5 rounded-xl bg-[#fcf8e3] border border-[#faebcc] text-[#8a6d3b] text-xs font-medium">
            Nenhum chamado encontrado.
          </div>
        ) : (
          <div className="space-y-2.5">
            {filteredChamados.map((item) => (
              <motion.div
                key={item.id}
                whileHover={{ y: -2, scale: 1.008 }}
                transition={{ duration: 0.2 }}
                className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 hover:bg-white hover:border-emerald-300 transition-all flex flex-col md:flex-row md:items-center justify-between gap-3 group"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-bold text-slate-900 group-hover:text-[#006633] transition-colors">
                      {item.id}
                    </span>
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 ${
                        item.status === 'Resolvido'
                          ? 'bg-emerald-100 text-[#006633] border border-emerald-200'
                          : 'bg-amber-100 text-amber-800 border border-amber-200'
                      }`}
                    >
                      {item.status === 'Resolvido' ? (
                        <CheckCircle2 className="w-3 h-3" />
                      ) : (
                        <Clock className="w-3 h-3" />
                      )}
                      {item.status}
                    </span>
                    <span className="text-[10px] text-slate-400">
                      Aberto em {item.dataAbertura}
                    </span>
                  </div>

                  <p className="text-xs font-semibold text-slate-800">
                    {item.assunto}
                  </p>

                  <div className="text-[11px] text-slate-500">
                    Área: <strong className="text-slate-700">{item.area}</strong> • Atualizado em {item.ultimaAtualizacao}
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0 self-end md:self-center">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    type="button"
                    onClick={() => alert(`Visualizando histórico completo do chamado ${item.id}`)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white hover:bg-slate-100 text-slate-700 text-xs font-semibold border border-slate-200 shadow-2xs transition-colors cursor-pointer"
                  >
                    <span>Ver Chamado</span>
                    <ExternalLink className="w-3.5 h-3.5 text-[#006633]" />
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

