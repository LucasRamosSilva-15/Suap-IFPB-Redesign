"""Modelo de Domínio para Curso Institucional do IFPB."""

import uuid
from typing import ClassVar
from django.db import models


class ModalidadeCurso(models.TextChoices):
    SUPERIOR = 'Superior', 'Superior'
    TECNICO_INTEGRADO = 'Técnico Integrado', 'Técnico Integrado'
    SUBSEQUENTE = 'Subsequente', 'Subsequente'
    POS_GRADUACAO = 'Pós-Graduação', 'Pós-Graduação'


class Curso(models.Model):
    """Representa a oferta de curso em um campus do Instituto Federal."""

    id: models.UUIDField = models.UUIDField(
        primary_key=True,
        default=uuid.uuid4,
        editable=False,
        help_text='Identificador único imutável (UUIDv4).'
    )
    codigo: models.CharField = models.CharField(
        max_length=20,
        unique=True,
        db_index=True,
        help_text='Código institucional do curso (ex: TSI, ENG-COMP).'
    )
    nome: models.CharField = models.CharField(
        max_length=150,
        help_text='Nome oficial do curso conforme matriz do MEC/SUAP.'
    )
    modalidade: models.CharField = models.CharField(
        max_length=30,
        choices=ModalidadeCurso.choices,
        default=ModalidadeCurso.SUPERIOR,
        help_text='Nível/modalidade educacional.'
    )
    campus: models.CharField = models.CharField(
        max_length=100,
        default='João Pessoa',
        help_text='Campus sede de vinculação do curso.'
    )
    carga_horaria_total: models.PositiveIntegerField = models.PositiveIntegerField(
        default=2160,
        help_text='Carga horária total integralizada em horas de aula.'
    )
    total_periodos: models.PositiveSmallIntegerField = models.PositiveSmallIntegerField(
        default=6,
        help_text='Quantidade regulamentar de períodos/semestres da matriz.'
    )
    created_at: models.DateTimeField = models.DateTimeField(
        auto_now_add=True,
        help_text='Data e hora do registro inicial.'
    )
    updated_at: models.DateTimeField = models.DateTimeField(
        auto_now=True,
        help_text='Data e hora da última modificação.'
    )

    class Meta:
        db_table = 'cursos'
        verbose_name = 'Curso'
        verbose_name_plural = 'Cursos'
        ordering = ['codigo']

    def __str__(self) -> str:
        return f'{self.codigo} - {self.nome} ({self.campus})'

