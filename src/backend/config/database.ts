import { Sequelize } from 'sequelize';
import path from 'path';

const isTest = process.env.NODE_ENV === 'test';

export const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: isTest ? ':memory:' : path.resolve(process.cwd(), 'suap_dev.sqlite'),
  logging: false, // altere para console.log se quiser debugar SQL gerado
});

