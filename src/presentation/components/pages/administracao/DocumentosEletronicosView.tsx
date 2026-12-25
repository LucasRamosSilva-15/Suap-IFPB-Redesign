'use client';

import React, { useState } from 'react';
import {
  Search,
  PlusCircle,
  Download,
  Eye,
  CheckCircle2,
  Clock,
  Lock,
  Globe,
  SlidersHorizontal,
  KeyRound,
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

type DocSubTab = 'cadastros' | 'dashboard' | 'documentos' | 'permissoes';

export function DocumentosEletronicosView({
  initialSubTab = 'documentos',
  onSubTabChange,
}: {
  initialSubTab?: DocSubTab;
  onSubTabChange?: (subTab: DocSubTab) => void;
}) {
  const [internalSubTab, setInternalSubTab] = useState<DocSubTab>(initialSubTab);
  const [prevInitialSubTab, setPrevInitialSubTab] = useState<DocSubTab>(initialSubTab);
  const [searchTerm, setSearchTerm] = useState('');

  if (initialSubTab !== prevInitialSubTab) {
    setPrevInitialSubTab(initialSubTab);
    setInternalSubTab(initialSubTab);
  }

  const subTab = onSubTabChange ? initialSubTab : internalSubTab;

  const handleSubTabSelect = (nextSubTab: DocSubTab) => {
    setInternalSubTab(nextSubTab);
    onSubTabChange?.(nextSubTab);
  };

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
    <div className="skeuo-card p-5 sm:p-7 space-y-5">
      <div className="space-y-4">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="text-base sm:text-lg font-bold text-[var(--ink-primary)] skeuo-letterpress-light">
              Documentos Eletrônicos
            </h3>
            <span className="skeuo-bevel-pill text-[var(--emerald-deep)] text-[10.5px]">
              Módulo Oficial SUAP
            </span>
          </div>
          <p className="text-xs text-[var(--ink-secondary)] mt-0.5">
            Criação, assinatura digital ICP-Brasil e gestão do ciclo de vida dos documentos institucionais
          </p>
        </div>

        <div className="w-fit max-w-full overflow-x-auto [scrollbar-width:none] pb-1">
          <div role="tablist" className="flex items-center gap-2 min-w-max">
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
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleSubTabSelect(item.id)}
                  className={`skeuo-tab-pill shrink-0 ${isActive ? 'is-active' : ''}`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <hr className="skeuo-divider-etched" />

      {subTab === 'documentos' && (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 text-xs">
            <div className="relative flex-1 max-w-md">
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Buscar por número, tipo ou assunto..."
                className="skeuo-input peer pl-9 pr-3"
              />
              <Search className="w-3.5 h-3.5 text-[var(--ink-muted)] peer-focus:text-[var(--emerald-primary)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none transition-colors motion-reduce:transition-none" />
            </div>

            <button
              type="button"
              onClick={() => alert('Abrindo editor de novo documento eletrônico com modelo SUAP.')}
              className="skeuo-btn-emerald text-xs font-bold self-start sm:self-auto"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Novo Documento</span>
            </button>
          </div>

          <div className="skeuo-table-wrap">
            <table className="skeuo-table min-w-[780px]">
              <thead>
                <tr>
                  <th>Identificador</th>
                  <th>Tipo</th>
                  <th className="min-w-[260px]">Assunto</th>
                  <th className="text-center">Status</th>
                  <th className="text-center">Acesso</th>
                  <th className="text-center">Ações</th>
                </tr>
              </thead>
              <tbody>
                {filteredDocs.map((doc) => (
                  <tr key={doc.id}>
                    <td className="font-mono font-bold text-[var(--ink-primary)] tabular-nums">
                      {doc.identificador}
                    </td>
                    <td className="font-medium text-[var(--ink-secondary)]">
                      {doc.tipo}
                    </td>
                    <td className="text-[var(--ink-primary)] leading-snug">
                      {doc.assunto}
                    </td>
                    <td className="text-center">
                      <span
                        className={`skeuo-badge-semantic text-[10px] px-2.5 py-0.5 ${
                          doc.status === 'Assinado' ? '' : 'is-warning'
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
                    <td className="text-center">
                      <span className="skeuo-bevel-pill text-[10px] px-2 py-0.5">
                        {doc.nivelAcesso === 'Público' ? (
                          <Globe className="w-3 h-3 text-[var(--emerald-primary)]" />
                        ) : (
                          <Lock className="w-3 h-3 text-[var(--status-warning)]" />
                        )}
                        {doc.nivelAcesso}
                      </span>
                    </td>
                    <td className="text-center">
                      <div className="flex items-center justify-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => alert(`Visualizando conteúdo de ${doc.identificador}`)}
                          className="skeuo-icon-btn is-sm"
                          title="Visualizar Documento"
                          aria-label={`Visualizar ${doc.identificador}`}
                        >
                          <Eye className="w-3.5 h-3.5 text-[var(--emerald-primary)]" />
                        </button>
                        <button
                          type="button"
                          onClick={() => alert(`Baixando PDF assinado de ${doc.identificador}`)}
                          className="skeuo-icon-btn is-sm"
                          title="Baixar PDF Assinado"
                          aria-label={`Baixar ${doc.identificador}`}
                        >
                          <Download className="w-3.5 h-3.5 text-[var(--emerald-primary)]" />
                        </button>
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
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="skeuo-card-inset p-4">
            <span className="text-[10px] font-bold text-[var(--ink-muted)] uppercase tracking-[0.06em] block">
              Total de Documentos
            </span>
            <span className="text-xl font-extrabold text-[var(--ink-primary)] mt-1 block tabular-nums">
              48
            </span>
            <span className="text-[10.5px] text-[var(--emerald-primary)] font-semibold mt-0.5 block">
              +12 criados este mês
            </span>
          </div>

          <div className="skeuo-card-inset is-mint p-4">
            <span className="text-[10px] font-bold text-[var(--emerald-deep)] uppercase tracking-[0.06em] block">
              Assinados com Certificado
            </span>
            <span className="text-xl font-extrabold text-[var(--emerald-primary)] mt-1 block tabular-nums">
              45
            </span>
            <span className="text-[10.5px] text-[var(--emerald-deep)] font-semibold mt-0.5 block">
              100% integrados à ICP-Edu
            </span>
          </div>

          <div className="skeuo-card-inset p-4">
            <span className="text-[10px] font-bold text-[var(--ink-muted)] uppercase tracking-[0.06em] block">
              Minutas em Elaboração
            </span>
            <span className="text-xl font-extrabold text-[var(--status-warning)] mt-1 block tabular-nums">
              3
            </span>
            <span className="text-[10.5px] text-[var(--ink-secondary)] font-medium mt-0.5 block">
              Aguardando revisão
            </span>
          </div>
        </div>
      )}

      {subTab === 'cadastros' && (
        <div className="skeuo-card-inset p-5 space-y-3">
          <h4 className="text-xs font-bold text-[var(--ink-primary)] skeuo-letterpress-light flex items-center gap-1.5">
            <SlidersHorizontal className="w-4 h-4 text-[var(--emerald-primary)]" />
            <span>Modelos de Documentos Cadastrados</span>
          </h4>
          <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
            Modelos oficiais padronizados pela Reitoria do IFPB para emissão de requerimentos, pareceres acadêmicos e declarações estudantis.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
            <div className="skeuo-well p-3 text-xs font-semibold text-[var(--ink-primary)]">
              Modelo 01: Requerimento de Justificativa de Faltas
            </div>
            <div className="skeuo-well p-3 text-xs font-semibold text-[var(--ink-primary)]">
              Modelo 02: Termo de Compromisso de Estágio Obrigatório/Não-Obrigatório
            </div>
            <div className="skeuo-well p-3 text-xs font-semibold text-[var(--ink-primary)]">
              Modelo 03: Aproveitamento de Estudos e Certificação de Conhecimento
            </div>
            <div className="skeuo-well p-3 text-xs font-semibold text-[var(--ink-primary)]">
              Modelo 04: Solicitação de Ajuste e Trancamento de Matrícula
            </div>
          </div>
        </div>
      )}

      {subTab === 'permissoes' && (
        <div className="skeuo-card-inset p-5 space-y-3">
          <h4 className="text-xs font-bold text-[var(--ink-primary)] skeuo-letterpress-light flex items-center gap-1.5">
            <KeyRound className="w-4 h-4 text-[var(--emerald-primary)]" />
            <span>Perfil de Acesso e Permissões do Usuário</span>
          </h4>
          <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
            Suas credenciais institucionais determinam os níveis de criação, assinatura e visualização de documentos eletrônicos no SUAP.
          </p>
          <div className="space-y-2 pt-1 text-xs">
            <div className="flex items-center justify-between p-2.5 skeuo-well">
              <span className="font-medium text-[var(--ink-primary)]">
                Criar Documentos Eletrônicos (Perfil Aluno/Discente)
              </span>
              <span className="skeuo-badge-semantic text-[10px] px-2.5 py-0.5">Habilitado</span>
            </div>
            <div className="flex items-center justify-between p-2.5 skeuo-well">
              <span className="font-medium text-[var(--ink-primary)]">
                Assinar Eletronicamente via ICP-Edu / GOV.BR
              </span>
              <span className="skeuo-badge-semantic text-[10px] px-2.5 py-0.5">Habilitado</span>
            </div>
            <div className="flex items-center justify-between p-2.5 skeuo-well">
              <span className="font-medium text-[var(--ink-primary)]">
                Acesso a Documentos Públicos e Ostensivos
              </span>
              <span className="skeuo-badge-semantic text-[10px] px-2.5 py-0.5">Habilitado</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
