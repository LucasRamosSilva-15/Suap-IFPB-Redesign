"""
Configuração de Rotas da Aplicação Acadêmica com DefaultRouter do DRF.
"""
from django.urls import path, include
from rest_framework.routers import DefaultRouter

from apps.academico.views import (
    LoginView,
    RegisterView,
    MeView,
    StatusView,
    AlunoViewSet,
    CursoViewSet,
    DisciplinaViewSet,
    RequerimentoViewSet,
)

router = DefaultRouter(trailing_slash=False)
router.register(r'alunos', AlunoViewSet, basename='aluno')
router.register(r'cursos', CursoViewSet, basename='curso')
router.register(r'disciplinas', DisciplinaViewSet, basename='disciplina')
router.register(r'requerimentos', RequerimentoViewSet, basename='requerimento')

urlpatterns = [
    # Autenticação e Sessão
    path('auth/login', LoginView.as_view(), name='auth-login'),
    path('auth/register', RegisterView.as_view(), name='auth-register'),
    path('auth/me', MeView.as_view(), name='auth-me'),

    # Health-check e Status
    path('status', StatusView.as_view(), name='api-status'),

    # CRUDs Automáticos DRF (Alunos, Cursos, Disciplinas, Requerimentos)
    path('', include(router.urls)),
]

