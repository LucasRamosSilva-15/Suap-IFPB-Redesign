# 🏛️ SUAP IFPB Redesign

> Redesign moderno, ágil e acessível do **Sistema Unificado de Administração Pública (SUAP)** do **Instituto Federal da Paraíba (IFPB)**.
> Focado em excelente experiência do usuário (UI/UX), microinterações fluidas, arquitetura limpa (*Clean Architecture*) e alta fidelidade visual.

---

## 📐 Engenharia de Software: Diagramas Essenciais

Para garantir a manutenibilidade, robustez e conformidade com as regras de negócio acadêmicas do IFPB e os princípios da Engenharia de Software, este projeto é documentado através dos quatro diagramas fundamentais:

1. **Diagrama de Casos de Uso** (*Visão Funcional e Atores*)
2. **Diagrama de Classes de Domínio** (*Visão Estrutural e Modelagem de Negócio*)
3. **Diagrama de Sequência** (*Visão Dinâmica e Fluxo de Mensagens entre Camadas*)
4. **Diagrama de Arquitetura de Componentes** (*Clean Architecture e Dependências*)

---

### 1. Diagrama de Casos de Uso (Use Case Diagram)

Ilustra os atores do sistema e suas fronteiras funcionais no novo SUAP.

```mermaid
flowchart LR
    subgraph Atores["Atores do Sistema"]
        A["👤 Aluno"]
        P["👨‍🏫 Professor"]
        C["🏛️ Coordenação / DAA"]
    end

    subgraph SUAP["Fronteira do Sistema: SUAP IFPB"]
        UC1(["🔐 Autenticar com Matrícula/SSO"])
        UC2(["📊 Consultar Boletim e Médias"])
        UC3(["⚠️ Monitorar Frequência e Alerta de Faltas (25%)"])
        UC4(["🗓️ Visualizar Grade Horária e Próxima Aula"])
        UC5(["🪪 Emitir Carteirinha Estudantil Digital"])
        UC6(["📝 Abrir Requerimento Acadêmico"])
        UC7(["✅ Acompanhar e Homologar Requerimentos"])
        UC8(["📝 Lançar Notas e Aulas"])
        UC9(["📢 Publicar Avisos e Comunicados"])
        UC10(["🔍 Busca Rápida via Command Menu (Ctrl+K)"])
    end

    A --> UC1
    A --> UC2
    A --> UC3
    A --> UC4
    A --> UC5
    A --> UC6
    A --> UC10

    P --> UC1
    P --> UC8
    P --> UC9
    P --> UC10

    C --> UC1
    C --> UC7
    C --> UC9

    UC2 -. "include" .-> UC3
    UC6 -. "extend" .-> UC7
```

---

### 2. Diagrama de Classes de Domínio (Class Diagram)

Modela as entidades do núcleo de negócio acadêmico e suas agregações, desacopladas de qualquer framework visual ou banco de dados.

```mermaid
classDiagram
    direction TB

    class Usuario {
        +string id
        +string matricula
        +string nome
        +string email
        +string campus
        +string fotoUrl
        +TipoUsuario tipo
        +autenticar() bool
    }

    class Aluno {
        +string cursoId
        +int periodoAtual
        +float cra
        +SituacaoAluno situacao
        +calcularCRA() float
        +verificarRiscoReprovacao() bool
    }

    class Professor {
        +string siape
        +string departamento
        +string titulacao
    }

    class Curso {
        +string codigo
        +string nome
        +string modalidade
        +string campus
        +int cargaHorariaTotal
        +int totalPeriodos
    }

    class Disciplina {
        +string codigo
        +string nome
        +int cargaHoraria
        +int creditos
        +string ementa
    }

    class Turma {
        +string id
        +string periodoLetivo
        +string disciplinaCodigo
        +string professorId
        +string sala
        +string bloco
        +int limiteVagas
    }

    class HorarioAula {
        +DiaSemana dia
        +string horaInicio
        +string horaFim
        +string sala
        +string bloco
    }

    class MatriculaDisciplina {
        +string id
        +string alunoId
        +string turmaId
        +int totalAulas
        +int faltas
        +float percentualFrequencia
        +SituacaoDisciplina situacao
        +calcularMediaFinal() float
        +calcularLimiteFaltas() int
    }

    class Nota {
        +string etapa
        +float valor
        +float peso
        +Date dataLancamento
    }

    class Requerimento {
        +string protocolo
        +string alunoId
        +TipoRequerimento tipo
        +string justificativa
        +StatusRequerimento status
        +Date dataAbertura
        +Date dataConclusao
        +tramitar(novoStatus) void
    }

    Usuario <|-- Aluno
    Usuario <|-- Professor
    Aluno "1" --> "1" Curso : pertence
    Turma "1" --> "1" Disciplina : referencia
    Turma "1" --> "1" Professor : ministrada por
    Turma "1" *-- "1..*" HorarioAula : possui
    Aluno "1" *-- "0..*" MatriculaDisciplina : cursa
    Turma "1" *-- "0..*" MatriculaDisciplina : contem
    MatriculaDisciplina "1" *-- "0..*" Nota : registra
    Aluno "1" *-- "0..*" Requerimento : solicita
```

---

### 3. Diagrama de Sequência (Sequence Diagram)

Representa o ciclo de vida e a passagem de mensagens de um caso de uso crítico (*Consultar Boletim Acadêmico com Verificação de Risco de Faltas*), evidenciando a inversão de dependência da Clean Architecture.

