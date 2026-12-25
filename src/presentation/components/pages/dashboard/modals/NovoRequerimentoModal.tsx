'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Send, Paperclip, FileText, CheckCircle2, Loader2 } from 'lucide-react';

interface NovoRequerimentoPayload {
  id: string;
  tipo: string;
  assunto: string;
  status: string;
  dataCriacao: string;
  setor: string;
  resposta?: string;
}

interface NovoRequerimentoModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialType?: string;
  onCreated?: (req: NovoRequerimentoPayload) => void;
}

export function NovoRequerimentoModal({
  isOpen,
  onClose,
  initialType = 'Justificativa de Falta',
  onCreated,
}: NovoRequerimentoModalProps) {
  const [tipo, setTipo] = useState(initialType);
  const [assunto, setAssunto] = useState('');
  const [justificativa, setJustificativa] = useState('');
  const [disciplina, setDisciplina] = useState('Programação Web II');
  const [anexoNome, setAnexoNome] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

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
      setIsSuccess(true);

      const novoReq = {
        id: `REQ-2026-0${Math.floor(Math.random() * 900 + 100)}`,
        tipo,
        assunto: assunto || `${tipo} - ${disciplina}`,
        status: 'EM_ANALISE',
        dataCriacao: new Date().toISOString(),
        setor: tipo.includes('Falta')
          ? 'Coordenação de Apoio ao Estudante (CAEST)'
          : 'Coordenação de Curso (TSI)',
        resposta: 'Aguardando parecer do relator designado.',
      };

      if (onCreated) {
        onCreated(novoReq);
      }

      setTimeout(() => {
        setIsSuccess(false);
        setAssunto('');
        setJustificativa('');
        setAnexoNome(null);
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
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Protocolar Requerimento Eletrônico"
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ type: 'spring', damping: 25, stiffness: 260 }}
            className="relative w-full max-w-xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden z-10 flex flex-col"
          >
            <div className="p-5 border-b border-slate-200 bg-slate-50/80 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-emerald-100 text-[#006633] flex items-center justify-center font-bold">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900">
                    Protocolar Requerimento Eletrônico
                  </h3>
                  <p className="text-xs text-slate-500">
                    Envio direto para a CAEST ou Coordenação de Curso
                  </p>
                </div>
              </div>

              <button
                onClick={onClose}
                className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {isSuccess ? (
              <div className="p-8 text-center space-y-3">
                <div className="w-12 h-12 rounded-full bg-emerald-100 text-[#006633] flex items-center justify-center mx-auto animate-in zoom-in-75 motion-reduce:animate-none">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h4 className="text-base font-bold text-slate-900">
                  Requerimento Protocolado com Sucesso!
                </h4>
                <p className="text-xs text-slate-600 max-w-xs mx-auto">
                  Seu pedido foi registrado no SUAP e você receberá notificações por e-mail a cada tramitação.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="p-6 space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Tipo de Solicitação *
                  </label>
                  <select
                    value={tipo}
                    onChange={(e) => setTipo(e.target.value)}
                    className="w-full text-xs font-semibold px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-[#006633] focus:ring-1 focus:ring-[#006633] outline-hidden transition-all"
                  >
                    <option value="Justificativa de Falta">Justificativa de Falta (com atestado)</option>
                    <option value="Aproveitamento de Estudos">Aproveitamento de Estudos (dispensa)</option>
                    <option value="Revisão de Avaliação">Revisão de Avaliação / Prova</option>
                    <option value="Cancelamento de Matrícula em Disciplina">Trancamento / Cancelamento de Disciplina</option>
                    <option value="Requerimento Geral">Requerimento Geral à Diretoria</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Componente Curricular / Setor Relacionado
                  </label>
                  <select
                    value={disciplina}
                    onChange={(e) => setDisciplina(e.target.value)}
                    className="w-full text-xs px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-[#006633] focus:ring-1 focus:ring-[#006633] outline-hidden transition-all"
                  >
                    <option value="Programação Web II">Programação Web II (Prof. Almir)</option>
                    <option value="Banco de Dados II">Banco de Dados II (Profa. Samara)</option>
                    <option value="Engenharia de Software">Engenharia de Software (Prof. Carlos)</option>
                    <option value="Redes de Computadores">Redes de Computadores (Prof. Eduardo)</option>
                    <option value="Segurança da Informação">Segurança da Informação (Profa. Juliana)</option>
                    <option value="Geral - Coordenação de TSI">Geral - Coordenação de TSI</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Assunto Resumido *
                  </label>
                  <input
                    type="text"
                    required
                    value={assunto}
                    onChange={(e) => setAssunto(e.target.value)}
                    placeholder="Ex: Atestado de saúde nos dias 28 e 29 de outubro"
                    className="w-full text-xs px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-[#006633] focus:ring-1 focus:ring-[#006633] outline-hidden transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Justificativa / Motivação *
                  </label>
                  <textarea
                    required
                    rows={3}
                    value={justificativa}
                    onChange={(e) => setJustificativa(e.target.value)}
                    placeholder="Descreva de forma clara e objetiva os motivos do seu pedido..."
                    className="w-full text-xs px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-[#006633] focus:ring-1 focus:ring-[#006633] outline-hidden transition-all resize-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Anexar Documento Comprobatório (PDF, JPG, PNG)
                  </label>
                  <div className="flex items-center gap-2">
                    <label className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-medium cursor-pointer transition-colors border border-slate-200">
                      <Paperclip className="w-3.5 h-3.5" />
                      <span>{anexoNome || 'Selecionar arquivo do computador'}</span>
                      <input
                        type="file"
                        className="hidden"
                        onChange={(e) => {
                          if (e.target.files && e.target.files[0]) {
                            setAnexoNome(e.target.files[0].name);
                          }
                        }}
                      />
                    </label>
                    {anexoNome && (
                      <button
                        type="button"
                        onClick={() => setAnexoNome(null)}
                        className="text-xs text-red-500 hover:underline"
                      >
                        Remover
                      </button>
                    )}
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="inline-flex items-center gap-2 px-5 py-2 rounded-xl bg-[#006633] hover:bg-emerald-800 text-white text-xs font-bold shadow-md shadow-emerald-900/10 transition-all cursor-pointer disabled:opacity-50"
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin motion-reduce:animate-none" />
                        <span>Protocolando...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-3.5 h-3.5" />
                        <span>Enviar Requerimento</span>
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

