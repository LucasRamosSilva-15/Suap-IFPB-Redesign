"""
Testes Automatizados de Requerimentos & Processos Estudantis (APITestCase).
"""
import re
from rest_framework import status
from rest_framework.test import APITestCase
from apps.academico.models import Aluno, Curso, Requerimento, StatusRequerimento


class RequerimentoAPITests(APITestCase):
    def setUp(self):
        self.curso = Curso.objects.create(
            codigo="TSI-REQ",
            nome="Tecnologia em Sistemas para Internet",
            modalidade="Superior",
            campus="João Pessoa",
        )
        self.aluno = Aluno.objects.create(
            matricula="20241014040555",
            nome="Ana Beatriz Mendes",
            email="ana.mendes@academico.ifpb.edu.br",
            cpf="11144477735",
            campus="João Pessoa",
            periodo_atual=1,
            curso=self.curso,
        )

    def test_create_requerimento_sucesso_201(self):
        payload = {
            "alunoId": str(self.aluno.id),
            "tipo": "Trancamento de Matrícula",
            "justificativa": "Motivos de transferência de cidade por razões de trabalho.",
        }
        response = self.client.post("/api/requerimentos", payload, format="json")
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertIn("id", response.data)
        self.assertIn("protocolo", response.data)
        self.assertEqual(response.data["status"], "Pendente")
        self.assertTrue(re.match(r"^REQ-\d{4}-\d{6}$", response.data["protocolo"]))

    def test_create_requerimento_rejeita_justificativa_curta_400(self):
        payload = {
            "alunoId": str(self.aluno.id),
            "tipo": "Trancamento de Matrícula",
            "justificativa": "Curto",
        }
        response = self.client.post("/api/requerimentos", payload, format="json")
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
        self.assertIn("error", response.data)

    def test_list_requerimentos_por_aluno_id_retorna_200(self):
        req = Requerimento.objects.create(
            aluno=self.aluno,
            tipo="Justificativa de Falta",
            justificativa="Consulta médica odontológica com atestado anexado.",
        )
        response = self.client.get(f"/api/requerimentos?alunoId={self.aluno.id}")
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        # Suporta paginação estruturada (CIS IG1)
        results = response.data["results"] if "results" in response.data else response.data
        self.assertEqual(len(results), 1)
        self.assertEqual(results[0]["id"], str(req.id))

    def test_list_requerimentos_por_matricula_retorna_200(self):
        req = Requerimento.objects.create(
            aluno=self.aluno,
            tipo="Declaração de Vínculo",
            justificativa="Necessário para fins de estágio em órgão governamental.",
        )
        response = self.client.get("/api/requerimentos?matricula=20241014040555")
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        results = response.data["results"] if "results" in response.data else response.data
        self.assertEqual(len(results), 1)
        self.assertEqual(results[0]["id"], str(req.id))

    def test_tramitar_requerimento_deferido_200(self):
        req = Requerimento.objects.create(
            aluno=self.aluno,
            tipo="Justificativa de Falta",
            justificativa="Atestado médico anexado para abono de faltas do período.",
        )
        payload = {
            "status": "Deferido",
            "parecer": "Solicitação analisada e aprovada pela coordenação do curso.",
        }
        response = self.client.patch(f"/api/requerimentos/{req.id}/tramitar", payload, format="json")
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data["status"], "Deferido")
        self.assertIn("aprovada pela coordenação", response.data["parecerCoordenacao"])

    def test_tramitar_rejeita_status_invalido_400(self):
        req = Requerimento.objects.create(
            aluno=self.aluno,
            tipo="Justificativa de Falta",
            justificativa="Atestado médico anexado para abono de faltas do período.",
        )
        payload = {
            "status": "STATUS_INVENTADO",
            "parecer": "Parecer qualquer.",
        }
        response = self.client.patch(f"/api/requerimentos/{req.id}/tramitar", payload, format="json")
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)

    def test_tramitar_requerimento_inexistente_retorna_404(self):
        payload = {
            "status": "Deferido",
            "parecer": "Parecer qualquer.",
        }
        response = self.client.patch("/api/requerimentos/00000000-0000-0000-0000-000000000000/tramitar", payload, format="json")
        self.assertEqual(response.status_code, status.HTTP_404_NOT_FOUND)

