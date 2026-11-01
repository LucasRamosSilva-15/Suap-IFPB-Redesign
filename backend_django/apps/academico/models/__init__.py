"""
Módulo de Modelos da Aplicação Acadêmico
Exporta todas as entidades do domínio para uso nos serializers, views e admin.
"""
from apps.academico.models.curso import Curso, ModalidadeCurso
from apps.academico.models.aluno import Aluno, SituacaoAluno
from apps.academico.models.disciplina import Disciplina
from apps.academico.models.matricula_disciplina import MatriculaDisciplina, SituacaoDisciplina
from apps.academico.models.requerimento import Requerimento, TipoRequerimento, StatusRequerimento

__all__ = [
    'Curso',
    'ModalidadeCurso',
    'Aluno',
    'SituacaoAluno',
    'Disciplina',
    'MatriculaDisciplina',
    'SituacaoDisciplina',
    'Requerimento',
    'TipoRequerimento',
    'StatusRequerimento',
]

