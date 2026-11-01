"""
Views e ViewSets da Aplicação Acadêmica.
"""
from apps.academico.views.auth_views import LoginView, RegisterView, MeView, StatusView
from apps.academico.views.aluno_viewset import AlunoViewSet
from apps.academico.views.curso_viewset import CursoViewSet
from apps.academico.views.disciplina_viewset import DisciplinaViewSet
from apps.academico.views.requerimento_viewset import RequerimentoViewSet

__all__ = [
    "LoginView",
    "RegisterView",
    "MeView",
    "StatusView",
    "AlunoViewSet",
    "CursoViewSet",
    "DisciplinaViewSet",
    "RequerimentoViewSet",
]

