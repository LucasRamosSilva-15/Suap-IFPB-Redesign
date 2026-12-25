'use client';

import React, { useState } from 'react';
import {
  KeyRound,
  Download,
  CheckCircle2,
  Copy,
  Check,
  RefreshCw,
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
    <div className="skeuo-card p-5 sm:p-7 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="text-base sm:text-lg font-bold text-[var(--ink-primary)] skeuo-letterpress-light">
              Certificados Digitais
            </h3>
            <span className="skeuo-bevel-pill text-[var(--emerald-deep)] text-[10.5px]">
              ICP-Edu / RNP
            </span>
          </div>
          <p className="text-xs text-[var(--ink-secondary)] mt-0.5">
            Gerenciamento de identidades criptográficas para assinatura eletrônica avançada no SUAP
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleVerify}
            disabled={isVerifying}
            className="skeuo-btn-chrome text-xs"
          >
            <RefreshCw className={`w-3.5 h-3.5 text-[var(--ink-secondary)] ${isVerifying ? 'animate-spin motion-reduce:animate-none' : ''}`} />
            <span>{isVerifying ? 'Verificando...' : 'Testar Assinatura'}</span>
          </button>

          <button
            type="button"
            onClick={() => alert('Iniciando emissão de novo certificado na CA da RNP.')}
            className="skeuo-btn-emerald text-xs font-bold"
          >
            <PlusCircle className="w-3.5 h-3.5" />
            <span>Emitir Certificado</span>
          </button>
        </div>
      </div>

      <hr className="skeuo-divider-etched" />

      <div className="skeuo-card-inset is-mint p-5 sm:p-6">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="skeuo-icon-chip is-lg is-emerald">
              <KeyRound className="w-5 h-5" />
            </div>

            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <h4 className="text-sm sm:text-base font-bold text-[var(--ink-primary)] skeuo-letterpress-light">
                  Lucas Ramos Silva (202410040007)
                </h4>
                <span className="skeuo-badge-semantic text-[10.5px] px-2.5 py-0.5">
                  <CheckCircle2 className="w-3 h-3" />
                  Certificado Ativo & Válido
                </span>
              </div>

              <p className="text-xs text-[var(--ink-secondary)]">
                Autoridade Certificadora: <strong>AC ICP-Edu Pessoa Física • Rede Nacional de Ensino e Pesquisa (RNP)</strong>
              </p>

              <div className="flex flex-wrap items-center gap-3 text-xs text-[var(--ink-muted)] pt-1 tabular-nums">
                <span>Emitido em: <strong className="text-[var(--ink-primary)]">18/09/2024</strong></span>
                <span>•</span>
                <span>Validade: <strong className="text-[var(--ink-primary)]">18/09/2027 (3 anos)</strong></span>
                <span>•</span>
                <span>Tipo: <strong className="text-[var(--ink-primary)]">A1 Software (RSA 2048 bits)</strong></span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 self-end md:self-start shrink-0">
            <button
              type="button"
              onClick={() => alert('Baixando chave pública do certificado (certificado_lucas_ramos.crt)')}
              className="skeuo-btn-chrome is-sm"
            >
              <Download className="w-3.5 h-3.5 text-[var(--emerald-primary)]" />
              <span>Baixar .CRT</span>
            </button>
          </div>
        </div>

        <hr className="skeuo-divider-etched my-4" />

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2 flex-1 min-w-0">
            <span className="text-[var(--ink-muted)] font-bold text-[10px] uppercase tracking-[0.06em] shrink-0">
              SHA-256 Fingerprint:
            </span>
            <span className="skeuo-well font-mono text-[var(--ink-primary)] font-semibold truncate px-2.5 py-1 text-[11px] tabular-nums">
              {hashSha256}
            </span>
          </div>

          <button
            type="button"
            onClick={handleCopyHash}
            className="skeuo-aux-btn text-[var(--emerald-primary)] font-bold text-xs hover:underline flex items-center gap-1 shrink-0 cursor-pointer px-1"
          >
            {copiedHash ? <Check className="w-3.5 h-3.5 text-[var(--status-success)]" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copiedHash ? 'Copiado!' : 'Copiar Hash'}</span>
          </button>
        </div>
      </div>

      <div className="skeuo-card-inset p-4 text-xs text-[var(--ink-secondary)] space-y-1">
        <span className="font-bold text-[var(--ink-primary)] skeuo-letterpress-light block">
          Sobre a Validade da Assinatura Eletrônica no SUAP
        </span>
        <p className="text-[11px] leading-relaxed">
          Os certificados ICP-Edu possuem validade jurídica institucional no âmbito do Ministério da Educação (MEC) conforme a Portaria MEC nº 315/2018 e a Lei nº 14.063/2020 (Assinatura Eletrônica Avançada). Documentos assinados eletronicamente dispensam firma reconhecida em cartório para todos os fins acadêmicos e administrativos no IFPB.
        </p>
      </div>
    </div>
  );
}
