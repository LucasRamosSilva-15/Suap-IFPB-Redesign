"""
Tratamento de Exceções Customizado - Conformidade CIS Controls IG1
Garante que mensagens de erro não exponham rastros de pilha (stack traces),
detalhes de infraestrutura, consultas SQL ou dados sensíveis do servidor.
"""
from __future__ import annotations

import logging
from typing import Any, Dict, Optional
from rest_framework.views import exception_handler
from rest_framework.response import Response
from rest_framework import status

logger = logging.getLogger(__name__)


def custom_exception_handler(exc: Exception, context: Dict[str, Any]) -> Optional[Response]:
    """
    Handler de exceção global do DRF em conformidade com CIS Controls IG1.
    Retorna sempre um payload JSON estruturado com chave 'error', compatível
    com o frontend e seguro contra vazamento de informações.
    """
    response = exception_handler(exc, context)

    if response is not None:
        # Se for erro de validação do DRF (400, 401, 403, 404, etc.)
        mensagem_erro: str = "Dados inválidos fornecidos."
        detalhes: Any = None

        if isinstance(response.data, dict):
            if "detail" in response.data:
                mensagem_erro = str(response.data["detail"])
            elif "error" in response.data:
                mensagem_erro = str(response.data["error"])
            else:
                # Primeiro campo com erro de validação
                first_key = next(iter(response.data))
                first_val = response.data[first_key]
                if isinstance(first_val, list) and len(first_val) > 0:
                    mensagem_erro = f"{first_key}: {first_val[0]}"
                else:
                    mensagem_erro = f"{first_key}: {first_val}"
                detalhes = response.data
        elif isinstance(response.data, list) and len(response.data) > 0:
            mensagem_erro = str(response.data[0])

        response.data = {
            "error": mensagem_erro,
            **({"details": detalhes} if detalhes else {})
        }
        return response

    # Exceções 500 não tratadas: Registrar no log seguro do servidor sem vazar ao cliente (CIS IG1)
    logger.error("Erro interno do servidor não tratado: %s", str(exc), exc_info=True)
    return Response(
        {
            "error": "Ocorreu um erro interno no servidor. Por favor, tente novamente mais tarde."
        },
        status=status.HTTP_500_INTERNAL_SERVER_ERROR
    )

