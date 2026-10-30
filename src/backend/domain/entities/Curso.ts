export interface CursoProps {
  id?: string;
  codigo: string;
  nome: string;
  modalidade: 'Superior' | 'Técnico Integrado' | 'Subsequente' | 'Pós-Graduação';
  campus: string;
  cargaHorariaTotal: number;
  totalPeriodos: number;
}

export class Curso {
  public id?: string;
  public codigo: string;
  public nome: string;
  public modalidade: 'Superior' | 'Técnico Integrado' | 'Subsequente' | 'Pós-Graduação';
  public campus: string;
  public cargaHorariaTotal: number;
  public totalPeriodos: number;

  constructor(props: CursoProps) {
    this.id = props.id;
    this.codigo = props.codigo;
    this.nome = props.nome;
    this.modalidade = props.modalidade;
    this.campus = props.campus;
    this.cargaHorariaTotal = props.cargaHorariaTotal;
    this.totalPeriodos = props.totalPeriodos;
  }
}