```mermaid
sequenceDiagram
    autonumber
    actor Aluno as 👤 Aluno
    participant View as 🖥️ BoletimPage (UI)
    participant Hook as 🪝 useBoletimViewModel (Presentation)
    participant UseCase as ⚙️ ObterBoletimAluno (Application)
    participant Domain as 🧠 MatriculaDisciplina (Domain Rule)
    participant RepoPort as 🔌 AcademicRepositoryPort (Port)
    participant RepoImpl as 📦 SuapAcademicRepository (Infra)
    participant ApiClient as 🌐 SuapApiClient / Cache (Infra)

    Aluno->>View: Acessa página do Boletim
    View->>Hook: executar()
    Hook->>UseCase: execute(matriculaId, periodoLetivo)
    
    UseCase->>RepoPort: buscarMatriculasPorPeriodo(matriculaId, periodoLetivo)
    RepoPort->>RepoImpl: getAcademicRecords(matriculaId, periodo)
    RepoImpl->>ApiClient: fetch("/api/v1/boletim")
    ApiClient-->>RepoImpl: JSON com notas e faltas brutas
    RepoImpl-->>RepoPort: Modelos brutos
    RepoPort-->>UseCase: List~MatriculaDisciplina~

    loop Para cada disciplina
        UseCase->>Domain: calcularLimiteFaltas()
        Domain-->>UseCase: Margem de faltas permitidas (25%)
        UseCase->>Domain: calcularMediaFinal()
        Domain-->>UseCase: Média e Status (Aprovado / Final / Cursando)
    end

    UseCase-->>Hook: BoletimDTO consolidado com alertas
    Hook-->>View: Estado reativo atualizado (dados + animações)
    View-->>Aluno: Renderiza Boletim interativo em Bento Grid
```

---

### 4. Diagrama de Arquitetura de Componentes (Clean Architecture)

Detalha as 4 camadas da Clean Architecture e a direção das dependências (apontando sempre para o centro).

```mermaid
flowchart TD
    subgraph Presentation["🎨 Camada de Apresentação (Next.js / UI)"]
        UI_Pages["App Router: Pages & Layouts (/dashboard, /boletim, /horarios)"]
        UI_Components["Design System: Buttons, Cards, Badges, Modals, Bento Grid"]
        UI_Hooks["Custom Hooks & ViewModels: useBoletim, useSchedule, useHotkeys"]
        UI_Motion["Microinterações: Motion, Tooltips, Command Menu (Ctrl+K)"]
    end

    subgraph Application["⚙️ Camada de Aplicação (Use Cases & Ports)"]
        UC_Boletim["ObterBoletimAlunoUseCase"]
        UC_CRA["CalcularCRAUseCase"]
        UC_Requerimento["SolicitarRequerimentoUseCase"]
        UC_Horario["ObterProximasAulasUseCase"]
        Ports_In["Inbound Ports (Input Boundary)"]
        Ports_Out["Outbound Ports (Repository Interfaces)"]
    end

    subgraph Domain["🧠 Camada de Domínio (Core Enterprise Business Rules)"]
        Entities["Entidades: Aluno, Curso, Disciplina, Turma, Requerimento"]
        ValueObjects["Value Objects: CRA, Nota, Frequencia, Protocolo"]
        DomainRules["Regras Acadêmicas: Regra dos 25% de faltas, Cálculo de Médias"]
    end

    subgraph Infrastructure["🔌 Camada de Infraestrutura (Adapters & External Services)"]
        Infra_Repo["SuapStudentRepository, SuapAcademicRepository"]
        Infra_Api["SuapApiClient (REST/Fetch com revalidação de cache)"]
        Infra_Storage["LocalStorage / Session Cache Adapter"]
        Infra_Auth["NextAuth / JWT Session Handler"]
    end

    Presentation -->|Usa| Application
    Application -->|Contém| Domain
    Infrastructure -->|Implementa| Application
    Infrastructure -.->|Consome| Domain

    style Domain fill:#0d6836,stroke:#059669,stroke-width:2px,color:#ffffff
    style Application fill:#0f3f27,stroke:#107c41,stroke-width:2px,color:#ffffff
    style Presentation fill:#1e293b,stroke:#475569,stroke-width:2px,color:#ffffff
    style Infrastructure fill:#0f172a,stroke:#334155,stroke-width:2px,color:#ffffff
```

---

## 🛠️ Stack Tecnológica

- **Framework**: [Next.js](https://nextjs.org/) (App Router, Turbopack, React 19)
- **Linguagem**: [TypeScript](https://www.typescriptlang.org/)
- **Estilização**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Animações**: [Motion](https://motion.dev/)
- **Ícones**: [Lucide React](https://lucide.dev/)
- **Gerenciador de Pacotes**: [pnpm](https://pnpm.io/)

---

## 🚀 Como Executar o Projeto

1. Instale as dependências:
```bash
pnpm install
```

2. Inicie o servidor de desenvolvimento:
```bash
pnpm dev
```

3. Abra o navegador em:
```
http://localhost:3000
```

---

## 🏛️ Sobre o IFPB

O **Instituto Federal de Educação, Ciência e Tecnologia da Paraíba (IFPB)** é uma autarquia federal vinculada ao Ministério da Educação, presente em todo o estado da Paraíba. Este projeto é uma proposta de evolução visual e funcional para a comunidade acadêmica.
