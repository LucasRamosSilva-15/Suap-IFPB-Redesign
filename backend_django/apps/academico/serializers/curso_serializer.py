"""
Serializer do Modelo Curso.
Garante compatibilidade camelCase para a API consumida pelo Next.js.
"""
from __future__ import annotations

from rest_framework import serializers
from apps.academico.models import Curso
from apps.academico.serializers.sanitization import sanitizar_string


class CursoSerializer(serializers.ModelSerializer):
    cargaHorariaTotal = serializers.IntegerField(source="carga_horaria_total", default=2400)
    totalPeriodos = serializers.IntegerField(source="total_periodos", default=6)
    createdAt = serializers.DateTimeField(source="created_at", read_only=True)
    updatedAt = serializers.DateTimeField(source="updated_at", read_only=True)

    class Meta:
        model = Curso
        fields = [
            "id",
            "codigo",
            "nome",
            "modalidade",
            "campus",
            "cargaHorariaTotal",
            "totalPeriodos",
            "createdAt",
            "updatedAt",
        ]

    def validate_codigo(self, value: str) -> str:
        codigo = sanitizar_string(value).upper()
        if not codigo:
            raise serializers.ValidationError("O código do curso não pode ser vazio.")
        return codigo

    def validate_nome(self, value: str) -> str:
        nome = sanitizar_string(value)
        if len(nome) < 3:
            raise serializers.ValidationError("O nome do curso deve ter pelo menos 3 caracteres.")
        return nome

