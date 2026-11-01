"""
ViewSet de Requerimentos com Suporte a Filtros e Tramitação Oficial.
"""
from __future__ import annotations

from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.permissions import AllowAny
from rest_framework.request import Request
from rest_framework.response import Response

from apps.academico.models import Requerimento
from apps.academico.serializers import RequerimentoSerializer, TramitarRequerimentoSerializer
from apps.academico.services import RequerimentoService


class RequerimentoViewSet(viewsets.ModelViewSet):
    queryset = Requerimento.objects.select_related("aluno").all()
    serializer_class = RequerimentoSerializer
    permission_classes = [AllowAny]

    def get_queryset(self):
        qs = super().get_queryset()
        matricula = self.request.query_params.get("matricula")
        aluno_id = self.request.query_params.get("alunoId")

        if matricula:
            qs = qs.filter(aluno__matricula=matricula)
        elif aluno_id:
            qs = qs.filter(aluno__id=aluno_id)

        return qs

    @action(detail=True, methods=["patch"], url_path="tramitar")
    def tramitar(self, request: Request, pk: str = None) -> Response:
        """
        PATCH /api/requerimentos/{id}/tramitar
        Atualiza o status do processo com despacho ou parecer oficial.
        """
        serializer = TramitarRequerimentoSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        req_atualizado = RequerimentoService.tramitar(
            requerimento_id=str(pk),
            novo_status=serializer.validated_data["status"],
            parecer=serializer.validated_data["parecer"]
        )

        return Response(RequerimentoSerializer(req_atualizado).data, status=status.HTTP_200_OK)

