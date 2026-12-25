'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Bell, CheckCircle2, Clock, FileText, GraduationCap } from 'lucide-react';

interface NotificationsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export function NotificationsDrawer({ isOpen, onClose }: NotificationsDrawerProps) {
  const [markedAllRead, setMarkedAllRead] = useState(false);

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
      chipClass: 'is-mint',
      unread: !markedAllRead,
    },
    {
      id: 2,
      title: 'Requerimento #REQ-2026-0042 Deferido',
      description: 'Sua justificativa de falta foi acolhida pela Coordenação de Apoio ao Estudante.',
      time: 'Ontem às 16:40',
      icon: CheckCircle2,
      chipClass: 'is-info',
      unread: !markedAllRead,
    },
    {
      id: 3,
      title: 'Edital de Monitoria 2026.1',
      description: 'Inscrições abertas para monitoria bolsista e voluntária em TSI.',
      time: 'Há 2 dias',
      icon: FileText,
      chipClass: 'is-amber',
      unread: !markedAllRead,
    },
    {
      id: 4,
      title: 'Renovação da Matrícula 2026.2',
      description: 'O período de ajuste e confirmação começará em 15 de Dezembro.',
      time: 'Há 5 dias',
      icon: Clock,
      chipClass: '',
      unread: false,
    },
  ];

  const unreadCount = notifications.filter((item) => item.unread).length;

  const handleMarkAllRead = () => {
    setMarkedAllRead(true);
    alert('Todas as notificações foram marcadas como lidas.');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 skeuo-backdrop z-50"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Mural de Avisos e Notificações"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 220 }}
            className="fixed top-0 right-0 bottom-0 w-full max-w-md skeuo-floating-panel is-drawer z-50 flex flex-col"
          >
            <div className="p-4 sm:p-5 skeuo-drawer-header flex items-center justify-between gap-3 shrink-0">
              <div className="flex items-center gap-3 min-w-0">
                <div className="skeuo-icon-chip is-lg is-mint">
                  <Bell className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-sm font-bold text-[var(--ink-primary)] skeuo-letterpress-light truncate">
                    Mural de Avisos & Notificações
                  </h3>
                  <p className="text-[11px] text-[var(--ink-secondary)] font-medium tabular-nums">
                    {unreadCount} {unreadCount === 1 ? 'não lida' : 'não lidas'}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Fechar notificações"
                title="Fechar"
                className="skeuo-icon-btn is-sm shrink-0"
              >
                <X className="w-4 h-4 text-[var(--ink-secondary)]" />
              </button>
            </div>

            <hr className="skeuo-divider-etched shrink-0" />

            <div className="flex-1 overflow-y-auto skeuo-canvas-linen p-4 space-y-3">
              {notifications.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.id}
                    className={
                      item.unread
                        ? 'skeuo-card-inset is-mint p-3.5'
                        : 'skeuo-well p-3.5'
                    }
                  >
                    <div className="flex items-start gap-3">
                      <div className={`skeuo-icon-chip ${item.chipClass}`.trim()}>
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="text-xs font-bold text-[var(--ink-primary)] skeuo-letterpress-light leading-snug">
                            {item.title}
                          </h4>
                          {item.unread && (
                            <span
                              className="skeuo-led-dot is-alert mt-1"
                              title="Não lida"
                              aria-label="Não lida"
                            />
                          )}
                        </div>
                        <p className="text-xs text-[var(--ink-secondary)] mt-1 leading-relaxed">
                          {item.description}
                        </p>
                        <span className="text-[10.5px] text-[var(--ink-muted)] mt-2 block font-medium tabular-nums">
                          {item.time}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <hr className="skeuo-divider-etched shrink-0" />

            <div className="p-4 skeuo-drawer-footer text-center shrink-0">
              <button
                type="button"
                onClick={handleMarkAllRead}
                disabled={unreadCount === 0}
                className={
                  unreadCount > 0
                    ? 'skeuo-btn-emerald is-sm w-full'
                    : 'skeuo-btn-chrome is-sm w-full'
                }
              >
                {unreadCount > 0 ? 'Marcar todas como lidas' : 'Todas as notificações lidas'}
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
