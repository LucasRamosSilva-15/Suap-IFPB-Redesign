'use client';

import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  ShieldCheck,
  KeyRound,
  Download,
  CheckCircle2,
  AlertCircle,
  Copy,
  Check,
  RefreshCw,
  ExternalLink,
  PlusCircle,
} from 'lucide-react';

export function CertificadosDigitaisView() {
  const [copiedHash, setCopiedHash] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);

  const hashSha256 = '8F:3A:91:02:CB:88:2E:77:4A:19:D3:55:01:9C:E4:FA:22:98:B7:10';

  const handleCopyHash = () => {
    navigator.clipboard.writeText(hashSha256);
    setCopiedHash(true);
    setTimeout(() => setCopiedHash(false), 2000);
  };

  const handleVerify = () => {
    setIsVerifying(true);
    setTimeout(() => {
      setIsVerifying(false);
      alert('Certificado Digital ICP-Edu validado com sucesso junto à Autoridade Certificadora RNP!');
    }, 800);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-7 space-y-6">
      {/* Topo: Título & Ações */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-base sm:text-lg font-bold text-slate-900">
              Certificados Digitais
            </h3>
            <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 text-[#006633] border border-emerald-200">
              ICP-Edu / RNP
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            Gerenciamento de identidades criptográficas para assinatura eletrônica avançada no SUAP
          </p>
        </div>

        <div className="flex items-center gap-2">
          <motion.button
            whileHover={{ scale: 1.03, y: -1 }}
            whileTap={{ scale: 0.97 }}
            type="button"
            onClick={handleVerify}
            disabled={isVerifying}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold border border-slate-200 transition-colors cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 text-slate-600 ${isVerifying ? 'animate-spin' : ''}`} />
            <span>{isVerifying ? 'Verificando...' : 'Testar Assinatura'}</span>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.03, y: -1 }}
            whileTap={{ scale: 0.97 }}
            type="button"
            onClick={() => alert('Iniciando emissão de novo certificado na CA da RNP.')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#006633] hover:bg-emerald-800 text-white text-xs font-bold shadow-xs transition-colors cursor-pointer"
          >
            <PlusCircle className="w-3.5 h-3.5" />
            <span>Emitir Certificado</span>
          </motion.button>
        </div>
      </div>

      {/* Card do Certificado Ativo */}
      <motion.div
        whileHover={{ y: -2 }}
        transition={{ duration: 0.2 }}
        className="p-5 sm:p-6 rounded-2xl border-2 border-emerald-500/30 bg-gradient-to-br from-emerald-50/50 via-white to-slate-50 relative overflow-hidden shadow-sm"
      >
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-[#006633] flex items-center justify-center font-bold shrink-0 shadow-inner">
              <KeyRound className="w-6 h-6" />
            </div>

            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <h4 className="text-sm sm:text-base font-bold text-slate-900">
                  Lucas Ramos Silva (202410040007)
                </h4>
                <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-[#006633] border border-emerald-300">
                  <CheckCircle2 className="w-3 h-3" />
                  Certificado Ativo & Válido
                </span>
              </div>

              <p className="text-xs text-slate-600">
                Autoridade Certificadora: <strong>AC ICP-Edu Pessoa Física • Rede Nacional de Ensino e Pesquisa (RNP)</strong>
              </p>

              <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 pt-1">
                <span>Emitido em: <strong>18/09/2024</strong></span>
                <span>•</span>
                <span>Validade: <strong>18/09/2027 (3 anos)</strong></span>
                <span>•</span>
                <span>Tipo: <strong>A1 Software (RSA 2048 bits)</strong></span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 self-end md:self-start shrink-0">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              type="button"
              onClick={() => alert('Baixando chave pública do certificado (certificado_lucas_ramos.crt)')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold border border-slate-200 shadow-2xs transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 text-[#006633]" />
              <span>Baixar .CRT</span>
            </motion.button>
          </div>
        </div>

        {/* Impressão Digital (Hash SHA-256) */}
        <div className="mt-5 pt-4 border-t border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2 flex-1 min-w-0">
            <span className="text-slate-400 font-bold text-[10px] uppercase shrink-0">SHA-256 Fingerprint:</span>
            <span className="font-mono text-slate-700 font-semibold truncate bg-white px-2 py-1 rounded-md border border-slate-200">
              {hashSha256}
            </span>
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            type="button"
            onClick={handleCopyHash}
            className="text-[#006633] font-bold text-xs hover:underline flex items-center gap-1 shrink-0 cursor-pointer"
          >
            {copiedHash ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copiedHash ? 'Copiado!' : 'Copiar Hash'}</span>
          </motion.button>
        </div>
      </motion.div>

      {/* Caixa Informativa sobre Validade Jurídica */}
      <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600 space-y-1">
        <span className="font-bold text-slate-800 block">
          Sobre a Validade da Assinatura Eletrônica no SUAP
        </span>
        <p className="text-[11px] leading-relaxed">
          Os certificados ICP-Edu possuem validade jurídica institucional no âmbito do Ministério da Educação (MEC) conforme a Portaria MEC nº 315/2018 e a Lei nº 14.063/2020 (Assinatura Eletrônica Avançada). Documentos assinados eletronicamente dispensam firma reconhecida em cartório para todos os fins acadêmicos e administrativos no IFPB.
        </p>
      </div>
    </div>
  );
}

