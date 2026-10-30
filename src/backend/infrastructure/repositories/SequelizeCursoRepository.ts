import { ICursoRepository } from '../../domain/repositories/ICursoRepository';
import { Curso } from '../../domain/entities/Curso';
import { CursoModel } from '../models/CursoModel';

export class SequelizeCursoRepository implements ICursoRepository {
  private toDomain(model: CursoModel): Curso {
    return new Curso({
      id: model.id,
      codigo: model.codigo,
      nome: model.nome,
      modalidade: model.modalidade as any,
      campus: model.campus,
      cargaHorariaTotal: model.cargaHorariaTotal,
      totalPeriodos: model.totalPeriodos,
    });
  }

  async create(curso: Curso): Promise<Curso> {
    const created = await CursoModel.create({
      codigo: curso.codigo,
      nome: curso.nome,
      modalidade: curso.modalidade,
      campus: curso.campus,
      cargaHorariaTotal: curso.cargaHorariaTotal,
      totalPeriodos: curso.totalPeriodos,
    });
    return this.toDomain(created);
  }

  async findById(id: string): Promise<Curso | null> {
    const found = await CursoModel.findByPk(id);
    if (!found) return null;
    return this.toDomain(found);
  }

  async findByCodigo(codigo: string): Promise<Curso | null> {
    const found = await CursoModel.findOne({ where: { codigo } });
    if (!found) return null;
    return this.toDomain(found);
  }

  async findAll(): Promise<Curso[]> {
    const list = await CursoModel.findAll();
    return list.map((item) => this.toDomain(item));
  }
}

