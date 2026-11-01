"""Validador de Matrícula Institucional SUAP."""

import re
from django.core.exceptions import ValidationError


def validar_matricula(matricula: str) -> str:
    """Valida se a matrícula institucional atende ao padrão do SUAP/IFPB.
    
    Deve possuir no mínimo 8 dígitos e conter apenas caracteres alfanuméricos seguros.
    """
    if not matricula:
        raise ValidationError('Matrícula institucional é obrigatória.')

    matricula_limpa = str(matricula).strip()

    if len(matricula_limpa) < 8 or len(matricula_limpa) > 20:
        raise ValidationError('Matrícula institucional inválida. Deve conter entre 8 e 20 caracteres.')

    if not re.match(r'^[A-Za-z0-9]+$', matricula_limpa):
        raise ValidationError('Matrícula deve conter apenas caracteres alfanuméricos seguros.')

    return matricula_limpa

