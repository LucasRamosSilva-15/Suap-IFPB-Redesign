"""
Serializer do Modelo Aluno.
Garante a não-exposição de senhas ou hashes criptográficos e validação estrita (CIS Controls IG1).
"""
from __future__ import annotations

from rest_framework import serializers
from apps.academico.models import Aluno, Curso
from apps.academico.validators import validar_cpf, validar_matricula
from apps.academico.serializers.sanitization import sanitizar_string


class AlunoSerializer(serializers.ModelSerializer):
    periodoAtual = serializers.IntegerField(source="periodo_atual", default=1)
    cra = serializers.FloatField(default=0.0)
    cursoId = serializers.PrimaryKeyRelatedField(
        source="curso",
        queryset=Curso.objects.all(),
        required=False,
        allow_null=True
    )
    fotoUrl = serializers.CharField(source="foto_url", required=False, allow_null=True, allow_blank=True)
    senha = serializers.CharField(write_only=True, required=False, min_length=6)
    createdAt = serializers.DateTimeField(source="created_at", read_only=True)
    updatedAt = serializers.DateTimeField(source="updated_at", read_only=True)

    class Meta:
        model = Aluno
        fields = [
            "id",
            "matricula",
            "nome",
            "email",
            "cpf",
            "campus",
            "periodoAtual",
            "cra",
            "situacao",
            "cursoId",
            "fotoUrl",
            "senha",
            "createdAt",
            "updatedAt",
        ]

    def validate_matricula(self, value: str) -> str:
        matricula_limpa = sanitizar_string(value)
        validar_matricula(matricula_limpa)
        return matricula_limpa

    def validate_cpf(self, value: str) -> str:
        cpf_limpo = sanitizar_string(value)
        validar_cpf(cpf_limpo)
        return cpf_limpo

    def validate_nome(self, value: str) -> str:
        nome_limpo = sanitizar_string(value)
        if len(nome_limpo) < 3:
            raise serializers.ValidationError("O nome do aluno deve ter no mínimo 3 caracteres.")
        return nome_limpo

    def create(self, validated_data: dict) -> Aluno:
        senha = validated_data.pop("senha", None)
        aluno = Aluno(**validated_data)
        if senha:
            aluno.set_password(senha)
        aluno.save()
        return aluno

    def update(self, instance: Aluno, validated_data: dict) -> Aluno:
        senha = validated_data.pop("senha", None)
        for attr, value in validated_data.items():
            setattr(instance, attr, value)
        if senha:
            instance.set_password(senha)
        instance.save()
        return instance

