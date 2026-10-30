'use client';

import React from 'react';

interface BrandLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export function BrandLogo({ className = '', size = 'md' }: BrandLogoProps) {
  const isLarge = size === 'lg';
  const isSmall = size === 'sm';

  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      {/* Símbolo Oficial estilizado da Rede Federal (IFPB) */}
      <div className="relative flex flex-col justify-between p-2 rounded-xl bg-white border border-slate-200 shadow-sm">
        <div className="grid grid-cols-3 gap-1 w-7 h-7 sm:w-8 sm:h-8">
          {/* Ponto vermelho da Rede Federal */}
          <div className="w-full h-full rounded-sm bg-[#de3831]" />
          <div className="w-full h-full rounded-sm bg-[#006633]" />
          <div className="w-full h-full rounded-sm bg-[#006633]" />

          {/* Linha 2 */}
          <div className="w-full h-full rounded-sm bg-[#006633]" />
          <div className="w-full h-full rounded-sm bg-[#006633]" />
          <div className="w-full h-full rounded-sm bg-[#006633]" />

          {/* Linha 3 */}
          <div className="w-full h-full rounded-sm bg-[#006633]" />
          <div className="w-full h-full rounded-sm bg-[#006633]" />
          <div className="w-full h-full rounded-sm bg-[#006633]" />
        </div>
      </div>

      {/* Tipografia Institucional SUAP */}
      <div className="flex flex-col text-left">
        <div className="flex items-baseline gap-1.5">
          <span className="font-extrabold tracking-tight text-slate-900 text-2xl sm:text-3xl">
            suap
          </span>
          <span className="text-[11px] font-bold uppercase px-2 py-0.5 rounded-md bg-emerald-50 border border-emerald-200 text-[#006633]">
            IFPB
          </span>
        </div>
        {!isSmall && (
          <span className="text-[11px] sm:text-xs text-slate-500 font-medium tracking-normal leading-tight">
            Sistema Unificado de Administração Pública
          </span>
        )}
      </div>
    </div>
  );
}
