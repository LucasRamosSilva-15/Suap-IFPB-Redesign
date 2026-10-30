import { IAlunoRepository } from '../../../domain/repositories/IAlunoRepository';
import { Aluno, AlunoProps } from '../../../domain/entities/Aluno';

export class CreateAlunoUseCase {
  constructor(private alunoRepository: IAlunoRepository) {}

  async execute(input: AlunoProps): Promise<Aluno> {
    const existing = await this.alunoRepository.findByMatricula(input.matricula);
    if (existing) {
      throw new Error(`Aluno com matrícula ${input.matricula} já está cadastrado.`);
    }

    const aluno = new Aluno(input);
    return await this.alunoRepository.create(aluno);
  }
}

