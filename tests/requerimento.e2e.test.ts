import request from 'supertest';
import { createApp } from '../src/backend/presentation/app';
import { Express } from 'express';

describe('Requerimentos Acadêmicos API (E2E with Supertest)', () => {
  let app: Express;
  let alunoId: string;
  let reqId: string;

  beforeAll(async () => {
    app = createApp();

    // Criar um aluno para associar aos requerimentos
    const alunoRes = await request(app).post('/api/alunos').send({
      matricula: '20241014040555',
      nome: 'Ana Beatriz Mendes',
      email: 'ana.mendes@academico.ifpb.edu.br',
      cpf: '555.666.777-88',
      campus: 'João Pessoa',
      periodoAtual: 1,
    });
    alunoId = alunoRes.body.id;
  });

  it('POST /api/requerimentos deve abrir um novo requerimento (201)', async () => {
    const res = await request(app).post('/api/requerimentos').send({
      alunoId,
      tipo: 'Trancamento de Matrícula',
      justificativa: 'Motivos de transferência de cidade por razões de trabalho.',
    });

    expect(res.status).toBe(201);
    expect(res.body).toHaveProperty('id');
    expect(res.body).toHaveProperty('protocolo');
    expect(res.body.status).toBe('Pendente');
    expect(res.body.protocolo).toMatch(/^REQ-\d{4}-\d{6}$/);

    reqId = res.body.id;
  });

  it('GET /api/requerimentos?alunoId=... deve listar os requerimentos do aluno (200)', async () => {
    const res = await request(app).get(`/api/requerimentos?alunoId=${alunoId}`);

    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBe(1);
    expect(res.body[0].id).toBe(reqId);
  });

  it('PATCH /api/requerimentos/:id/tramitar deve deferir o requerimento com parecer (200)', async () => {
    const res = await request(app)
      .patch(`/api/requerimentos/${reqId}/tramitar`)
      .send({
        status: 'Deferido',
        parecer: 'Solicitação analisada e aprovada pela coordenação do curso.',
      });

    expect(res.status).toBe(200);
    expect(res.body.status).toBe('Deferido');
    expect(res.body.parecerCoordenacao).toContain('aprovada pela coordenação');
  });
});

