"""
Views para Autenticação e Verificação de Estado da API.
"""
from __future__ import annotations

from django.utils import timezone
from rest_framework import status
from rest_framework.exceptions import AuthenticationFailed
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.request import Request
from rest_framework.response import Response
from rest_framework.views import APIView

from apps.academico.serializers import LoginSerializer, RegisterSerializer
from apps.academico.services import AuthService


class LoginView(APIView):
    """
    POST /api/auth/login
    Autentica o aluno utilizando Matrícula ou E-mail institucional.
    """
    permission_classes = [AllowAny]

    def post(self, request: Request) -> Response:
        serializer = LoginSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        try:
            resultado = AuthService.autenticar_aluno(
                identificador=serializer.validated_data["identificador"],
                senha=serializer.validated_data["senha"]
            )
            return Response(resultado, status=status.HTTP_200_OK)
        except AuthenticationFailed as exc:
            return Response({"error": str(exc.detail)}, status=status.HTTP_401_UNAUTHORIZED)


class RegisterView(APIView):
    """
    POST /api/auth/register
    Registra um novo aluno ou ativa uma conta importada (Primeiro Acesso).
    """
    permission_classes = [AllowAny]

    def post(self, request: Request) -> Response:
        serializer = RegisterSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        resultado = AuthService.registrar_aluno(
            matricula=serializer.validated_data["matricula"],
            nome=serializer.validated_data["nome"],
            email=serializer.validated_data["email"],
            cpf=serializer.validated_data["cpf"],
            senha=serializer.validated_data["senha"],
            campus=serializer.validated_data.get("campus", "João Pessoa"),
            curso_id=serializer.validated_data.get("cursoId")
        )
        return Response(resultado, status=status.HTTP_201_CREATED)


class MeView(APIView):
    """
    GET /api/auth/me
    Retorna os dados do aluno associado ao token JWT ativo.
    """
    permission_classes = [IsAuthenticated]

    def get(self, request: Request) -> Response:
        aluno = getattr(request.user, "aluno", None)
        if not aluno:
            return Response({"error": "Perfil de aluno não vinculado."}, status=status.HTTP_404_NOT_FOUND)

        return Response({
            "message": "Autenticado",
            "usuario": AuthService.formatar_usuario_dto(aluno)
        }, status=status.HTTP_200_OK)


class StatusView(APIView):
    """
    GET /api/status
    Health-check do backend.
    """
    permission_classes = [AllowAny]

    def get(self, request: Request) -> Response:
        return Response({
            "status": "online",
            "service": "SUAP IFPB Redesign Backend API (Django/DRF)",
            "timestamp": timezone.now().isoformat(),
            "version": "1.0.0"
        }, status=status.HTTP_200_OK)

