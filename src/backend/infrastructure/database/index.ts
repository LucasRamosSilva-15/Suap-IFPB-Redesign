import { sequelize } from '../../config/database';
import { AlunoModel } from '../models/AlunoModel';
import { CursoModel } from '../models/CursoModel';
import { DisciplinaModel } from '../models/DisciplinaModel';
import { MatriculaDisciplinaModel } from '../models/MatriculaDisciplinaModel';
import { RequerimentoModel } from '../models/RequerimentoModel';

let initialized = false;

export function setupAssociations() {
  if (initialized) return;

  // Curso <-> Aluno
  CursoModel.hasMany(AlunoModel, { foreignKey: 'cursoId', as: 'alunos' });
  AlunoModel.belongsTo(CursoModel, { foreignKey: 'cursoId', as: 'curso' });

  // Curso <-> Disciplina
  CursoModel.hasMany(DisciplinaModel, { foreignKey: 'cursoId', as: 'disciplinas' });
  DisciplinaModel.belongsTo(CursoModel, { foreignKey: 'cursoId', as: 'curso' });

  // Aluno <-> Requerimento
  AlunoModel.hasMany(RequerimentoModel, { foreignKey: 'alunoId', as: 'requerimentos' });
  RequerimentoModel.belongsTo(AlunoModel, { foreignKey: 'alunoId', as: 'aluno' });

  // Aluno & Disciplina <-> MatriculaDisciplina
  AlunoModel.hasMany(MatriculaDisciplinaModel, { foreignKey: 'alunoId', as: 'matriculas' });
  MatriculaDisciplinaModel.belongsTo(AlunoModel, { foreignKey: 'alunoId', as: 'aluno' });

  DisciplinaModel.hasMany(MatriculaDisciplinaModel, { foreignKey: 'disciplinaId', as: 'matriculas' });
  MatriculaDisciplinaModel.belongsTo(DisciplinaModel, { foreignKey: 'disciplinaId', as: 'disciplina' });

  initialized = true;
}

export async function initDatabase(force = false) {
  setupAssociations();
  await sequelize.sync({ force });
}

export {
  sequelize,
  AlunoModel,
  CursoModel,
  DisciplinaModel,
  MatriculaDisciplinaModel,
  RequerimentoModel,
};

