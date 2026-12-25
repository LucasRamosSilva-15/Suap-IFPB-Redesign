'use client';

import React from 'react';
import Image from 'next/image';
import { motion, MotionConfig } from 'motion/react';
import { AuthCard, PublicServicesSection } from '@/presentation/components/pages/auth';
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
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen skeuo-canvas-linen skeuo-spotlight-linen flex flex-col selection:bg-[var(--emerald-primary)] selection:text-white">
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="w-full skeuo-gov-bar text-[11px] font-medium py-1.5 px-4 sm:px-6 z-40 relative"
        >
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
            <div className="flex items-center gap-2 skeuo-letterpress-dark">
              <span className="font-extrabold tracking-wider text-white">BRASIL</span>
              <span className="opacity-50">•</span>
              <span>Ministério da Educação</span>
              <span className="opacity-50 hidden sm:inline">•</span>
              <span className="hidden sm:inline">
                Rede Federal de Educação Profissional, Científica e Tecnológica
              </span>
            </div>
            <a
              href="https://www.gov.br"
              target="_blank"
              rel="noopener noreferrer"
              className="skeuo-gov-pill hidden md:inline-flex"
            >
              Acessar GOV.BR
            </a>
          </div>
        </motion.div>

        <motion.header
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.05 }}
          className="w-full skeuo-topbar sticky top-0 z-30"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
            <div className="flex items-center shrink-0">
              <Image
                src="/IFPB_SUAP_Navbar_Compact.svg"
                alt="SUAP IFPB"
                width={452}
                height={146}
                priority
                className="h-10 w-auto select-none"
              />
            </div>

            <div className="flex items-center gap-2.5 sm:gap-3">
              <div className="hidden md:inline-flex skeuo-badge-led">
                <span>Sistemas SUAP Online</span>
              </div>

              <a
                href="https://www.ifpb.edu.br"
                target="_blank"
                rel="noopener noreferrer"
                className="skeuo-btn-chrome is-sm"
              >
                <Globe className="w-3.5 h-3.5 text-[var(--ink-secondary)]" />
                <span>Portal IFPB</span>
                <ExternalLink className="w-3 h-3 text-[var(--ink-muted)]" />
              </a>

              <a
                href="#ajuda"
                onClick={(e) => {
                  e.preventDefault();
                  alert('Central de Suporte DTI/IFPB: suporte.ti@ifpb.edu.br');
                }}
                className="skeuo-icon-btn is-sm"
                title="Ajuda e Suporte"
                aria-label="Ajuda e Suporte"
              >
                <HelpCircle className="w-4 h-4 text-[var(--ink-secondary)]" />
              </a>
            </div>
          </div>
        </motion.header>

        <main className="flex-1 flex flex-col items-center justify-center px-4 sm:px-6 py-10 sm:py-14">
          <div className="w-full max-w-4xl mx-auto flex flex-col items-center">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col items-center text-center mb-7"
            >
              <Image
                src="/IFPB_SUAP_Navbar_Header.svg"
                alt="SUAP IFPB - Sistema Unificado de Administração Pública"
                width={680}
                height={152}
                priority
                className="h-[74px] sm:h-[90px] w-auto mb-3 select-none"
              />
              <p className="text-sm sm:text-base text-[var(--ink-secondary)] skeuo-letterpress-light max-w-md font-normal leading-relaxed">
                Acesso unificado para estudantes, docentes e servidores do Instituto Federal da Paraíba.
              </p>
            </motion.div>

            <div className="w-full flex justify-center">
              <AuthCard />
            </div>

            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.35, duration: 0.4 }}
              whileHover={{ y: 2 }}
              type="button"
              onClick={scrollToServices}
              className="mt-10 skeuo-aux-btn px-2.5 py-1 inline-flex flex-col items-center gap-1.5 text-xs text-[var(--ink-muted)] hover:text-[var(--emerald-primary)] font-semibold skeuo-letterpress-light transition-colors cursor-pointer group"
            >
              <span>Consultar serviços de acesso público</span>
              <motion.div
                animate={{ y: [0, 4, 0] }}
                transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
              >
                <ChevronDown className="w-4 h-4 text-[var(--ink-muted)] group-hover:text-[var(--emerald-primary)] transition-colors" />
              </motion.div>
            </motion.button>
          </div>
        </main>

        <div className="w-full">
          <hr className="skeuo-divider-etched" />
          <PublicServicesSection />
        </div>

        <footer className="skeuo-footer mt-auto py-6 px-4 sm:px-6 text-xs">
          <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 font-medium skeuo-letterpress-dark">
              <ShieldCheck className="w-4 h-4 text-[var(--emerald-led)] shrink-0" />
              <span>
                © 2026 SUAP IFPB • Instituto Federal de Educação, Ciência e Tecnologia da Paraíba
              </span>
            </div>

            <div className="flex items-center gap-4 text-[var(--skeuo-footer-ink-muted)] font-medium skeuo-letterpress-dark">
              <span className="hover:text-white cursor-pointer transition-colors">
                Termos de Uso
              </span>
              <span>•</span>
              <span className="hover:text-white cursor-pointer transition-colors">
                Segurança e Privacidade
              </span>
              <span>•</span>
              <span className="hover:text-white cursor-pointer transition-colors">
                Diretoria de TI (DTI)
              </span>
            </div>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}
