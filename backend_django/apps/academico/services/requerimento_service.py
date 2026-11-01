"""
Serviço de Tramitação de Requerimentos (Use Case de Processos Acadêmicos).
Gerencia os despachos da coordenação com auditoria e controle de status.
"""
from __future__ import annotations

from typing import Any
from rest_framework.exceptions import NotFound, ValidationError

from apps.academico.models import Requerimento, StatusRequerimento


class RequerimentoService:
    """
    Casos de uso para tramitação e despacho de requerimentos estudantis.
    """

    @classmethod
    def tramitar(cls, requerimento_id: str, novo_status: str, parecer: str) -> Requerimento:
        """
        Atualiza o status de um protocolo acadêmico emitindo despacho ou parecer oficial.
        """
        try:
            req = Requerimento.objects.select_related("aluno").get(id=requerimento_id)
        except (Requerimento.DoesNotExist, ValueError):
            raise NotFound("Requerimento não encontrado.")

        status_validos = [choice[0] for choice in StatusRequerimento.choices]
        if novo_status not in status_validos:
            raise ValidationError(
                f"Status '{novo_status}' inválido. Valores aceitos: {', '.join(status_validos)}."
            )

        if not parecer or not parecer.strip():
            raise ValidationError("O parecer ou despacho da coordenação é obrigatório para tramitação.")

        parecer_limpo = parecer.strip()

        if novo_status == StatusRequerimento.DEFERIDO:
            req.deferir(parecer_limpo)
        elif novo_status == StatusRequerimento.INDEFERIDO:
            req.indeferir(parecer_limpo)
        else:
            req.status = novo_status
            req.parecer_coordenacao = parecer_limpo
            req.save(update_fields=["status", "parecer_coordenacao", "updated_at"])

        return req

