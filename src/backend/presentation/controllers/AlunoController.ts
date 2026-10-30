import { Request, Response } from 'express';
import { CreateAlunoUseCase } from '../../application/use-cases/aluno/CreateAlunoUseCase';
import {
  GetAlunoByIdUseCase,
  ListAlunosUseCase,
  UpdateAlunoUseCase,
  DeleteAlunoUseCase,
} from '../../application/use-cases/aluno/AlunoCrudUseCases';
import { ObterBoletimAlunoUseCase } from '../../application/use-cases/aluno/ObterBoletimAlunoUseCase';

export class AlunoController {
  constructor(
    private createAlunoUseCase: CreateAlunoUseCase,
    private listAlunosUseCase: ListAlunosUseCase,
    private getAlunoByIdUseCase: GetAlunoByIdUseCase,
    private updateAlunoUseCase: UpdateAlunoUseCase,
    private deleteAlunoUseCase: DeleteAlunoUseCase,
    private obterBoletimAlunoUseCase: ObterBoletimAlunoUseCase
  ) {}

  create = async (req: Request, res: Response) => {
    try {
      const aluno = await this.createAlunoUseCase.execute(req.body);
      return res.status(201).json(aluno);
    } catch (error: any) {
      return res.status(400).json({ error: error.message });
    }
  };

  list = async (req: Request, res: Response) => {
    try {
      const alunos = await this.listAlunosUseCase.execute();
      return res.status(200).json(alunos);
    } catch (error: any) {
      return res.status(500).json({ error: error.message });
    }
  };

  getById = async (req: Request, res: Response) => {
    try {
      const aluno = await this.getAlunoByIdUseCase.execute(req.params.id as string);
      return res.status(200).json(aluno);
    } catch (error: any) {
      return res.status(404).json({ error: error.message });
    }
  };

  update = async (req: Request, res: Response) => {
    try {
      const updated = await this.updateAlunoUseCase.execute(req.params.id as string, req.body);
      return res.status(200).json(updated);
    } catch (error: any) {
      return res.status(400).json({ error: error.message });
    }
  };

  delete = async (req: Request, res: Response) => {
    try {
      await this.deleteAlunoUseCase.execute(req.params.id as string);
      return res.status(204).send();
    } catch (error: any) {
      return res.status(404).json({ error: error.message });
    }
  };

  getBoletim = async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      const periodo = req.query.periodo as string | undefined;
      const boletim = await this.obterBoletimAlunoUseCase.execute(id as string, periodo);
      return res.status(200).json(boletim);
    } catch (error: any) {
      return res.status(404).json({ error: error.message });
    }
  };
}

