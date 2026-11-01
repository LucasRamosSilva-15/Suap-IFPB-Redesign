"""
Comando de Gerenciamento Django: seed_data
Popula o banco de dados do SUAP IFPB com cursos, disciplinas, aluno Lucas Ramos,
matrículas em disciplinas com notas/frequências e protocolos de requerimentos.
"""
from django.core.management.base import BaseCommand
from apps.academico.models import (
    Curso,
    ModalidadeCurso,
    Disciplina,
    Aluno,
    MatriculaDisciplina,
    SituacaoDisciplina,
    Requerimento,
    StatusRequerimento,
)


class Command(BaseCommand):
    help = "Popula a base de dados com registros acadêmicos iniciais para paridade com o Node.js."

    def handle(self, *args, **options):
        if Curso.objects.filter(codigo="CST-TSI-JP").exists():
            self.stdout.write(self.style.WARNING("Base de dados já se encontra populada."))
            return

        self.stdout.write("🌱 Populando dados acadêmicos iniciais do IFPB...")

        # 1. Cursos
        tsi = Curso.objects.create(
            codigo="CST-TSI-JP",
            nome="Curso Superior de Tecnologia em Sistemas para Internet",
            modalidade=ModalidadeCurso.SUPERIOR,
            campus="João Pessoa",
            carga_horaria_total=2200,
            total_periodos=6,
        )

        Curso.objects.create(
            codigo="BACH-ENG-CG",
            nome="Bacharelado em Engenharia de Computação",
            modalidade=ModalidadeCurso.SUPERIOR,
            campus="Campina Grande",
            carga_horaria_total=3600,
            total_periodos=10,
        )

        # 2. Disciplinas
        d1 = Disciplina.objects.create(
            codigo="TSI-POO",
            nome="Programação Orientada a Objetos",
            carga_horaria=80,
            periodo_recomendado=2,
            curso=tsi,
        )
        d2 = Disciplina.objects.create(
            codigo="TSI-BD",
            nome="Banco de Dados e Persistência",
            carga_horaria=80,
            periodo_recomendado=3,
            curso=tsi,
        )
        d3 = Disciplina.objects.create(
            codigo="TSI-ARQ",
            nome="Arquitetura de Software e Microsserviços",
            carga_horaria=60,
            periodo_recomendado=4,
            curso=tsi,
        )
        d4 = Disciplina.objects.create(
            codigo="TSI-DEVWEB",
            nome="Desenvolvimento Web Avançado (Next.js & React)",
            carga_horaria=80,
            periodo_recomendado=4,
            curso=tsi,
        )

        # 3. Aluno Protótipo
        aluno = Aluno.objects.create(
            matricula="20241014040001",
            nome="Lucas Ramos",
            email="lucas.ramos@academico.ifpb.edu.br",
            cpf="11144477735",
            campus="João Pessoa",
            periodo_atual=4,
            cra=87.5,
            situacao="Matriculado",
            curso=tsi,
            foto_url="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&h=200&fit=crop&crop=face",
        )
        aluno.set_password("senha123")
        aluno.save()

        # 4. Matrículas no Período Letivo Vigente (2026.1)
        MatriculaDisciplina.objects.create(
            aluno=aluno,
            disciplina=d1,
            periodo_letivo="2026.1",
            nota1=95.0,
            nota2=90.0,
            total_aulas=80,
            faltas=4,
        )
        MatriculaDisciplina.objects.create(
            aluno=aluno,
            disciplina=d2,
            periodo_letivo="2026.1",
            nota1=82.0,
            nota2=None,
            total_aulas=80,
            faltas=8,
        )
        MatriculaDisciplina.objects.create(
            aluno=aluno,
            disciplina=d3,
            periodo_letivo="2026.1",
            nota1=75.0,
            nota2=70.0,
            total_aulas=60,
            faltas=14,  # Limite é 15 (25% de 60). Aluno tem 14 faltas: está em risco!
        )
        MatriculaDisciplina.objects.create(
            aluno=aluno,
            disciplina=d4,
            periodo_letivo="2026.1",
            nota1=98.0,
            nota2=None,
            total_aulas=80,
            faltas=2,
        )

        # 5. Requerimentos
        Requerimento.objects.create(
            protocolo="REQ-2026-104928",
            aluno=aluno,
            tipo="Declaração de Vínculo",
            justificativa="Necessário para renovação de estágio supervisionado em desenvolvimento de software.",
            status=StatusRequerimento.DEFERIDO,
            parecer_coordenacao="Documento homologado eletronicamente e liberado para emissão.",
        )
        Requerimento.objects.create(
            protocolo="REQ-2026-105831",
            aluno=aluno,
            tipo="Justificativa de Falta",
            justificativa="Ausência na aula do dia 15/04 devido a consulta médica especializada (atestado anexado).",
            status=StatusRequerimento.EM_ANALISE,
            parecer_coordenacao="Aguardando validação do atestado pelo setor médico do campus.",
        )

        self.stdout.write(self.style.SUCCESS("✅ Base de dados do SUAP IFPB populada com sucesso!"))

