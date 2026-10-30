export type TipoRequerimento = 
  | 'Trancamento de Matrícula'
  | 'Justificativa de Falta'
  | 'Aproveitamento de Estudos'
  | 'Segunda Chamada de Avaliação'
  | 'Declaração de Vínculo'
  | 'Revisão de Nota';

export type StatusRequerimento = 
  | 'Pendente'
  | 'Em Análise'
  | 'Deferido'
  | 'Indeferido'
  | 'Cancelado';

export interface RequerimentoProps {
  id?: string;
  protocolo?: string;
  alunoId: string;
  tipo: TipoRequerimento;
  justificativa: string;
  status?: StatusRequerimento;
  parecerCoordenacao?: string;
  anexoUrl?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export class Requerimento {
  public id?: string;
  public protocolo: string;
  public alunoId: string;
  public tipo: TipoRequerimento;
  public justificativa: string;
  public status: StatusRequerimento;
  public parecerCoordenacao?: string;
  public anexoUrl?: string;
  public createdAt?: Date;
  public updatedAt?: Date;

  constructor(props: RequerimentoProps) {
    if (!props.justificativa || props.justificativa.trim().length < 10) {
      throw new Error('A justificativa do requerimento deve ter pelo menos 10 caracteres.');
    }

    this.id = props.id;
    this.protocolo = props.protocolo || this.gerarProtocolo();
    this.alunoId = props.alunoId;
    this.tipo = props.tipo;
    this.justificativa = props.justificativa;
    this.status = props.status || 'Pendente';
    this.parecerCoordenacao = props.parecerCoordenacao;
    this.anexoUrl = props.anexoUrl;
    this.createdAt = props.createdAt;
    this.updatedAt = props.updatedAt;
  }

  private gerarProtocolo(): string {
    const ano = new Date().getFullYear();
    const random = Math.floor(100000 + Math.random() * 900000);
    return `REQ-${ano}-${random}`;
  }

  public deferir(parecer: string): void {
    this.status = 'Deferido';
    this.parecerCoordenacao = parecer;
  }

  public indeferir(motivo: string): void {
    this.status = 'Indeferido';
    this.parecerCoordenacao = motivo;
  }
}

