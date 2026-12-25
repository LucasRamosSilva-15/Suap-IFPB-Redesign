'use client';

import React, { useState, useEffect } from 'react';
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
  {
    id: 'avaliacao-estagio',
    title: 'Avaliação de Estágio Supervisionado',
    description: 'Ambiente de preenchimento para empresas conveniadas e supervisores de estágio.',
    category: 'Estágios',
    icon: Briefcase,
    tag: 'Empresas Concedentes',
    actionText: 'Acessar Avaliação',
  },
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

  useEffect(() => {
    if (!activeModal) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveModal(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeModal]);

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
    <section id="servicos-publicos" className="w-full max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-14">
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.35 }}
        className="flex flex-col items-center text-center mb-8"
      >
        <div className="skeuo-bevel-pill text-[var(--emerald-deep)] mb-3">
          <ShieldCheck className="w-3.5 h-3.5 text-[var(--emerald-primary)]" />
          <span>Serviços sem necessidade de login</span>
        </div>

        <h2 className="text-2xl sm:text-[26px] font-extrabold tracking-tight text-[var(--ink-primary)] skeuo-letterpress-light">
          Serviços de Acesso Público
        </h2>

        <p className="mt-1.5 text-[13.5px] text-[var(--ink-secondary)] skeuo-letterpress-light max-w-xl">
          Consulte documentos, autentique diplomas, acompanhe processos administrativos ou acesse a área de responsáveis sem precisar de login.
        </p>

        <div className="w-full max-w-2xl mt-6 flex flex-col sm:flex-row items-center gap-3">
          <div className="relative w-full sm:flex-1">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar serviço público (ex: Diploma, Processos, Estágio)..."
              className="skeuo-input is-pill peer pl-10 pr-4"
            />
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--ink-muted)] peer-focus:text-[var(--emerald-primary)] transition-colors pointer-events-none" />
          </div>

          <div className="flex items-center gap-2 flex-wrap sm:flex-nowrap justify-center">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                type="button"
                aria-pressed={selectedCategory === cat}
                className={`skeuo-filter-pill ${
                  selectedCategory === cat ? 'is-active' : ''
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </motion.div>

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
                initial={{ opacity: 0, scale: 0.94, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94, y: 10 }}
                whileHover={{ y: -2 }}
                transition={{ duration: 0.2, ease: 'easeOut' }}
                className="group skeuo-card p-5 flex flex-col justify-between gap-3"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="skeuo-icon-chip is-lg is-mint group-hover:scale-105 transition-transform duration-150">
                      <Icon className="w-[18px] h-[18px]" />
                    </div>
                    {service.tag && (
                      <span className="skeuo-bevel-pill text-[10.5px]">
                        {service.tag}
                      </span>
                    )}
                  </div>

                  <h3 className="text-[14.5px] font-bold text-[var(--ink-primary)] skeuo-letterpress-light group-hover:text-[var(--emerald-primary)] transition-colors">
                    {service.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-[var(--ink-secondary)] leading-relaxed font-normal">
                    {service.description}
                  </p>
                </div>

                <div className="space-y-3 pt-1">
                  <hr className="skeuo-divider-etched" />
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] text-[var(--ink-muted)] font-extrabold uppercase tracking-[0.07em]">
                      {service.category}
                    </span>
                    <button
                      type="button"
                      onClick={() => setActiveModal(service)}
                      className="skeuo-aux-btn px-1 py-0.5 inline-flex items-center gap-1.5 text-xs font-bold text-[var(--emerald-primary)] hover:underline cursor-pointer"
                    >
                      <span>{service.actionText}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>

      {filteredServices.length === 0 && (
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="skeuo-card text-center py-12 px-4"
        >
          <p className="text-sm text-[var(--ink-secondary)]">
            Nenhum serviço público encontrado para &quot;{searchQuery}&quot; na categoria &quot;{selectedCategory}&quot;.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('Todos');
            }}
            className="mt-3 skeuo-btn-chrome is-sm"
          >
            Limpar filtros e ver todos os serviços
          </button>
        </motion.div>
      )}

      <AnimatePresence>
        {activeModal && (
          <motion.div
            key="public-service-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setActiveModal(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 skeuo-backdrop backdrop-blur-xs"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="public-service-modal-title"
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto skeuo-floating-panel is-modal p-6 sm:p-7 text-left"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="skeuo-icon-chip is-lg is-mint">
                    <activeModal.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4
                      id="public-service-modal-title"
                      className="text-lg font-bold text-[var(--ink-primary)] skeuo-letterpress-light"
                    >
                      {activeModal.title}
                    </h4>
                    <span className="text-xs text-[var(--emerald-primary)] font-semibold">
                      Portal Público IFPB
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveModal(null)}
                  className="skeuo-icon-btn is-sm text-xs"
                  aria-label="Fechar modal"
                >
                  ✕
                </button>
              </div>

              <p className="text-xs text-[var(--ink-secondary)] leading-relaxed mb-4">
                {activeModal.description}
              </p>

              <div className="space-y-3 p-4 skeuo-well">
                {activeModal.id === 'diploma-digital' || activeModal.id === 'docs-gerais' ? (
                  <div>
                    <label className="block text-xs font-bold text-[var(--ink-primary)] skeuo-letterpress-light mb-1.5">
                      Código Verificador / Chave de Autenticidade
                    </label>
                    <input
                      type="text"
                      placeholder="Ex: 8A2F.9B11.C400.77DE"
                      className="skeuo-input font-mono text-xs"
                    />
                  </div>
                ) : activeModal.id.startsWith('resp') ? (
                  <div>
                    <label className="block text-xs font-bold text-[var(--ink-primary)] skeuo-letterpress-light mb-1.5">
                      CPF do Responsável ou Matrícula do Aluno
                    </label>
                    <input
                      type="text"
                      placeholder="000.000.000-00 ou 2026101404..."
                      className="skeuo-input text-xs"
                    />
                  </div>
                ) : (
                  <div>
                    <label className="block text-xs font-bold text-[var(--ink-primary)] skeuo-letterpress-light mb-1.5">
                      Número do Processo ou Palavra-chave
                    </label>
                    <input
                      type="text"
                      placeholder="Ex: 23000.012345/2026-00"
                      className="skeuo-input text-xs"
                    />
                  </div>
                )}

                <div className="flex items-center gap-2 text-[11px] text-[var(--ink-secondary)] font-medium">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[var(--emerald-primary)]" />
                  <span>Ambiente seguro mantido pela Diretoria de TI do IFPB</span>
                </div>
              </div>

              <div className="mt-6 flex justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setActiveModal(null)}
                  className="skeuo-btn-ghost text-xs"
                >
                  Cancelar
                </button>
                <button
                  type="button"
                  onClick={() => {
                    alert('Consulta simulada enviada com sucesso ao servidor público do SUAP IFPB!');
                    setActiveModal(null);
                  }}
                  className="skeuo-btn-emerald text-xs"
                >
                  Prosseguir Consulta
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
