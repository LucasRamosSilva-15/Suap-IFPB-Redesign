"""
Serviço do Boletim Escolar (Use Case de Consulta e Consolidação Acadêmica).
Calcula frequências, médias parciais e finais, alertas de risco de reprovação
e resumo consolidado do período letivo.
"""
from __future__ import annotations

import uuid
from typing import Any, Dict, List
from rest_framework.exceptions import NotFound

from apps.academico.models import Aluno, MatriculaDisciplina


class BoletimService:
    """
    Consolidador das notas, faltas e situação acadêmica das disciplinas do aluno.
    """

    @classmethod
    def obter_boletim(cls, identificador: str, periodo_letivo: str = "2026.1") -> Dict[str, Any]:
        """
        Localiza o aluno por UUID ou Matrícula e consolida o boletim do período letivo.
        """
        aluno = None
        # Verifica se o identificador é um UUID válido
        try:
            val_uuid = uuid.UUID(identificador)
            aluno = Aluno.objects.filter(id=val_uuid).first()
        except (ValueError, TypeError):
            pass

        # Se não encontrou por UUID, busca por matrícula
        if not aluno:
            aluno = Aluno.objects.filter(matricula=identificador).first()

        if not aluno:
            raise NotFound("Aluno não encontrado para emissão do boletim.")

        matriculas = (
            MatriculaDisciplina.objects.filter(
                aluno=aluno,
                periodo_letivo=periodo_letivo
            )
            .select_related("disciplina")
            .order_by("disciplina__periodo_recomendado", "disciplina__nome")
        )

        disciplinas_dto: List[Dict[str, Any]] = []

        for mat in matriculas:
            disciplinas_dto.append({
                "matriculaDisciplinaId": str(mat.id),
                "disciplinaId": str(mat.disciplina.id),
                "codigo": mat.disciplina.codigo,
                "nome": mat.disciplina.nome,
                "cargaHoraria": mat.disciplina.carga_horaria,
                "periodoLetivo": mat.periodo_letivo,
                "nota1": mat.nota1,
                "nota2": mat.nota2,
                "notaFinal": mat.nota_final,
                "mediaParcial": mat.media_parcial,
                "mediaFinal": mat.media_final,
                "totalAulas": mat.total_aulas,
                "faltas": mat.faltas,
                "limiteMaximoFaltas": mat.limite_maximo_faltas,
                "faltasRestantes": mat.faltas_restantes,
                "percentualFrequencia": mat.percentual_frequencia,
                "estaEmRiscoFaltas": mat.esta_em_risco_faltas,
                "situacao": mat.situacao,
            })

        aprovadas = sum(1 for d in disciplinas_dto if "Aprovado" in d["situacao"])
        em_risco = sum(1 for d in disciplinas_dto if d["estaEmRiscoFaltas"])
        cursando = sum(1 for d in disciplinas_dto if d["situacao"] in ["Cursando", "Exame Final"])

        return {
            "alunoId": str(aluno.id),
            "nome": aluno.nome,
            "matricula": aluno.matricula,
            "curso": aluno.curso.nome if aluno.curso else "Sistemas para Internet",
            "campus": aluno.campus,
            "periodoLetivo": periodo_letivo,
            "cra": float(aluno.cra),
            "disciplinas": disciplinas_dto,
            "resumo": {
                "totalDisciplinas": len(disciplinas_dto),
                "aprovadas": aprovadas,
                "emRiscoFaltas": em_risco,
                "cursando": cursando,
            },
        }

