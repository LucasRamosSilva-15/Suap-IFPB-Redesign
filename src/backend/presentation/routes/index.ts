import { Router } from 'express';
import { SequelizeAlunoRepository } from '../../infrastructure/repositories/SequelizeAlunoRepository';
import { SequelizeCursoRepository } from '../../infrastructure/repositories/SequelizeCursoRepository';
import { SequelizeDisciplinaRepository } from '../../infrastructure/repositories/SequelizeDisciplinaRepository';
import { SequelizeMatriculaDisciplinaRepository } from '../../infrastructure/repositories/SequelizeMatriculaDisciplinaRepository';
import { SequelizeRequerimentoRepository } from '../../infrastructure/repositories/SequelizeRequerimentoRepository';

// Use Cases
import { CreateAlunoUseCase } from '../../application/use-cases/aluno/CreateAlunoUseCase';
import {
  GetAlunoByIdUseCase,
  ListAlunosUseCase,
  UpdateAlunoUseCase,
  DeleteAlunoUseCase,
} from '../../application/use-cases/aluno/AlunoCrudUseCases';
import { ObterBoletimAlunoUseCase } from '../../application/use-cases/aluno/ObterBoletimAlunoUseCase';
import { CreateCursoUseCase, ListCursosUseCase } from '../../application/use-cases/curso/CursoUseCases';
import { CreateDisciplinaUseCase, ListDisciplinasUseCase } from '../../application/use-cases/disciplina/DisciplinaUseCases';
import {
  CreateRequerimentoUseCase,
  ListRequerimentosUseCase,
  TramitarRequerimentoUseCase,
} from '../../application/use-cases/requerimento/RequerimentoUseCases';
import { LoginUseCase } from '../../application/use-cases/auth/LoginUseCase';
import { RegisterAlunoUseCase } from '../../application/use-cases/auth/RegisterAlunoUseCase';

// Controllers
import { AlunoController } from '../controllers/AlunoController';
import { CursoController } from '../controllers/CursoController';
import { DisciplinaController } from '../controllers/DisciplinaController';
import { RequerimentoController } from '../controllers/RequerimentoController';
import { AuthController } from '../controllers/AuthController';

export function createApiRouter(): Router {
  const router = Router();

  // Repositórios
  const alunoRepo = new SequelizeAlunoRepository();
  const cursoRepo = new SequelizeCursoRepository();
  const disciplinaRepo = new SequelizeDisciplinaRepository();
  const matriculaRepo = new SequelizeMatriculaDisciplinaRepository();
  const reqRepo = new SequelizeRequerimentoRepository();

  // Use Cases
  const createAlunoUseCase = new CreateAlunoUseCase(alunoRepo);
  const listAlunosUseCase = new ListAlunosUseCase(alunoRepo);
  const getAlunoByIdUseCase = new GetAlunoByIdUseCase(alunoRepo);
  const updateAlunoUseCase = new UpdateAlunoUseCase(alunoRepo);
  const deleteAlunoUseCase = new DeleteAlunoUseCase(alunoRepo);
  const obterBoletimAlunoUseCase = new ObterBoletimAlunoUseCase(alunoRepo, matriculaRepo);

  const createCursoUseCase = new CreateCursoUseCase(cursoRepo);
  const listCursosUseCase = new ListCursosUseCase(cursoRepo);

  const createDisciplinaUseCase = new CreateDisciplinaUseCase(disciplinaRepo);
  const listDisciplinasUseCase = new ListDisciplinasUseCase(disciplinaRepo);

  const createReqUseCase = new CreateRequerimentoUseCase(reqRepo, alunoRepo);
  const listReqUseCase = new ListRequerimentosUseCase(reqRepo);
  const tramitarReqUseCase = new TramitarRequerimentoUseCase(reqRepo);

  const loginUseCase = new LoginUseCase(alunoRepo);
  const registerUseCase = new RegisterAlunoUseCase(alunoRepo);

  // Controllers
  const alunoController = new AlunoController(
    createAlunoUseCase,
    listAlunosUseCase,
    getAlunoByIdUseCase,
    updateAlunoUseCase,
    deleteAlunoUseCase,
    obterBoletimAlunoUseCase
  );
  const cursoController = new CursoController(createCursoUseCase, listCursosUseCase);
  const disciplinaController = new DisciplinaController(createDisciplinaUseCase, listDisciplinasUseCase);
  const requerimentoController = new RequerimentoController(
    createReqUseCase,
    listReqUseCase,
    tramitarReqUseCase
  );
  const authController = new AuthController(loginUseCase, registerUseCase);

  // Rotas de Autenticação
  router.post('/auth/login', authController.login);
  router.post('/auth/register', authController.register);
  router.get('/auth/me', authController.me);

  // Rotas de Aluno (CRUD + Boletim)
  router.post('/alunos', alunoController.create);
  router.get('/alunos', alunoController.list);
  router.get('/alunos/:id', alunoController.getById);
  router.put('/alunos/:id', alunoController.update);
  router.delete('/alunos/:id', alunoController.delete);
  router.get('/alunos/:id/boletim', alunoController.getBoletim);

  // Rotas de Curso
  router.post('/cursos', cursoController.create);
  router.get('/cursos', cursoController.list);

  // Rotas de Disciplina
  router.post('/disciplinas', disciplinaController.create);
  router.get('/disciplinas', disciplinaController.list);

  // Rotas de Requerimentos
  router.post('/requerimentos', requerimentoController.create);
  router.get('/requerimentos', requerimentoController.list);
  router.patch('/requerimentos/:id/tramitar', requerimentoController.tramitar);

  // Rota de Health Check / Info da API
  router.get('/status', (req, res) => {
    res.json({
      status: 'online',
      service: 'SUAP IFPB Redesign Backend API',
      timestamp: new Date().toISOString(),
    });
  });

  return router;
}
