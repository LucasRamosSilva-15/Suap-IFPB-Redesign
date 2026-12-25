'use client';

import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Bell, CheckCircle2, Clock, FileText, GraduationCap } from 'lucide-react';

interface NotificationsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export function NotificationsDrawer({ isOpen, onClose }: NotificationsDrawerProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);
  const notifications = [
    {
      id: 1,
      title: 'Nota da 2ª Avaliação Postada',
      description: 'Prof. Almir lançou as notas de Programação Web II no sistema.',
      time: 'Há 25 minutos',
      icon: GraduationCap,
      color: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      unread: true,
    },
    {
      id: 2,
      title: 'Requerimento #REQ-2026-0042 Deferido',
      description: 'Sua justificativa de falta foi acolhida pela Coordenação de Apoio ao Estudante.',
      time: 'Ontem às 16:40',
      icon: CheckCircle2,
      color: 'bg-blue-50 text-blue-700 border-blue-200',
      unread: true,
    },
    {
      id: 3,
      title: 'Edital de Monitoria 2026.1',
      description: 'Inscrições abertas para monitoria bolsista e voluntária em TSI.',
      time: 'Há 2 dias',
      icon: FileText,
      color: 'bg-amber-50 text-amber-700 border-amber-200',
      unread: true,
    },
    {
      id: 4,
      title: 'Renovação da Matrícula 2026.2',
      description: 'O período de ajuste e confirmação começará em 15 de Dezembro.',
      time: 'Há 5 dias',
      icon: Clock,
      color: 'bg-slate-50 text-slate-700 border-slate-200',
      unread: false,
    },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs z-50"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Mural de Avisos e Notificações"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 220 }}
            className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-white shadow-2xl z-50 flex flex-col border-l border-slate-200"
          >
            <div className="p-4 sm:p-5 border-b border-slate-200 flex items-center justify-between bg-slate-50/70">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-emerald-100/80 text-[#006633] flex items-center justify-center">
                  <Bell className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-800">Mural de Avisos & Notificações</h3>
                  <p className="text-[11px] text-slate-500">3 não lidas</p>
                </div>
              </div>

              <button
                onClick={onClose}
                className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 rounded-lg transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-3 divide-y divide-slate-100">
              {notifications.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.id}
                    className={`pt-3 first:pt-0 p-3 rounded-xl transition-colors ${
                      item.unread ? 'bg-emerald-50/40 border border-emerald-100' : 'hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className={`p-2 rounded-lg border shrink-0 ${item.color}`}>
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <h4 className="text-xs font-bold text-slate-900 leading-snug">
                            {item.title}
                          </h4>
                          {item.unread && (
                            <span className="w-2 h-2 rounded-full bg-[#de3831] shrink-0" />
                          )}
                        </div>
                        <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                          {item.description}
                        </p>
                        <span className="text-[10px] text-slate-400 mt-2 block font-medium">
                          {item.time}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="p-4 border-t border-slate-200 bg-slate-50 text-center">
              <button
                onClick={() => alert('Todas as notificações foram marcadas como lidas.')}
                className="text-xs font-semibold text-[#006633] hover:underline cursor-pointer"
              >
                Marcar todas como lidas
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

