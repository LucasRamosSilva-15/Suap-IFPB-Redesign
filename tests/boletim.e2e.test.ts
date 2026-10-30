import request from 'supertest';
import { createApp } from '../src/backend/presentation/app';
import { Express } from 'express';
import { MatriculaDisciplinaModel } from '../src/backend/infrastructure/models/MatriculaDisciplinaModel';

describe('Boletim Acadêmico & Regras de Negócio (E2E with Supertest)', () => {
  let app: Express;
  let alunoId: string;
  let disc1Id: string;
  let disc2Id: string;

  beforeAll(async () => {
    app = createApp();

    // 1. Criar Curso
    const cursoRes = await request(app).post('/api/cursos').send({
      codigo: 'TSI-TEST',
      nome: 'Tecnologia em Sistemas para Internet',
      modalidade: 'Superior',
      campus: 'João Pessoa',
      cargaHorariaTotal: 2000,
      totalPeriodos: 6,
    });

    // 2. Criar Disciplinas
    const d1Res = await request(app).post('/api/disciplinas').send({
      codigo: 'DISC-01',
      nome: 'Engenharia de Software',
      cargaHoraria: 80,
      periodoRecomendado: 2,
      cursoId: cursoRes.body.id,
    });
    disc1Id = d1Res.body.id;

    const d2Res = await request(app).post('/api/disciplinas').send({
      codigo: 'DISC-02',
      nome: 'Sistemas Operacionais',
      cargaHoraria: 60,
      periodoRecomendado: 3,
      cursoId: cursoRes.body.id,
    });
    disc2Id = d2Res.body.id;

    // 3. Criar Aluno
    const alunoRes = await request(app).post('/api/alunos').send({
      matricula: '20241014040777',
      nome: 'Juliana Cavalcanti',
      email: 'juliana.cavalcanti@academico.ifpb.edu.br',
      cpf: '777.888.999-11',
      campus: 'João Pessoa',
      periodoAtual: 2,
      cra: 90.0,
      cursoId: cursoRes.body.id,
    });
    alunoId = alunoRes.body.id;

    // 4. Criar Matrícula 1 (Aprovada por Média: notas 80 e 90, 4 faltas em 80 aulas)
    await MatriculaDisciplinaModel.create({
      alunoId,
      disciplinaId: disc1Id,
      periodoLetivo: '2026.1',
      nota1: 80,
      nota2: 90,
      totalAulas: 80,
      faltas: 4,
      situacao: 'Aprovado por Média',
    });

    // 5. Criar Matrícula 2 (Em Risco de Faltas: 60 aulas -> 25% = 15 faltas permitidas; aluno tem 14 faltas!)
    await MatriculaDisciplinaModel.create({
      alunoId,
      disciplinaId: disc2Id,
      periodoLetivo: '2026.1',
      nota1: 70,
      nota2: null,
      totalAulas: 60,
      faltas: 14,
      situacao: 'Cursando',
    });
  });

  it('GET /api/alunos/:id/boletim deve calcular médias, frequência e alerta de faltas (200)', async () => {
    const res = await request(app).get(`/api/alunos/${alunoId}/boletim?periodo=2026.1`);

    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('alunoId', alunoId);
    expect(res.body.disciplinas).toHaveLength(2);

    const d1 = res.body.disciplinas.find((d: any) => d.disciplinaId === disc1Id);
    expect(d1).toBeDefined();
    expect(d1.mediaParcial).toBe(85);
    expect(d1.percentualFrequencia).toBe(95);
    expect(d1.estaEmRiscoFaltas).toBe(false);

    const d2 = res.body.disciplinas.find((d: any) => d.disciplinaId === disc2Id);
    expect(d2).toBeDefined();
    expect(d2.limiteMaximoFaltas).toBe(15);
    expect(d2.faltasRestantes).toBe(1);
    expect(d2.estaEmRiscoFaltas).toBe(true); // Alerta dos 25% acionado!

    expect(res.body.resumo.totalDisciplinas).toBe(2);
    expect(res.body.resumo.aprovadas).toBe(1);
    expect(res.body.resumo.emRiscoFaltas).toBe(1);
  });
});

