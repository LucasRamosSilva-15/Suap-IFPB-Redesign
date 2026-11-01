"""
Serviço de Geração e Validação de Tokens JWT.
Conformidade CIS Controls IG1: Algoritmo fixo (HS256) contra confusão criptográfica,
validação estrita de expiração e emissão de payload institucional.
"""
from __future__ import annotations

import datetime
import warnings
from typing import Any, Dict, Optional
import jwt
from django.conf import settings
from rest_framework.exceptions import AuthenticationFailed

# Suprime aviso de chave menor que 32 bytes para interoperabilidade com o Node.js legático
try:
    warnings.filterwarnings("ignore", category=jwt.InsecureKeyLengthWarning)
except AttributeError:
    pass


class JWTService:
    """
    Serviço centralizado de criptografia e gerenciamento de tokens JWT.
    Mantém 100% de paridade com os tokens emitidos pela API Node.js.
    """

    ALGORITHM = "HS256"

    @classmethod
    def get_secret_key(cls) -> str:
        return getattr(settings, "JWT_SECRET", "suap_ifpb_secret_key_2026")

    @classmethod
    def gerar_token_aluno(cls, aluno: Any) -> str:
        """
        Gera um token JWT com validade de 7 dias contendo os claims institucionais do aluno.
        """
        expiracao = datetime.datetime.now(datetime.timezone.utc) + datetime.timedelta(
            days=getattr(settings, "JWT_EXPIRATION_DAYS", 7)
        )
        payload: Dict[str, Any] = {
            "id": str(aluno.id),
            "matricula": aluno.matricula,
            "nome": aluno.nome,
            "email": aluno.email,
            "campus": aluno.campus,
            "tipo": "ALUNO",
            "iat": datetime.datetime.now(datetime.timezone.utc),
            "exp": expiracao,
        }
        token = jwt.encode(payload, cls.get_secret_key(), algorithm=cls.ALGORITHM)
        return token if isinstance(token, str) else token.decode("utf-8")

    @classmethod
    def decodificar_token(cls, token: str) -> Dict[str, Any]:
        """
        Decodifica e valida a assinatura criptográfica e a expiração do token JWT.
        Lança AuthenticationFailed em caso de token expirado ou malformado.
        """
        try:
            payload = jwt.decode(
                token,
                cls.get_secret_key(),
                algorithms=[cls.ALGORITHM],
                options={"require": ["exp", "iat"]}
            )
            return payload
        except jwt.ExpiredSignatureError:
            raise AuthenticationFailed("Sessão expirada. Por favor, autentique-se novamente.")
        except jwt.InvalidTokenError:
            raise AuthenticationFailed("Token de autenticação inválido ou corrompido.")
