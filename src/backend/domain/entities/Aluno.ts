export type SituacaoAluno = 'Matriculado' | 'Trancado' | 'Formado' | 'Evadido';

export interface AlunoProps {
  id?: string;
  matricula: string;
  nome: string;
  email: string;
  cpf: string;
  campus: string;
  periodoAtual: number;
  cra: number;
  situacao: SituacaoAluno;
  cursoId?: string;
  fotoUrl?: string;
  senhaHash?: string;
}

export class Aluno {
  public id?: string;
  public matricula: string;
  public nome: string;
  public email: string;
  public cpf: string;
  public campus: string;
  public periodoAtual: number;
  public cra: number;
  public situacao: SituacaoAluno;
  public cursoId?: string;
  public fotoUrl?: string;
  public senhaHash?: string;

  constructor(props: AlunoProps) {
    this.validarMatricula(props.matricula);
    this.validarEmail(props.email);

    this.id = props.id;
    this.matricula = props.matricula;
    this.nome = props.nome;
    this.email = props.email;
    this.cpf = props.cpf;
    this.campus = props.campus || 'João Pessoa';
    this.periodoAtual = props.periodoAtual ?? 1;
    this.cra = props.cra ?? 0;
    this.situacao = props.situacao ?? 'Matriculado';
    this.cursoId = props.cursoId;
    this.fotoUrl = props.fotoUrl;
    this.senhaHash = props.senhaHash;
  }

  private validarMatricula(matricula: string): void {
    if (!matricula || matricula.trim().length < 8) {
      throw new Error('Matrícula institucional inválida. Deve conter pelo menos 8 dígitos.');
    }
  }

  private validarEmail(email: string): void {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
      throw new Error('E-mail institucional inválido.');
    }
  }

  public trancarMatricula(): void {
    if (this.situacao !== 'Matriculado') {
      throw new Error(`Não é possível trancar matrícula com situação: ${this.situacao}`);
    }
    this.situacao = 'Trancado';
  }

  public reativarMatricula(): void {
    if (this.situacao !== 'Trancado') {
      throw new Error(`Matrícula não está trancada para reativação.`);
    }
    this.situacao = 'Matriculado';
  }
}
