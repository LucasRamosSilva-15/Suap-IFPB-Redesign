import { Request, Response } from 'express';
import { CreateCursoUseCase, ListCursosUseCase } from '../../application/use-cases/curso/CursoUseCases';

export class CursoController {
  constructor(
    private createCursoUseCase: CreateCursoUseCase,
    private listCursosUseCase: ListCursosUseCase
  ) {}

  create = async (req: Request, res: Response) => {
    try {
      const curso = await this.createCursoUseCase.execute(req.body);
      return res.status(201).json(curso);
    } catch (error: any) {
      return res.status(400).json({ error: error.message });
    }
  };

  list = async (req: Request, res: Response) => {
    try {
      const cursos = await this.listCursosUseCase.execute();
      return res.status(200).json(cursos);
    } catch (error: any) {
      return res.status(500).json({ error: error.message });
    }
  };
}

