"""
ViewSet do Aluno com Suporte a CRUD Nativo e Consulta de Boletim.
"""
from __future__ import annotations

import uuid
from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.exceptions import NotFound
from rest_framework.permissions import AllowAny
from rest_framework.request import Request
from rest_framework.response import Response

from apps.academico.models import Aluno
from apps.academico.serializers import AlunoSerializer
from apps.academico.services import BoletimService


class AlunoViewSet(viewsets.ModelViewSet):
    """
    CRUD completo de Alunos e emissão de boletim oficial.
    Suporta busca tanto por UUID primário quanto por matrícula institucional.
    """
    queryset = Aluno.objects.select_related("curso").all()
    serializer_class = AlunoSerializer
    permission_classes = [AllowAny]

    def update(self, request: Request, *args, **kwargs) -> Response:
        """
        Permite atualização parcial em PUT/PATCH para compatibilidade direta com a API Node.js.
        """
        kwargs["partial"] = True
        return super().update(request, *args, **kwargs)

    def get_object(self) -> Aluno:
        """
        Permite lookup polimórfico: busca por UUIDv4 ou por Matrícula institucional.
        """
        lookup_url_kwarg = self.lookup_url_kwarg or self.lookup_field
        identificador = self.kwargs.get(lookup_url_kwarg)

        try:
            uuid.UUID(str(identificador))
            return super().get_object()
        except (ValueError, TypeError):
            aluno = Aluno.objects.select_related("curso").filter(matricula=identificador).first()
            if not aluno:
                raise NotFound(f"Aluno com matrícula '{identificador}' não foi localizado.")
            self.check_object_permissions(self.request, aluno)
            return aluno

    @action(detail=True, methods=["get"], url_path="boletim")
    def boletim(self, request: Request, pk: str = None) -> Response:
        """
        GET /api/alunos/{id_ou_matricula}/boletim
        Retorna o boletim escolar consolidado das disciplinas matriculadas.
        """
        periodo = request.query_params.get("periodo", "2026.1")
        dados_boletim = BoletimService.obter_boletim(identificador=str(pk), periodo_letivo=periodo)
        return Response(dados_boletim, status=status.HTTP_200_OK)

