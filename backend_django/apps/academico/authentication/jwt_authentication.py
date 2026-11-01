"""
Mecanismo de Autenticação JWT Customizado para o DRF.
Compatível com o cabeçalho Authorization: Bearer <token> consumido pelo Next.js.
"""
from __future__ import annotations

from typing import Optional, Tuple
from django.contrib.auth.models import AnonymousUser
from rest_framework.authentication import BaseAuthentication, get_authorization_header
from rest_framework.exceptions import AuthenticationFailed
from rest_framework.request import Request

from apps.academico.models import Aluno
from apps.academico.authentication.jwt_service import JWTService


class AlunoAutenticado(AnonymousUser):
    """
    Wrapper para manter compatibilidade com o ecossistema de autenticação do Django,
    representando o Aluno autenticado via claims JWT.
    """
    def __init__(self, aluno: Aluno):
        super().__init__()
        self.aluno = aluno
        self.id = aluno.id
        self.matricula = aluno.matricula
        self.nome = aluno.nome
        self.email = aluno.email
        self.campus = aluno.campus

    @property
    def is_authenticated(self) -> bool:
        return True

    @property
    def is_anonymous(self) -> bool:
        return False

    def __str__(self) -> str:
        return f"AlunoAutenticado({self.matricula} - {self.nome})"


class JWTAuthentication(BaseAuthentication):
    """
    Autenticador stateless que processa o header HTTP Authorization: Bearer <token>.
    """

    keyword = "bearer"

    def authenticate_header(self, request: Request) -> str:
        """
        Retorna o header de desafio HTTP 401 conforme RFC 6750.
        Garante que exceções de autenticação retornem HTTP 401 em vez de 403.
        """
        return 'Bearer realm="api"'

    def authenticate(self, request: Request) -> Optional[Tuple[AlunoAutenticado, str]]:
        auth_header = get_authorization_header(request).split()

        if not auth_header:
            return None

        if auth_header[0].lower().decode("utf-8") != self.keyword:
            return None

        if len(auth_header) == 1:
            raise AuthenticationFailed("Cabeçalho de autorização malformado. Nenhum token fornecido.")
        elif len(auth_header) > 2:
            raise AuthenticationFailed("Cabeçalho de autorização malformado. O token não deve conter espaços.")

        try:
            token_str = auth_header[1].decode("utf-8")
        except UnicodeError:
            raise AuthenticationFailed("Token de autorização contém caracteres inválidos.")

        payload = JWTService.decodificar_token(token_str)
        aluno_id = payload.get("id")

        if not aluno_id:
            raise AuthenticationFailed("Payload do token não possui identificador de aluno.")

        try:
            aluno = Aluno.objects.select_related("curso").get(id=aluno_id)
        except Aluno.DoesNotExist:
            raise AuthenticationFailed("Aluno vinculado ao token não foi localizado no sistema.")

        return (AlunoAutenticado(aluno), token_str)

