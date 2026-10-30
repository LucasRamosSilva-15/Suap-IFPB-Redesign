'use client';

import React from 'react';
import { motion } from 'motion/react';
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
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="w-full bg-[#004d26] text-white text-[11px] font-medium py-1 px-4 sm:px-6 z-40 relative shadow-2xs"
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="font-bold tracking-wide">BRASIL</span>
            <span className="text-emerald-200/60">•</span>
            <span>Ministério da Educação</span>
            <span className="text-emerald-200/60">•</span>
            <span className="hidden sm:inline">Rede Federal de Educação Profissional, Científica e Tecnológica</span>
          </div>
          <a
            href="https://www.gov.br"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline text-emerald-100 hidden md:inline transition-opacity"
          >
            Acessar GOV.BR
          </a>
        </div>
      </motion.div>

      {/* Header Institucional IFPB */}
      <motion.header
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, delay: 0.05 }}
        className="w-full border-b border-slate-200/90 bg-white/95 backdrop-blur-md sticky top-0 z-30 shadow-[0_2px_12px_-4px_rgba(0,0,0,0.03)]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <BrandLogo size="sm" />

          <div className="flex items-center gap-3 sm:gap-4">
            {/* Status do Sistema com Pulse Suave */}
            <div className="hidden md:flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200/80 text-xs font-bold text-[#006633] shadow-2xs">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#006633]" />
              </span>
              <span>Sistemas SUAP Online</span>
            </div>

            {/* Link Portal IFPB */}
            <motion.a
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              href="https://www.ifpb.edu.br"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs text-slate-700 hover:text-[#006633] font-semibold px-3 py-1.5 rounded-xl hover:bg-slate-50 border border-slate-200/90 shadow-2xs transition-colors"
            >
              <Globe className="w-3.5 h-3.5 text-slate-500" />
              <span>Portal IFPB</span>
              <ExternalLink className="w-3 h-3 text-slate-400" />
            </motion.a>

            {/* Ajuda */}
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#ajuda"
              onClick={(e) => {
                e.preventDefault();
                alert('Central de Suporte DTI/IFPB: suporte.ti@ifpb.edu.br');
              }}
              className="text-slate-500 hover:text-slate-900 p-2 rounded-xl hover:bg-slate-100 transition-colors cursor-pointer"
              title="Ajuda e Suporte"
            >
              <HelpCircle className="w-4 h-4" />
            </motion.a>
          </div>
        </div>
      </motion.header>

      {/* Seção Principal / Hero com Card de Login */}
      <main className="flex-1 flex flex-col items-center justify-center px-4 sm:px-6 py-12 sm:py-16">
        <div className="w-full max-w-4xl mx-auto flex flex-col items-center">
          {/* Logo e Título Hero Orquestrado */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center text-center mb-8"
          >
            <BrandLogo size="lg" className="mb-2" />
            <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-md font-normal leading-relaxed">
              Acesso unificado para estudantes, docentes e servidores do Instituto Federal da Paraíba.
            </p>
          </motion.div>

          {/* Card Central com Entrada Dinâmica e Sombra Multicamada */}
          <div className="w-full flex justify-center">
            <AuthCard />
          </div>

          {/* Âncora com Microinteração para Serviços Públicos */}
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.35, duration: 0.4 }}
            whileHover={{ y: 2 }}
            type="button"
            onClick={scrollToServices}
            className="mt-12 inline-flex flex-col items-center gap-1.5 text-xs text-slate-500 hover:text-[#006633] font-semibold transition-colors cursor-pointer group"
          >
            <span>Consultar serviços de acesso público</span>
            <motion.div
              animate={{ y: [0, 4, 0] }}
              transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
            >
              <ChevronDown className="w-4 h-4 text-slate-400 group-hover:text-[#006633] transition-colors" />
            </motion.div>
          </motion.button>
        </div>
      </main>

      {/* Seção Inferior: Serviços de Acesso Público */}
      <div className="border-t border-slate-200/90 bg-white/70 backdrop-blur-xs">
        <PublicServicesSection />
      </div>

      {/* Rodapé Institucional */}
      <footer className="border-t border-slate-200 bg-slate-100 py-8 px-4 sm:px-6 text-center text-xs text-slate-600">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-slate-600 font-medium">
            <ShieldCheck className="w-4 h-4 text-[#006633]" />
            <span>
              © 2026 SUAP IFPB • Instituto Federal de Educação, Ciência e Tecnologia da Paraíba
            </span>
          </div>

          <div className="flex items-center gap-4 text-slate-500 font-medium">
            <span className="hover:text-slate-900 cursor-pointer transition-colors">Termos de Uso</span>
            <span>•</span>
            <span className="hover:text-slate-900 cursor-pointer transition-colors">Segurança e Privacidade</span>
            <span>•</span>
            <span className="hover:text-slate-900 cursor-pointer transition-colors">Diretoria de TI (DTI)</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
