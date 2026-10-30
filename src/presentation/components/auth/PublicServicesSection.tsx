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
    const query = searchQuery.trim().toLowerCase();
    const matchesSearch =
      query === '' ||
      service.title.toLowerCase().includes(query) ||
      service.description.toLowerCase().includes(query) ||
      service.category.toLowerCase().includes(query) ||
      (service.tag && service.tag.toLowerCase().includes(query));

    const matchesCat =
      selectedCategory === 'Todos' || service.category === selectedCategory;

    return matchesSearch && matchesCat;
  });

  return (
    <section id="servicos-publicos" className="w-full max-w-6xl mx-auto px-4 sm:px-6 py-14">
      {/* Cabeçalho da seção */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.35 }}
        className="flex flex-col items-center text-center mb-8"
      >
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 border border-slate-200/90 text-slate-700 text-xs font-bold mb-3 shadow-2xs">
          <ShieldCheck className="w-3.5 h-3.5 text-[#006633]" />
          <span>Serviços sem necessidade de login</span>
        </div>

        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          Serviços de Acesso Público
        </h2>

        <p className="mt-2 text-sm text-slate-600 max-w-xl">
          Consulte documentos, autentique diplomas, acompanhe processos administrativos ou acesse a área de responsáveis sem precisar de login.
        </p>

        {/* Busca e Filtros com Barra Sem Scrollbar Cinza */}
        <div className="w-full max-w-xl mt-6 flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1 group">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-[#006633] transition-colors" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar serviço público (ex: Diploma, Processos, Estágio)..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-slate-300 text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:ring-3 focus:ring-[#006633]/15 focus:border-[#006633] transition-all shadow-xs"
            />
          </div>

          {/* Botões de Categoria sem a barra cinza de scroll horizontal */}
          <div className="flex items-center gap-1.5 flex-wrap sm:flex-nowrap justify-center [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
            {categories.map((cat) => (
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                type="button"
                className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-colors whitespace-nowrap select-none ${
                  selectedCategory === cat
                    ? 'bg-[#006633] text-white shadow-xs'
                    : 'bg-white border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-50 shadow-2xs'
                }`}
              >
                {cat}
              </motion.button>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Grid com Animação Fluida de Filtro (AnimatePresence popLayout) */}
      <motion.div
        layout
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5"
      >
        <AnimatePresence mode="popLayout">
          {filteredServices.map((service) => {
            const Icon = service.icon;
            return (
              <motion.div
                layout
                key={service.id}
                initial={{ opacity: 0, scale: 0.92, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.92, y: 12 }}
                transition={{ duration: 0.22, ease: 'easeOut' }}
                whileHover={{
                  y: -4,
                  boxShadow:
                    '0 16px 36px -6px rgba(0,102,51,0.12), 0 6px 18px -2px rgba(15,23,42,0.05)',
                  transition: { duration: 0.18, ease: 'easeOut' },
                }}
                className="group relative flex flex-col justify-between p-5 rounded-2xl bg-white border border-slate-200/90 shadow-[0_4px_16px_-4px_rgba(0,0,0,0.06),0_1px_3px_0_rgba(0,0,0,0.02)] transition-colors duration-200"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="p-2.5 rounded-xl bg-emerald-50 text-[#006633] border border-emerald-100/90 shadow-2xs group-hover:scale-108 group-hover:bg-emerald-100/80 transition-all duration-200">
                      <Icon className="w-5 h-5" />
                    </div>
                    {service.tag && (
                      <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-slate-100 border border-slate-200 text-slate-700">
                        {service.tag}
                      </span>
                    )}
                  </div>

                  <h3 className="text-base font-extrabold text-slate-900 group-hover:text-[#006633] transition-colors">
                    {service.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-slate-600 leading-relaxed font-normal">
                    {service.description}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-[11px] text-slate-400 font-bold uppercase tracking-wider">
                    {service.category}
                  </span>
                  <button
                    type="button"
                    onClick={() => setActiveModal(service)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#006633] hover:text-[#004d26] transition-colors cursor-pointer group-hover:translate-x-0.5"
                  >
                    <span>{service.actionText}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>

      {/* Fallback de Busca Vazia */}
      {filteredServices.length === 0 && (
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center py-12 rounded-2xl bg-white border border-slate-200 shadow-xs"
        >
          <p className="text-sm text-slate-500">
            Nenhum serviço público encontrado para &quot;{searchQuery}&quot; na categoria &quot;{selectedCategory}&quot;.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('Todos');
            }}
            className="mt-2 text-xs font-bold text-[#006633] hover:underline cursor-pointer"
          >
            Limpar filtros e ver todos os serviços
          </button>
        </motion.div>
      )}

      {/* Modal Interativo com Animação Spring e Backdrop Blur */}
      <AnimatePresence>
        {activeModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="relative w-full max-w-lg rounded-3xl bg-white border border-slate-200 p-6 sm:p-7 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.25)] text-left"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-2xl bg-emerald-50 border border-emerald-100 text-[#006633] shadow-xs">
                    <activeModal.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-slate-900">
                      {activeModal.title}
                    </h4>
                    <span className="text-xs text-[#006633] font-semibold">
                      Portal Público IFPB
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveModal(null)}
                  className="text-slate-400 hover:text-slate-700 text-sm p-1.5 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
                >
                  ✕
                </button>
              </div>

              <p className="text-xs text-slate-600 leading-relaxed mb-4">
                {activeModal.description}
              </p>

              <div className="space-y-3 p-4 rounded-2xl bg-slate-50/90 border border-slate-200/90 shadow-2xs">
                {activeModal.id === 'diploma-digital' || activeModal.id === 'docs-gerais' ? (
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Código Verificador / Chave de Autenticidade
                    </label>
                    <input
                      type="text"
                      placeholder="Ex: 8A2F.9B11.C400.77DE"
                      className="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 text-slate-900 text-xs font-mono focus:ring-2 focus:ring-[#006633] focus:outline-none shadow-2xs"
                    />
                  </div>
                ) : activeModal.id.startsWith('resp') ? (
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      CPF do Responsável ou Matrícula do Aluno
                    </label>
                    <input
                      type="text"
                      placeholder="000.000.000-00 ou 2026101404..."
                      className="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 text-slate-900 text-xs focus:ring-2 focus:ring-[#006633] focus:outline-none shadow-2xs"
                    />
                  </div>
                ) : (
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Número do Processo ou Palavra-chave
                    </label>
                    <input
                      type="text"
                      placeholder="Ex: 23000.012345/2026-00"
                      className="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 text-slate-900 text-xs focus:ring-2 focus:ring-[#006633] focus:outline-none shadow-2xs"
                    />
                  </div>
                )}

                <div className="flex items-center gap-2 text-[11px] text-slate-500 font-medium">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#006633]" />
                  <span>Ambiente seguro mantido pela Diretoria de TI do IFPB</span>
                </div>
              </div>

              <div className="mt-6 flex justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setActiveModal(null)}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
                >
                  Cancelar
                </button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="button"
                  onClick={() => {
                    alert('Consulta simulada enviada com sucesso ao servidor público do SUAP IFPB!');
                    setActiveModal(null);
                  }}
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-[#006633] hover:bg-[#004d26] text-white shadow-[0_6px_16px_-3px_rgba(0,102,51,0.35)] transition-all cursor-pointer"
                >
                  Prosseguir Consulta
                </motion.button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
