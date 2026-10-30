'use client';

import React, { useState } from 'react';
import {
  FileText,
  Search,
  Users,
  Award,
  Briefcase,
  Plane,
  ExternalLink,
  ShieldCheck,
  CheckCircle2,
  FileSearch,
  BookOpen,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ServiceItem {
  id: string;
  title: string;
  description: string;
  category: 'Acesso' | 'Consultas' | 'Estágios' | 'Diárias';
  icon: React.ComponentType<{ className?: string }>;
  tag?: string;
  actionText: string;
}

const PUBLIC_SERVICES: ServiceItem[] = [
  // Acesso
  {
    id: 'resp-conta',
    title: 'Criar Conta do Responsável',
    description: 'Cadastre-se para acompanhar o rendimento acadêmico, faltas e avisos do estudante.',
    category: 'Acesso',
    icon: Users,
    tag: 'Pais & Responsáveis',
    actionText: 'Cadastrar Responsável',
  },
  {
    id: 'resp-sem-conta',
    title: 'Acesso Rápido do Responsável',
    description: 'Consulta pública ao boletim e frequência sem necessidade de senha.',
    category: 'Acesso',
    icon: ShieldCheck,
    tag: 'Consulta Direta',
    actionText: 'Consultar por CPF',
  },

  // Consultas
  {
    id: 'diploma-digital',
    title: 'Validação de Diploma Digital',
    description: 'Verificação da validade jurídica e assinatura digital em conformidade com as normas do MEC.',
    category: 'Consultas',
    icon: Award,
    tag: 'Padrão MEC',
    actionText: 'Validar Diploma',
  },
  {
    id: 'docs-gerais',
    title: 'Autenticação de Documentos',
    description: 'Verifique a autenticidade de atestados de matrícula, históricos e declarações emitidas pelo SUAP.',
    category: 'Consultas',
    icon: FileText,
    tag: 'Código Verificador',
    actionText: 'Autenticar Documento',
  },
  {
    id: 'processos-eletronicos',
    title: 'Processos Eletrônicos & Físicos',
    description: 'Acompanhe a tramitação e despachos de processos públicos e administrativos.',
    category: 'Consultas',
    icon: FileSearch,
    actionText: 'Consultar Processo',
  },
  {
    id: 'curriculo-digital',
    title: 'Estruturas Curriculares dos Cursos',
    description: 'Acesse o catálogo de cursos, matrizes curriculares e ementas de todos os campi.',
    category: 'Consultas',
    icon: BookOpen,
    actionText: 'Ver Cursos',
  },

  // Estágios
  {
    id: 'avaliacao-estagio',
    title: 'Avaliação de Estágio Supervisionado',
    description: 'Ambiente de preenchimento para empresas conveniadas e supervisores de estágio.',
    category: 'Estágios',
    icon: Briefcase,
    tag: 'Empresas Concedentes',
    actionText: 'Acessar Avaliação',
  },

  // Diárias
  {
    id: 'diarias-relatorio',
    title: 'Diárias, Passagens & Prestação de Contas',
    description: 'Portal de transparência para consulta pública de despesas com viagens institucionais.',
    category: 'Diárias',
    icon: Plane,
    tag: 'Transparência',
    actionText: 'Acessar Relatórios',
  },
];

export function PublicServicesSection() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('Todos');
  const [activeModal, setActiveModal] = useState<ServiceItem | null>(null);

  const categories = ['Todos', 'Acesso', 'Consultas', 'Estágios', 'Diárias'];

  const filteredServices = PUBLIC_SERVICES.filter((service) => {
    const matchesSearch =
      service.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      service.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCat =
      selectedCategory === 'Todos' || service.category === selectedCategory;
    return matchesSearch && matchesCat;
  });

  return (
    <section id="servicos-publicos" className="w-full max-w-6xl mx-auto px-4 sm:px-6 py-14">
      {/* Cabeçalho da seção */}
      <div className="flex flex-col items-center text-center mb-10">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-slate-700 text-xs font-semibold mb-3">
          <ShieldCheck className="w-3.5 h-3.5 text-[#006633]" />
          <span>Serviços sem necessidade de login</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
          Serviços de Acesso Público
        </h2>
        <p className="mt-2 text-sm text-slate-600 max-w-xl">
          Consulte documentos, autentique diplomas, acompanhe processos administrativos ou acesse a área de responsáveis sem precisar de login.
        </p>

        {/* Busca e Filtros */}
        <div className="w-full max-w-xl mt-6 flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar serviço público (ex: Diploma, Estágio, Processos)..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-slate-300 text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-[#006633] focus:border-[#006633] transition-all shadow-sm"
            />
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 justify-center">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                type="button"
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors whitespace-nowrap ${
                  selectedCategory === cat
                    ? 'bg-[#006633] text-white shadow-sm'
                    : 'bg-white border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Grid de Serviços */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
        {filteredServices.map((service) => {
          const Icon = service.icon;
          return (
            <div
              key={service.id}
              className="group relative flex flex-col justify-between p-5 rounded-2xl bg-white hover:bg-slate-50 border border-slate-200 hover:border-slate-300 transition-all duration-200 shadow-sm hover:shadow"
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="p-2.5 rounded-xl bg-emerald-50 text-[#006633] border border-emerald-100">
                    <Icon className="w-5 h-5" />
                  </div>
                  {service.tag && (
                    <span className="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-slate-100 border border-slate-200 text-slate-700">
                      {service.tag}
                    </span>
                  )}
                </div>

                <h3 className="text-base font-bold text-slate-900 group-hover:text-[#006633] transition-colors">
                  {service.title}
                </h3>
                <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                  {service.description}
                </p>
              </div>

              <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between">
                <span className="text-[11px] text-slate-500 font-semibold uppercase tracking-wider">
                  {service.category}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveModal(service)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#006633] hover:text-[#004d26] transition-colors cursor-pointer"
                >
                  <span>{service.actionText}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {filteredServices.length === 0 && (
        <div className="text-center py-10 rounded-2xl bg-white border border-slate-200">
          <p className="text-sm text-slate-500">
            Nenhum serviço público encontrado para &quot;{searchQuery}&quot;.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('Todos');
            }}
            className="mt-2 text-xs font-semibold text-[#006633] hover:underline cursor-pointer"
          >
            Limpar filtros
          </button>
        </div>
      )}

      {/* Modal Interativo de Consulta */}
      <AnimatePresence>
        {activeModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.98, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98, y: 8 }}
              className="relative w-full max-w-lg rounded-2xl bg-white border border-slate-200 p-6 shadow-2xl text-left"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-100 text-[#006633]">
                    <activeModal.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-slate-900">
                      {activeModal.title}
                    </h4>
                    <span className="text-xs text-slate-500 font-medium">
                      Portal Público IFPB
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveModal(null)}
                  className="text-slate-400 hover:text-slate-700 text-sm p-1 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
                >
                  ✕
                </button>
              </div>

              <p className="text-xs text-slate-600 leading-relaxed mb-4">
                {activeModal.description}
              </p>

              <div className="space-y-3 p-4 rounded-xl bg-slate-50 border border-slate-200">
                {activeModal.id === 'diploma-digital' || activeModal.id === 'docs-gerais' ? (
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Código Verificador / Chave de Autenticidade
                    </label>
                    <input
                      type="text"
                      placeholder="Ex: 8A2F.9B11.C400.77DE"
                      className="w-full px-3 py-2 rounded-lg bg-white border border-slate-300 text-slate-900 text-xs font-mono focus:ring-2 focus:ring-[#006633] focus:outline-none"
                    />
                  </div>
                ) : activeModal.id.startsWith('resp') ? (
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      CPF do Responsável ou Matrícula do Aluno
                    </label>
                    <input
                      type="text"
                      placeholder="000.000.000-00 ou 2026101404..."
                      className="w-full px-3 py-2 rounded-lg bg-white border border-slate-300 text-slate-900 text-xs focus:ring-2 focus:ring-[#006633] focus:outline-none"
                    />
                  </div>
                ) : (
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Número do Processo ou Palavra-chave
                    </label>
                    <input
                      type="text"
                      placeholder="Ex: 23000.012345/2026-00"
                      className="w-full px-3 py-2 rounded-lg bg-white border border-slate-300 text-slate-900 text-xs focus:ring-2 focus:ring-[#006633] focus:outline-none"
                    />
                  </div>
                )}

                <div className="flex items-center gap-2 text-[11px] text-slate-500">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#006633]" />
                  <span>Ambiente seguro mantido pela Diretoria de TI do IFPB</span>
                </div>
              </div>

              <div className="mt-5 flex justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setActiveModal(null)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="button"
                  onClick={() => {
                    alert('Consulta simulada enviada com sucesso ao servidor público do SUAP IFPB!');
                    setActiveModal(null);
                  }}
                  className="px-4 py-2 rounded-xl text-xs font-semibold bg-[#006633] hover:bg-[#004d26] text-white shadow-sm transition-all cursor-pointer"
                >
                  Prosseguir Consulta
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
