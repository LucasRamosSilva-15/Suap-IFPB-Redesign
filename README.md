# 🏛️ SUAP IFPB Redesign

> [!IMPORTANT]
> **AVISO LEGAL E ISENÇÃO DE RESPONSABILIDADE (DISCLAIMER):**
> - **Projeto Não Oficial / Sem Vínculo:** Este projeto é uma recriação conceitual e protótipo experimental de interface, desenvolvido exclusivamente para fins de **estudo, testes, experimentação de UI/UX e prática de engenharia de software ("para testar e brincar")**. Não possui nenhum vínculo, afiliação, representação ou relação com a Coordenação, Diretoria, Reitoria ou qualquer departamento do **Instituto Federal da Paraíba (IFPB)**.
> - **Não é uma recriação 1 por 1:** Esta aplicação **NÃO é uma réplica idêntica (1:1) do SUAP oficial**, uma vez que os desenvolvedores **não possuem nem tiveram acesso ao código-fonte original proprietário do frontend do SUAP**. O projeto trata-se de uma reimaginação visual independente baseada em referências visuais de telas e boas práticas modernas de usabilidade, responsividade e motion.
> - **Sem dados reais de produção:** Nenhum dado acadêmico real, credencial de servidor ou registro confidencial de produção é acessado ou armazenado por este sistema.

> Redesign contemporâneo, responsivo e seguro do **Sistema Unificado de Administração Pública (SUAP)** do **Instituto Federal da Paraíba (IFPB)**.  
> Desenvolvido com frontend de alta fidelidade visual em **Next.js 16 (React 19)** e backend robusto e fortemente tipado em **Python (Django REST Framework)**, rigorosamente alinhado às salvaguardas de segurança do **CIS Controls IG1 (Implementation Group 1)** e aos padrões da **Clean Architecture**.

---

## 📑 Sumário

