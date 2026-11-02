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
    path('auth/login', LoginView.as_view(), name='auth-login'),
    path('auth/register', RegisterView.as_view(), name='auth-register'),
    path('auth/me', MeView.as_view(), name='auth-me'),

    path('status', StatusView.as_view(), name='api-status'),

    path('', include(router.urls)),
]

