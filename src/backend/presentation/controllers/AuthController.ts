import { Request, Response } from 'express';
import { LoginUseCase } from '../../application/use-cases/auth/LoginUseCase';
import { RegisterAlunoUseCase } from '../../application/use-cases/auth/RegisterAlunoUseCase';

export class AuthController {
  constructor(
    private loginUseCase: LoginUseCase,
    private registerUseCase: RegisterAlunoUseCase
  ) {}

  login = async (req: Request, res: Response) => {
    try {
      const result = await this.loginUseCase.execute(req.body);
      return res.status(200).json(result);
    } catch (error: any) {
      return res.status(401).json({ error: error.message });
    }
  };

  register = async (req: Request, res: Response) => {
    try {
      const result = await this.registerUseCase.execute(req.body);
      return res.status(201).json(result);
    } catch (error: any) {
      return res.status(400).json({ error: error.message });
    }
  };

  me = async (req: Request, res: Response) => {
    // Retorna payload caso autenticado
    const authHeader = req.headers.authorization;
    if (!authHeader) {
      return res.status(401).json({ error: 'Token de autorização não fornecido.' });
    }
    return res.status(200).json({ message: 'Autenticado' });
  };
}

