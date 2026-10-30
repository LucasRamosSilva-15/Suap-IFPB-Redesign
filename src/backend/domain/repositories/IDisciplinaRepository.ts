import { Disciplina } from '../entities/Disciplina';

export interface IDisciplinaRepository {
  create(disciplina: Disciplina): Promise<Disciplina>;
  findById(id: string): Promise<Disciplina | null>;
  findByCodigo(codigo: string): Promise<Disciplina | null>;
  findAll(cursoId?: string): Promise<Disciplina[]>;
}

