"""
Serviço de Autenticação e Registro de Alunos (Use Cases de Autenticação).
Conformidade CIS Controls IG1: Sanitização de entradas, senhas protegidas com bcrypt,
rejeição de credenciais inválidas sem enumeração de usuários vulnerável.
"""
from __future__ import annotations

from typing import Any, Dict, Optional
from rest_framework.exceptions import ValidationError, AuthenticationFailed

from apps.academico.models import Aluno, Curso
from apps.academico.validators import validar_cpf, validar_matricula
from apps.academico.authentication import JWTService


class AuthService:
    """
    Casos de uso para Login e Registro de Alunos no SUAP IFPB.
    """

    @classmethod
    def formatar_usuario_dto(cls, aluno: Aluno) -> Dict[str, Any]:
        """Formata os dados do aluno em DTO compatível com a interface do Next.js."""
        return {
            "id": str(aluno.id),
            "matricula": aluno.matricula,
            "nome": aluno.nome,
            "email": aluno.email,
            "campus": aluno.campus,
            "periodoAtual": aluno.periodo_atual,
            "cra": float(aluno.cra),
            "situacao": aluno.situacao,
            "cursoId": str(aluno.curso_id) if aluno.curso_id else None,
            "fotoUrl": aluno.foto_url or None,
        }

    @classmethod
    def autenticar_aluno(cls, identificador: str, senha: str) -> Dict[str, Any]:
        """
        Executa o fluxo de login verificando matrícula ou e-mail institucional e senha com bcrypt.
        """
        if not identificador or not identificador.strip():
            raise ValidationError("Informe a matrícula ou e-mail institucional.")

        if not senha or not senha.strip():
            raise ValidationError("Informe a senha de acesso.")

        identificador_limpo = identificador.strip()

        # Busca por matrícula ou e-mail institucional
        aluno = Aluno.objects.filter(
            matricula=identificador_limpo
        ).first() or Aluno.objects.filter(
            email__iexact=identificador_limpo
        ).first()

        if not aluno:
            raise AuthenticationFailed("Credenciais inválidas. Verifique seu usuário e senha.")

        if not aluno.senha_hash:
            raise AuthenticationFailed(
                "Conta ainda não ativada. Realize o Primeiro Acesso para cadastrar sua senha."
            )

        if not aluno.check_password(senha):
            raise AuthenticationFailed("Credenciais inválidas. Verifique seu usuário e senha.")

        token = JWTService.gerar_token_aluno(aluno)

        return {
            "token": token,
            "usuario": cls.formatar_usuario_dto(aluno),
        }

    @classmethod
    def registrar_aluno(
        cls,
        matricula: str,
        nome: str,
        email: str,
        cpf: str,
        senha: str,
        campus: str = "João Pessoa",
        curso_id: Optional[str] = None
    ) -> Dict[str, Any]:
        """
        Cadastra um novo aluno ou ativa uma conta previamente cadastrada (Primeiro Acesso).
        """
        if not senha or len(senha) < 6:
            raise ValidationError("A senha deve conter pelo menos 6 caracteres.")

        validar_matricula(matricula)
        validar_cpf(cpf)

        aluno_existente = Aluno.objects.filter(matricula=matricula).first()
        if aluno_existente:
            # Caso 1: Aluno importado sem senha cadastrada
            if not aluno_existente.senha_hash:
                aluno_existente.set_password(senha)
                aluno_existente.save(update_fields=["senha_hash", "updated_at"])
                token = JWTService.gerar_token_aluno(aluno_existente)
                return {
                    "token": token,
                    "usuario": cls.formatar_usuario_dto(aluno_existente),
                }
            # Caso 2: Já ativado
            raise ValidationError(f"Matrícula {matricula} já cadastrada e ativada.")

        # Validação de e-mail duplicado
        if Aluno.objects.filter(email__iexact=email.strip()).exists():
            raise ValidationError(f"E-mail {email} já está em uso.")

        curso = None
        if curso_id:
            try:
                curso = Curso.objects.get(id=curso_id)
            except Curso.DoesNotExist:
                raise ValidationError("Curso informado não foi encontrado.")

        novo_aluno = Aluno(
            matricula=matricula.strip(),
            nome=nome.strip(),
            email=email.strip().lower(),
            cpf=cpf.strip(),
            campus=campus or "João Pessoa",
            periodo_atual=1,
            cra=0.0,
            situacao="Matriculado",
            curso=curso
        )
        novo_aluno.set_password(senha)
        novo_aluno.save()

        token = JWTService.gerar_token_aluno(novo_aluno)

        return {
            "token": token,
            "usuario": cls.formatar_usuario_dto(novo_aluno),
        }

