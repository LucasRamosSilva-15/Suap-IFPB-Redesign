"""
Utilitário de Sanitização de Entradas - Salvaguarda CIS Controls IG1 (Mitigação de XSS e Injeção)
Aplica higienização estrita em strings recebidas em requisições de API.
"""
from __future__ import annotations

import html
import re
from typing import Optional


def sanitizar_string(valor: Optional[str]) -> str:
    """
    Remove tags HTML perigosas, scripts inline e normaliza caracteres especiais.
    """
    if valor is None:
        return ""

    if not isinstance(valor, str):
        valor = str(valor)

    # 1. Strip whitespace
    texto_limpo = valor.strip()

    # 2. Remover tags <script> e eventos onerror/onclick/etc.
    texto_limpo = re.sub(r'<script.*?>.*?</script>', '', texto_limpo, flags=re.IGNORECASE | re.DOTALL)
    texto_limpo = re.sub(r'<[^>]*>', '', texto_limpo)  # Remove qualquer tag HTML

    # 3. Escapar entidades HTML perigosas
    texto_limpo = html.escape(texto_limpo)

    return texto_limpo

