import { Request, Response } from 'express';
import { CreateDisciplinaUseCase, ListDisciplinasUseCase } from '../../application/use-cases/disciplina/DisciplinaUseCases';

export class DisciplinaController {
  constructor(
    private createDisciplinaUseCase: CreateDisciplinaUseCase,
    private listDisciplinasUseCase: ListDisciplinasUseCase
  ) {}

  create = async (req: Request, res: Response) => {
    try {
      const disc = await this.createDisciplinaUseCase.execute(req.body);
      return res.status(201).json(disc);
    } catch (error: any) {
      return res.status(400).json({ error: error.message });
    }
  };

  list = async (req: Request, res: Response) => {
    try {
      const cursoId = req.query.cursoId as string | undefined;
      const discs = await this.listDisciplinasUseCase.execute(cursoId);
      return res.status(200).json(discs);
    } catch (error: any) {
      return res.status(500).json({ error: error.message });
    }
  };
}

