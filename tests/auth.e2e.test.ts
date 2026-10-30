import request from 'supertest';
import { createApp } from '../src/backend/presentation/app';
import { Express } from 'express';

describe('Autenticação & Registro API (E2E with Supertest)', () => {
  let app: Express;

  beforeAll(() => {
    app = createApp();
  });

  it('POST /api/auth/register deve registrar um novo aluno e retornar token JWT (201)', async () => {
    const res = await request(app).post('/api/auth/register').send({
      matricula: '20251014040111',
      nome: 'Gabriel Medeiros',
      email: 'gabriel.medeiros@academico.ifpb.edu.br',
      cpf: '333.444.555-66',
      senha: 'minhasenhasupersaudavel',
      campus: 'João Pessoa',
    });

    expect(res.status).toBe(201);
    expect(res.body).toHaveProperty('token');
    expect(res.body.usuario).toHaveProperty('id');
    expect(res.body.usuario.matricula).toBe('20251014040111');
    expect(res.body.usuario).not.toHaveProperty('senhaHash');
  });

  it('POST /api/auth/login deve autenticar com matrícula e senha corretas (200)', async () => {
    const res = await request(app).post('/api/auth/login').send({
      identificador: '20251014040111',
      senha: 'minhasenhasupersaudavel',
    });

    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('token');
    expect(res.body.usuario.matricula).toBe('20251014040111');
  });

  it('POST /api/auth/login deve autenticar com e-mail institucional e senha (200)', async () => {
    const res = await request(app).post('/api/auth/login').send({
      identificador: 'gabriel.medeiros@academico.ifpb.edu.br',
      senha: 'minhasenhasupersaudavel',
    });

    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('token');
    expect(res.body.usuario.email).toBe('gabriel.medeiros@academico.ifpb.edu.br');
  });

  it('POST /api/auth/login deve rejeitar senha incorreta (401)', async () => {
    const res = await request(app).post('/api/auth/login').send({
      identificador: '20251014040111',
      senha: 'senha_completamente_errada',
    });

    expect(res.status).toBe(401);
    expect(res.body.error).toContain('Credenciais inválidas');
  });

  it('POST /api/auth/login deve rejeitar usuário inexistente (401)', async () => {
    const res = await request(app).post('/api/auth/login').send({
      identificador: '999999999999',
      senha: 'qualquersenha',
    });

    expect(res.status).toBe(401);
    expect(res.body.error).toContain('Credenciais inválidas');
  });
});

