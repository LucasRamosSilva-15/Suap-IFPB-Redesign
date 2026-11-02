"""Validador estrito de CPF conforme salvaguardas de integridade CIS Controls IG1."""

import re
from django.core.exceptions import ValidationError

def validar_cpf(cpf: str) -> str:
    """Valida o Cadastro de Pessoa Física (CPF) utilizando o algoritmo oficial da Receita Federal.
    
    Remove caracteres não numéricos e valida os dois dígitos verificadores.
    Impede injeções e dados sinteticamente inválidos.
    """
    if not cpf:
        raise ValidationError('CPF é obrigatório.')

    numeros = re.sub(r'\D', '', str(cpf))

    if len(numeros) != 11:
        raise ValidationError('CPF deve conter exatamente 11 dígitos numéricos.')

    if numeros == numeros[0] * 11:
        raise ValidationError('CPF inválido (dígitos repetidos).')

    soma = sum(int(numeros[i]) * (10 - i) for i in range(9))
    resto = (soma * 10) % 11
    digito_1 = 0 if resto == 10 else resto

    if digito_1 != int(numeros[9]):
        raise ValidationError('Dígito verificador do CPF inválido.')

    soma = sum(int(numeros[i]) * (11 - i) for i in range(10))
    resto = (soma * 10) % 11
    digito_2 = 0 if resto == 10 else resto

    if digito_2 != int(numeros[10]):
        raise ValidationError('Segundo dígito verificador do CPF inválido.')

    return numeros

