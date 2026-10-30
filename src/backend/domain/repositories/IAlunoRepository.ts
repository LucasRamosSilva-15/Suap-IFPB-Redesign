import { Aluno } from '../entities/Aluno';

export interface IAlunoRepository {
  create(aluno: Aluno): Promise<Aluno>;
  findById(id: string): Promise<Aluno | null>;
  findByMatricula(matricula: string): Promise<Aluno | null>;
  findByEmail(email: string): Promise<Aluno | null>;
  findByMatriculaOuEmail(identificador: string): Promise<Aluno | null>;
  findAll(): Promise<Aluno[]>;
  update(aluno: Aluno): Promise<Aluno>;
  delete(id: string): Promise<boolean>;
}
