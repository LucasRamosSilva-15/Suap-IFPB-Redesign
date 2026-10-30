import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { IAlunoRepository } from '../../../domain/repositories/IAlunoRepository';
import { Aluno } from '../../../domain/entities/Aluno';

const JWT_SECRET = process.env.JWT_SECRET || 'suap_ifpb_secret_key_2026';

export interface RegisterAlunoInput {
  matricula: string;
  nome: string;
  email: string;
  cpf: string;
  senha: string;
  campus?: string;
  cursoId?: string;
}

export interface RegisterAlunoOutput {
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
  };
}

export class RegisterAlunoUseCase {
  constructor(private alunoRepo: IAlunoRepository) {}

  async execute(input: RegisterAlunoInput): Promise<RegisterAlunoOutput> {
    const { matricula, nome, email, cpf, senha, campus, cursoId } = input;

    if (!senha || senha.length < 6) {
      throw new Error('A senha deve conter pelo menos 6 caracteres.');
    }

    const existingMatricula = await this.alunoRepo.findByMatricula(matricula);
    if (existingMatricula) {
      // Se o aluno já existe mas não tem senha (ex: importado do sistema acadêmico inicial)
      if (!existingMatricula.senhaHash) {
        existingMatricula.senhaHash = await bcrypt.hash(senha, 10);
        await this.alunoRepo.update(existingMatricula);

        const token = jwt.sign(
          {
            id: existingMatricula.id,
            matricula: existingMatricula.matricula,
            nome: existingMatricula.nome,
            email: existingMatricula.email,
            campus: existingMatricula.campus,
            tipo: 'ALUNO',
          },
          JWT_SECRET,
          { expiresIn: '7d' }
        );

        return {
          token,
          usuario: {
            id: existingMatricula.id || '',
            matricula: existingMatricula.matricula,
            nome: existingMatricula.nome,
            email: existingMatricula.email,
            campus: existingMatricula.campus,
            periodoAtual: existingMatricula.periodoAtual,
            cra: existingMatricula.cra,
            situacao: existingMatricula.situacao,
            cursoId: existingMatricula.cursoId,
          },
        };
      }

      throw new Error(`Matrícula ${matricula} já cadastrada e ativada.`);
    }

    const existingEmail = await this.alunoRepo.findByEmail(email);
    if (existingEmail) {
      throw new Error(`E-mail ${email} já está em uso.`);
    }

    const senhaHash = await bcrypt.hash(senha, 10);

    const novoAluno = new Aluno({
      matricula,
      nome,
      email,
      cpf,
      campus: campus || 'João Pessoa',
      periodoAtual: 1,
      cra: 0,
      situacao: 'Matriculado',
      cursoId,
      senhaHash,
    });

    const created = await this.alunoRepo.create(novoAluno);

    const token = jwt.sign(
      {
        id: created.id,
        matricula: created.matricula,
        nome: created.nome,
        email: created.email,
        campus: created.campus,
        tipo: 'ALUNO',
      },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    return {
      token,
      usuario: {
        id: created.id || '',
        matricula: created.matricula,
        nome: created.nome,
        email: created.email,
        campus: created.campus,
        periodoAtual: created.periodoAtual,
        cra: created.cra,
        situacao: created.situacao,
        cursoId: created.cursoId,
      },
    };
  }
}

