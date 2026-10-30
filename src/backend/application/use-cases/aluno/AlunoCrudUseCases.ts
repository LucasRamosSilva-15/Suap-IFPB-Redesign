import { IAlunoRepository } from '../../../domain/repositories/IAlunoRepository';
import { Aluno } from '../../../domain/entities/Aluno';

export class GetAlunoByIdUseCase {
  constructor(private alunoRepository: IAlunoRepository) {}

  async execute(id: string): Promise<Aluno> {
    const aluno = await this.alunoRepository.findById(id);
    if (!aluno) {
      throw new Error('Aluno não encontrado.');
    }
    return aluno;
  }
}

export class ListAlunosUseCase {
  constructor(private alunoRepository: IAlunoRepository) {}

  async execute(): Promise<Aluno[]> {
    return await this.alunoRepository.findAll();
  }
}

export class UpdateAlunoUseCase {
  constructor(private alunoRepository: IAlunoRepository) {}

  async execute(id: string, input: Partial<Aluno>): Promise<Aluno> {
    const existing = await this.alunoRepository.findById(id);
    if (!existing) {
      throw new Error('Aluno não encontrado.');
    }

    if (input.nome) existing.nome = input.nome;
    if (input.email) existing.email = input.email;
    if (input.campus) existing.campus = input.campus;
    if (input.periodoAtual !== undefined) existing.periodoAtual = input.periodoAtual;
    if (input.cra !== undefined) existing.cra = input.cra;
    if (input.situacao) existing.situacao = input.situacao;
    if (input.cursoId) existing.cursoId = input.cursoId;

    return await this.alunoRepository.update(existing);
  }
}

export class DeleteAlunoUseCase {
  constructor(private alunoRepository: IAlunoRepository) {}

  async execute(id: string): Promise<boolean> {
    const existing = await this.alunoRepository.findById(id);
    if (!existing) {
      throw new Error('Aluno não encontrado.');
    }
    return await this.alunoRepository.delete(id);
  }
}

