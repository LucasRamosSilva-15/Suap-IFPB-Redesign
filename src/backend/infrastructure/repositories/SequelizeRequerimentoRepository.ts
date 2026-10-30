import { IRequerimentoRepository } from '../../domain/repositories/IRequerimentoRepository';
import { Requerimento, TipoRequerimento, StatusRequerimento } from '../../domain/entities/Requerimento';
import { RequerimentoModel } from '../models/RequerimentoModel';

export class SequelizeRequerimentoRepository implements IRequerimentoRepository {
  private toDomain(model: RequerimentoModel): Requerimento {
    return new Requerimento({
      id: model.id,
      protocolo: model.protocolo,
      alunoId: model.alunoId,
      tipo: model.tipo as TipoRequerimento,
      justificativa: model.justificativa,
      status: model.status as StatusRequerimento,
      parecerCoordenacao: model.parecerCoordenacao,
      anexoUrl: model.anexoUrl,
      createdAt: (model as any).createdAt,
      updatedAt: (model as any).updatedAt,
    });
  }

  async create(req: Requerimento): Promise<Requerimento> {
    const created = await RequerimentoModel.create({
      protocolo: req.protocolo,
      alunoId: req.alunoId,
      tipo: req.tipo,
      justificativa: req.justificativa,
      status: req.status,
      parecerCoordenacao: req.parecerCoordenacao,
      anexoUrl: req.anexoUrl,
    });
    return this.toDomain(created);
  }

  async findById(id: string): Promise<Requerimento | null> {
    const found = await RequerimentoModel.findByPk(id, { include: ['aluno'] });
    if (!found) return null;
    return this.toDomain(found);
  }

  async findByProtocolo(protocolo: string): Promise<Requerimento | null> {
    const found = await RequerimentoModel.findOne({ where: { protocolo }, include: ['aluno'] });
    if (!found) return null;
    return this.toDomain(found);
  }

  async findByAlunoId(alunoId: string): Promise<Requerimento[]> {
    const list = await RequerimentoModel.findAll({ where: { alunoId }, order: [['createdAt', 'DESC']] });
    return list.map((item) => this.toDomain(item));
  }

  async findAll(): Promise<Requerimento[]> {
    const list = await RequerimentoModel.findAll({ include: ['aluno'], order: [['createdAt', 'DESC']] });
    return list.map((item) => this.toDomain(item));
  }

  async update(req: Requerimento): Promise<Requerimento> {
    if (!req.id) throw new Error('ID do requerimento obrigatório para atualização.');
    await RequerimentoModel.update(
      {
        status: req.status,
        parecerCoordenacao: req.parecerCoordenacao,
      },
      { where: { id: req.id } }
    );
    const updated = await this.findById(req.id);
    if (!updated) throw new Error('Erro ao buscar requerimento atualizado.');
    return updated;
  }
}

