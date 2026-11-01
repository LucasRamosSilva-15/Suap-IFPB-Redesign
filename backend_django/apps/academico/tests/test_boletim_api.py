"""
Testes Automatizados de Regras Acadêmicas e Emissão do Boletim (APITestCase).
Verifica a regra dos 25% de faltas, média parcial e final do IFPB.
"""
from rest_framework import status
from rest_framework.test import APITestCase
from apps.academico.models import Curso, Disciplina, Aluno, MatriculaDisciplina


class BoletimAPITests(APITestCase):
    def setUp(self):
        self.curso = Curso.objects.create(
            codigo="TSI-BOLETIM",
            nome="Tecnologia em Sistemas para Internet",
            modalidade="Superior",
            campus="João Pessoa",
        )
        self.d1 = Disciplina.objects.create(
            codigo="DISC-01",
            nome="Engenharia de Software",
            carga_horaria=80,
            periodo_recomendado=2,
            curso=self.curso,
        )
        self.d2 = Disciplina.objects.create(
            codigo="DISC-02",
            nome="Sistemas Operacionais",
            carga_horaria=60,
            periodo_recomendado=3,
            curso=self.curso,
        )
        self.aluno = Aluno.objects.create(
            matricula="20241014040777",
            nome="Juliana Cavalcanti",
            email="juliana.cavalcanti@academico.ifpb.edu.br",
            cpf="11144477735",
            campus="João Pessoa",
            periodo_atual=2,
            cra=90.0,
            curso=self.curso,
        )

        # Matrícula 1: Aprovada por Média (80 e 90, 4 faltas em 80 aulas = 95% frequência)
        self.m1 = MatriculaDisciplina.objects.create(
            aluno=self.aluno,
            disciplina=self.d1,
            periodo_letivo="2026.1",
            nota1=80.0,
            nota2=90.0,
            total_aulas=80,
            faltas=4,
        )

        # Matrícula 2: Em Risco de Faltas (60 aulas -> 25% = 15 faltas permitidas; aluna tem 14 faltas!)
        self.m2 = MatriculaDisciplina.objects.create(
            aluno=self.aluno,
            disciplina=self.d2,
            periodo_letivo="2026.1",
            nota1=70.0,
            nota2=None,
            total_aulas=60,
            faltas=14,
        )

    def test_get_boletim_calcula_medias_frequencia_e_risco_200(self):
        response = self.client.get(f"/api/alunos/{self.aluno.id}/boletim?periodo=2026.1")
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data["alunoId"], str(self.aluno.id))
        self.assertEqual(len(response.data["disciplinas"]), 2)

        # Validação Disciplina 1
        d1_dto = next(d for d in response.data["disciplinas"] if d["disciplinaId"] == str(self.d1.id))
        self.assertEqual(d1_dto["mediaParcial"], 85.0)
        self.assertEqual(d1_dto["percentualFrequencia"], 95.0)
        self.assertFalse(d1_dto["estaEmRiscoFaltas"])
        self.assertEqual(d1_dto["situacao"], "Aprovado por Média")

        # Validação Disciplina 2 (Regra dos 25% de faltas acionada)
        d2_dto = next(d for d in response.data["disciplinas"] if d["disciplinaId"] == str(self.d2.id))
        self.assertEqual(d2_dto["limiteMaximoFaltas"], 15)
        self.assertEqual(d2_dto["faltasRestantes"], 1)
        self.assertTrue(d2_dto["estaEmRiscoFaltas"])

        # Resumo Estatístico do Período
        resumo = response.data["resumo"]
        self.assertEqual(resumo["totalDisciplinas"], 2)
        self.assertEqual(resumo["aprovadas"], 1)
        self.assertEqual(resumo["emRiscoFaltas"], 1)
        self.assertEqual(resumo["cursando"], 1)

    def test_get_boletim_por_matricula_retorna_200(self):
        response = self.client.get("/api/alunos/20241014040777/boletim")
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data["matricula"], "20241014040777")
        self.assertEqual(len(response.data["disciplinas"]), 2)

    def test_get_boletim_aluno_inexistente_retorna_404(self):
        response = self.client.get("/api/alunos/999999999999/boletim")
        self.assertEqual(response.status_code, status.HTTP_404_NOT_FOUND)

