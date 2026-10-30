import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../../config/database';

export interface CursoAttributes {
  id: string;
  codigo: string;
  nome: string;
  modalidade: string;
  campus: string;
  cargaHorariaTotal: number;
  totalPeriodos: number;
}

export type CursoCreationAttributes = Optional<CursoAttributes, 'id'>;

export class CursoModel extends Model<CursoAttributes, CursoCreationAttributes> implements CursoAttributes {
  declare id: string;
  declare codigo: string;
  declare nome: string;
  declare modalidade: string;
  declare campus: string;
  declare cargaHorariaTotal: number;
  declare totalPeriodos: number;
  declare readonly createdAt: Date;
  declare readonly updatedAt: Date;
}

CursoModel.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    codigo: {
      type: DataTypes.STRING(20),
      allowNull: false,
      unique: true,
    },
    nome: {
      type: DataTypes.STRING(150),
      allowNull: false,
    },
    modalidade: {
      type: DataTypes.STRING(50),
      allowNull: false,
    },
    campus: {
      type: DataTypes.STRING(100),
      allowNull: false,
      defaultValue: 'João Pessoa',
    },
    cargaHorariaTotal: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    totalPeriodos: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
  },
  {
    sequelize,
    tableName: 'cursos',
    timestamps: true,
  }
);
