import { Curso } from '../entities/Curso';

export interface ICursoRepository {
  create(curso: Curso): Promise<Curso>;
  findById(id: string): Promise<Curso | null>;
  findByCodigo(codigo: string): Promise<Curso | null>;
  findAll(): Promise<Curso[]>;
}

