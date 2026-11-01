"""Modelo de Domínio para Aluno/Discente do IFPB."""

import uuid
import bcrypt
from typing import Optional
from django.db import models
from ..validators import validar_cpf, validar_matricula


class SituacaoAluno(models.TextChoices):
    MATRICULADO = 'Matriculado', 'Matriculado'
    TRANCADO = 'Trancado', 'Trancado'
    FORMADO = 'Formado', 'Formado'
    EVADIDO = 'Evadido', 'Evadido'


class Aluno(models.Model):
    """Representa um discente com vínculo acadêmico ativo ou histórico no SUAP."""

    id: models.UUIDField = models.UUIDField(
        primary_key=True,
        default=uuid.uuid4,
        editable=False,
        help_text='Identificador único imutável (UUIDv4).'
    )
    matricula: models.CharField = models.CharField(
        max_length=20,
        unique=True,
        db_index=True,
        validators=[validar_matricula],
        help_text='Matrícula institucional única (ex: 20241014040001).'
    )
    nome: models.CharField = models.CharField(
        max_length=150,
        help_text='Nome civil completo do discente.'
    )
    email: models.EmailField = models.EmailField(
        max_length=150,
        unique=True,
        db_index=True,
        help_text='E-mail institucional (@academico.ifpb.edu.br) ou pessoal auditado.'
    )
    cpf: models.CharField = models.CharField(
        max_length=14,
        unique=True,
        db_index=True,
        validators=[validar_cpf],
        help_text='Cadastro de Pessoa Física validado matematicamente.'
    )
    campus: models.CharField = models.CharField(
        max_length=100,
        default='João Pessoa',
        help_text='Campus do Instituto Federal ao qual a matrícula está vinculada.'
    )
    periodo_atual: models.PositiveSmallIntegerField = models.PositiveSmallIntegerField(
        default=1,
        help_text='Semestre/período de referência acadêmica atual.'
    )
    cra: models.FloatField = models.FloatField(
        default=0.0,
        help_text='Coeficiente de Rendimento Acadêmico Acumulado (0.00 a 100.00).'
    )
    situacao: models.CharField = models.CharField(
        max_length=30,
        choices=SituacaoAluno.choices,
        default=SituacaoAluno.MATRICULADO,
        help_text='Estado atual da matrícula do discente.'
    )
    curso = models.ForeignKey(
        'academico.Curso',
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name='alunos',
        help_text='Curso de vinculação acadêmica.'
    )
    foto_url: models.CharField = models.CharField(
        max_length=255,
        null=True,
        blank=True,
        help_text='Caminho ou URL da fotografia institucional do discente.'
    )
    senha_hash: models.CharField = models.CharField(
        max_length=255,
        null=True,
        blank=True,
        help_text='Hash criptográfico seguro da senha (algoritmo bcrypt).'
    )
    created_at: models.DateTimeField = models.DateTimeField(
        auto_now_add=True,
        help_text='Data e hora do cadastro institucional.'
    )
    updated_at: models.DateTimeField = models.DateTimeField(
        auto_now=True,
        help_text='Data e hora da última atualização cadastral.'
    )

    class Meta:
        db_table = 'alunos'
        verbose_name = 'Aluno'
        verbose_name_plural = 'Alunos'
        ordering = ['nome']
        indexes = [
            models.Index(fields=['matricula', 'email']),
        ]

    def __str__(self) -> str:
        return f'{self.nome} ({self.matricula})'

    def set_password(self, raw_password: str) -> None:
        """Gera hash seguro da senha com bcrypt compatível com o backend Node.js."""
        salt = bcrypt.gensalt(rounds=10)
        hashed = bcrypt.hashpw(raw_password.encode('utf-8'), salt)
        self.senha_hash = hashed.decode('utf-8')

    def check_password(self, raw_password: str) -> bool:
        """Verifica se a senha em texto plano confere com o hash armazenado."""
        if not self.senha_hash or not raw_password:
            return False
        try:
            return bcrypt.checkpw(
                raw_password.encode('utf-8'),
                self.senha_hash.encode('utf-8')
            )
        except Exception:
            return False

