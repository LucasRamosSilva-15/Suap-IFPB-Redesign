import bcrypt from 'bcryptjs';
import { CursoModel } from '../models/CursoModel';
import { DisciplinaModel } from '../models/DisciplinaModel';
import { AlunoModel } from '../models/AlunoModel';
import { MatriculaDisciplinaModel } from '../models/MatriculaDisciplinaModel';
import { RequerimentoModel } from '../models/RequerimentoModel';
import { initDatabase } from './index';

export async function seedDatabase() {
  const count = await CursoModel.count();
  if (count > 0) {
    return; // Já populado
  }

  console.log('🌱 Populando dados iniciais do IFPB (Seed)...');

  // 1. Cursos
  const tsi = await CursoModel.create({
    codigo: 'CST-TSI-JP',
    nome: 'Curso Superior de Tecnologia em Sistemas para Internet',
    modalidade: 'Superior',
    campus: 'João Pessoa',
    cargaHorariaTotal: 2200,
    totalPeriodos: 6,
  });

  const engComp = await CursoModel.create({
    codigo: 'BACH-ENG-CG',
    nome: 'Bacharelado em Engenharia de Computação',
    modalidade: 'Superior',
    campus: 'Campina Grande',
    cargaHorariaTotal: 3600,
    totalPeriodos: 10,
  });

  // 2. Disciplinas
  const d1 = await DisciplinaModel.create({
    codigo: 'TSI-POO',
    nome: 'Programação Orientada a Objetos',
    cargaHoraria: 80,
    periodoRecomendado: 2,
    cursoId: tsi.id,
  });

  const d2 = await DisciplinaModel.create({
    codigo: 'TSI-BD',
    nome: 'Banco de Dados e Persistência',
    cargaHoraria: 80,
    periodoRecomendado: 3,
    cursoId: tsi.id,
  });

  const d3 = await DisciplinaModel.create({
    codigo: 'TSI-ARQ',
    nome: 'Arquitetura de Software e Microsserviços',
    cargaHoraria: 60,
    periodoRecomendado: 4,
    cursoId: tsi.id,
  });

  const d4 = await DisciplinaModel.create({
    codigo: 'TSI-DEVWEB',
    nome: 'Desenvolvimento Web Avançado (Next.js & React)',
    cargaHoraria: 80,
    periodoRecomendado: 4,
    cursoId: tsi.id,
  });

  // 3. Aluno Protótipo
  const aluno = await AlunoModel.create({
    matricula: '20241014040001',
    nome: 'Lucas Ramos',
    email: 'lucas.ramos@academico.ifpb.edu.br',
    cpf: '123.456.789-00',
    campus: 'João Pessoa',
    periodoAtual: 4,
    cra: 87.5,
    situacao: 'Matriculado',
    cursoId: tsi.id,
    senhaHash: await bcrypt.hash('senha123', 10),
    fotoUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&h=200&fit=crop&crop=face',
  });

  // 4. Matrículas no Período Letivo Vigente (2026.1)
  // Disciplina 1: Notas altas, frequência excelente
  await MatriculaDisciplinaModel.create({
    alunoId: aluno.id,
    disciplinaId: d1.id,
    periodoLetivo: '2026.1',
    nota1: 95,
    nota2: 90,
    totalAulas: 80,
    faltas: 4, // 5% de faltas (limite 20)
    situacao: 'Aprovado por Média',
  });

  // Disciplina 2: Em andamento
  await MatriculaDisciplinaModel.create({
    alunoId: aluno.id,
    disciplinaId: d2.id,
    periodoLetivo: '2026.1',
    nota1: 82,
    nota2: null,
    totalAulas: 80,
    faltas: 8,
    situacao: 'Cursando',
  });

  // Disciplina 3: Alerta de faltas (Regra dos 25%: total 60 aulas -> limite de 15 faltas; aluno tem 14 faltas!)
  await MatriculaDisciplinaModel.create({
    alunoId: aluno.id,
    disciplinaId: d3.id,
    periodoLetivo: '2026.1',
    nota1: 75,
    nota2: 70,
    totalAulas: 60,
    faltas: 14, // Faltam apenas 1 falta para reprovação por falta!
    situacao: 'Cursando',
  });

  // Disciplina 4: Cursando normalmente
  await MatriculaDisciplinaModel.create({
    alunoId: aluno.id,
    disciplinaId: d4.id,
    periodoLetivo: '2026.1',
    nota1: 98,
    nota2: null,
    totalAulas: 80,
    faltas: 2,
    situacao: 'Cursando',
  });

  // 5. Requerimentos
  await RequerimentoModel.create({
    protocolo: 'REQ-2026-104928',
    alunoId: aluno.id,
    tipo: 'Declaração de Vínculo',
    justificativa: 'Necessário para renovação de estágio supervisionado em desenvolvimento de software.',
    status: 'Deferido',
    parecerCoordenacao: 'Documento homologado eletronicamente e liberado para emissão.',
  });

  await RequerimentoModel.create({
    protocolo: 'REQ-2026-105831',
    alunoId: aluno.id,
    tipo: 'Justificativa de Falta',
    justificativa: 'Ausência na aula do dia 15/04 devido a consulta médica especializada (atestado anexado).',
    status: 'Em Análise',
    parecerCoordenacao: 'Aguardando validação do atestado pelo setor médico do campus.',
  });

  console.log('✅ Seed executado com sucesso: Aluno, Cursos, Disciplinas, Matrículas e Requerimentos prontos!');
}

if (require.main === module) {
  (async () => {
    await initDatabase();
    await seedDatabase();
    process.exit(0);
  })();
}

