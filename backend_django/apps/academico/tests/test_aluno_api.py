"""
Testes Automatizados do CRUD de Alunos (APITestCase).
Conformidade CIS Controls IG1: Validações de entrada estritas e paginação anti-DoS.
"""
from rest_framework import status
from rest_framework.test import APITestCase
from apps.academico.models import Aluno, Curso


class AlunoAPITests(APITestCase):
    def setUp(self):
        self.curso = Curso.objects.create(
            codigo="TSI-TEST-ALUNO",
            nome="Tecnologia em Sistemas para Internet",
            modalidade="Superior",
            campus="João Pessoa",
        )
        self.aluno = Aluno.objects.create(
            matricula="20241014040088",
            nome="Carlos Eduardo Santos",
            email="carlos.eduardo@academico.ifpb.edu.br",
            cpf="11144477735",
            campus="João Pessoa",
            periodo_atual=2,
            cra=85.0,
            situacao="Matriculado",
            curso=self.curso,
        )

    def test_status_endpoint_retorna_online_200(self):
        response = self.client.get("/api/status")
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data["status"], "online")
        self.assertIn("SUAP IFPB", response.data["service"])

    def test_create_aluno_sucesso_201(self):
        payload = {
            "matricula": "20241014040099",
            "nome": "Amanda Silveira",
            "email": "amanda.silveira@academico.ifpb.edu.br",
            "cpf": "52998224725",
            "campus": "João Pessoa",
            "periodoAtual": 1,
            "cra": 80.0,
            "situacao": "Matriculado",
            "cursoId": str(self.curso.id),
        }
        response = self.client.post("/api/alunos", payload, format="json")
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(response.data["matricula"], "20241014040099")
        self.assertEqual(response.data["nome"], "Amanda Silveira")

    def test_create_aluno_matricula_duplicada_retorna_400(self):
        payload = {
            "matricula": "20241014040088",  # Já existente no setUp
            "nome": "Outro Aluno",
            "email": "outro.aluno@academico.ifpb.edu.br",
            "cpf": "52998224725",
        }
        response = self.client.post("/api/alunos", payload, format="json")
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
        self.assertIn("error", response.data)

    def test_list_alunos_com_paginacao_retorna_200(self):
        response = self.client.get("/api/alunos")
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        # Salvaguarda CIS Controls IG1: retorno paginado estruturado
        self.assertIn("results", response.data)
        self.assertIn("count", response.data)
        self.assertGreaterEqual(response.data["count"], 1)

    def test_get_aluno_por_uuid_retorna_200(self):
        response = self.client.get(f"/api/alunos/{self.aluno.id}")
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data["matricula"], "20241014040088")

    def test_get_aluno_por_matricula_polimorfica_retorna_200(self):
        response = self.client.get("/api/alunos/20241014040088")
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data["matricula"], "20241014040088")

    def test_update_aluno_sucesso_200(self):
        payload = {
            "nome": "Carlos Eduardo Santos Atualizado",
            "cra": 92.0,
            "periodoAtual": 3,
        }
        response = self.client.put(f"/api/alunos/{self.aluno.id}", payload, format="json")
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data["nome"], "Carlos Eduardo Santos Atualizado")
        self.assertEqual(response.data["cra"], 92.0)
        self.assertEqual(response.data["periodoAtual"], 3)

    def test_delete_aluno_sucesso_204(self):
        aluno_id = str(self.aluno.id)
        response = self.client.delete(f"/api/alunos/{aluno_id}")
        self.assertEqual(response.status_code, status.HTTP_204_NO_CONTENT)

        # Consulta subsequente deve retornar 404 Not Found
        get_res = self.client.get(f"/api/alunos/{aluno_id}")
        self.assertEqual(get_res.status_code, status.HTTP_404_NOT_FOUND)

