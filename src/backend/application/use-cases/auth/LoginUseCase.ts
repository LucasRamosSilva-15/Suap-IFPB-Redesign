import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { IAlunoRepository } from '../../../domain/repositories/IAlunoRepository';

const JWT_SECRET = process.env.JWT_SECRET || 'suap_ifpb_secret_key_2026';

export interface LoginInput {
  identificador: string; // Matrícula ou E-mail institucional
  senha: string;
}

export interface LoginOutput {
  token: string;
  usuario: {
    id: string;
    matricula: string;
    nome: string;
    email: string;
    campus: string;
    periodoAtual: number;
    cra: number;
    situacao: string;
    cursoId?: string;
    fotoUrl?: string;
  };
}

export class LoginUseCase {
  constructor(private alunoRepo: IAlunoRepository) {}

  async execute(input: LoginInput): Promise<LoginOutput> {
    const { identificador, senha } = input;

    if (!identificador || !identificador.trim()) {
      throw new Error('Informe a matrícula ou e-mail institucional.');
    }

    if (!senha || !senha.trim()) {
      throw new Error('Informe a senha de acesso.');
    }

    const aluno = await this.alunoRepo.findByMatriculaOuEmail(identificador.trim());
    if (!aluno) {
      throw new Error('Credenciais inválidas. Verifique seu usuário e senha.');
    }

    if (!aluno.senhaHash) {
      throw new Error('Conta ainda não ativada. Realize o Primeiro Acesso para criar sua senha.');
    }

    const senhaCorreta = await bcrypt.compare(senha, aluno.senhaHash);
    if (!senhaCorreta) {
      throw new Error('Credenciais inválidas. Verifique seu usuário e senha.');
    }

    const payload = {
      id: aluno.id,
      matricula: aluno.matricula,
      nome: aluno.nome,
      email: aluno.email,
      campus: aluno.campus,
      tipo: 'ALUNO',
    };

    const token = jwt.sign(payload, JWT_SECRET, { expiresIn: '7d' });

    return {
      token,
      usuario: {
        id: aluno.id || '',
        matricula: aluno.matricula,
        nome: aluno.nome,
        email: aluno.email,
        campus: aluno.campus,
        periodoAtual: aluno.periodoAtual,
        cra: aluno.cra,
        situacao: aluno.situacao,
        cursoId: aluno.cursoId,
        fotoUrl: aluno.fotoUrl,
      },
    };
  }
}

