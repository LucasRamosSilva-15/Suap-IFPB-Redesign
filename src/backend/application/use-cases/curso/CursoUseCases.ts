import { ICursoRepository } from '../../../domain/repositories/ICursoRepository';
import { Curso, CursoProps } from '../../../domain/entities/Curso';

export class CreateCursoUseCase {
  constructor(private cursoRepo: ICursoRepository) {}

  async execute(input: CursoProps): Promise<Curso> {
    const existing = await this.cursoRepo.findByCodigo(input.codigo);
    if (existing) throw new Error(`Curso com código ${input.codigo} já existe.`);
    const curso = new Curso(input);
    return await this.cursoRepo.create(curso);
  }
}

export class ListCursosUseCase {
  constructor(private cursoRepo: ICursoRepository) {}

  async execute(): Promise<Curso[]> {
    return await this.cursoRepo.findAll();
  }
}

