
import apps.academico.models.requerimento
import apps.academico.validators.cpf
import apps.academico.validators.matricula
import django.db.models.deletion
import uuid
from django.db import migrations, models

class Migration(migrations.Migration):

    initial = True

    dependencies = [
    ]

    operations = [
        migrations.CreateModel(
            name='Curso',
            fields=[
                ('id', models.UUIDField(default=uuid.uuid4, editable=False, help_text='Identificador único imutável (UUIDv4).', primary_key=True, serialize=False)),
                ('codigo', models.CharField(db_index=True, help_text='Código institucional do curso (ex: TSI, ENG-COMP).', max_length=20, unique=True)),
                ('nome', models.CharField(help_text='Nome oficial do curso conforme matriz do MEC/SUAP.', max_length=150)),
                ('modalidade', models.CharField(choices=[('Superior', 'Superior'), ('Técnico Integrado', 'Técnico Integrado'), ('Subsequente', 'Subsequente'), ('Pós-Graduação', 'Pós-Graduação')], default='Superior', help_text='Nível/modalidade educacional.', max_length=30)),
                ('campus', models.CharField(default='João Pessoa', help_text='Campus sede de vinculação do curso.', max_length=100)),
                ('carga_horaria_total', models.PositiveIntegerField(default=2160, help_text='Carga horária total integralizada em horas de aula.')),
                ('total_periodos', models.PositiveSmallIntegerField(default=6, help_text='Quantidade regulamentar de períodos/semestres da matriz.')),
                ('created_at', models.DateTimeField(auto_now_add=True, help_text='Data e hora do registro inicial.')),
                ('updated_at', models.DateTimeField(auto_now=True, help_text='Data e hora da última modificação.')),
            ],
            options={
                'verbose_name': 'Curso',
                'verbose_name_plural': 'Cursos',
                'db_table': 'cursos',
                'ordering': ['codigo'],
            },
        ),
        migrations.CreateModel(
            name='Aluno',
            fields=[
                ('id', models.UUIDField(default=uuid.uuid4, editable=False, help_text='Identificador único imutável (UUIDv4).', primary_key=True, serialize=False)),
                ('matricula', models.CharField(db_index=True, help_text='Matrícula institucional única (ex: 20241014040001).', max_length=20, unique=True, validators=[apps.academico.validators.matricula.validar_matricula])),
                ('nome', models.CharField(help_text='Nome civil completo do discente.', max_length=150)),
                ('email', models.EmailField(db_index=True, help_text='E-mail institucional (@academico.ifpb.edu.br) ou pessoal auditado.', max_length=150, unique=True)),
                ('cpf', models.CharField(db_index=True, help_text='Cadastro de Pessoa Física validado matematicamente.', max_length=14, unique=True, validators=[apps.academico.validators.cpf.validar_cpf])),
                ('campus', models.CharField(default='João Pessoa', help_text='Campus do Instituto Federal ao qual a matrícula está vinculada.', max_length=100)),
                ('periodo_atual', models.PositiveSmallIntegerField(default=1, help_text='Semestre/período de referência acadêmica atual.')),
                ('cra', models.FloatField(default=0.0, help_text='Coeficiente de Rendimento Acadêmico Acumulado (0.00 a 100.00).')),
                ('situacao', models.CharField(choices=[('Matriculado', 'Matriculado'), ('Trancado', 'Trancado'), ('Formado', 'Formado'), ('Evadido', 'Evadido')], default='Matriculado', help_text='Estado atual da matrícula do discente.', max_length=30)),
                ('foto_url', models.CharField(blank=True, help_text='Caminho ou URL da fotografia institucional do discente.', max_length=255, null=True)),
                ('senha_hash', models.CharField(blank=True, help_text='Hash criptográfico seguro da senha (algoritmo bcrypt).', max_length=255, null=True)),
                ('created_at', models.DateTimeField(auto_now_add=True, help_text='Data e hora do cadastro institucional.')),
                ('updated_at', models.DateTimeField(auto_now=True, help_text='Data e hora da última atualização cadastral.')),
                ('curso', models.ForeignKey(blank=True, help_text='Curso de vinculação acadêmica.', null=True, on_delete=django.db.models.deletion.SET_NULL, related_name='alunos', to='academico.curso')),
            ],
            options={
                'verbose_name': 'Aluno',
                'verbose_name_plural': 'Alunos',
                'db_table': 'alunos',
                'ordering': ['nome'],
            },
        ),
        migrations.CreateModel(
            name='Disciplina',
            fields=[
                ('id', models.UUIDField(default=uuid.uuid4, editable=False, help_text='Identificador único (UUIDv4) da disciplina.', primary_key=True, serialize=False)),
                ('codigo', models.CharField(help_text='Código institucional único da disciplina (ex: TIN.0054).', max_length=20, unique=True)),
                ('nome', models.CharField(help_text='Nome descritivo da disciplina.', max_length=150)),
                ('carga_horaria', models.PositiveIntegerField(default=60, help_text='Carga horária total da disciplina em horas-aula.')),
                ('periodo_recomendado', models.PositiveSmallIntegerField(default=1, help_text='Período sugerido na matriz curricular do curso.')),
                ('created_at', models.DateTimeField(auto_now_add=True)),
                ('updated_at', models.DateTimeField(auto_now=True)),
                ('curso', models.ForeignKey(blank=True, help_text='Curso ao qual esta disciplina pertence na matriz.', null=True, on_delete=django.db.models.deletion.SET_NULL, related_name='disciplinas', to='academico.curso')),
            ],
            options={
                'verbose_name': 'Disciplina',
                'verbose_name_plural': 'Disciplinas',
                'db_table': 'disciplinas',
                'ordering': ['periodo_recomendado', 'nome'],
            },
        ),
        migrations.CreateModel(
            name='MatriculaDisciplina',
            fields=[
                ('id', models.UUIDField(default=uuid.uuid4, editable=False, help_text='Identificador único (UUIDv4) do vínculo.', primary_key=True, serialize=False)),
                ('periodo_letivo', models.CharField(default='2026.1', help_text='Período acadêmico de referência (ex: 2026.1).', max_length=20)),
                ('nota1', models.FloatField(blank=True, help_text='Nota da primeira avaliação (0.0 a 100.0).', null=True)),
                ('nota2', models.FloatField(blank=True, help_text='Nota da segunda avaliação (0.0 a 100.0).', null=True)),
                ('nota_final', models.FloatField(blank=True, help_text='Nota do exame final (se aplicável, 0.0 a 100.0).', null=True)),
                ('total_aulas', models.PositiveIntegerField(default=60, help_text='Total de aulas ministradas previstas na disciplina.')),
                ('faltas', models.PositiveIntegerField(default=0, help_text='Quantidade de faltas registradas pelo aluno.')),
                ('situacao', models.CharField(choices=[('Cursando', 'Cursando'), ('Aprovado por Média', 'Aprovado por Média'), ('Aprovado no Exame Final', 'Aprovado no Exame Final'), ('Exame Final', 'Exame Final'), ('Reprovado por Média', 'Reprovado por Média'), ('Reprovado por Falta', 'Reprovado por Falta'), ('Trancado', 'Trancado')], default='Cursando', help_text='Status acadêmico atual nesta disciplina.', max_length=35)),
                ('created_at', models.DateTimeField(auto_now_add=True)),
                ('updated_at', models.DateTimeField(auto_now=True)),
                ('aluno', models.ForeignKey(help_text='Aluno matriculado na disciplina.', on_delete=django.db.models.deletion.CASCADE, related_name='matriculas', to='academico.aluno')),
                ('disciplina', models.ForeignKey(help_text='Disciplina cursada.', on_delete=django.db.models.deletion.CASCADE, related_name='matriculas', to='academico.disciplina')),
            ],
            options={
                'verbose_name': 'Matrícula em Disciplina',
                'verbose_name_plural': 'Matrículas em Disciplinas',
                'db_table': 'matricula_disciplinas',
                'ordering': ['periodo_letivo', 'disciplina__nome'],
            },
        ),
        migrations.CreateModel(
            name='Requerimento',
            fields=[
                ('id', models.UUIDField(default=uuid.uuid4, editable=False, help_text='Identificador único (UUIDv4) do requerimento.', primary_key=True, serialize=False)),
                ('protocolo', models.CharField(default=apps.academico.models.requerimento.gerar_novo_protocolo, help_text='Código único do protocolo do processo.', max_length=30, unique=True)),
                ('tipo', models.CharField(choices=[('Trancamento de Matrícula', 'Trancamento de Matrícula'), ('Justificativa de Falta', 'Justificativa de Falta'), ('Aproveitamento de Estudos', 'Aproveitamento de Estudos'), ('Segunda Chamada de Avaliação', 'Segunda Chamada de Avaliação'), ('Declaração de Vínculo', 'Declaração de Vínculo'), ('Revisão de Nota', 'Revisão de Nota')], help_text='Tipo institucional da solicitação acadêmica.', max_length=50)),
                ('justificativa', models.TextField(help_text='Texto explicativo detalhado informando o motivo da solicitação.')),
                ('status', models.CharField(choices=[('Pendente', 'Pendente'), ('Em Análise', 'Em Análise'), ('Deferido', 'Deferido'), ('Indeferido', 'Indeferido'), ('Cancelado', 'Cancelado')], default='Pendente', help_text='Situação atual de tramitação do protocolo.', max_length=30)),
                ('parecer_coordenacao', models.TextField(blank=True, help_text='Despacho emitido pela coordenação ou setor competente.', null=True)),
                ('anexo_url', models.CharField(blank=True, help_text='Caminho ou link para documento anexo comprobatório.', max_length=255, null=True)),
                ('created_at', models.DateTimeField(auto_now_add=True)),
                ('updated_at', models.DateTimeField(auto_now=True)),
                ('aluno', models.ForeignKey(help_text='Aluno solicitante do requerimento.', on_delete=django.db.models.deletion.CASCADE, related_name='requerimentos', to='academico.aluno')),
            ],
            options={
                'verbose_name': 'Requerimento',
                'verbose_name_plural': 'Requerimentos',
                'db_table': 'requerimentos',
                'ordering': ['-created_at'],
            },
        ),
        migrations.AddIndex(
            model_name='aluno',
            index=models.Index(fields=['matricula', 'email'], name='alunos_matricu_11ca75_idx'),
        ),
        migrations.AlterUniqueTogether(
            name='matriculadisciplina',
            unique_together={('aluno', 'disciplina', 'periodo_letivo')},
        ),
    ]
