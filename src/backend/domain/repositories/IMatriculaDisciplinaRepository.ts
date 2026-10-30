import { MatriculaDisciplina } from '../entities/MatriculaDisciplina';

export interface IMatriculaDisciplinaRepository {
  create(matricula: MatriculaDisciplina): Promise<MatriculaDisciplina>;
  findById(id: string): Promise<MatriculaDisciplina | null>;
  findByAlunoId(alunoId: string, periodoLetivo?: string): Promise<MatriculaDisciplina[]>;
  update(matricula: MatriculaDisciplina): Promise<MatriculaDisciplina>;
}

