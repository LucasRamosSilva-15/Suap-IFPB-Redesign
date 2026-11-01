'use client';

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { FileText, Eye, EyeOff, Copy, Check, CheckCircle2 } from 'lucide-react';

export function DocumentosCard() {
  const [showCpf, setShowCpf] = useState(false);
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
            <FileText className="w-5 h-5" />
          </motion.div>
          <div>
            <h3 className="text-base font-bold text-slate-900">
              Documentos de Identificação
            </h3>
            <p className="text-xs text-slate-500">
              Documentos civis conferidos e validados pela Secretaria de Controle Acadêmico
            </p>
          </div>
        </div>

        <span className="text-[11px] font-semibold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200 flex items-center gap-1.5">
          <CheckCircle2 className="w-3.5 h-3.5 text-[#006633]" />
          Verificados
        </span>
      </div>

      {/* Grid com os Documentos Oficiais */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
        {/* CPF */}
        <motion.div
          whileHover={{ y: -2, scale: 1.01 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="p-3.5 rounded-xl bg-slate-50/70 border border-slate-200/80 hover:bg-slate-50 transition-colors"
        >
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
              Cadastro de Pessoa Física (CPF)
            </span>
            <div className="flex items-center gap-1">
              <motion.button
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.9 }}
                type="button"
                onClick={() => setShowCpf(!showCpf)}
                className="p-1 text-slate-400 hover:text-slate-700 rounded transition-colors cursor-pointer"
                title={showCpf ? 'Ocultar CPF' : 'Exibir CPF'}
              >
                {showCpf ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.9 }}
                type="button"
                onClick={() => copyText('cpf', '08948290422')}
                className="p-1 text-slate-400 hover:text-[#006633] rounded transition-colors cursor-pointer"
                title="Copiar CPF"
              >
                {copied === 'cpf' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
              </motion.button>
            </div>
          </div>
          <span className="text-xs font-mono font-bold text-slate-900 mt-1 block">
            {showCpf ? '089.482.904-22' : '***.482.904-**'}
          </span>
          <span className="text-[10px] text-emerald-700 font-semibold mt-1 block">
            Regular na Receita Federal
          </span>
        </motion.div>

        {/* RG / Carteira de Identidade */}
        <motion.div
          whileHover={{ y: -2, scale: 1.01 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="p-3.5 rounded-xl bg-slate-50/70 border border-slate-200/80 hover:bg-slate-50 transition-colors"
        >
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
              Identidade Civil (RG)
            </span>
            <motion.button
              whileHover={{ scale: 1.15 }}
              whileTap={{ scale: 0.9 }}
              type="button"
              onClick={() => copyText('rg', '4.198.322')}
              className="p-1 text-slate-400 hover:text-[#006633] rounded transition-colors cursor-pointer"
              title="Copiar RG"
            >
              {copied === 'rg' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
            </motion.button>
          </div>
          <span className="text-xs font-mono font-bold text-slate-900 mt-1 block">
            4.198.322 - SSP/PB
          </span>
          <span className="text-[10px] text-slate-500 mt-1 block">
            Expedição: 14/05/2021
          </span>
        </motion.div>

        {/* Título de Eleitor */}
        <motion.div
          whileHover={{ y: -2, scale: 1.01 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="p-3.5 rounded-xl bg-slate-50/70 border border-slate-200/80 hover:bg-slate-50 transition-colors"
        >
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
            Título Eleitoral
          </span>
          <span className="text-xs font-mono font-semibold text-slate-900 mt-1 block">
            0892 4410 1928
          </span>
          <span className="text-[10px] text-slate-500 mt-1 block">
            Zona: 016 • Seção: 0214 • Campina Grande/PB
          </span>
        </motion.div>

        {/* Certidão de Nascimento */}
        <motion.div
          whileHover={{ y: -2, scale: 1.01 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="p-3.5 rounded-xl bg-slate-50/70 border border-slate-200/80 hover:bg-slate-50 transition-colors"
        >
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
            Certidão de Nascimento
          </span>
          <span className="text-xs font-mono font-medium text-slate-900 mt-1 block truncate">
            120481 01 55 2006 1 00124 182 0019283-42
          </span>
          <span className="text-[10px] text-slate-500 mt-1 block truncate">
            1º Cartório de Registro Civil de Pessoas Naturais
          </span>
        </motion.div>

        {/* Alistamento Militar */}
        <motion.div
          whileHover={{ y: -2, scale: 1.01 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="p-3.5 rounded-xl bg-slate-50/70 border border-slate-200/80 hover:bg-slate-50 transition-colors"
        >
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
            Serviço Militar Obrigatório
          </span>
          <span className="text-xs font-semibold text-slate-800 mt-1 block">
            Dispensado (CDI nº 2024-91823)
          </span>
          <span className="text-[10px] text-emerald-700 font-semibold mt-1 block">
            Situação Regularizada
          </span>
        </motion.div>

        {/* Cartão Nacional de Saúde (SUS) */}
        <motion.div
          whileHover={{ y: -2, scale: 1.01 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="p-3.5 rounded-xl bg-slate-50/70 border border-slate-200/80 hover:bg-slate-50 transition-colors"
        >
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
            Cartão SUS
          </span>
          <span className="text-xs font-mono font-semibold text-slate-900 mt-1 block">
            708 9012 3456 7890
          </span>
          <span className="text-[10px] text-slate-500 mt-1 block">
            Ministério da Saúde
          </span>
        </motion.div>
      </div>
    </div>
  );
}

