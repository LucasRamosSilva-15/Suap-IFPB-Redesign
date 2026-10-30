import request from 'supertest';
import { createApp } from '../src/backend/presentation/app';
import { Express } from 'express';

describe('Aluno CRUD RESTful API (E2E with Supertest)', () => {
  let app: Express;
  let createdAlunoId: string;

  beforeAll(() => {
    app = createApp();
  });

  it('GET /api/status deve retornar status online', async () => {
    const res = await request(app).get('/api/status');
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('online');
    expect(res.body.service).toContain('SUAP IFPB');
  });

  it('POST /api/alunos deve criar um novo aluno com sucesso (201)', async () => {
    const novoAluno = {
      matricula: '20241014040099',
      nome: 'Carlos Eduardo Santos',
      email: 'carlos.eduardo@academico.ifpb.edu.br',
      cpf: '111.222.333-44',
      campus: 'João Pessoa',
      periodoAtual: 2,
      cra: 85.0,
      situacao: 'Matriculado',
    };

    const res = await request(app).post('/api/alunos').send(novoAluno);

    expect(res.status).toBe(201);
    expect(res.body).toHaveProperty('id');
    expect(res.body.matricula).toBe(novoAluno.matricula);
    expect(res.body.nome).toBe(novoAluno.nome);

    createdAlunoId = res.body.id;
  });

  it('POST /api/alunos deve rejeitar matrícula duplicada (400)', async () => {
    const duplicado = {
      matricula: '20241014040099',
      nome: 'Outro Nome',
      email: 'outro.email@academico.ifpb.edu.br',
      cpf: '999.888.777-66',
    };

    const res = await request(app).post('/api/alunos').send(duplicado);
    expect(res.status).toBe(400);
    expect(res.body.error).toContain('já está cadastrado');
  });

  it('GET /api/alunos deve listar todos os alunos (200)', async () => {
    const res = await request(app).get('/api/alunos');
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThanOrEqual(1);
  });

  it('GET /api/alunos/:id deve retornar o aluno pelo ID (200)', async () => {
    const res = await request(app).get(`/api/alunos/${createdAlunoId}`);
    expect(res.status).toBe(200);
    expect(res.body.id).toBe(createdAlunoId);
    expect(res.body.matricula).toBe('20241014040099');
  });

  it('PUT /api/alunos/:id deve atualizar os dados do aluno (200)', async () => {
    const updates = {
      nome: 'Carlos Eduardo Santos Atualizado',
      cra: 92.0,
      periodoAtual: 3,
    };

    const res = await request(app).put(`/api/alunos/${createdAlunoId}`).send(updates);

    expect(res.status).toBe(200);
    expect(res.body.nome).toBe(updates.nome);
    expect(res.body.cra).toBe(updates.cra);
    expect(res.body.periodoAtual).toBe(updates.periodoAtual);
  });

  it('DELETE /api/alunos/:id deve excluir o aluno com sucesso (204)', async () => {
    const res = await request(app).delete(`/api/alunos/${createdAlunoId}`);
    expect(res.status).toBe(204);

    const getRes = await request(app).get(`/api/alunos/${createdAlunoId}`);
    expect(getRes.status).toBe(404);
  });
});
