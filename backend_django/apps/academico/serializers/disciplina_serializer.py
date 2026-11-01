"""
Serializer do Modelo Disciplina.
"""
from __future__ import annotations

from rest_framework import serializers
from apps.academico.models import Disciplina, Curso
from apps.academico.serializers.sanitization import sanitizar_string


class DisciplinaSerializer(serializers.ModelSerializer):
    cargaHoraria = serializers.IntegerField(source="carga_horaria", default=60)
    periodoRecomendado = serializers.IntegerField(source="periodo_recomendado", default=1)
    cursoId = serializers.PrimaryKeyRelatedField(
        source="curso",
        queryset=Curso.objects.all(),
        required=False,
        allow_null=True
    )
    createdAt = serializers.DateTimeField(source="created_at", read_only=True)
    updatedAt = serializers.DateTimeField(source="updated_at", read_only=True)

    class Meta:
        model = Disciplina
        fields = [
            "id",
            "codigo",
            "nome",
            "cargaHoraria",
            "periodoRecomendado",
            "cursoId",
            "createdAt",
            "updatedAt",
        ]

    def validate_codigo(self, value: str) -> str:
        codigo = sanitizar_string(value).upper()
        if not codigo:
            raise serializers.ValidationError("O código da disciplina é obrigatório.")
        return codigo

    def validate_nome(self, value: str) -> str:
        nome = sanitizar_string(value)
        if len(nome) < 3:
            raise serializers.ValidationError("O nome da disciplina deve ter pelo menos 3 caracteres.")
        return nome

