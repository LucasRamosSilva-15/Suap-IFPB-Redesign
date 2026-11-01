"""
Módulo de Autenticação e Criptografia do SUAP.
"""
from apps.academico.authentication.jwt_service import JWTService
from apps.academico.authentication.jwt_authentication import JWTAuthentication, AlunoAutenticado

__all__ = ["JWTService", "JWTAuthentication", "AlunoAutenticado"]

