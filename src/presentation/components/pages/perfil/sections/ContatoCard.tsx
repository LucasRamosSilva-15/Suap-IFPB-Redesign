'use client';

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Copy, Check, MessageCircle } from 'lucide-react';

export function ContatoCard() {
  const [copied, setCopied] = useState<string | null>(null);

  const copyText = (key: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(key);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-7">
      {/* Cabeçalho */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-6">
        <div className="flex items-center gap-3">
          <motion.div
            whileHover={{ rotate: 10, scale: 1.1 }}
            transition={{ type: 'spring', stiffness: 400, damping: 17 }}
            className="w-9 h-9 rounded-xl bg-emerald-50 text-[#006633] flex items-center justify-center font-bold"
          >
            <Mail className="w-5 h-5" />
          </motion.div>
          <div>
            <h3 className="text-base font-bold text-slate-900">
              Informações de Contato & Endereço
            </h3>
            <p className="text-xs text-slate-500">
              Canais institucionais, telefones e domicílio cadastrado
            </p>
          </div>
        </div>

        <span className="text-[11px] font-semibold text-slate-600 bg-slate-100 px-2.5 py-1 rounded-full border border-slate-200">
          Dados Atualizados 2026
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
        {/* Bloco de E-mails e Telefones */}
        <div className="space-y-3">
          {/* E-mail Institucional */}
          <motion.div
            whileHover={{ y: -2, scale: 1.01 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="p-3.5 rounded-xl bg-slate-50/70 border border-slate-200/80 hover:bg-slate-50 transition-colors"
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                E-mail Acadêmico Institucional
              </span>
              <motion.button
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.9 }}
                type="button"
                onClick={() => copyText('email-inst', 'lucas.silva.1234@academico.ifpb.edu.br')}
                className="p-1 text-slate-400 hover:text-[#006633] rounded transition-colors cursor-pointer"
                title="Copiar e-mail institucional"
              >
                {copied === 'email-inst' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
              </motion.button>
            </div>
            <span className="text-xs font-mono font-bold text-slate-900 mt-1 block truncate">
              lucas.silva.1234@academico.ifpb.edu.br
            </span>
            <span className="text-[10px] text-emerald-700 font-semibold mt-0.5 block">
              Google Workspace for Education Ativo
            </span>
          </motion.div>

          {/* E-mail Pessoal */}
          <motion.div
            whileHover={{ y: -2, scale: 1.01 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="p-3.5 rounded-xl bg-slate-50/70 border border-slate-200/80 hover:bg-slate-50 transition-colors"
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                E-mail Pessoal de Recuperação
              </span>
              <motion.button
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.9 }}
                type="button"
                onClick={() => copyText('email-pessoal', 'lucasramos.dev@gmail.com')}
                className="p-1 text-slate-400 hover:text-[#006633] rounded transition-colors cursor-pointer"
                title="Copiar e-mail pessoal"
              >
                {copied === 'email-pessoal' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
              </motion.button>
            </div>
            <span className="text-xs font-mono font-medium text-slate-900 mt-1 block truncate">
              lucasramos.dev@gmail.com
            </span>
          </motion.div>

          {/* Telefones */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <motion.div
              whileHover={{ y: -2, scale: 1.01 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="p-3 rounded-xl bg-slate-50/70 border border-slate-200/80 hover:bg-slate-50 transition-colors"
            >
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                Celular / WhatsApp
              </span>
              <span className="text-xs font-mono font-bold text-slate-900 mt-1 flex items-center gap-1.5">
                <MessageCircle className="w-3.5 h-3.5 text-emerald-600" />
                (83) 98765-4321
              </span>
            </motion.div>

            <motion.div
              whileHover={{ y: -2, scale: 1.01 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="p-3 rounded-xl bg-slate-50/70 border border-slate-200/80 hover:bg-slate-50 transition-colors"
            >
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                Telefone Residencial
              </span>
              <span className="text-xs font-mono font-semibold text-slate-700 mt-1 flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-slate-400" />
                (83) 3321-9870
              </span>
            </motion.div>
          </div>
        </div>

        {/* Bloco de Endereço Residencial */}
        <motion.div
          whileHover={{ y: -2, scale: 1.006 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="p-4 rounded-xl bg-slate-50/70 border border-slate-200/80 flex flex-col justify-between space-y-3 hover:bg-slate-50 transition-colors"
        >
          <div>
            <div className="flex items-center justify-between pb-2 border-b border-slate-200/70">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#006633]" />
                Endereço Residencial Cadastrado
              </span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-100 text-[#006633]">
                Comprovante Validado
              </span>
            </div>

            <div className="pt-3 space-y-1.5 text-xs text-slate-700">
              <div>
                <span className="text-slate-400 block text-[10px] uppercase font-bold">Logradouro / Número</span>
                <span className="font-semibold text-slate-900">Rua João Suassuna, nº 420</span>
              </div>

              <div>
                <span className="text-slate-400 block text-[10px] uppercase font-bold">Complemento</span>
                <span className="font-medium text-slate-800">Apto 302 • Residencial Solar da Colina</span>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-1">
                <div>
                  <span className="text-slate-400 block text-[10px] uppercase font-bold">Bairro</span>
                  <span className="font-medium text-slate-800">Centro</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[10px] uppercase font-bold">CEP</span>
                  <span className="font-mono font-bold text-slate-900">58400-010</span>
                </div>
              </div>

              <div className="pt-1">
                <span className="text-slate-400 block text-[10px] uppercase font-bold">Cidade / UF</span>
                <span className="font-bold text-slate-900">Campina Grande - PB</span>
              </div>
            </div>
          </div>

          <div className="pt-2 border-t border-slate-200/60 text-[10px] text-slate-400 flex items-center justify-between">
            <span>Zona Urbana • Domicílio próprio</span>
            <span className="text-slate-500 font-medium">Cadastrado no ato da matrícula</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

