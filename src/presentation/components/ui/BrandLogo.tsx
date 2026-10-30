'use client';

import React from 'react';
import Image from 'next/image';

interface BrandLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export function BrandLogo({ className = '', size = 'md' }: BrandLogoProps) {
  const isLarge = size === 'lg';
  const isSmall = size === 'sm';

  const logoDimension = isLarge ? 52 : isSmall ? 34 : 42;

  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      {/* Logotipo Oficial do IFPB */}
      <div className="relative flex items-center justify-center p-1 rounded-xl bg-white border border-slate-200/90 shadow-sm shrink-0">
        <Image
          src="/2523928.png"
          alt="Logotipo do Instituto Federal da Paraíba (IFPB)"
          width={logoDimension}
          height={logoDimension}
          className="object-contain"
          priority
        />
      </div>

      {/* Tipografia Institucional SUAP */}
      <div className="flex flex-col text-left">
        <div className="flex items-baseline gap-1.5">
          <span className="font-extrabold tracking-tight text-slate-900 text-2xl sm:text-3xl leading-none">
            suap
          </span>
          <span className="text-[11px] font-bold uppercase px-2 py-0.5 rounded-md bg-emerald-50 border border-emerald-200 text-[#006633]">
            IFPB
          </span>
        </div>
        {!isSmall && (
          <span className="text-[11px] sm:text-xs text-slate-500 font-medium tracking-normal leading-tight mt-1">
            Sistema Unificado de Administração Pública
          </span>
        )}
      </div>
    </div>
  );
}
