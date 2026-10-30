import { Requerimento } from '../entities/Requerimento';

export interface IRequerimentoRepository {
  create(requerimento: Requerimento): Promise<Requerimento>;
  findById(id: string): Promise<Requerimento | null>;
  findByProtocolo(protocolo: string): Promise<Requerimento | null>;
  findByAlunoId(alunoId: string): Promise<Requerimento[]>;
  findAll(): Promise<Requerimento[]>;
  update(requerimento: Requerimento): Promise<Requerimento>;
}

