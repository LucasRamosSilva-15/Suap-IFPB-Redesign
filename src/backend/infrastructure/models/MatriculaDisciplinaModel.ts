import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../../config/database';

export interface MatriculaDisciplinaAttributes {
  id: string;
  alunoId: string;
  disciplinaId: string;
  periodoLetivo: string;
  nota1?: number | null;
  nota2?: number | null;
  notaFinal?: number | null;
  totalAulas: number;
  faltas: number;
  situacao: string;
}

export type MatriculaDisciplinaCreationAttributes = Optional<
  MatriculaDisciplinaAttributes,
  'id' | 'nota1' | 'nota2' | 'notaFinal' | 'faltas' | 'situacao'
>;

export class MatriculaDisciplinaModel
  extends Model<MatriculaDisciplinaAttributes, MatriculaDisciplinaCreationAttributes>
  implements MatriculaDisciplinaAttributes
{
  declare id: string;
  declare alunoId: string;
  declare disciplinaId: string;
  declare periodoLetivo: string;
  declare nota1?: number | null;
  declare nota2?: number | null;
  declare notaFinal?: number | null;
  declare totalAulas: number;
  declare faltas: number;
  declare situacao: string;
  declare readonly createdAt: Date;
  declare readonly updatedAt: Date;
}

MatriculaDisciplinaModel.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    alunoId: {
      type: DataTypes.UUID,
      allowNull: false,
    },
    disciplinaId: {
      type: DataTypes.UUID,
      allowNull: false,
    },
    periodoLetivo: {
      type: DataTypes.STRING(20),
      allowNull: false,
      defaultValue: '2026.1',
    },
    nota1: {
      type: DataTypes.FLOAT,
      allowNull: true,
    },
    nota2: {
      type: DataTypes.FLOAT,
      allowNull: true,
    },
    notaFinal: {
      type: DataTypes.FLOAT,
      allowNull: true,
    },
    totalAulas: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 60,
    },
    faltas: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
    },
    situacao: {
      type: DataTypes.STRING(30),
      allowNull: false,
      defaultValue: 'Cursando',
    },
  },
  {
    sequelize,
    tableName: 'matricula_disciplinas',
    timestamps: true,
  }
);
