'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Save, CheckCircle2, User, Phone, Mail, AlertCircle, Loader2 } from 'lucide-react';

interface EditProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSaved?: () => void;
}

export function EditProfileModal({ isOpen, onClose, onSaved }: EditProfileModalProps) {
  const [emailPessoal, setEmailPessoal] = useState('lucasramos.dev@gmail.com');
  const [celular, setCelular] = useState('(83) 98765-4321');
  const [telefone, setTelefone] = useState('(83) 3321-9870');
  const [tipoSanguineo, setTipoSanguineo] = useState('O+');
  const [contatoEmergencia, setContatoEmergencia] = useState('(83) 99821-4455');
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      setSuccess(true);
      if (onSaved) onSaved();

      setTimeout(() => {
        setSuccess(false);
        onClose();
      }, 1500);
    }, 700);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 skeuo-backdrop"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Atualizar Dados Pessoais"
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ type: 'spring', damping: 25, stiffness: 260 }}
            className="relative w-full max-w-lg skeuo-floating-panel is-modal overflow-hidden z-10 flex flex-col max-h-[90vh] overflow-y-auto"
          >
            <div className="p-5 skeuo-drawer-header flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="skeuo-icon-chip is-lg is-mint">
                  <User className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-[var(--ink-primary)] skeuo-letterpress-light">
                    Atualizar Dados Pessoais
                  </h3>
                  <p className="text-xs text-[var(--ink-secondary)]">
                    Edição de canais de contato e preferências cadastrais
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Fechar"
                className="skeuo-icon-btn is-sm shrink-0"
              >
                <X className="w-4 h-4 text-[var(--ink-secondary)]" />
              </button>
            </div>

            <hr className="skeuo-divider-etched" />

            {success ? (
              <div className="p-8 text-center space-y-3">
                <div className="skeuo-icon-chip is-lg is-emerald mx-auto animate-in zoom-in-75 motion-reduce:animate-none">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <h4 className="text-base font-bold text-[var(--ink-primary)] skeuo-letterpress-light">
                  Dados Atualizados no SUAP!
                </h4>
                <p className="text-xs text-[var(--ink-secondary)] max-w-xs mx-auto">
                  Suas alterações foram registradas com sucesso no sistema acadêmico do IFPB.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="p-6 space-y-4">
                <div>
                  <label className="block text-[11px] font-bold text-[var(--ink-secondary)] uppercase tracking-[0.06em] mb-1.5">
                    E-mail Pessoal de Notificações
                  </label>
                  <div className="relative">
                    <input
                      type="email"
                      required
                      value={emailPessoal}
                      onChange={(e) => setEmailPessoal(e.target.value)}
                      className="skeuo-input peer pl-9 pr-3"
                    />
                    <Mail className="w-4 h-4 text-[var(--ink-muted)] peer-focus:text-[var(--emerald-primary)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none transition-colors motion-reduce:transition-none" />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-[var(--ink-secondary)] uppercase tracking-[0.06em] mb-1.5">
                      Celular / WhatsApp
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        required
                        value={celular}
                        onChange={(e) => setCelular(e.target.value)}
                        className="skeuo-input peer pl-9 pr-3 tabular-nums"
                      />
                      <Phone className="w-4 h-4 text-[var(--ink-muted)] peer-focus:text-[var(--emerald-primary)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none transition-colors motion-reduce:transition-none" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-[var(--ink-secondary)] uppercase tracking-[0.06em] mb-1.5">
                      Telefone Residencial
                    </label>
                    <input
                      type="text"
                      value={telefone}
                      onChange={(e) => setTelefone(e.target.value)}
                      className="skeuo-input tabular-nums"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-[var(--ink-secondary)] uppercase tracking-[0.06em] mb-1.5">
                      Contato de Emergência
                    </label>
                    <input
                      type="text"
                      required
                      value={contatoEmergencia}
                      onChange={(e) => setContatoEmergencia(e.target.value)}
                      className="skeuo-input tabular-nums"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-[var(--ink-secondary)] uppercase tracking-[0.06em] mb-1.5">
                      Tipo Sanguíneo / RH
                    </label>
                    <select
                      value={tipoSanguineo}
                      onChange={(e) => setTipoSanguineo(e.target.value)}
                      className="skeuo-select"
                    >
                      <option value="A+">A+</option>
                      <option value="A-">A-</option>
                      <option value="B+">B+</option>
                      <option value="B-">B-</option>
                      <option value="AB+">AB+</option>
                      <option value="AB-">AB-</option>
                      <option value="O+">O+</option>
                      <option value="O-">O-</option>
                    </select>
                  </div>
                </div>

                <div className="skeuo-alert-banner is-warning text-[11px]">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>
                    Alterações de Nome Civil, CPF e Filiação requerem abertura de requerimento eletrônico com certidão comprobatória anexa.
                  </span>
                </div>

                <hr className="skeuo-divider-etched" />

                <div className="pt-1 flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={onClose}
                    className="skeuo-btn-ghost"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="skeuo-btn-emerald"
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin motion-reduce:animate-none" />
                        <span>Salvando...</span>
                      </>
                    ) : (
                      <>
                        <Save className="w-3.5 h-3.5" />
                        <span>Salvar Alterações</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
