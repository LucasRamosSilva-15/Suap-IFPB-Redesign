import { Request, Response } from 'express';
import {
  CreateRequerimentoUseCase,
  ListRequerimentosUseCase,
  TramitarRequerimentoUseCase,
} from '../../application/use-cases/requerimento/RequerimentoUseCases';

export class RequerimentoController {
  constructor(
    private createReqUseCase: CreateRequerimentoUseCase,
    private listReqUseCase: ListRequerimentosUseCase,
    private tramitarReqUseCase: TramitarRequerimentoUseCase
  ) {}

  create = async (req: Request, res: Response) => {
    try {
      const requerimento = await this.createReqUseCase.execute(req.body);
      return res.status(201).json(requerimento);
    } catch (error: any) {
      return res.status(400).json({ error: error.message });
    }
  };

  list = async (req: Request, res: Response) => {
    try {
      const alunoId = req.query.alunoId as string | undefined;
      const requerimentos = await this.listReqUseCase.execute(alunoId);
      return res.status(200).json(requerimentos);
    } catch (error: any) {
      return res.status(500).json({ error: error.message });
    }
  };

  tramitar = async (req: Request, res: Response) => {
    try {
      const { status, parecer } = req.body;
      const id = req.params.id as string;
      const updated = await this.tramitarReqUseCase.execute(id, status, parecer);
      return res.status(200).json(updated);
    } catch (error: any) {
      return res.status(400).json({ error: error.message });
    }
  };
}

