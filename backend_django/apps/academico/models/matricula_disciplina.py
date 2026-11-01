"""
Modelo de Domínio: MatriculaDisciplina
Representa o vínculo entre um Aluno e uma Disciplina em determinado período letivo,
encapsulando as regras acadêmicas oficiais do IFPB (cálculo de médias, faltas e situação).
"""
from __future__ import annotations

import math
import uuid
from typing import Optional
from django.db import models


class SituacaoDisciplina(models.TextChoices):
    CURSANDO = 'Cursando', 'Cursando'
    APROVADO_POR_MEDIA = 'Aprovado por Média', 'Aprovado por Média'
    APROVADO_NO_EXAME_FINAL = 'Aprovado no Exame Final', 'Aprovado no Exame Final'
    EXAME_FINAL = 'Exame Final', 'Exame Final'
    REPROVADO_POR_MEDIA = 'Reprovado por Média', 'Reprovado por Média'
    REPROVADO_POR_FALTA = 'Reprovado por Falta', 'Reprovado por Falta'
    TRANCADO = 'Trancado', 'Trancado'


class MatriculaDisciplina(models.Model):
    """
    Entidade Matrícula em Disciplina do domínio acadêmico.
    """
    id = models.UUIDField(
        primary_key=True,
        default=uuid.uuid4,
        editable=False,
        help_text="Identificador único (UUIDv4) do vínculo."
    )
    aluno = models.ForeignKey(
        'academico.Aluno',
        on_delete=models.CASCADE,
        related_name='matriculas',
        help_text="Aluno matriculado na disciplina."
    )
    disciplina = models.ForeignKey(
        'academico.Disciplina',
        on_delete=models.CASCADE,
        related_name='matriculas',
        help_text="Disciplina cursada."
    )
    periodo_letivo = models.CharField(
        max_length=20,
        default='2026.1',
        help_text="Período acadêmico de referência (ex: 2026.1)."
    )
    nota1 = models.FloatField(
        null=True,
        blank=True,
        help_text="Nota da primeira avaliação (0.0 a 100.0)."
    )
    nota2 = models.FloatField(
        null=True,
        blank=True,
        help_text="Nota da segunda avaliação (0.0 a 100.0)."
    )
    nota_final = models.FloatField(
        null=True,
        blank=True,
        help_text="Nota do exame final (se aplicável, 0.0 a 100.0)."
    )
    total_aulas = models.PositiveIntegerField(
        default=60,
        help_text="Total de aulas ministradas previstas na disciplina."
    )
    faltas = models.PositiveIntegerField(
        default=0,
        help_text="Quantidade de faltas registradas pelo aluno."
    )
    situacao = models.CharField(
        max_length=35,
        choices=SituacaoDisciplina.choices,
        default=SituacaoDisciplina.CURSANDO,
        help_text="Status acadêmico atual nesta disciplina."
    )
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = 'matricula_disciplinas'
        unique_together = ('aluno', 'disciplina', 'periodo_letivo')
        ordering = ['periodo_letivo', 'disciplina__nome']
        verbose_name = 'Matrícula em Disciplina'
        verbose_name_plural = 'Matrículas em Disciplinas'

    def __str__(self) -> str:
        return f"{self.aluno.nome} - {self.disciplina.nome} ({self.periodo_letivo})"

    @property
    def limite_maximo_faltas(self) -> int:
        """
        Regra IFPB: limite de faltas é 25% do total de aulas.
        """
        return math.floor(self.total_aulas * 0.25)

    @property
    def faltas_restantes(self) -> int:
        """
        Quantidade de faltas que o aluno ainda pode ter antes de reprovar por frequência.
        """
        return max(0, self.limite_maximo_faltas - self.faltas)

    @property
    def percentual_frequencia(self) -> float:
        """
        Calcula o percentual de presença com 1 casa decimal de precisão.
        """
        if self.total_aulas == 0:
            return 100.0
        frequencia = ((self.total_aulas - self.faltas) / self.total_aulas) * 100.0
        return max(0.0, round(frequencia, 1))

    @property
    def esta_em_risco_faltas(self) -> bool:
        """
        Verifica se o aluno está a 2 ou menos faltas do limite de reprovação.
        """
        return self.faltas_restantes <= 2 and self.faltas <= self.limite_maximo_faltas

    @property
    def media_parcial(self) -> Optional[float]:
        """
        Média aritmética simples entre Nota 1 e Nota 2.
        """
        if self.nota1 is None or self.nota2 is None:
            return None
        return round((self.nota1 + self.nota2) / 2.0, 1)

    @property
    def media_final(self) -> Optional[float]:
        """
        Regra IFPB:
        - Se MP >= 70 ou MP < 40: MF = MP
        - Se 40 <= MP < 70 e realizou Exame Final: MF = (MP * 0.6) + (NotaFinal * 0.4)
        """
        mp = self.media_parcial
        if mp is None:
            return None

        if mp >= 70.0 or mp < 40.0:
            return mp

        if self.nota_final is not None:
            mf = (mp * 0.6) + (self.nota_final * 0.4)
            return round(mf, 1)

        return mp

    def atualizar_situacao(self) -> None:
        """
        Atualiza o status acadêmico da matrícula com base nas faltas e notas.
        """
        if self.faltas > self.limite_maximo_faltas:
            self.situacao = SituacaoDisciplina.REPROVADO_POR_FALTA
            return

        mp = self.media_parcial
        if mp is None:
            self.situacao = SituacaoDisciplina.CURSANDO
            return

        if mp >= 70.0:
            self.situacao = SituacaoDisciplina.APROVADO_POR_MEDIA
            return

        if mp < 40.0:
            self.situacao = SituacaoDisciplina.REPROVADO_POR_MEDIA
            return

        # 40.0 <= MP < 70.0 -> Necessário Exame Final
        if self.nota_final is None:
            self.situacao = SituacaoDisciplina.EXAME_FINAL
            return

        mf = self.media_final
        if mf is not None and mf >= 50.0:
            self.situacao = SituacaoDisciplina.APROVADO_NO_EXAME_FINAL
        else:
            self.situacao = SituacaoDisciplina.REPROVADO_POR_MEDIA

    def save(self, *args, **kwargs) -> None:
        """
        Garante que a situação esteja sempre sincronizada antes de persistir no banco.
        """
        self.atualizar_situacao()
        super().save(*args, **kwargs)

