import { TabTableConfig } from './TabTableView';

export const TAB_CONFIGS: Record<string, TabTableConfig> = {
  // 1. Atividades Complementares (Badge: 0)
  'atividades-comp': {
    id: 'atividades-comp',
    titulo: 'Atividades Complementares',
    botaoAcaoLabel: 'Submeter Nova Atividade',
    avisoInformativo:
      'Para validação de horas extracurriculares, anexe o certificado original com código de autenticidade ou assinatura digital em conformidade com o Regulamento de Atividades Complementares do IFPB.',
    colunas: [
      { key: 'acoes', label: 'Ações', align: 'center', width: '60px' },
      { key: 'categoria', label: 'Categoria' },
      { key: 'grupo', label: 'Grupo' },
      { key: 'descricao', label: 'Descrição da Atividade' },
      { key: 'dataInicio', label: 'Início', align: 'center', width: '90px' },
      { key: 'dataFim', label: 'Fim', align: 'center', width: '90px' },
      { key: 'chSolicitada', label: 'C.H. Solicitada', align: 'center', width: '100px' },
      { key: 'chDeferida', label: 'C.H. Deferida', align: 'center', width: '100px' },
      { key: 'comprovante', label: 'Comprovante', align: 'center' },
      { key: 'situacao', label: 'Situação', align: 'center', width: '120px' },
    ],
    linhas: [],
    mensagemVazio: 'Nenhuma atividade complementar registrada ou submetida para avaliação.',
    resumoRodape: {
      infoExtra: 'Carga Horária Obrigatória da Matriz: 100 horas',
      totalLabel: 'Total Integralizado',
      totalValor: '0 Horas',
    },
  },

  // 2. Aproveitamento de Estudo (Badge: 0)
  'aproveitamento': {
    id: 'aproveitamento',
    titulo: 'Solicitações de Aproveitamento de Estudo',
    botaoAcaoLabel: 'Solicitar Aproveitamento de Estudos',
    avisoInformativo:
      'O aproveitamento de estudos e certificação de conhecimentos prévios deve ser requerido anexando o Histórico Escolar e a Ementa autenticada da instituição de ensino superior de origem.',
    colunas: [
      { key: 'acoes', label: 'Ações', align: 'center', width: '60px' },
      { key: 'processo', label: 'Processo / Protocolo', width: '140px' },
      { key: 'disciplinaIfpb', label: 'Componente Curricular Pleiteado (IFPB)' },
      { key: 'disciplinaOrigem', label: 'Disciplina de Origem' },
      { key: 'instituicao', label: 'Instituição de Origem' },
      { key: 'chOrigem', label: 'C.H. Origem', align: 'center', width: '80px' },
      { key: 'notaOrigem', label: 'Nota', align: 'center', width: '70px' },
      { key: 'dataAbertura', label: 'Abertura', align: 'center', width: '90px' },
      { key: 'situacao', label: 'Situação', align: 'center', width: '120px' },
    ],
    linhas: [],
    mensagemVazio: 'Nenhuma solicitação de aproveitamento de estudos cadastrada.',
  },

  // 3. TCC (Badge: 0)
  'tcc': {
    id: 'tcc',
    titulo: 'Trabalho de Conclusão de Curso (TCC)',
    botaoAcaoLabel: 'Cadastrar Proposta de TCC',
    avisoInformativo:
      'A matrícula em Trabalho de Conclusão de Curso (TCC) e o envio de versões parciais e finais devem ser autorizados formalmente pelo docente orientador credenciado.',
    colunas: [
      { key: 'acoes', label: 'Ações', align: 'center', width: '60px' },
      { key: 'tituloTrabalho', label: 'Título do Trabalho' },
      { key: 'linhaPesquisa', label: 'Linha de Pesquisa' },
      { key: 'orientador', label: 'Docente Orientador(a)' },
      { key: 'coorientador', label: 'Coorientador(a)' },
      { key: 'periodoLetivo', label: 'Período', align: 'center', width: '80px' },
      { key: 'dataDefesa', label: 'Data da Defesa', align: 'center', width: '100px' },
      { key: 'notaFinal', label: 'Nota Final', align: 'center', width: '80px' },
      { key: 'situacao', label: 'Situação', align: 'center', width: '120px' },
    ],
    linhas: [],
    mensagemVazio: 'Nenhum Trabalho de Conclusão de Curso (TCC) registrado para esta matrícula.',
  },

  // 4. Diplomas / Certificados (Badge: 0)
  'diplomas': {
    id: 'diplomas',
    titulo: 'Diplomas e Certificados Expedidos',
    botaoAcaoLabel: 'Solicitar Certidão / Diploma',
    avisoInformativo:
      'Documentos com registro digital do IFPB em conformidade com as Portarias MEC nº 330/2018 e nº 554/2019. A autenticidade pública pode ser confirmada pelo código validador.',
    colunas: [
      { key: 'acoes', label: 'Ações', align: 'center', width: '60px' },
      { key: 'tipoDocumento', label: 'Tipo de Documento' },
      { key: 'cursoHabilitacao', label: 'Curso / Habilitação' },
      { key: 'chTotal', label: 'C.H. Total', align: 'center', width: '90px' },
      { key: 'dataConclusao', label: 'Data Conclusão', align: 'center', width: '100px' },
      { key: 'dataRegistro', label: 'Data Registro', align: 'center', width: '100px' },
      { key: 'livroRegistro', label: 'Livro / Folha / Registro', align: 'center', width: '140px' },
      { key: 'codigoValidador', label: 'Código Validador', align: 'center' },
      { key: 'situacao', label: 'Situação', align: 'center', width: '110px' },
    ],
    linhas: [],
    mensagemVazio: 'Nenhum diploma, certificado ou certidão de conclusão expedido até o momento.',
  },

  // 5. Renovação de Matrícula (Badge: 0)
  'renovacao': {
    id: 'renovacao',
    titulo: 'Pedidos de Renovação de Matrícula',
    botaoAcaoLabel: 'Solicitar Renovação de Matrícula',
    avisoInformativo:
      'A renovação periódica de matrícula é obrigatória para manutenção do vínculo regular ativo no Instituto Federal da Paraíba a cada período letivo regular.',
    colunas: [
      { key: 'acoes', label: 'Ações', align: 'center', width: '60px' },
      { key: 'periodoLetivo', label: 'Ano / Período', align: 'center', width: '90px' },
      { key: 'dataSolicitacao', label: 'Data da Solicitação', align: 'center', width: '120px' },
      { key: 'modalidade', label: 'Modalidade' },
      { key: 'turno', label: 'Turno Solicitado', align: 'center', width: '110px' },
      { key: 'vinculo', label: 'Vínculo', align: 'center', width: '90px' },
      { key: 'situacao', label: 'Situação do Pedido', align: 'center', width: '130px' },
      { key: 'parecer', label: 'Despacho da Coordenação' },
    ],
    linhas: [],
    mensagemVazio: 'Nenhum pedido de renovação de matrícula cadastrado para o período selecionado.',
  },

  // 6. Estágios e Afins (Badge: 0)
  'estagios': {
    id: 'estagios',
    titulo: 'Estágios e Atividades Profissionais',
    botaoAcaoLabel: 'Cadastrar Termo de Estágio (TCE)',
    avisoInformativo:
      'Todos os termos de compromisso de estágio obrigatório ou não-obrigatório exigem homologação prévia da Coordenação de Estágios e Relações Empresariais (COMERE) antes do início.',
    colunas: [
      { key: 'acoes', label: 'Ações', align: 'center', width: '60px' },
      { key: 'termoConvenio', label: 'Termo / Convênio' },
      { key: 'empresaConcedente', label: 'Empresa / Razão Social' },
      { key: 'supervisor', label: 'Supervisor na Empresa' },
      { key: 'professorOrientador', label: 'Professor Orientador' },
      { key: 'vigenciaInicio', label: 'Início', align: 'center', width: '90px' },
      { key: 'vigenciaFim', label: 'Fim', align: 'center', width: '90px' },
      { key: 'chSemanal', label: 'C.H. Semanal', align: 'center', width: '90px' },
      { key: 'situacao', label: 'Situação do Termo', align: 'center', width: '130px' },
    ],
    linhas: [],
    mensagemVazio: 'Nenhum termo de estágio, convênio ou atividade profissional cadastrado.',
  },

  // 7. Requisitos de Conclusão (Badge: 4)
  'requisitos': {
    id: 'requisitos',
    titulo: 'Requisitos para Conclusão de Curso',
    botaoAcaoLabel: 'Imprimir Integralização',
    avisoInformativo:
      'Acompanhe o progresso da integralização curricular. A colação de grau e emissão de diploma exigem o cumprimento integral de 100% de todos os requisitos obrigatórios da matriz.',
    colunas: [
      { key: 'requisito', label: 'Requisito Curricular' },
      { key: 'chExigida', label: 'C.H. Exigida', align: 'center', width: '120px' },
      { key: 'chIntegralizada', label: 'C.H. Cumprida', align: 'center', width: '120px' },
      { key: 'chPendente', label: 'C.H. Pendente', align: 'center', width: '120px' },
      { key: 'percentual', label: 'Progresso', align: 'center', width: '100px' },
      { key: 'situacao', label: 'Situação', align: 'center', width: '130px' },
    ],
    linhas: [
      {
        requisito: 'Disciplinas Obrigatórias da Matriz Curricular',
        chExigida: '2.000 Horas',
        chIntegralizada: '1.440 Horas',
        chPendente: '560 Horas',
        percentual: '72,0%',
        situacao: 'Em Andamento',
      },
      {
        requisito: 'Disciplinas Optativas / Componentes Eletivos',
        chExigida: '160 Horas',
        chIntegralizada: '120 Horas',
        chPendente: '40 Horas',
        percentual: '75,0%',
        situacao: 'Em Andamento',
      },
      {
        requisito: 'Atividades Complementares (Resolução IFPB nº 45/2022)',
        chExigida: '100 Horas',
        chIntegralizada: '0 Horas',
        chPendente: '100 Horas',
        percentual: '0,0%',
        situacao: 'Pendente',
      },
      {
        requisito: 'Prática Profissional Supervisionada / Estágio Curricular',
        chExigida: '200 Horas',
        chIntegralizada: '0 Horas',
        chPendente: '200 Horas',
        percentual: '0,0%',
        situacao: 'Pendente',
      },
    ],
    mensagemVazio: 'Nenhum requisito cadastrado.',
    resumoRodape: {
      infoExtra: 'Carga Horária Total Prevista: 2.460 Horas',
      totalLabel: 'Total Integralizado pelo Aluno',
      totalValor: '1.560 Horas (63,4%)',
    },
  },

  // 8. Orientações TCC (Badge: 1)
  'orientacoes-tcc': {
    id: 'orientacoes-tcc',
    titulo: 'Orientações de TCC Registradas',
    botaoAcaoLabel: 'Solicitar Nova Orientação',
    avisoInformativo:
      'Orientações docentes ativas vinculadas à matrícula para desenvolvimento de projeto de pesquisa ou trabalho de conclusão de curso.',
    colunas: [
      { key: 'acoes', label: 'Ações', align: 'center', width: '60px' },
      { key: 'tituloPesquisa', label: 'Título Provisório da Pesquisa / TCC' },
      { key: 'orientador', label: 'Docente Orientador(a)' },
      { key: 'linhaPesquisa', label: 'Linha de Pesquisa' },
      { key: 'inicio', label: 'Data de Início', align: 'center', width: '100px' },
      { key: 'tipo', label: 'Tipo de Vínculo', align: 'center', width: '120px' },
      { key: 'situacao', label: 'Situação', align: 'center', width: '120px' },
    ],
    linhas: [
      {
        acoes: 'ver',
        tituloPesquisa:
          'Arquitetura de Microsserviços e Modernização de Sistemas Acadêmicos Públicos',
        orientador: 'Prof. Dr. Almir Souza Silva',
        linhaPesquisa: 'Engenharia de Software e Aplicações Web Escaláveis',
        inicio: '01/02/2026',
        tipo: 'Orientação Regular',
        situacao: 'Em Andamento',
      },
    ],
    mensagemVazio: 'Nenhuma orientação de TCC cadastrada.',
  },

  // 9. Dados Acadêmicos
  'dados-academicos': {
    id: 'dados-academicos',
    titulo: 'Indicadores e Histórico Acadêmico Institucional',
    botaoAcaoLabel: 'Atualizar Indicadores',
    avisoInformativo:
      'Indicadores acadêmicos calculados automaticamente pelo sistema acadêmico central do IFPB com base nas notas e frequências consolidadas.',
    colunas: [
      { key: 'indicador', label: 'Indicador Acadêmico' },
      { key: 'valor', label: 'Valor / Situação', align: 'center', width: '180px' },
      { key: 'referencia', label: 'Parâmetro de Referência' },
      { key: 'situacao', label: 'Status do Indicador', align: 'center', width: '130px' },
    ],
    linhas: [
      {
        indicador: 'Coeficiente de Rendimento Escolar Acumulado (CRE / CRA)',
        valor: '81,71',
        referencia: 'Escala oficial de 0 a 100 pontos',
        situacao: 'Regular',
      },
      {
        indicador: 'Período Letivo de Ingresso',
        valor: '2024/1',
        referencia: 'Processo Seletivo Unificado IFPB',
        situacao: 'Concluído',
      },
      {
        indicador: 'Período de Referência Atual',
        valor: '3º Período Letivo',
        referencia: 'Curso Técnico em Informática Integrado (Matriz 578)',
        situacao: 'Cursando',
      },
      {
        indicador: 'Situação Sistêmica no SUAP',
        valor: 'Matriculado no SUAP',
        referencia: 'Vínculo Regular Ativo',
        situacao: 'Regular',
      },
      {
        indicador: 'Percentual de Frequência Global',
        valor: '98,0%',
        referencia: 'Mínimo institucional exigido: 75,0%',
        situacao: 'Regular',
      },
    ],
    mensagemVazio: 'Nenhum indicador acadêmico encontrado.',
  },

  // 10. Histórico
  'historico': {
    id: 'historico',
    titulo: 'Histórico Escolar Analítico',
    botaoAcaoLabel: 'Emitir Histórico Oficial',
    avisoInformativo:
      'Histórico com assinatura digital e chave pública de validação. Contém a relação integral de componentes curriculares cursados.',
    colunas: [
      { key: 'periodo', label: 'Período', align: 'center', width: '80px' },
      { key: 'codigo', label: 'Código', align: 'center', width: '90px' },
      { key: 'disciplina', label: 'Componente Curricular' },
      { key: 'ch', label: 'C.H.', align: 'center', width: '80px' },
      { key: 'freq', label: 'Freq. %', align: 'center', width: '80px' },
      { key: 'media', label: 'Média Final', align: 'center', width: '90px' },
      { key: 'situacao', label: 'Situação', align: 'center', width: '130px' },
    ],
    linhas: [
      {
        periodo: '2024.1',
        codigo: 'TIN.0011',
        disciplina: 'Fundamentos de Informática',
        ch: '80h',
        freq: '100%',
        media: '95',
        situacao: 'Aprovado por Média',
      },
      {
        periodo: '2024.1',
        codigo: 'TIN.0012',
        disciplina: 'Lógica de Programação',
        ch: '120h',
        freq: '96%',
        media: '90',
        situacao: 'Aprovado por Média',
      },
      {
        periodo: '2024.2',
        codigo: 'TIN.0021',
        disciplina: 'Programação Orientada a Objetos',
        ch: '120h',
        freq: '98%',
        media: '88',
        situacao: 'Aprovado por Média',
      },
      {
        periodo: '2024.2',
        codigo: 'TIN.0022',
        disciplina: 'Banco de Dados I',
        ch: '80h',
        freq: '95%',
        media: '85',
        situacao: 'Aprovado por Média',
      },
    ],
    mensagemVazio: 'Nenhum registro histórico disponível.',
    resumoRodape: {
      infoExtra: 'Total de Créditos Cumpridos: 400 Horas',
      totalLabel: 'CRA Histórico',
      totalValor: '89,5',
    },
  },

  // 11. Caracterização Socioeconômica
  'socioeconomica': {
    id: 'socioeconomica',
    titulo: 'Caracterização Socioeconômica e Assistência Estudantil',
    botaoAcaoLabel: 'Atualizar Questionário',
    avisoInformativo:
      'Dados socioeconômicos utilizados pela Diretoria de Desenvolvimento do Ensino e Coordenação de Apoio ao Estudante (CAEST) para programas de assistência estudantil.',
    colunas: [
      { key: 'campo', label: 'Item Avaliado' },
      { key: 'informacao', label: 'Dado Declarado' },
      { key: 'comprovacao', label: 'Comprovação Documental' },
      { key: 'situacao', label: 'Status da Validação', align: 'center', width: '130px' },
    ],
    linhas: [
      {
        campo: 'Renda Familiar Bruta Per Capita',
        informacao: 'Até 1,5 Salário Mínimo',
        comprovacao: 'Folha Resumo CadÚnico Validada',
        situacao: 'Deferido',
      },
      {
        campo: 'Meio de Transporte Utilizado',
        informacao: 'Transporte Coletivo Urbano',
        comprovacao: 'Declaração de Residência Anexada',
        situacao: 'Deferido',
      },
      {
        campo: 'Acesso a Equipamento Tecnológico',
        informacao: 'Computador Pessoal e Internet Banda Larga',
        comprovacao: 'Autodeclaração Estudantil',
        situacao: 'Deferido',
      },
    ],
    mensagemVazio: 'Nenhuma informação socioeconômica preenchida.',
  },
};

