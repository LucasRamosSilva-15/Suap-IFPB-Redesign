'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  FileText,
  Search,
  PlusCircle,
  Download,
  Eye,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Lock,
  Globe,
  SlidersHorizontal,
  KeyRound,
  FileCheck2,
  ExternalLink,
} from 'lucide-react';

interface DocumentoEletronico {
  id: string;
  identificador: string;
  tipo: string;
  assunto: string;
  dataCriacao: string;
  status: 'Assinado' | 'Em Elaboração' | 'Aguardando Assinatura';
  nivelAcesso: 'Público' | 'Restrito';
  interessado: string;
}

export function DocumentosEletronicosView({
  initialSubTab = 'documentos',
}: {
  initialSubTab?: 'cadastros' | 'dashboard' | 'documentos' | 'permissoes';
}) {
  const [subTab, setSubTab] = useState<'cadastros' | 'dashboard' | 'documentos' | 'permissoes'>(initialSubTab);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDoc, setSelectedDoc] = useState<DocumentoEletronico | null>(null);

  const docs: DocumentoEletronico[] = [
    {
      id: 'DOC-2026-0091',
      identificador: 'TERMO.COMPROMISSO.0091/2026',
      tipo: 'Termo de Compromisso',
      assunto: 'Termo de compromisso de estágio não-obrigatório em desenvolvimento front-end',
      dataCriacao: '28/10/2026',
      status: 'Assinado',
      nivelAcesso: 'Público',
      interessado: 'Lucas Ramos Silva',
    },
    {
      id: 'DOC-2026-0084',
      identificador: 'DECLARACAO.MATRICULA.0084/2026',
      tipo: 'Declaração',
      assunto: 'Declaração comprobatória de matrícula regular no 4º período do curso TSI',
      dataCriacao: '22/10/2026',
      status: 'Assinado',
      nivelAcesso: 'Público',
      interessado: 'Lucas Ramos Silva',
    },
    {
      id: 'DOC-2026-0072',
      identificador: 'REQUERIMENTO.APROV.0072/2026',
      tipo: 'Requerimento',
      assunto: 'Solicitação de aproveitamento de componentes curriculares eletivos',
      dataCriacao: '15/10/2026',
      status: 'Assinado',
      nivelAcesso: 'Público',
      interessado: 'Lucas Ramos Silva',
    },
    {
      id: 'DOC-2026-0104',
      identificador: 'MINUTA.RELATORIO.0104/2026',
      tipo: 'Relatório',
      assunto: 'Relatório parcial de atividades de monitoria na disciplina Algoritmos',
      dataCriacao: '30/10/2026',
      status: 'Em Elaboração',
      nivelAcesso: 'Restrito',
      interessado: 'Lucas Ramos Silva',
    },
  ];

  const filteredDocs = docs.filter(
    (d) =>
      d.identificador.toLowerCase().includes(searchTerm.toLowerCase()) ||
      d.assunto.toLowerCase().includes(searchTerm.toLowerCase()) ||
      d.tipo.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-7 space-y-6 overflow-hidden">
      {/* Topo: Título & Sub-Abas (Cadastros, Dashboard, Documentos, Minhas Permissões) */}
      <div className="pb-4 border-b border-slate-200 space-y-4">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-base sm:text-lg font-bold text-slate-900">
              Documentos Eletrônicos
            </h3>
            <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 text-[#006633] border border-emerald-200">
              Módulo Oficial SUAP
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            Criação, assinatura digital ICP-Brasil e gestão do ciclo de vida dos documentos institucionais
          </p>
        </div>

        {/* 4 Abas Acomodadas Perfeitamente Dentro dos Limites do Card */}
        <div className="w-fit max-w-full overflow-x-auto [scrollbar-width:none] bg-slate-100 p-1 rounded-xl border border-slate-200">
          <div className="flex items-center gap-1 sm:gap-1.5 min-w-max">
            {(
              [
                { id: 'documentos', label: 'Documentos' },
                { id: 'dashboard', label: 'Dashboard' },
                { id: 'cadastros', label: 'Cadastros' },
                { id: 'permissoes', label: 'Minhas Permissões' },
              ] as const
            ).map((item) => {
              const isActive = subTab === item.id;
              return (
                <motion.button
                  key={item.id}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  type="button"
                  onClick={() => setSubTab(item.id)}
                  className={`relative px-3 py-1.5 sm:px-3.5 sm:py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer shrink-0 ${
                    isActive ? 'text-white' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <span className="relative z-10">{item.label}</span>
                  {isActive && (
                    <motion.div
                      layoutId="docsSubTabPill"
                      className="absolute inset-0 bg-[#006633] rounded-lg z-0 shadow-xs"
                      transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                    />
                  )}
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Conteúdo da Sub-Aba Ativa */}
      {subTab === 'documentos' && (
        <div className="space-y-4">
          {/* Barra de Ações: Busca & Novo Documento */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 text-xs">
            <div className="relative flex-1 max-w-md">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Buscar por número, tipo ou assunto..."
                className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 placeholder-slate-400 focus:bg-white focus:border-[#006633] focus:outline-hidden transition-colors"
              />
            </div>

            <motion.button
              whileHover={{ scale: 1.03, y: -1 }}
              whileTap={{ scale: 0.97 }}
              type="button"
              onClick={() => alert('Abrindo editor de novo documento eletrônico com modelo SUAP.')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#006633] hover:bg-emerald-800 text-white text-xs font-bold shadow-xs transition-colors cursor-pointer self-start sm:self-auto"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Novo Documento</span>
            </motion.button>
          </div>

          {/* Tabela de Documentos Eletrônicos */}
          <div className="overflow-x-auto rounded-xl border border-slate-200 shadow-2xs">
            <table className="w-full text-left text-xs border-collapse min-w-[780px]">
              <thead>
                <tr className="bg-slate-100 text-slate-700 font-bold border-b border-slate-200 text-[11px]">
                  <th className="py-2.5 px-3">Identificador</th>
                  <th className="py-2.5 px-3">Tipo</th>
                  <th className="py-2.5 px-3 min-w-[260px]">Assunto</th>
                  <th className="py-2.5 px-2.5 text-center">Status</th>
                  <th className="py-2.5 px-2.5 text-center">Acesso</th>
                  <th className="py-2.5 px-3 text-center">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-[11px]">
                {filteredDocs.map((doc) => (
                  <tr key={doc.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-2.5 px-3 font-mono font-bold text-slate-900">
                      {doc.identificador}
                    </td>
                    <td className="py-2.5 px-3 text-slate-600 font-medium">
                      {doc.tipo}
                    </td>
                    <td className="py-2.5 px-3 text-slate-700 leading-snug">
                      {doc.assunto}
                    </td>
                    <td className="py-2.5 px-2.5 text-center">
                      <span
                        className={`inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          doc.status === 'Assinado'
                            ? 'bg-emerald-100 text-[#006633] border border-emerald-200'
                            : 'bg-amber-100 text-amber-800 border border-amber-200'
                        }`}
                      >
                        {doc.status === 'Assinado' ? (
                          <CheckCircle2 className="w-3 h-3" />
                        ) : (
                          <Clock className="w-3 h-3" />
                        )}
                        {doc.status}
                      </span>
                    </td>
                    <td className="py-2.5 px-2.5 text-center">
                      <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-slate-600 bg-slate-100 px-2 py-0.5 rounded-md">
                        {doc.nivelAcesso === 'Público' ? (
                          <Globe className="w-3 h-3 text-emerald-600" />
                        ) : (
                          <Lock className="w-3 h-3 text-amber-600" />
                        )}
                        {doc.nivelAcesso}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-center">
                      <div className="flex items-center justify-center gap-1">
                        <motion.button
                          whileHover={{ scale: 1.15 }}
                          whileTap={{ scale: 0.9 }}
                          type="button"
                          onClick={() => alert(`Visualizando conteúdo de ${doc.identificador}`)}
                          className="p-1 text-slate-500 hover:text-[#006633] rounded hover:bg-slate-100 cursor-pointer"
                          title="Visualizar Documento"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </motion.button>
                        <motion.button
                          whileHover={{ scale: 1.15 }}
                          whileTap={{ scale: 0.9 }}
                          type="button"
                          onClick={() => alert(`Baixando PDF assinado de ${doc.identificador}`)}
                          className="p-1 text-slate-500 hover:text-[#006633] rounded hover:bg-slate-100 cursor-pointer"
                          title="Baixar PDF Assinado"
                        >
                          <Download className="w-3.5 h-3.5" />
                        </motion.button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {subTab === 'dashboard' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Total de Documentos</span>
              <span className="text-xl font-extrabold text-slate-900 mt-1 block">48</span>
              <span className="text-[10px] text-emerald-700 font-semibold mt-0.5 block">+12 criados este mês</span>
            </div>

            <div className="p-4 rounded-xl bg-emerald-50/60 border border-emerald-200">
              <span className="text-[10px] font-bold text-emerald-800 uppercase tracking-wider block">Assinados com Certificado</span>
              <span className="text-xl font-extrabold text-[#006633] mt-1 block">45</span>
              <span className="text-[10px] text-emerald-700 font-semibold mt-0.5 block">100% integrados à ICP-Edu</span>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Minutas em Elaboração</span>
              <span className="text-xl font-extrabold text-amber-700 mt-1 block">3</span>
              <span className="text-[10px] text-slate-500 font-medium mt-0.5 block">Aguardando revisão</span>
            </div>
          </div>
        </div>
      )}

      {subTab === 'cadastros' && (
        <div className="p-6 rounded-xl border border-slate-200 bg-slate-50/60 space-y-3">
          <h4 className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
            <SlidersHorizontal className="w-4 h-4 text-[#006633]" />
            <span>Modelos de Documentos Cadastrados</span>
          </h4>
          <p className="text-xs text-slate-600 leading-relaxed">
            Modelos oficiais padronizados pela Reitoria do IFPB para emissão de requerimentos, pareceres acadêmicos e declarações estudantis.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
            <div className="p-3 bg-white rounded-lg border border-slate-200 text-xs font-semibold text-slate-800">
              📄 Modelo 01: Requerimento de Justificativa de Faltas
            </div>
            <div className="p-3 bg-white rounded-lg border border-slate-200 text-xs font-semibold text-slate-800">
              📄 Modelo 02: Termo de Compromisso de Estágio Obrigatório/Não-Obrigatório
            </div>
            <div className="p-3 bg-white rounded-lg border border-slate-200 text-xs font-semibold text-slate-800">
              📄 Modelo 03: Aproveitamento de Estudos e Certificação de Conhecimento
            </div>
            <div className="p-3 bg-white rounded-lg border border-slate-200 text-xs font-semibold text-slate-800">
              📄 Modelo 04: Solicitação de Ajuste e Trancamento de Matrícula
            </div>
          </div>
        </div>
      )}

      {subTab === 'permissoes' && (
        <div className="p-6 rounded-xl border border-slate-200 bg-slate-50/60 space-y-3">
          <h4 className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
            <KeyRound className="w-4 h-4 text-[#006633]" />
            <span>Perfil de Acesso e Permissões do Usuário</span>
          </h4>
          <p className="text-xs text-slate-600 leading-relaxed">
            Suas credenciais institucionais determinam os níveis de criação, assinatura e visualização de documentos eletrônicos no SUAP.
          </p>
          <div className="space-y-2 pt-2 text-xs">
            <div className="flex items-center justify-between p-2.5 bg-white rounded-lg border border-slate-200">
              <span>Criar Documentos Eletrônicos (Perfil Aluno/Discente)</span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-[#006633]">Habilitado</span>
            </div>
            <div className="flex items-center justify-between p-2.5 bg-white rounded-lg border border-slate-200">
              <span>Assinar Eletronicamente via ICP-Edu / GOV.BR</span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-[#006633]">Habilitado</span>
            </div>
            <div className="flex items-center justify-between p-2.5 bg-white rounded-lg border border-slate-200">
              <span>Acesso a Documentos Públicos e Ostensivos</span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-[#006633]">Habilitado</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

