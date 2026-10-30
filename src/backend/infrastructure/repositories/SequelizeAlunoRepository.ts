import { Op } from 'sequelize';
import { IAlunoRepository } from '../../domain/repositories/IAlunoRepository';
import { Aluno, SituacaoAluno } from '../../domain/entities/Aluno';
import { AlunoModel } from '../models/AlunoModel';

export class SequelizeAlunoRepository implements IAlunoRepository {
  private toDomain(model: AlunoModel): Aluno {
    return new Aluno({
      id: model.id,
      matricula: model.matricula,
      nome: model.nome,
      email: model.email,
      cpf: model.cpf,
      campus: model.campus,
      periodoAtual: model.periodoAtual,
      cra: model.cra,
      situacao: model.situacao as SituacaoAluno,
      cursoId: model.cursoId,
      fotoUrl: model.fotoUrl,
      senhaHash: model.senhaHash,
    });
  }

  async create(aluno: Aluno): Promise<Aluno> {
    const created = await AlunoModel.create({
      matricula: aluno.matricula,
      nome: aluno.nome,
      email: aluno.email,
      cpf: aluno.cpf,
      campus: aluno.campus,
      periodoAtual: aluno.periodoAtual,
      cra: aluno.cra,
      situacao: aluno.situacao,
      cursoId: aluno.cursoId,
      fotoUrl: aluno.fotoUrl,
      senhaHash: aluno.senhaHash,
    });
    return this.toDomain(created);
  }

  async findById(id: string): Promise<Aluno | null> {
    const found = await AlunoModel.findByPk(id, { include: ['curso'] });
    if (!found) return null;
    return this.toDomain(found);
  }

  async findByMatricula(matricula: string): Promise<Aluno | null> {
    const found = await AlunoModel.findOne({ where: { matricula }, include: ['curso'] });
    if (!found) return null;
    return this.toDomain(found);
  }

  async findByEmail(email: string): Promise<Aluno | null> {
    const found = await AlunoModel.findOne({ where: { email }, include: ['curso'] });
    if (!found) return null;
    return this.toDomain(found);
  }

  async findByMatriculaOuEmail(identificador: string): Promise<Aluno | null> {
    const found = await AlunoModel.findOne({
      where: {
        [Op.or]: [{ matricula: identificador }, { email: identificador }],
      },
      include: ['curso'],
    });
    if (!found) return null;
    return this.toDomain(found);
  }

  async findAll(): Promise<Aluno[]> {
    const list = await AlunoModel.findAll({ include: ['curso'] });
    return list.map((item) => this.toDomain(item));
  }

  async update(aluno: Aluno): Promise<Aluno> {
    if (!aluno.id) throw new Error('ID do aluno obrigatório para atualização.');
    await AlunoModel.update(
      {
        nome: aluno.nome,
        email: aluno.email,
        campus: aluno.campus,
        periodoAtual: aluno.periodoAtual,
        cra: aluno.cra,
        situacao: aluno.situacao,
        cursoId: aluno.cursoId,
        fotoUrl: aluno.fotoUrl,
        senhaHash: aluno.senhaHash,
      },
      { where: { id: aluno.id } }
    );
    const updated = await this.findById(aluno.id);
    if (!updated) throw new Error('Erro ao buscar aluno atualizado.');
    return updated;
  }

  async delete(id: string): Promise<boolean> {
    const deletedCount = await AlunoModel.destroy({ where: { id } });
    return deletedCount > 0;
  }
}
