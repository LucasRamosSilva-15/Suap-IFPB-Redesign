'use client';

import React from 'react';
import { BrandLogo } from '../presentation/components/ui/BrandLogo';
import { AuthCard } from '../presentation/components/auth/AuthCard';
import { PublicServicesSection } from '../presentation/components/auth/PublicServicesSection';
import {
  ChevronDown,
  ShieldCheck,
  HelpCircle,
  Globe,
  ExternalLink,
} from 'lucide-react';

export default function Home() {
  const scrollToServices = () => {
    const el = document.getElementById('servicos-publicos');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen bg-[#f8fafc] text-slate-900 flex flex-col selection:bg-[#006633] selection:text-white">
      {/* Barra Governamental / Institucional no Topo */}
      <div className="w-full bg-[#004d26] text-white text-[11px] font-medium py-1 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="font-bold">BRASIL</span>
            <span className="text-emerald-200/60">•</span>
            <span>Ministério da Educação</span>
            <span className="text-emerald-200/60">•</span>
            <span className="hidden sm:inline">Rede Federal de Educação Profissional, Científica e Tecnológica</span>
          </div>
          <a
            href="https://www.gov.br"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline text-emerald-100 hidden md:inline"
          >
            Acessar GOV.BR
          </a>
        </div>
      </div>

      {/* Header Institucional IFPB */}
      <header className="w-full border-b border-slate-200 bg-white sticky top-0 z-30 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <BrandLogo size="sm" />

          <div className="flex items-center gap-3 sm:gap-4">
            {/* Status do Sistema */}
            <div className="hidden md:flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-xs font-semibold text-[#006633]">
              <span className="w-2 h-2 rounded-full bg-[#006633]" />
              <span>Sistemas SUAP Online</span>
            </div>

            {/* Link Portal IFPB */}
            <a
              href="https://www.ifpb.edu.br"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs text-slate-700 hover:text-[#006633] font-medium px-3 py-1.5 rounded-lg hover:bg-slate-50 border border-slate-200 transition-colors"
            >
              <Globe className="w-3.5 h-3.5 text-slate-500" />
              <span>Portal IFPB</span>
              <ExternalLink className="w-3 h-3 text-slate-400" />
            </a>

            {/* Ajuda */}
            <a
              href="#ajuda"
              onClick={(e) => {
                e.preventDefault();
                alert('Central de Suporte DTI/IFPB: suporte.ti@ifpb.edu.br');
              }}
              className="text-slate-500 hover:text-slate-900 p-2 rounded-lg hover:bg-slate-100 transition-colors"
              title="Ajuda e Suporte"
            >
              <HelpCircle className="w-4 h-4" />
            </a>
          </div>
        </div>
      </header>

      {/* Seção Principal / Hero com Card de Login */}
      <main className="flex-1 flex flex-col items-center justify-center px-4 sm:px-6 py-12 sm:py-16">
        <div className="w-full max-w-4xl mx-auto flex flex-col items-center">
          {/* Logo e Título Hero */}
          <div className="flex flex-col items-center text-center mb-8">
            <BrandLogo size="lg" className="mb-2" />
            <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-md">
              Acesso unificado para estudantes, docentes e servidores do Instituto Federal da Paraíba.
            </p>
          </div>

          {/* Card Central de Login e Registro */}
          <AuthCard />

          {/* Âncora para Serviços Públicos */}
          <button
            type="button"
            onClick={scrollToServices}
            className="mt-10 inline-flex flex-col items-center gap-1 text-xs text-slate-500 hover:text-[#006633] font-semibold transition-colors cursor-pointer group"
          >
            <span>Consultar serviços de acesso público</span>
            <ChevronDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
          </button>
        </div>
      </main>

      {/* Seção Inferior: Serviços de Acesso Público */}
      <div className="border-t border-slate-200 bg-white">
        <PublicServicesSection />
      </div>

      {/* Rodapé Institucional */}
      <footer className="border-t border-slate-200 bg-slate-100 py-8 px-4 sm:px-6 text-center text-xs text-slate-600">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-slate-600">
            <ShieldCheck className="w-4 h-4 text-[#006633]" />
            <span>
              © 2026 SUAP IFPB • Instituto Federal de Educação, Ciência e Tecnologia da Paraíba
            </span>
          </div>

          <div className="flex items-center gap-4 text-slate-600">
            <span className="hover:text-slate-900 cursor-pointer">Termos de Uso</span>
            <span>•</span>
            <span className="hover:text-slate-900 cursor-pointer">Segurança e Privacidade</span>
            <span>•</span>
            <span className="hover:text-slate-900 cursor-pointer">Diretoria de TI (DTI)</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
