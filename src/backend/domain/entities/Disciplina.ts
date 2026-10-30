export interface DisciplinaProps {
  id?: string;
  codigo: string;
  nome: string;
  cargaHoraria: number;
  periodoRecomendado: number;
  cursoId?: string;
}

export class Disciplina {
  public id?: string;
  public codigo: string;
  public nome: string;
  public cargaHoraria: number;
  public periodoRecomendado: number;
  public cursoId?: string;

  constructor(props: DisciplinaProps) {
    this.id = props.id;
    this.codigo = props.codigo;
    this.nome = props.nome;
    this.cargaHoraria = props.cargaHoraria;
    this.periodoRecomendado = props.periodoRecomendado;
    this.cursoId = props.cursoId;
  }
}

