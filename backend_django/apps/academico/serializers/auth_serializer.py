"""
Serializers para Operações de Autenticação (Login e Registro).
"""
from __future__ import annotations

from rest_framework import serializers
from apps.academico.validators import validar_cpf, validar_matricula
from apps.academico.serializers.sanitization import sanitizar_string


class LoginSerializer(serializers.Serializer):
    identificador = serializers.CharField(required=True, min_length=3)
    senha = serializers.CharField(required=True, write_only=True)

    def validate_identificador(self, value: str) -> str:
        identificador = sanitizar_string(value)
        if not identificador:
            raise serializers.ValidationError("Informe a matrícula ou e-mail institucional.")
        return identificador


class RegisterSerializer(serializers.Serializer):
    matricula = serializers.CharField(required=True)
    nome = serializers.CharField(required=True, min_length=3)
    email = serializers.EmailField(required=True)
    cpf = serializers.CharField(required=True)
    senha = serializers.CharField(required=True, write_only=True, min_length=6)
    campus = serializers.CharField(required=False, default="João Pessoa")
    cursoId = serializers.CharField(required=False, allow_null=True, allow_blank=True)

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
            raise serializers.ValidationError("O nome deve ter no mínimo 3 caracteres.")
        return nome_limpo

