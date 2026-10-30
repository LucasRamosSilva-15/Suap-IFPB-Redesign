import { createApp } from './presentation/app';
import { initDatabase } from './infrastructure/database';
import { seedDatabase } from './infrastructure/database/seed';

const PORT = process.env.PORT || 3001;

async function bootstrap() {
  try {
    console.log('🔄 Inicializando banco de dados SQLite com Sequelize...');
    await initDatabase();
    console.log('✅ Banco de dados sincronizado.');

    // Roda seed inicial se o banco estiver vazio
    await seedDatabase();

    const app = createApp();
    app.listen(PORT, () => {
      console.log(`🚀 SUAP IFPB API RESTful rodando em: http://localhost:${PORT}/api/status`);
    });
  } catch (error) {
    console.error('❌ Erro fatal ao iniciar o servidor:', error);
    process.exit(1);
  }
}

bootstrap();

