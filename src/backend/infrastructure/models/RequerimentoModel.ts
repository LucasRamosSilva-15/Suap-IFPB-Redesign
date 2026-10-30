import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../../config/database';

export interface RequerimentoAttributes {
  id: string;
  protocolo: string;
  alunoId: string;
  tipo: string;
  justificativa: string;
  status: string;
  parecerCoordenacao?: string;
  anexoUrl?: string;
}

export type RequerimentoCreationAttributes = Optional<
  RequerimentoAttributes,
  'id' | 'status' | 'parecerCoordenacao' | 'anexoUrl'
>;

export class RequerimentoModel
  extends Model<RequerimentoAttributes, RequerimentoCreationAttributes>
  implements RequerimentoAttributes
{
  declare id: string;
  declare protocolo: string;
  declare alunoId: string;
  declare tipo: string;
  declare justificativa: string;
  declare status: string;
  declare parecerCoordenacao?: string;
  declare anexoUrl?: string;
  declare readonly createdAt: Date;
  declare readonly updatedAt: Date;
}

RequerimentoModel.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    protocolo: {
      type: DataTypes.STRING(30),
      allowNull: false,
      unique: true,
    },
    alunoId: {
      type: DataTypes.UUID,
      allowNull: false,
    },
    tipo: {
      type: DataTypes.STRING(50),
      allowNull: false,
    },
    justificativa: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    status: {
      type: DataTypes.STRING(30),
      allowNull: false,
      defaultValue: 'Pendente',
    },
    parecerCoordenacao: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    anexoUrl: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },
  },
  {
    sequelize,
    tableName: 'requerimentos',
    timestamps: true,
  }
);
