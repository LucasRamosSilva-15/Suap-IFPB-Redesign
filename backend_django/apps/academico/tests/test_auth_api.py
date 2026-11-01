"""
Testes Automatizados de Autenticação & Sessão JWT (APITestCase).
Conformidade CIS Controls IG1: Verificação de credenciais, token JWT e proteção contra vazamento.
"""
from rest_framework import status
from rest_framework.test import APITestCase
from apps.academico.models import Aluno, Curso


class AuthAPITests(APITestCase):
    def setUp(self):
        self.curso = Curso.objects.create(
            codigo="TSI-TEST",
            nome="Tecnologia em Sistemas para Internet",
            modalidade="Superior",
            campus="João Pessoa",
        )
        self.aluno = Aluno.objects.create(
            matricula="20251014040111",
            nome="Gabriel Medeiros",
            email="gabriel.medeiros@academico.ifpb.edu.br",
            cpf="11144477735",
            campus="João Pessoa",
            curso=self.curso,
        )
        self.aluno.set_password("minhasenhasupersaudavel")
        self.aluno.save()

    def test_register_novo_aluno_retorna_201_e_jwt(self):
        payload = {
            "matricula": "20251014040222",
            "nome": "Mariana Fonseca",
            "email": "mariana.fonseca@academico.ifpb.edu.br",
            "cpf": "52998224725",
            "senha": "senhaSegura123",
            "campus": "João Pessoa",
            "cursoId": str(self.curso.id),
        }
        response = self.client.post("/api/auth/register", payload, format="json")
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertIn("token", response.data)
        self.assertIn("usuario", response.data)
        self.assertEqual(response.data["usuario"]["matricula"], "20251014040222")
        self.assertNotIn("senha_hash", response.data["usuario"])
        self.assertNotIn("senha", response.data["usuario"])

    def test_register_rejeita_senha_curta_400(self):
        payload = {
            "matricula": "20251014040333",
            "nome": "Aluno Senha Curta",
            "email": "aluno.curto@academico.ifpb.edu.br",
            "cpf": "52998224725",
            "senha": "123",
        }
        response = self.client.post("/api/auth/register", payload, format="json")
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
        self.assertIn("error", response.data)

    def test_register_rejeita_cpf_invalido_400(self):
        payload = {
            "matricula": "20251014040444",
            "nome": "Aluno CPF Invalido",
            "email": "aluno.invalido@academico.ifpb.edu.br",
            "cpf": "111.111.111-11",
            "senha": "senhaSegura123",
        }
        response = self.client.post("/api/auth/register", payload, format="json")
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
        self.assertIn("error", response.data)

    def test_login_com_matricula_retorna_200_e_jwt(self):
        payload = {
            "identificador": "20251014040111",
            "senha": "minhasenhasupersaudavel",
        }
        response = self.client.post("/api/auth/login", payload, format="json")
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn("token", response.data)
        self.assertEqual(response.data["usuario"]["matricula"], "20251014040111")

    def test_login_com_email_institucional_retorna_200(self):
        payload = {
            "identificador": "gabriel.medeiros@academico.ifpb.edu.br",
            "senha": "minhasenhasupersaudavel",
        }
        response = self.client.post("/api/auth/login", payload, format="json")
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn("token", response.data)
        self.assertEqual(response.data["usuario"]["email"], "gabriel.medeiros@academico.ifpb.edu.br")

    def test_login_rejeita_senha_incorreta_401(self):
        payload = {
            "identificador": "20251014040111",
            "senha": "senha_completamente_errada",
        }
        response = self.client.post("/api/auth/login", payload, format="json")
        self.assertEqual(response.status_code, status.HTTP_401_UNAUTHORIZED)
        self.assertIn("error", response.data)
        self.assertIn("Credenciais inválidas", response.data["error"])

    def test_login_rejeita_usuario_inexistente_401(self):
        payload = {
            "identificador": "999999999999",
            "senha": "qualquersenha",
        }
        response = self.client.post("/api/auth/login", payload, format="json")
        self.assertEqual(response.status_code, status.HTTP_401_UNAUTHORIZED)
        self.assertIn("error", response.data)
        self.assertIn("Credenciais inválidas", response.data["error"])

    def test_me_autenticado_com_jwt_retorna_200(self):
        login_res = self.client.post(
            "/api/auth/login",
            {"identificador": "20251014040111", "senha": "minhasenhasupersaudavel"},
            format="json",
        )
        token = login_res.data["token"]

        self.client.credentials(HTTP_AUTHORIZATION=f"Bearer {token}")
        response = self.client.get("/api/auth/me")
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data["usuario"]["matricula"], "20251014040111")

    def test_me_sem_token_retorna_401(self):
        self.client.credentials()  # Remove credenciais
        response = self.client.get("/api/auth/me")
        self.assertEqual(response.status_code, status.HTTP_401_UNAUTHORIZED)

