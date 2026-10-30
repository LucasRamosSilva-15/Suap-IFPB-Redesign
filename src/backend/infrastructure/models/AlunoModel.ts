import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../../config/database';

export interface AlunoAttributes {
  id: string;
  matricula: string;
  nome: string;
  email: string;
  cpf: string;
  campus: string;
  periodoAtual: number;
  cra: number;
  situacao: string;
  cursoId?: string;
  fotoUrl?: string;
  senhaHash?: string;
}

export type AlunoCreationAttributes = Optional<
  AlunoAttributes,
  'id' | 'periodoAtual' | 'cra' | 'situacao' | 'fotoUrl' | 'senhaHash'
>;

export class AlunoModel extends Model<AlunoAttributes, AlunoCreationAttributes> implements AlunoAttributes {
  declare id: string;
  declare matricula: string;
  declare nome: string;
  declare email: string;
  declare cpf: string;
  declare campus: string;
  declare periodoAtual: number;
  declare cra: number;
  declare situacao: string;
  declare cursoId?: string;
  declare fotoUrl?: string;
  declare senhaHash?: string;
  declare readonly createdAt: Date;
  declare readonly updatedAt: Date;
}

AlunoModel.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    matricula: {
      type: DataTypes.STRING(20),
      allowNull: false,
      unique: true,
    },
    nome: {
      type: DataTypes.STRING(150),
      allowNull: false,
    },
    email: {
      type: DataTypes.STRING(150),
      allowNull: false,
      unique: true,
    },
    cpf: {
      type: DataTypes.STRING(14),
      allowNull: false,
      unique: true,
    },
    campus: {
      type: DataTypes.STRING(100),
      allowNull: false,
      defaultValue: 'João Pessoa',
    },
    periodoAtual: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 1,
    },
    cra: {
      type: DataTypes.FLOAT,
      allowNull: false,
      defaultValue: 0.0,
    },
    situacao: {
      type: DataTypes.STRING(30),
      allowNull: false,
      defaultValue: 'Matriculado',
    },
    cursoId: {
      type: DataTypes.UUID,
      allowNull: true,
    },
    fotoUrl: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },
    senhaHash: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },
  },
  {
    sequelize,
    tableName: 'alunos',
    timestamps: true,
  }
);
