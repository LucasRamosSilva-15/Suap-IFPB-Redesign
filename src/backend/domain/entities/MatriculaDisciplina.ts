export type SituacaoDisciplina = 
  | 'Cursando'
  | 'Aprovado por Média'
  | 'Aprovado no Exame Final'
  | 'Exame Final'
  | 'Reprovado por Média'
  | 'Reprovado por Falta'
  | 'Trancado';

export interface MatriculaDisciplinaProps {
  id?: string;
  alunoId: string;
  disciplinaId: string;
  periodoLetivo: string;
  nota1?: number | null;
  nota2?: number | null;
  notaFinal?: number | null;
  totalAulas: number;
  faltas: number;
  situacao?: SituacaoDisciplina;
}

export class MatriculaDisciplina {
  public id?: string;
  public alunoId: string;
  public disciplinaId: string;
  public periodoLetivo: string;
  public nota1?: number | null;
  public nota2?: number | null;
  public notaFinal?: number | null;
  public totalAulas: number;
  public faltas: number;
  public situacao: SituacaoDisciplina;

  constructor(props: MatriculaDisciplinaProps) {
    this.id = props.id;
    this.alunoId = props.alunoId;
    this.disciplinaId = props.disciplinaId;
    this.periodoLetivo = props.periodoLetivo;
    this.nota1 = props.nota1 ?? null;
    this.nota2 = props.nota2 ?? null;
    this.notaFinal = props.notaFinal ?? null;
    this.totalAulas = props.totalAulas || 60;
    this.faltas = props.faltas || 0;
    this.situacao = props.situacao || 'Cursando';

    this.atualizarSituacao();
  }

  public get limiteMaximoFaltas(): number {
    return Math.floor(this.totalAulas * 0.25);
  }

  public get faltasRestantes(): number {
    return Math.max(0, this.limiteMaximoFaltas - this.faltas);
  }

  public get percentualFrequencia(): number {
    if (this.totalAulas === 0) return 100;
    const frequencia = ((this.totalAulas - this.faltas) / this.totalAulas) * 100;
    return Math.max(0, Math.round(frequencia * 10) / 10);
  }

  public get estaEmRiscoFaltas(): boolean {
    return this.faltasRestantes <= 2 && this.faltas <= this.limiteMaximoFaltas;
  }

  public get mediaParcial(): number | null {
    if (this.nota1 === null || this.nota1 === undefined || this.nota2 === null || this.nota2 === undefined) {
      return null;
    }
    return Math.round(((this.nota1 + this.nota2) / 2) * 10) / 10;
  }

  public get mediaFinal(): number | null {
    const mp = this.mediaParcial;
    if (mp === null) return null;

    if (mp >= 70) return mp;
    if (mp < 40) return mp;

    if (this.notaFinal !== null && this.notaFinal !== undefined) {
      // No IFPB: Media Final = (MediaParcial * 6 + ExameFinal * 4) / 10
      const mf = (mp * 0.6) + (this.notaFinal * 0.4);
      return Math.round(mf * 10) / 10;
    }

    return mp;
  }

  public atualizarSituacao(): void {
    if (this.faltas > this.limiteMaximoFaltas) {
      this.situacao = 'Reprovado por Falta';
      return;
    }

    const mp = this.mediaParcial;
    if (mp === null) {
      this.situacao = 'Cursando';
      return;
    }

    if (mp >= 70) {
      this.situacao = 'Aprovado por Média';
      return;
    }

    if (mp < 40) {
      this.situacao = 'Reprovado por Média';
      return;
    }

    // Caso de Exame Final
    if (this.notaFinal === null || this.notaFinal === undefined) {
      this.situacao = 'Exame Final';
      return;
    }

    const mf = this.mediaFinal;
    if (mf !== null && mf >= 50) {
      this.situacao = 'Aprovado no Exame Final';
    } else {
      this.situacao = 'Reprovado por Média';
    }
  }

  public registrarFaltas(quantidade: number): void {
    if (quantidade < 0) throw new Error('Quantidade de faltas não pode ser negativa.');
    this.faltas += quantidade;
    this.atualizarSituacao();
  }

  public lancarNotas(nota1?: number | null, nota2?: number | null, notaFinal?: number | null): void {
    if (nota1 !== undefined) this.nota1 = nota1;
    if (nota2 !== undefined) this.nota2 = nota2;
    if (notaFinal !== undefined) this.notaFinal = notaFinal;
    this.atualizarSituacao();
  }
}

