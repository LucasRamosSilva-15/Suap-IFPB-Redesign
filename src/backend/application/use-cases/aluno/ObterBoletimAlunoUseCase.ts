import { IAlunoRepository } from '../../../domain/repositories/IAlunoRepository';
import { IMatriculaDisciplinaRepository } from '../../../domain/repositories/IMatriculaDisciplinaRepository';

export interface ItemBoletimDTO {
  matriculaDisciplinaId: string;
  disciplinaId: string;
  periodoLetivo: string;
  nota1: number | null;
  nota2: number | null;
  notaFinal: number | null;
  mediaParcial: number | null;
  mediaFinal: number | null;
  totalAulas: number;
  faltas: number;
  limiteMaximoFaltas: number;
  faltasRestantes: number;
  percentualFrequencia: number;
  estaEmRiscoFaltas: boolean;
  situacao: string;
}

export interface BoletimAlunoDTO {
  alunoId: string;
  nome: string;
  matricula: string;
  periodoLetivo: string;
  cra: number;
  disciplinas: ItemBoletimDTO[];
  resumo: {
    totalDisciplinas: number;
    aprovadas: number;
    emRiscoFaltas: number;
    cursando: number;
  };
}

export class ObterBoletimAlunoUseCase {
  constructor(
    private alunoRepo: IAlunoRepository,
    private matriculaRepo: IMatriculaDisciplinaRepository
  ) {}

  async execute(alunoId: string, periodoLetivo: string = '2026.1'): Promise<BoletimAlunoDTO> {
    const aluno = await this.alunoRepo.findById(alunoId);
    if (!aluno) throw new Error('Aluno não encontrado.');

    const matriculas = await this.matriculaRepo.findByAlunoId(alunoId, periodoLetivo);

    const disciplinasDTO: ItemBoletimDTO[] = matriculas.map((mat) => ({
      matriculaDisciplinaId: mat.id || '',
      disciplinaId: mat.disciplinaId,
      periodoLetivo: mat.periodoLetivo,
      nota1: mat.nota1 ?? null,
      nota2: mat.nota2 ?? null,
      notaFinal: mat.notaFinal ?? null,
      mediaParcial: mat.mediaParcial,
      mediaFinal: mat.mediaFinal,
      totalAulas: mat.totalAulas,
      faltas: mat.faltas,
      limiteMaximoFaltas: mat.limiteMaximoFaltas,
      faltasRestantes: mat.faltasRestantes,
      percentualFrequencia: mat.percentualFrequencia,
      estaEmRiscoFaltas: mat.estaEmRiscoFaltas,
      situacao: mat.situacao,
    }));

    const aprovadas = disciplinasDTO.filter((d) => d.situacao.includes('Aprovado')).length;
    const emRiscoFaltas = disciplinasDTO.filter((d) => d.estaEmRiscoFaltas).length;
    const cursando = disciplinasDTO.filter((d) => d.situacao === 'Cursando' || d.situacao === 'Exame Final').length;

    return {
      alunoId: aluno.id || '',
      nome: aluno.nome,
      matricula: aluno.matricula,
      periodoLetivo,
      cra: aluno.cra,
      disciplinas: disciplinasDTO,
      resumo: {
        totalDisciplinas: disciplinasDTO.length,
        aprovadas,
        emRiscoFaltas,
        cursando,
      },
    };
  }
}

