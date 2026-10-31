'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Search,
  X,
  FileText,
  Calendar,
  GraduationCap,
  ExternalLink,
  BookOpen,
  ArrowRight,
  ShieldCheck,
  Building,
  User,
} from 'lucide-react';

interface CommandPaletteModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenBoletim: () => void;
  onOpenDeclaracao: () => void;
  onOpenRequerimento: (type?: string) => void;
}

export function CommandPaletteModal({
  isOpen,
  onClose,
  onOpenBoletim,
  onOpenDeclaracao,
  onOpenRequerimento,
}: CommandPaletteModalProps) {
  const [query, setQuery] = useState('');

  // Listener para Ctrl+K ou Cmd+K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        // Toggle
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const items = [
    {
      id: 'perfil',
      title: 'Meus Dados • Perfil Completo do Aluno',
      category: 'Aluno',
      icon: User,
      action: () => {
        onClose();
        window.location.href = '/dashboard/perfil';
      },
    },
    {
      id: 'boletim',
      title: 'Boletim Escolar 2026.1',
      category: 'Documentos',
      icon: GraduationCap,
      action: () => {
        onClose();
        onOpenBoletim();
      },
    },
    {
      id: 'declaracao',
      title: 'Declaração de Matrícula Digital',
      category: 'Documentos',
      icon: ShieldCheck,
      action: () => {
        onClose();
        onOpenDeclaracao();
      },
    },
    {
      id: 'falta',
      title: 'Protocolar Justificativa de Falta',
      category: 'Requerimentos',
      icon: FileText,
      action: () => {
        onClose();
        onOpenRequerimento('Justificativa de Falta');
      },
    },
    {
      id: 'aproveitamento',
      title: 'Solicitar Aproveitamento de Estudos',
      category: 'Requerimentos',
      icon: FileText,
      action: () => {
        onClose();
        onOpenRequerimento('Aproveitamento de Estudos');
      },
    },
    {
      id: 'classroom',
      title: 'Google Sala de Aula (Classroom)',
      category: 'Ambientes Virtuais',
      icon: ExternalLink,
      action: () => {
        window.open('https://classroom.google.com', '_blank');
        onClose();
      },
    },
    {
      id: 'moodle',
      title: 'Moodle Cursos Presenciais IFPB',
      category: 'Ambientes Virtuais',
      icon: ExternalLink,
      action: () => {
        window.open('https://ead.ifpb.edu.br', '_blank');
        onClose();
      },
    },
    {
      id: 'horarios',
      title: 'Locais e Horários de Aula',
      category: 'Ensino',
      icon: Calendar,
      action: () => {
        alert('Visualizando grade horária do 4º período.');
        onClose();
      },
    },
    {
      id: 'rdm',
      title: 'Relação de Disciplinas Matriculadas (RDM)',
      category: 'Documentos',
      icon: BookOpen,
      action: () => {
        onClose();
        onOpenDeclaracao();
      },
    },
  ];

  const filtered = items.filter(
    (item) =>
      item.title.toLowerCase().includes(query.toLowerCase()) ||
      item.category.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 sm:px-6">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs transition-opacity"
          />

          {/* Dialog Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -10 }}
            className="relative w-full max-w-xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden z-10"
          >
            {/* Search Input */}
            <div className="p-4 border-b border-slate-200 flex items-center gap-3 bg-slate-50">
              <Search className="w-5 h-5 text-slate-400" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Digite o que deseja acessar ou consultar no SUAP..."
                className="w-full text-sm bg-transparent border-none outline-hidden text-slate-800 placeholder-slate-400 font-medium"
              />
              <button
                onClick={onClose}
                className="p-1 rounded-md text-slate-400 hover:text-slate-600 hover:bg-slate-200 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Results */}
            <div className="max-h-80 overflow-y-auto p-2 space-y-1">
              {filtered.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={item.action}
                    className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-emerald-50/70 text-left transition-colors group cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-slate-100 group-hover:bg-[#006633] text-slate-600 group-hover:text-white transition-colors">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-slate-900 group-hover:text-[#006633]">
                          {item.title}
                        </h4>
                        <span className="text-[10px] text-slate-400 font-medium">
                          {item.category}
                        </span>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-[#006633] transition-colors" />
                  </button>
                );
              })}

              {filtered.length === 0 && (
                <div className="p-6 text-center text-xs text-slate-500">
                  Nenhum serviço ou documento correspondente encontrado.
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="p-2.5 border-t border-slate-100 bg-slate-50/60 px-4 text-[11px] text-slate-400 flex items-center justify-between">
              <span>Navegue usando o mouse ou teclado</span>
              <kbd className="px-1.5 py-0.5 bg-white border border-slate-200 rounded text-[10px]">ESC para fechar</kbd>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

