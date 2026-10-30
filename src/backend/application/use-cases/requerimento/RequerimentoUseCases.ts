import { IRequerimentoRepository } from '../../../domain/repositories/IRequerimentoRepository';
import { IAlunoRepository } from '../../../domain/repositories/IAlunoRepository';
import { Requerimento, RequerimentoProps, StatusRequerimento } from '../../../domain/entities/Requerimento';

export class CreateRequerimentoUseCase {
  constructor(
    private reqRepo: IRequerimentoRepository,
    private alunoRepo: IAlunoRepository
  ) {}

  async execute(input: RequerimentoProps): Promise<Requerimento> {
    const aluno = await this.alunoRepo.findById(input.alunoId);
    if (!aluno) throw new Error('Aluno não encontrado para abertura do requerimento.');

    const requerimento = new Requerimento(input);
    return await this.reqRepo.create(requerimento);
  }
}

export class ListRequerimentosUseCase {
  constructor(private reqRepo: IRequerimentoRepository) {}

  async execute(alunoId?: string): Promise<Requerimento[]> {
    if (alunoId) {
      return await this.reqRepo.findByAlunoId(alunoId);
    }
    return await this.reqRepo.findAll();
  }
}

export class TramitarRequerimentoUseCase {
  constructor(private reqRepo: IRequerimentoRepository) {}

  async execute(id: string, novoStatus: StatusRequerimento, parecer: string): Promise<Requerimento> {
    const req = await this.reqRepo.findById(id);
    if (!req) throw new Error('Requerimento não encontrado.');

    if (novoStatus === 'Deferido') {
      req.deferir(parecer);
    } else if (novoStatus === 'Indeferido') {
      req.indeferir(parecer);
    } else {
      req.status = novoStatus;
      req.parecerCoordenacao = parecer;
    }

    return await this.reqRepo.update(req);
  }
}

