import { IMatriculaDisciplinaRepository } from '../../domain/repositories/IMatriculaDisciplinaRepository';
import { MatriculaDisciplina, SituacaoDisciplina } from '../../domain/entities/MatriculaDisciplina';
import { MatriculaDisciplinaModel } from '../models/MatriculaDisciplinaModel';

export class SequelizeMatriculaDisciplinaRepository implements IMatriculaDisciplinaRepository {
  private toDomain(model: MatriculaDisciplinaModel): MatriculaDisciplina {
    return new MatriculaDisciplina({
      id: model.id,
      alunoId: model.alunoId,
      disciplinaId: model.disciplinaId,
      periodoLetivo: model.periodoLetivo,
      nota1: model.nota1,
      nota2: model.nota2,
      notaFinal: model.notaFinal,
      totalAulas: model.totalAulas,
      faltas: model.faltas,
      situacao: model.situacao as SituacaoDisciplina,
    });
  }

  async create(mat: MatriculaDisciplina): Promise<MatriculaDisciplina> {
    const created = await MatriculaDisciplinaModel.create({
      alunoId: mat.alunoId,
      disciplinaId: mat.disciplinaId,
      periodoLetivo: mat.periodoLetivo,
      nota1: mat.nota1,
      nota2: mat.nota2,
      notaFinal: mat.notaFinal,
      totalAulas: mat.totalAulas,
      faltas: mat.faltas,
      situacao: mat.situacao,
    });
    return this.toDomain(created);
  }

  async findById(id: string): Promise<MatriculaDisciplina | null> {
    const found = await MatriculaDisciplinaModel.findByPk(id, { include: ['disciplina', 'aluno'] });
    if (!found) return null;
    return this.toDomain(found);
  }

  async findByAlunoId(alunoId: string, periodoLetivo?: string): Promise<MatriculaDisciplina[]> {
    const where: any = { alunoId };
    if (periodoLetivo) where.periodoLetivo = periodoLetivo;
    const list = await MatriculaDisciplinaModel.findAll({
      where,
      include: ['disciplina'],
      order: [['createdAt', 'ASC']],
    });
    return list.map((item) => this.toDomain(item));
  }

  async update(mat: MatriculaDisciplina): Promise<MatriculaDisciplina> {
    if (!mat.id) throw new Error('ID da matrícula obrigatório para atualização.');
    await MatriculaDisciplinaModel.update(
      {
        nota1: mat.nota1,
        nota2: mat.nota2,
        notaFinal: mat.notaFinal,
        faltas: mat.faltas,
        situacao: mat.situacao,
      },
      { where: { id: mat.id } }
    );
    const updated = await this.findById(mat.id);
    if (!updated) throw new Error('Erro ao buscar matrícula atualizada.');
    return updated;
  }
}

