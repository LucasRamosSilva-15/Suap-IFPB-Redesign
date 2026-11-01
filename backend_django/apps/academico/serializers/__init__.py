"""
Módulo de Serializers da Aplicação Acadêmica.
"""
from apps.academico.serializers.curso_serializer import CursoSerializer
from apps.academico.serializers.disciplina_serializer import DisciplinaSerializer
from apps.academico.serializers.aluno_serializer import AlunoSerializer
from apps.academico.serializers.requerimento_serializer import (
    RequerimentoSerializer,
    TramitarRequerimentoSerializer,
)
from apps.academico.serializers.auth_serializer import LoginSerializer, RegisterSerializer
from apps.academico.serializers.sanitization import sanitizar_string

__all__ = [
    "CursoSerializer",
    "DisciplinaSerializer",
    "AlunoSerializer",
    "RequerimentoSerializer",
    "TramitarRequerimentoSerializer",
    "LoginSerializer",
    "RegisterSerializer",
    "sanitizar_string",
]

