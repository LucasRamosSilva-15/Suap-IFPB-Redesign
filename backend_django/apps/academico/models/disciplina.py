"""
Modelo de Domínio: Disciplina
Representa os componentes curriculares oferecidos pelos cursos do IFPB.
"""
from __future__ import annotations

import uuid
from django.db import models


class Disciplina(models.Model):
    """
    Entidade Disciplina do domínio acadêmico.
    """
    id = models.UUIDField(
        primary_key=True,
        default=uuid.uuid4,
        editable=False,
        help_text="Identificador único (UUIDv4) da disciplina."
    )
    codigo = models.CharField(
        max_length=20,
        unique=True,
        help_text="Código institucional único da disciplina (ex: TIN.0054)."
    )
    nome = models.CharField(
        max_length=150,
        help_text="Nome descritivo da disciplina."
    )
    carga_horaria = models.PositiveIntegerField(
        default=60,
        help_text="Carga horária total da disciplina em horas-aula."
    )
    periodo_recomendado = models.PositiveSmallIntegerField(
        default=1,
        help_text="Período sugerido na matriz curricular do curso."
    )
    curso = models.ForeignKey(
        'academico.Curso',
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name='disciplinas',
        help_text="Curso ao qual esta disciplina pertence na matriz."
    )
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = 'disciplinas'
        ordering = ['periodo_recomendado', 'nome']
        verbose_name = 'Disciplina'
        verbose_name_plural = 'Disciplinas'

    def __str__(self) -> str:
        return f"{self.codigo} - {self.nome}"

