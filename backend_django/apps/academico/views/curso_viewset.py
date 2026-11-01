"""
ViewSet do Curso com CRUD nativo.
"""
from rest_framework import viewsets
from rest_framework.permissions import AllowAny
from apps.academico.models import Curso
from apps.academico.serializers import CursoSerializer


class CursoViewSet(viewsets.ModelViewSet):
    queryset = Curso.objects.all()
    serializer_class = CursoSerializer
    permission_classes = [AllowAny]

