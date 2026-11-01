"""
Serializers do Modelo Requerimento.
"""
from __future__ import annotations

from rest_framework import serializers
from apps.academico.models import Requerimento, Aluno, StatusRequerimento
from apps.academico.serializers.sanitization import sanitizar_string


class RequerimentoSerializer(serializers.ModelSerializer):
    alunoId = serializers.PrimaryKeyRelatedField(
        source="aluno",
        queryset=Aluno.objects.all(),
        required=True
    )
    parecerCoordenacao = serializers.CharField(
        source="parecer_coordenacao",
        required=False,
        allow_null=True,
        allow_blank=True
    )
    anexoUrl = serializers.CharField(
        source="anexo_url",
        required=False,
        allow_null=True,
        allow_blank=True
    )
    createdAt = serializers.DateTimeField(source="created_at", read_only=True)
    updatedAt = serializers.DateTimeField(source="updated_at", read_only=True)

    class Meta:
        model = Requerimento
        fields = [
            "id",
            "protocolo",
            "alunoId",
            "tipo",
            "justificativa",
            "status",
            "parecerCoordenacao",
            "anexoUrl",
            "createdAt",
            "updatedAt",
        ]
        read_only_fields = ["protocolo", "status", "parecerCoordenacao", "createdAt", "updatedAt"]

    def validate_justificativa(self, value: str) -> str:
        justificativa_limpa = sanitizar_string(value)
        if len(justificativa_limpa) < 10:
            raise serializers.ValidationError("A justificativa do requerimento deve ter pelo menos 10 caracteres.")
        return justificativa_limpa


class TramitarRequerimentoSerializer(serializers.Serializer):
    status = serializers.ChoiceField(choices=StatusRequerimento.choices)
    parecer = serializers.CharField(min_length=3)

    def validate_parecer(self, value: str) -> str:
        parecer_limpo = sanitizar_string(value)
        if not parecer_limpo:
            raise serializers.ValidationError("O parecer ou despacho é obrigatório.")
        return parecer_limpo

