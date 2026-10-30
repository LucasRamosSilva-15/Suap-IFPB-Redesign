import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../../config/database';

export interface DisciplinaAttributes {
  id: string;
  codigo: string;
  nome: string;
  cargaHoraria: number;
  periodoRecomendado: number;
  cursoId?: string;
}

export type DisciplinaCreationAttributes = Optional<DisciplinaAttributes, 'id'>;

export class DisciplinaModel extends Model<DisciplinaAttributes, DisciplinaCreationAttributes> implements DisciplinaAttributes {
  declare id: string;
  declare codigo: string;
  declare nome: string;
  declare cargaHoraria: number;
  declare periodoRecomendado: number;
  declare cursoId?: string;
  declare readonly createdAt: Date;
  declare readonly updatedAt: Date;
}

DisciplinaModel.init(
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
    cargaHoraria: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 60,
    },
    periodoRecomendado: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 1,
    },
    cursoId: {
      type: DataTypes.UUID,
      allowNull: true,
    },
  },
  {
    sequelize,
    tableName: 'disciplinas',
    timestamps: true,
  }
);
