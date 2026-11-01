"""
Modelo de Domínio: Requerimento
Representa os requerimentos e protocolos acadêmicos emitidos pelos alunos no SUAP.
"""
from __future__ import annotations

import random
import uuid
from django.core.exceptions import ValidationError
from django.db import models
from django.utils import timezone


class TipoRequerimento(models.TextChoices):
    TRANCAMENTO = 'Trancamento de Matrícula', 'Trancamento de Matrícula'
    JUSTIFICATIVA_FALTA = 'Justificativa de Falta', 'Justificativa de Falta'
    APROVEITAMENTO_ESTUDOS = 'Aproveitamento de Estudos', 'Aproveitamento de Estudos'
    SEGUNDA_CHAMADA = 'Segunda Chamada de Avaliação', 'Segunda Chamada de Avaliação'
    DECLARACAO_VINCULO = 'Declaração de Vínculo', 'Declaração de Vínculo'
    REVISAO_NOTA = 'Revisão de Nota', 'Revisão de Nota'


class StatusRequerimento(models.TextChoices):
    PENDENTE = 'Pendente', 'Pendente'
    EM_ANALISE = 'Em Análise', 'Em Análise'
    DEFERIDO = 'Deferido', 'Deferido'
    INDEFERIDO = 'Indeferido', 'Indeferido'
    CANCELADO = 'Cancelado', 'Cancelado'


def gerar_novo_protocolo() -> str:
    """Gera um protocolo único no padrão REQ-YYYY-XXXXXX."""
    ano = timezone.now().year
    sufixo = random.randint(100000, 999999)
    return f"REQ-{ano}-{sufixo}"


class Requerimento(models.Model):
    """
    Entidade Requerimento do domínio acadêmico.
    """
    id = models.UUIDField(
        primary_key=True,
        default=uuid.uuid4,
        editable=False,
        help_text="Identificador único (UUIDv4) do requerimento."
    )
    protocolo = models.CharField(
        max_length=30,
        unique=True,
        default=gerar_novo_protocolo,
        help_text="Código único do protocolo do processo."
    )
    aluno = models.ForeignKey(
        'academico.Aluno',
        on_delete=models.CASCADE,
        related_name='requerimentos',
        help_text="Aluno solicitante do requerimento."
    )
    tipo = models.CharField(
        max_length=50,
        choices=TipoRequerimento.choices,
        help_text="Tipo institucional da solicitação acadêmica."
    )
    justificativa = models.TextField(
        help_text="Texto explicativo detalhado informando o motivo da solicitação."
    )
    status = models.CharField(
        max_length=30,
        choices=StatusRequerimento.choices,
        default=StatusRequerimento.PENDENTE,
        help_text="Situação atual de tramitação do protocolo."
    )
    parecer_coordenacao = models.TextField(
        null=True,
        blank=True,
        help_text="Despacho emitido pela coordenação ou setor competente."
    )
    anexo_url = models.CharField(
        max_length=255,
        null=True,
        blank=True,
        help_text="Caminho ou link para documento anexo comprobatório."
    )
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = 'requerimentos'
        ordering = ['-created_at']
        verbose_name = 'Requerimento'
        verbose_name_plural = 'Requerimentos'

    def __str__(self) -> str:
        return f"{self.protocolo} - {self.tipo} ({self.aluno.nome})"

    def clean(self) -> None:
        """Validação estrita de domínio (CIS Controls IG1 - input validation)."""
        super().clean()
        if not self.justificativa or len(self.justificativa.strip()) < 10:
            raise ValidationError(
                {'justificativa': 'A justificativa do requerimento deve ter pelo menos 10 caracteres.'}
            )

    def deferir(self, parecer: str) -> None:
        """Marca o requerimento como deferido com parecer."""
        self.status = StatusRequerimento.DEFERIDO
        self.parecer_coordenacao = parecer
        self.save(update_fields=['status', 'parecer_coordenacao', 'updated_at'])

    def indeferir(self, motivo: str) -> None:
        """Marca o requerimento como indeferido com justificativa do indeferimento."""
        self.status = StatusRequerimento.INDEFERIDO
        self.parecer_coordenacao = motivo
        self.save(update_fields=['status', 'parecer_coordenacao', 'updated_at'])

