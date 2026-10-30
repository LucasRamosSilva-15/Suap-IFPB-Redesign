import { IDisciplinaRepository } from '../../../domain/repositories/IDisciplinaRepository';
import { Disciplina, DisciplinaProps } from '../../../domain/entities/Disciplina';

export class CreateDisciplinaUseCase {
  constructor(private disciplinaRepo: IDisciplinaRepository) {}

  async execute(input: DisciplinaProps): Promise<Disciplina> {
    const existing = await this.disciplinaRepo.findByCodigo(input.codigo);
    if (existing) throw new Error(`Disciplina com código ${input.codigo} já existe.`);
    const disciplina = new Disciplina(input);
    return await this.disciplinaRepo.create(disciplina);
  }
}

export class ListDisciplinasUseCase {
  constructor(private disciplinaRepo: IDisciplinaRepository) {}

  async execute(cursoId?: string): Promise<Disciplina[]> {
    return await this.disciplinaRepo.findAll(cursoId);
  }
}

