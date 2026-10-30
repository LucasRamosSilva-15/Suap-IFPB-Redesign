import { IDisciplinaRepository } from '../../domain/repositories/IDisciplinaRepository';
import { Disciplina } from '../../domain/entities/Disciplina';
import { DisciplinaModel } from '../models/DisciplinaModel';

export class SequelizeDisciplinaRepository implements IDisciplinaRepository {
  private toDomain(model: DisciplinaModel): Disciplina {
    return new Disciplina({
      id: model.id,
      codigo: model.codigo,
      nome: model.nome,
      cargaHoraria: model.cargaHoraria,
      periodoRecomendado: model.periodoRecomendado,
      cursoId: model.cursoId,
    });
  }

  async create(disciplina: Disciplina): Promise<Disciplina> {
    const created = await DisciplinaModel.create({
      codigo: disciplina.codigo,
      nome: disciplina.nome,
      cargaHoraria: disciplina.cargaHoraria,
      periodoRecomendado: disciplina.periodoRecomendado,
      cursoId: disciplina.cursoId,
    });
    return this.toDomain(created);
  }

  async findById(id: string): Promise<Disciplina | null> {
    const found = await DisciplinaModel.findByPk(id);
    if (!found) return null;
    return this.toDomain(found);
  }

  async findByCodigo(codigo: string): Promise<Disciplina | null> {
    const found = await DisciplinaModel.findOne({ where: { codigo } });
    if (!found) return null;
    return this.toDomain(found);
  }

  async findAll(cursoId?: string): Promise<Disciplina[]> {
    const where = cursoId ? { cursoId } : {};
    const list = await DisciplinaModel.findAll({ where });
    return list.map((item) => this.toDomain(item));
  }
}

