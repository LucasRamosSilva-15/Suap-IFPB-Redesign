"""
ViewSet da Disciplina com CRUD nativo.
"""
from rest_framework import viewsets
from rest_framework.permissions import AllowAny
from apps.academico.models import Disciplina
from apps.academico.serializers import DisciplinaSerializer


class DisciplinaViewSet(viewsets.ModelViewSet):
    queryset = Disciplina.objects.select_related("curso").all()
    serializer_class = DisciplinaSerializer
    permission_classes = [AllowAny]