- [Aviso Legal & Isenção de Responsabilidade](#️-suap-ifpb-redesign)
- [Visão Geral da Arquitetura](#-visão-geral-da-arquitetura)
- [Diagramas de Engenharia de Software](#-diagramas-de-engenharia-de-software)
  - [1. Arquitetura de Componentes & Salvaguardas CIS Controls IG1](#1-arquitetura-de-componentes--salvaguardas-cis-controls-ig1)
  - [2. Diagrama de Entidade-Relacionamento (ERD / Banco de Dados)](#2-diagrama-de-entidade-relacionamento-erd--banco-de-dados)
  - [3. Diagrama de Sequência (Autenticação JWT & Emissão de Boletim)](#3-diagrama-de-sequência-autenticação-jwt--emissão-de-boletim)
  - [4. Diagrama de Casos de Uso](#4-diagrama-de-casos-de-uso)
- [Módulos Implementados](#-módulos-implementados)
- [Módulo Acadêmico & Regras Oficiais do IFPB](#-módulo-acadêmico--regras-oficiais-do-ifpb)
- [Segurança da Informação (CIS Controls IG1)](#-segurança-da-informação-cis-controls-ig1)
- [Catálogo de Endpoints RESTful](#-catálogo-de-endpoints-restful)
- [Garantia de Qualidade & Testes Automatizados](#-garantia-de-qualidade--testes-automatizados)
- [Stack Tecnológica](#-stack-tecnológica)
- [Guia de Instalação e Execução](#-guia-de-instalação-e-execução)
- [Informações Legais & Créditos](#-isenção-de-responsabilidade--créditos)

---

## 🏛️ Visão Geral da Arquitetura

O sistema adota uma arquitetura em camadas desacoplada, separando a experiência de usuário rica no cliente do núcleo de regras acadêmicas e persistência:

- **Frontend (`src/`)**: Next.js 16 (App Router, Turbopack, React 19) estruturado em **Clean Architecture por Páginas e Domínios**:
  ```text
  src/presentation/components/
  ├── shared/                         # Componentes Globais / Cross-cutting
  │   ├── ui/                         # Primitivas visuais atômicas (BrandLogo, etc.)
  │   ├── layout/                     # Shell compartilhado (Sidebar, Topbar, Notificações)
  │   └── modals/                     # Modais utilitários globais (Command Palette Ctrl+K)
  └── pages/                          # Componentes organizados estritamente pela rota de página
      ├── auth/                       # Utilizados em src/app/page.tsx (Login)
      │   ├── AuthCard.tsx
      │   └── PublicServicesSection.tsx
      ├── dashboard/                  # Utilizados em src/app/dashboard/page.tsx
      │   ├── cards/                  # Os 10 cards do Bento Grid do Dashboard
      │   └── modals/                 # Modais contextuais (Boletim, Declaração, Novo Requerimento)
      ├── perfil/                     # Utilizados em src/app/dashboard/perfil/page.tsx
      │   ├── sections/               # As 5 seções de dados pessoais
      │   └── views/                  # Abas completas (Boletim com 16 matérias, Justificativa de Faltas)
      ├── administracao/              # Utilizados em src/app/dashboard/administracao/page.tsx
      │   ├── AdministracaoNavTree.tsx
      │   ├── BoletinsServicoView.tsx
      │   └── DocumentosEletronicosView.tsx
      ├── atividades-estudantis/      # Utilizados em src/app/dashboard/atividades-estudantis/page.tsx
      ├── central-servicos/           # Utilizados em src/app/dashboard/central-servicos/page.tsx
      └── ensino/                     # Utilizados em src/app/dashboard/ensino/page.tsx
          ├── EnsinoNavTree.tsx       # Árvore institucional com paleta verde SUAP
          ├── CaixaMensagensView.tsx  # Caixa de mensagens e avisos
          ├── DadosAlunoView.tsx      # Prontuário e integralização
          ├── EgressosView.tsx        # Pesquisas de egresso respondidas
          ├── EstagiosAfinsView.tsx   # Estágios e Jovem Aprendiz
          ├── LocaisHorariosAulaView.tsx # Grade horária semanal por salas/labs
          ├── ProjetosFinaisView.tsx  # TCC e bancas examinadoras
          └── TurmasVirtuaisView.tsx  # Turmas ativas no período letivo
  ```
- **Backend (`backend_django/`)**: Django 6.1.2 + Django REST Framework (DRF) estruturado em Clean Architecture (`models`, `validators`, `services`, `serializers`, `views`, `authentication`), com validação matemática de documentos, autenticação stateless JWT e banco de dados SQLite com migrações gerenciadas.

---

## 📐 Diagramas de Engenharia de Software

### 1. Arquitetura de Componentes & Salvaguardas CIS Controls IG1

Ilustra o fluxo de dados entre o cliente Next.js e o backend Django/DRF, destacando as barreiras de proteção ativas contra injeção de dados, XSS, DoS e vazamento de informações.

```mermaid
flowchart TD
    subgraph ClientLayer["🎨 Camada de Apresentação (Frontend Next.js)"]
        UI_Dash["Dashboard / Painel do Estudante"]
        UI_Boletim["Boletim com 16 Disciplinas & Gráfico"]
        UI_Faltas["Tabela de Justificativa de Faltas"]
        UI_Perfil["Perfil do Aluno (5 Seções de Dados)"]
        UI_Client["API Client (src/presentation/lib/api.ts)"]
    end

    subgraph SecurityBoundary["🛡️ Barreira de Segurança (CIS Controls IG1)"]
        CORS["CORS Middleware (Origem Estrita: localhost:3000)"]
        SEC_HEADERS["HTTP Security Headers (X-Frame-Options: DENY / No-Sniff / XSS Filter)"]
        AUTH_JWT["JWTAuthentication (Validação Estrita HS256 & Expiração)"]
        PAGINATION["StandardResultsSetPagination (Proteção Anti-DoS)"]
        SANITIZER["Sanitização de Strings (Prevenção de XSS & Injeção)"]
        ERR_HANDLER["Custom Exception Handler (Sem vazamento de Stack Traces)"]
    end

    subgraph DRFBackend["⚙️ Camada de Aplicação & Negócio (Django / DRF)"]
        ViewSets["ModelViewSets & Routers (Alunos, Cursos, Disciplinas, Requerimentos)"]
        AuthViews["AuthViews (Login, Register, Me, Status)"]
        Services["Application Services (AuthService, BoletimService, RequerimentoService)"]
        Serializers["ModelSerializers com Mapeamento CamelCase"]
        Validators["Validadores Estritos (CPF Matemático & Matrícula Regex)"]
    end

    subgraph DataLayer["💾 Camada de Persistência (Database)"]
        SQLiteDB[("SQLite3 / suap_database.sqlite3")]
    end

    ClientLayer -->|"HTTP / REST (JSON)"| SecurityBoundary
    SecurityBoundary --> DRFBackend
    DRFBackend -->|"Django ORM (Prepared Statements)"| DataLayer

    style SecurityBoundary fill:#0f2b1d,stroke:#10b981,stroke-width:2px,color:#ffffff
    style DRFBackend fill:#1e293b,stroke:#3b82f6,stroke-width:2px,color:#ffffff
    style ClientLayer fill:#0f172a,stroke:#64748b,stroke-width:2px,color:#ffffff
    style DataLayer fill:#172554,stroke:#2563eb,stroke-width:2px,color:#ffffff
```

---

### 2. Diagrama de Entidade-Relacionamento (ERD / Banco de Dados)

Modela os relacionamentos relacionais, chaves primárias UUID e atributos de controle acadêmico no banco de dados.

```mermaid
erDiagram
    CURSO ||--o{ ALUNO : "matricula"
    CURSO ||--o{ DISCIPLINA : "compoe matriz"
    ALUNO ||--o{ MATRICULA_DISCIPLINA : "vincula"
    DISCIPLINA ||--o{ MATRICULA_DISCIPLINA : "ofertada em"
    ALUNO ||--o{ REQUERIMENTO : "solicita"

    CURSO {
        uuid id PK
        string codigo UK
        string nome
        string modalidade
        string campus
        int carga_horaria_total
        int total_periodos
    }

    ALUNO {
        uuid id PK
        string matricula UK
        string nome
        string email UK
        string cpf UK
        string campus
        int periodo_atual
        float cra
        string situacao
        string senha_hash
        string foto_url
        uuid curso_id FK
    }

    DISCIPLINA {
        uuid id PK
        string codigo UK
        string nome
        int carga_horaria
        int periodo_recomendado
        uuid curso_id FK
    }

    MATRICULA_DISCIPLINA {
        uuid id PK
        uuid aluno_id FK
        uuid disciplina_id FK
        string periodo_letivo
        float nota1
        float nota2
        float nota_final
        int total_aulas
        int faltas
        string situacao
    }

    REQUERIMENTO {
        uuid id PK
        string protocolo UK
        uuid aluno_id FK
        string tipo
        text justificativa
        string status
        text parecer_coordenacao
        string anexo_url
    }
```

---

### 3. Diagrama de Sequência (Autenticação JWT & Emissão de Boletim)

Demonstra a transação de ponta a ponta desde a validação de credenciais até o cálculo dinâmico das médias e dos limites de falta do IFPB.

```mermaid
sequenceDiagram
    autonumber
    actor Aluno as 👤 Aluno
    participant Frontend as 🖥️ Next.js Client
    participant DRF_Auth as 🔐 AuthView / AuthService
    participant DRF_Boletim as 📊 AlunoViewSet / BoletimService
    participant Domain as 🧠 MatriculaDisciplina (Regras IFPB)
    participant Database as 💾 SQLite3 (Django ORM)

    %% Fluxo de Login
    Aluno->>Frontend: Informa Matrícula e Senha
    Frontend->>DRF_Auth: POST /api/auth/login {identificador, senha}
    DRF_Auth->>Database: Aluno.objects.filter(matricula=...)
    Database-->>DRF_Auth: Aluno com senha_hash
    DRF_Auth->>DRF_Auth: bcrypt.check_password(senha, hash)
    DRF_Auth->>DRF_Auth: JWTService.gerar_token_aluno(aluno)
    DRF_Auth-->>Frontend: HTTP 200 {token, usuario}
    Frontend-->>Aluno: Redireciona para Dashboard

    %% Fluxo de Consulta de Boletim
    Aluno->>Frontend: Acessa Aba "Boletim"
    Frontend->>DRF_Boletim: GET /api/alunos/20241014040001/boletim
    DRF_Boletim->>Database: MatriculaDisciplina.objects.filter(aluno=..., periodo=...)
    Database-->>DRF_Boletim: Lista de Matrículas do Período
    
    loop Para cada disciplina
        DRF_Boletim->>Domain: limite_maximo_faltas (25% do total de aulas)
        DRF_Boletim->>Domain: faltas_restantes = max(0, limite - faltas)
        DRF_Boletim->>Domain: esta_em_risco_faltas = (faltas_restantes <= 2)
        DRF_Boletim->>Domain: media_parcial = (nota1 + nota2) / 2
        DRF_Boletim->>Domain: atualizar_situacao()
    end

    DRF_Boletim-->>Frontend: HTTP 200 {aluno, disciplinas, resumo}
    Frontend-->>Aluno: Renderiza Tabela de Notas & Alertas de Frequência
```

---

### 4. Diagrama de Casos de Uso

Apresenta as funcionalidades cobertas pelo sistema e as interações do aluno com os serviços institucionais.

```mermaid
flowchart LR
    subgraph Atores["Atores"]
        A["👤 Aluno"]
        C["🏛️ Coordenação / DAA"]
    end

    subgraph Sistema["SUAP IFPB Redesign"]
        UC1(["🔐 Login via Matrícula / E-mail com JWT"])
        UC2(["📊 Consultar Boletim Oficial (16 Disciplinas)"])
        UC3(["📈 Visualizar Gráfico de Desempenho por Etapa"])
        UC4(["⚠️ Alerta Automático da Margem de 25% de Faltas"])
        UC5(["📋 Visualizar Justificativa de Faltas"])
        UC6(["📝 Protocolar Novo Requerimento (REQ-YYYY-XXXXXX)"])
        UC7(["🔍 Busca Rápida no Sistema (Ctrl + K)"])
        UC8(["👤 Visualizar Perfil Acadêmico Completo (5 Seções)"])
        UC9(["✅ Despachar e Tramitar Requerimento"])
    end

    A --> UC1
    A --> UC2
    A --> UC3
    A --> UC4
    A --> UC5
    A --> UC6
    A --> UC7
    A --> UC8

    C --> UC1
    C --> UC9

    UC2 -. "include" .-> UC4
```

---

## 📚 Módulo Acadêmico & Regras Oficiais do IFPB

O backend implementa estritamente as resoluções acadêmicas do Instituto Federal da Paraíba:

1. **Regra de Frequência e Alerta dos 25% de Faltas**:
   - Limite máximo de faltas permitido:
     $$\text{Limite de Faltas} = \lfloor 0.25 \times \text{Total de Aulas} \rfloor$$
   - Cálculo de faltas restantes:
     $$\text{Faltas Restantes} = \max(0, \text{Limite de Faltas} - \text{Faltas Registradas})$$
   - Alerta visual e sistêmico de **Risco de Reprovação por Falta** acionado quando:
     $$\text{Faltas Restantes} \le 2 \quad \text{e} \quad \text{Faltas Registradas} \le \text{Limite de Faltas}$$
   - Se $\text{Faltas} > \text{Limite}$, a situação transiciona automaticamente para **"Reprovado por Falta"**.

2. **Cálculo de Médias do IFPB**:
   - **Média Parcial (MP)**: Média aritmética das etapas:
     $$\text{MP} = \frac{\text{Nota 1} + \text{Nota 2}}{2}$$
   - **Critérios de Aprovação**:
     - Se $\text{MP} \ge 70.0$: Situação **"Aprovado por Média"** ($\text{MF} = \text{MP}$).
     - Se $\text{MP} < 40.0$: Situação **"Reprovado por Média"** ($\text{MF} = \text{MP}$).
     - Se $40.0 \le \text{MP} < 70.0$: Aluno vai para **"Exame Final"**.
   - **Média Final Ponderada (MF)** com Exame Final:
     $$\text{MF} = (\text{MP} \times 0.6) + (\text{Nota do Exame Final} \times 0.4)$$
     - Se $\text{MF} \ge 50.0$: **"Aprovado no Exame Final"**. Caso contrário: **"Reprovado por Média"**.

---

## 🛡️ Segurança da Informação (CIS Controls IG1)

A arquitetura do backend segue as diretrizes do **Center for Internet Security (CIS Controls - Implementation Group 1)**:

- **Salvaguarda CIS 3.3 (Validação e Sanitização Estrita de Entrada)**:
  - Validador algorítmico oficial de CPF ([`validar_cpf`](file:///home/lucasramos/Documentos/Suap%20IFPB%20Redesign/backend_django/apps/academico/validators/cpf.py)) com cálculo de dígitos verificadores e rejeição de sequências repetidas.
  - Validador institucional de Matrícula ([`validar_matricula`](file:///home/lucasramos/Documentos/Suap%20IFPB%20Redesign/backend_django/apps/academico/validators/matricula.py)) contra caracteres especiais ou injeções.
  - Sanitização de strings ([`sanitizar_string`](file:///home/lucasramos/Documentos/Suap%20IFPB%20Redesign/backend_django/apps/academico/serializers/sanitization.py)) removendo scripts maliciosos inline e tags HTML (Mitigação de XSS e HTML Injection).
- **Salvaguarda CIS 9.2 (Proteção contra Negação de Serviço - DoS)**:
  - Paginação mandatória padrão ([`StandardResultsSetPagination`](file:///home/lucasramos/Documentos/Suap%20IFPB%20Redesign/backend_django/core/pagination.py)) com limite máximo seguro de 100 registros por requisição GET.
- **Salvaguarda CIS 16.1 (Tratamento Seguro de Falhas e Erros)**:
  - Handler de exceções customizado ([`custom_exception_handler`](file:///home/lucasramos/Documentos/Suap%20IFPB%20Redesign/backend_django/core/exceptions.py)) que intercepta erros 500 internos e retorna mensagens amigáveis sem jamais vazar consultas SQL, caminhos do servidor ou stack traces.
- **Cabeçalhos de Segurança HTTP**:
  - `X-Frame-Options: DENY` (Prevenção de Clickjacking).
  - `X-Content-Type-Options: nosniff` (Bloqueio de ataques de MIME-sniffing).
  - `X-XSS-Protection: 1; mode=block`.
  - `Referrer-Policy: same-origin`.
- **Proteção Criptográfica de Credenciais**:
  - Senhas armazenadas com salt dinâmico e hash `bcrypt`.
  - Tokens JWT emitidos com assinatura HMAC-SHA256 e expiração determinística de 7 dias.

---

## 🌐 Catálogo de Endpoints RESTful

| Método | Endpoint | Descrição | Autenticação |
| :--- | :--- | :--- | :---: |
| `POST` | `/api/auth/login` | Autentica via Matrícula ou E-mail com emissão de token JWT | Pública |
| `POST` | `/api/auth/register` | Cadastro ou ativação de Primeiro Acesso | Pública |
| `GET` | `/api/auth/me` | Retorna o perfil completo do aluno autenticado na sessão | Bearer JWT |
| `GET` | `/api/status` | Health-check de integridade da API | Pública |
| `GET` | `/api/alunos` | Listagem paginada de alunos (com paginação anti-DoS) | Pública |
| `POST` | `/api/alunos` | Cadastro de novo aluno com validação estrita | Pública |
| `GET` | `/api/alunos/:id_ou_matricula` | Consulta polimórfica de aluno por UUID ou Matrícula | Pública |
| `PUT` | `/api/alunos/:id` | Atualização cadastral de dados do aluno | Pública |
| `DELETE` | `/api/alunos/:id` | Exclusão de registro acadêmico | Pública |
| `GET` | `/api/alunos/:id_ou_matricula/boletim` | Emissão de boletim com médias e alertas de faltas | Pública |
| `GET` | `/api/cursos` | Listagem de cursos superiores e técnicos | Pública |
| `POST` | `/api/cursos` | Cadastro de novos cursos na matriz | Pública |
| `GET` | `/api/disciplinas` | Listagem de disciplinas ofertadas | Pública |
| `POST` | `/api/disciplinas` | Cadastro de novas disciplinas | Pública |
| `GET` | `/api/requerimentos` | Listagem com filtros (`?matricula=...` ou `?alunoId=...`) | Pública |
| `POST` | `/api/requerimentos` | Protocolo de requerimento com código `REQ-YYYY-XXXXXX` | Pública |
| `PATCH` | `/api/requerimentos/:id/tramitar`| Despacho da coordenação com parecer oficial | Pública |

---

## 🧪 Garantia de Qualidade & Testes Automatizados

A aplicação possui uma suíte completa de **27 testes automatizados** utilizando o `APITestCase` do Django, cobrindo cenários de sucesso, regras de negócio e validações defensivas:

```bash
backend_django/.venv/bin/python backend_django/manage.py test apps.academico
```

**Resultado da execução**:
```text
Found 27 test(s).
Creating test database for alias 'default'...
System check identified no issues (0 silenced).
...........................
----------------------------------------------------------------------
Ran 27 tests in 0.756s

OK
```

---

## 🛠️ Stack Tecnológica

### Frontend
- **Framework**: [Next.js 16](https://nextjs.org/) (App Router, Turbopack)
- **Biblioteca Base**: [React 19](https://react.dev/)
- **Estilização**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Microinterações & Animações**: [Motion](https://motion.dev/)
- **Ícones**: [Lucide React](https://lucide.dev/)
- **Gerenciador de Pacotes**: [pnpm v10](https://pnpm.io/)

### Backend
- **Linguagem**: [Python 3.14+](https://www.python.org/)
- **Framework Web**: [Django 6.1+](https://www.djangoproject.com/)
- **API Toolkit**: [Django REST Framework 3.18+](https://www.django-rest-framework.org/)
- **Autenticação & Segurança**: [PyJWT](https://pyjwt.readthedocs.io/), [Bcrypt](https://pypi.org/project/bcrypt/), `django-cors-headers`
- **Banco de Dados**: SQLite3 (Local / Paridade com ambiente universitário)

---

## 🚀 Guia de Instalação e Execução

### Pré-requisitos
- Node.js 20+ e `pnpm` instalado globalmente (`npm i -g pnpm`)
- Python 3.11+ e `virtualenv`

### 1. Clonar o Repositório e Instalar Dependências do Frontend
```bash
# Instala as dependências do Next.js
pnpm install
```

### 2. Configurar o Ambiente Virtual do Backend Django
```bash
# Entra na pasta do backend e cria o virtualenv
cd backend_django
python3 -m venv .venv

# Instala as dependências do Django
.venv/bin/pip install django djangorestframework django-cors-headers pyjwt bcrypt
cd ..
```

### 3. Aplicar Migrações e Carregar Dados Iniciais (Seed)
```bash
# Aplica as tabelas no SQLite
backend_django/.venv/bin/python backend_django/manage.py migrate

# Popula o banco com os dados do aluno Lucas Ramos, disciplinas e requerimentos
pnpm seed
```

### 4. Executar os Servidores em Desenvolvimento

- **Servidor Backend (Django REST Framework - Porta 3001)**:
```bash
pnpm dev:backend
```

- **Servidor Frontend (Next.js - Porta 3000)**:
```bash
pnpm dev
```

Acesse o sistema no navegador: **[http://localhost:3000](http://localhost:3000)**.

---

## 🏛️ Isenção de Responsabilidade & Créditos

- **Caráter Experimental e Educacional:** Este software é um protótipo conceitual desenvolvido para estudo, testes de usabilidade, pesquisa de arquitetura de software e experimentação prática ("testar e brincar").
- **Ausência de Vínculo Institucional:** Este projeto **não é oficial** e não possui qualquer relação direta ou indireta, patrocínio ou vínculo com a **Coordenação, Diretoria de TI, Reitoria ou qualquer instância administrativa do Instituto Federal de Educação, Ciência e Tecnologia da Paraíba (IFPB)**. O nome SUAP e a identidade visual do IFPB pertencem aos seus respectivos detentores de direitos.
- **Não é uma recriação 1 por 1:** Esta aplicação **não é uma cópia exata ou réplica 1:1** do sistema original, tendo em vista que foi desenvolvida **sem acesso ao código-fonte original proprietário do frontend do SUAP**. Todo o código de componentes, estilos e fluxos foi escrito do zero com base em engenharia reversa visual de capturas de tela e padrões contemporâneos de desenvolvimento web.
