# Design System: Skeuomorphic SUAP Design System (Edition 2010–2012)
**Project ID:** `15050659688280239766`
**Source Boards:**
- `01 — Foundations` (`node_11297270127617760850` — 1440×2925)
- `02 — Controles, Botões, Tabs & Inputs` (`node_15734488152443519389` — 1440×2350)
- `03 — Cards, Navegação, Tabelas & Painéis Flutuantes` (`node_13847577606263165228` — 1440×2316)
- `SUAP IFPB — Página de Login & Serviços de Acesso Público` (`node_11981517213489303912` — 1440×1860)

> **Contexto do Repositório:** Este arquivo documenta a linguagem visual oficial extraída do projeto Stitch *Skeuomorphic SUAP Design System* para servir como fonte de verdade (Single Source of Truth) tanto na geração de novas telas no Stitch quanto na implementação frontend em **Next.js 16 / React 19** (seguindo as convenções de `AGENTS.md`).

---

## 1. Visual Theme & Atmosphere

O **Skeuomorphic SUAP Design System (Edition 2010–2012)** resgata a estética tátil, institucional e artesanal da "Era de Ouro" das interfaces de desktop e portais governamentais de 2010–2012, reinterpretada com precisão tipográfica contemporânea.

- **Atmosfera:** Institucional, autoritativa, confiável e tangível — como uma mesa de trabalho física de madeira clara/linho com cartões de papel encorpado, chapas de alumínio escovado, painéis de metal verde-floresta e botões de resina esmeralda convexa.
- **Densidade:** Equilibrada para sistemas acadêmicos e administrativos de alta informação (tabelas, prontuários, agendas e filtros), porém com respiro generoso em telas públicas e de autenticação.
- **Filosofia de Luz & Física:** Iluminação global vinda do topo (top-down light). Toda superfície elevada recebe um filete especular branco no topo (`1px`) e sombra suave inferior; toda cavidade de entrada (inputs, buscas, trilhos de switches e células de dados) é escavada para dentro com sombra interna escura superior e lábio inferior claro de `1px`.
- **Anti-Flat:** Nenhum cartão, botão ou divisor utiliza preenchimento sólido plano ou bordas opacas sem profundidade. Gradientes verticais sutis, granulação direcional e *letterpress* tipográfico são pilares obrigatórios do sistema.

---

## 2. Color Palette & Roles

### 2.1 Brand — IFPB Emerald Gel
- **Deep Forest Evergreen** (`#0B3D24`) — Token `--emerald-deep`. Base da barra lateral verde escovada, sulcos profundos e sombras de contraste institucional.
- **Institutional Forest Emerald** (`#126338`) — Token `--emerald-primary`. Gradiente ativo da sidebar, acentos de cabeçalho, bordas de foco e links de destaque.
- **Glossy Emerald Gel Highlight** (`#2E9E5B`) — Token `--emerald-gel-top`. Topo luminoso de botões primários de ação (CTA), abas ativas em gel e trilho ligado de switches.
- **Deep Emerald Gel Base** (`#135E34`) — Token `--emerald-gel-bottom`. Base profunda de botões primários em resina verde, garantindo volume convexo.
- **Brushed Green Mid-Stop** (`#1D7F46` / `#167543`) — Paradas intermediárias para especularidade de resina e textura metálica escovada (`#13683B → #09321D` em submenus flutuantes).
- **Soft Mint Wash** (`#E3F2E8`) — Token `--emerald-mint-tint`. Faixas de contato de emergência, realces brandos e fundos de status positivos.
- **Illuminated Online LED** (`#38D16A`) — Token `--emerald-led`. Indicador luminoso radial de status "Sistemas SUAP Online" com halo suave.

### 2.2 Neutrals — Linen, Paper & Brushed Chrome
- **Warm Linen Canvas** (`#EAE7DF`) — Token `--canvas-linen`. Plano de fundo principal da aplicação (Datum Level 0) com micro-granulação orgânica.
- **Crisp Top Paper** (`#FFFFFF`) — Token `--surface-paper-top`. Topo iluminado de cartões elevados, popovers e modais.
- **Warm Cream Paper** (`#F5F3EE`) — Token `--surface-paper-bot`. Base levemente aquecida de cartões de papel e superfícies de apresentação.
- **Satin Aluminum Top** (`#F7F8F9`) — Token `--chrome-top`. Topo metálico claro da barra superior (topbar), cabeçalhos de tabela, botões secundários chanfrados e abas inativas.
- **Satin Aluminum Base** (`#D8DCE0`) — Token `--chrome-bot`. Base prata fria dos controles cromados e divisores metálicos.
- **Carved Stone Well** (`#E4E2DC`) — Token `--well-bg`. Fundo de cavidades escavadas: barras de busca, células internas de dados e trilhos de controle segmentado.
- **Soft Input Paper Well** (`#F2F0EB`) — Token `--well-input`. Variante levemente mais clara usada nos campos de formulário da página de Login para maximizar legibilidade.
- **Institutional Slate Footer Top** (`#4A5258`) — Token `--slate-footer-top`. Topo do rodapé institucional escuro.
- **Institutional Slate Footer Base** (`#333A3F`) — Token `--slate-footer-bot`. Base grafite do rodapé institucional.

### 2.3 Typography & Structural Borders
- **Charcoal Forest Ink** (`#1E2421`) — Token `--ink-primary`. Títulos, rótulos principais, valores tabulares e texto de alto contraste.
- **Muted Sage Slate** (`#4E5A54`) — Token `--ink-secondary`. Texto corrido de parágrafos, descrições de serviços e metadados.
- **Cool Lichen Gray** (`#7A857F`) — Token `--ink-muted`. Micro-rótulos em caixa alta, timestamps, dicas de teclado e placeholders discretos.
- **Specular Bevel Highlight** (`rgba(255, 255, 255, 0.85)`) — Token `--bevel-highlight`. Borda especular superior (`1px`) e brilho de *letterpress* em superfícies claras.
- **Etched Bevel Groove** (`rgba(0, 0, 0, 0.14)`) — Token `--bevel-groove`. Bordas físicas de cartões e sombra do sulco gravado.
- **Deep Evergreen Edge** (`#072817` / `#0C3F23` / `#052012`) — Recortes externos de `1px` para sidebar, botões em gel esmeralda e painéis flutuantes escuros.
- **Chrome Hairline Edge** (`#9FA7B0`) — Contorno nítido para superfícies de alumínio escovado.

### 2.4 Semantic Signals (Glossy Badges)
- **Emerald Approved** (`#1E824C`) — Token `--status-success`. Badges *Matriculado*, *Deferido*, *Homologado*, *Vigente* e *Pronto*.
- **Amber Pending** (`#E09624`) — Token `--status-warning`. Badges *Em Análise*, *Insight popover*, *Editais* e alertas informativos de atenção.
- **Cobalt Academic Blue** (`#2B6CB0`) — Token `--status-info`. Links institucionais, *Último Período*, *Próxima Aula* e destaques informativos.
- **Crimson Alert Counter** (`#C9382B`, base `#9E251B`, borda `#721912`) — Token `--status-alert`. Botões destrutivos (*Excluir Registro*), erros de validação e contador de notificações ("3").

---

## 3. Tactile Material Library

O sistema define **6 materiais físicos reutilizáveis** (Prancha 01 — Seção 02):

1. **Brushed Forest Green** — Metal verde-floresta escovado horizontalmente (`repeating-linear-gradient` de `1px` claro `rgba(255,255,255,0.045)` / `1px` escuro `rgba(0,0,0,0.085)`) sobre gradiente vertical `#167543 → #126338 → #0B3D24`, borda `#072817` e chanfro lateral. Aplicado na sidebar principal e no submenu flutuante *Administração*.
2. **Glossy Emerald Gel** — Resina verde convexa com gradiente `#2E9E5B → #1D7F46 → #135E34`, borda `#0C3F23`, camada especular superior translúcida cobrindo ~50% da altura (`::before`), brilho interno superior `rgba(255,255,255,0.60)` e profundidade interna inferior escura. Aplicado em CTAs primários e abas ativas em gel.
3. **Satin Brushed Aluminum (Chrome)** — Alumínio prata acetinado com micro-granulação horizontal (`repeating-linear-gradient` sutil) sobre `#F7F8F9 → #E6E9ED → #D8DCE0`, borda `#9FA7B0`, filete superior branco de `1px` e base metálica nítida. Aplicado na topbar, cabeçalhos de tabelas, botões secundários e abas inativas.
4. **Warm Linen Paper** — Papel pergaminho/linho (`#F6F4EE` / `#FFFFFF → #F5F3EE`) com trama cruzada sutil (0° e 90° em `3px`) e iluminação radial suave no canto superior esquerdo. Aplicado em fundos de tela e cartões elevados.
5. **Carved Recessed Well** — Cavidade cinza-bege escavada (`#DDDAD2 → #E4E2DC → #EAE8E3`), borda `rgba(0,0,0,0.18)`, sombra interna marcada no topo e esquerda (`inset 0 3px 7px rgba(0,0,0,0.22), inset 2px 0 4px rgba(0,0,0,0.10)`) e lábio inferior branco (`0 1px 0 rgba(255,255,255,0.95)`). Aplicado em inputs, buscas e trilhos segmentados.
6. **Etched Divider / Seam** — Sulco gravado duplo de `2px` (`1px` sombra escura + `1px` brilho claro) em orientações horizontal e vertical, com versões específicas para papel claro e metal verde escuro.

---

## 4. Typography Rules

- **Família Primária (`--font-sans`):** `'Inter', 'Lucida Grande', 'Helvetica Neue', Arial, sans-serif` — neogrotesca/humanista limpa que evoca a legibilidade clássica de interfaces OS X 2010–2012.
- **Família Monoespaçada (`--font-mono`):** `'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace` — códigos, protocolos, matrículas, tokens e horários.
- **Números Tabulares:** Sempre aplicar `font-variant-numeric: tabular-nums` em matrículas (`20241014040001`), índices (`CRE 81,71`), horários (`07:30 – 09:10`), calendários e contadores.

| Estilo | Tamanho | Peso | Tracking / Line-Height | Efeito Letterpress (`text-shadow`) | Uso |
| :--- | :---: | :---: | :---: | :--- | :--- |
| **Display / Greeting** | `28px` | Bold (`700`) | `-0.02em` | `0 1px 0 rgba(255,255,255,0.90)` | Saudação principal (*Olá, Lucas Ramos!*) |
| **Section Heading** | `18px` | SemiBold (`600`) | Padrão | `0 1px 0 rgba(255,255,255,0.90)` | Títulos de seção gravados no papel |
| **Card Title** | `14px` | SemiBold (`600`) | Padrão | `0 1px 0 rgba(255,255,255,0.85)` | Cabeçalho de cartões e boletins |
| **Body Copy** | `13px` | Regular (`400`) | `line-height: 1.5` | Nenhum (`#4E5A54`) | Texto corrido institucional |
| **Micro Field Label** | `10px` | Bold (`700`) | `+0.06em` (`uppercase`) | `0 1px 0 #FFFFFF` | Rótulos de campos (*MATRÍCULA*) |
| **Tabular Data & Codes** | `13px` | Medium (`500`) | `tabular-nums` | Opcional sutil | Códigos, CRE, notas e horários |
| **Dark-Surface Embossed** | `13px` | Medium/Bold | Padrão | `0 -1px 0 rgba(0,0,0,0.55)` | Texto branco gravado em metal verde escuro |

---

## 5. Elevation, Depth & Shadow Scale (Level -2 to +3)

| Nível | Nome | Papel Físico | Sombra / Receita Visual |
| :---: | :--- | :--- | :--- |
| **Level -2** | Deep Recessed Well | Cavidade profunda (inputs, buscas, textareas) | `inset 0 2px 5px rgba(0,0,0,0.18), 0 1px 0 #FFFFFF` |
| **Level -1** | Subtle Inset Cell | Célula rebaixada (dados cadastrais, zebra de tabela) | `inset 0 1px 2px rgba(0,0,0,0.09)` |
| **Level 0** | Canvas Base (Datum) | Fundo linho quente (`#EAE7DF`) sem elevação | `none` |
| **Level +1** | Raised Paper Card | Cartões de conteúdo padrão, módulos e serviços | `0 2px 4px rgba(0,0,0,0.08), 0 1px 0 rgba(0,0,0,0.06), inset 0 1px 0 #FFFFFF` |
| **Level +2** | Tactile Control | Botões cromados chanfrados, abas em pílula e badges de ícone | `0 2px 3px rgba(0,0,0,0.12), inset 0 1px 0 rgba(255,255,255,0.90)` |
| **Level +3** | Floating / Primary Gel | CTA primário esmeralda, card de login (`0 14px 32px`), modais e submenu verde flutuante | `0 10px 24px rgba(11,61,36,0.22), 0 3px 6px rgba(0,0,0,0.14), inset 0 1px 0 rgba(255,255,255,0.22)` |

### Corner Radii & Subtle Glass Rim Spec
- **Micro rounded (`4px`):** Células internas de dados e dias de calendário (`5px`).
- **Softly rounded (`6px`):** Inputs, campos de busca e badges internos.
- **Moderately rounded (`8px`):** Botões táteis, abas em pílula e itens de navegação (`7px` na sidebar).
- **Generously rounded (`12px`):** Cards de seção (`10px` em submenus flutuantes, `14px` no Card de Login).
- **Pill-shaped (`9999px`):** Pílulas de filtro, badges semânticos, LEDs online, switches e avatares circulares.
- **Glossy Icon Containers:** Quadrados arredondados `36×36px` com gradiente tátil, brilho superior e borda de `1px`.
- **Anatomia da Borda Especular (Rim `1px + 1px`):** Recorte externo escuro de `1px` (`rgba(0,0,0,0.18)`) combinando com filete interno especular superior branco de `1px` (`inset 0 1px 0 rgba(255,255,255,0.85)`) sobre preenchimento em gradiente vertical.

---

## 6. Component Stylings

### 6.1 Buttons & Interactive Actions (Prancha 02 — Seção 01)
Matriz de **4 variantes × 5 estados** (`Default`, `Hover`, `Active/Pressed` com `translateY(1px)`, `Focus` com anel esmeralda `0 0 0 3px rgba(46,158,91,0.28)`, e `Disabled`):
- **Primary Emerald Gel:** Cantos moderadamente arredondados (`8px`), resina verde `#2E9E5B → #1F7D46 → #135E34`, borda `#0C3F23`, texto branco com sombra negativa (`0 -1px 0 rgba(0,0,0,0.45)`) e camada specular superior. Ex: *Acessar o SUAP →*, *Novo Requerimento*.
- **Secondary Satin Chrome:** Alumínio escovado `#F7F8F9 → #E8EBEE → #D8DCE0`, borda `rgba(0,0,0,0.20)`, texto escuro gravado (`0 1px 0 rgba(255,255,255,0.92)`). No *Active*, inverte para `#CFD4D9 → #E2E5E8` com sombra interna. Ex: *Emitir Declaração*, *Baixar PDF*.
- **Subtle / Ghost Paper:** Papel leve `#FCFBF8 → #F3F0E9`, borda `rgba(0,0,0,0.14)`, texto secundário `#4E5A54`. Ex: *Cancelar*, *Voltar*.
- **Destructive / Alert:** Resina vermelha `#D54437 → #C9382B → #9E251B`, borda `#721912`, texto branco gravado. Ex: *Excluir Registro*.
- **Icon & Split Buttons:** Botões utilitários `36×36px` para ajuda (`?`), impressão e exportação, além de split-buttons (`Ações ▾`) com divisor gravado interno.

### 6.2 Segmented Controls, Tabs & Filter Pills (Prancha 02 — Seção 02)
- **Segmented Switch (Paper Active):** Usado no Card de Login (*Acessar Conta* / *Primeiro Acesso*) — trilho escavado Level -2 com aba ativa em papel branco elevado e texto escuro em destaque.
- **Segmented Switch (Emerald Gel Active):** Usado em Boletins (*Boletins Publicados* / *Boletins Programados*) — trilho escavado com aba ativa em resina esmeralda gel e texto branco.
- **Horizontal Profile Navigation Tabs:** Abas cromadas `36px` de altura com cantos `8px` (`#F7F8F9 → #D8DCE0`); aba ativa em Emerald Gel (`#2E9E5B → #135E34`). Suportam contadores em relevo pill-shaped (ex: `4`, `1`, `17`).
- **Public Service Filter Pills:** Pílulas totalmente arredondadas (`9999px`) para filtragem rápida (*Todos*, *Acesso*, *Consultas*, *Estágios*, *Diárias*).

### 6.3 Recessed Inputs & Form Fields (Prancha 02 — Seção 03)
- **Text / Password Inputs:** Cavidade **Level -2**, cantos `6px`, fundo `#E4E2DC` (ou `#F2F0EB` no Login), sombra interna superior e lábio inferior branco de `1px`. Ícone condutor à esquerda. Suportam estados `Default`, `Filled`, `Focus` (borda `#126338` + anel esmeralda suave), `Error` (borda `#C9382B` + mensagem de validação) e `Disabled`.
- **Light Header Search & Dark Sidebar Search:** Barra de busca clara com dica de atalho `Ctrl K` em chip gravado; variante escura translúcida escavada para a sidebar verde.
- **Selects & Textareas:** Dropdowns chanfrados com seta indicadora à direita (ex: *IFPB • Campus João Pessoa ▾*, *Período 2026.1 ▾*) e áreas de texto escavadas para justificativas longas.

### 6.4 Selection Controls, Switches & Badges (Prancha 02 — Seção 04)
- **Checkboxes & Radios:** Caixas/círculos em cavidade escavada; suportam estados `Unchecked`, `Checked` (esmeralda gel com ícone branco), `Indeterminate` e `Disabled`.
- **Physical Toggle Switch:** Trilho pill-shaped `48×26px` (`#CFD4D9 → #E1E4E8` quando OFF; `#1B7A43 → #2E9E5B` quando ON) com manopla circular metálica `20×20px` (`#FFFFFF → #D8DCE0`) com relevo e sombra própria.
- **Status Badges & Counters:** Pílulas com brilho superior e borda definida — *Sistemas SUAP Online* (LED `#38D16A`), *Matriculado / Deferido / Homologado* (`#1E824C`), *Em Análise* (`#E09624`), *Próxima Aula* (`#2B6CB0`) e contador vermelho (`#C9382B`).

### 6.5 Dark-Surface Sidebar Controls (Prancha 02 — Seção 05)
- **Inactive Item:** Texto `#E2F2E8` gravado com `text-shadow: 0 -1px 0 rgba(0,0,0,0.55)`, cantos `7px`.
- **Etched Hover State:** Fundo translúcido `rgba(255,255,255,0.08)`, borda `rgba(255,255,255,0.12)` e highlight interno superior.
- **Active Item:** Placa de papel elevado (`#FFFFFF → #E7ECE9`), borda `#072817`, texto `#0B3D24` em negrito e sombra projetada `0 3px 6px rgba(0,0,0,0.28)` — destacando-se fisicamente do metal verde.
- **Badges & Footer Widgets on Dark:** Pílula de contagem (`4 turmas`), selo de segurança (`Sessão Segura • 4h de inatividade`) e chip `1 Insight ×`.

### 6.6 Card Archetypes (Prancha 03 — Seção 01)
Todos utilizam **Level +1** (`#FFFFFF → #F5F3EE`), cantos `12px`, borda `rgba(0,0,0,0.14)` e divisor gravado interno:
1. **KPI / Summary Card:** Micro-rótulo uppercase, valor principal grande (`Nº 10/2026`), subtítulo de data e pílula de status (*Vigente*).
2. **Public Service Card:** Badge de categoria superior, título em negrito, descrição concisa, linha divisória gravada e rodapé com link de ação (*Cadastrar Responsável →*).
3. **Boletim / Document Card:** Contadores de atos, data de publicação, título oficial, órgão emissor e par de botões (*Baixar PDF* em Secondary Chrome + *Ver Atos ↗* em Primary Emerald Gel).
4. **Student Profile Summary Card:** Avatar circular/quadrado com iniciais (`LR`), nome completo, badge *Matriculado* e células internas rebaixadas (**Level -1**) para `MATRÍCULA` e `CRE / CRA` em números tabulares.

### 6.7 Navigation Chrome & Data Tables (Prancha 03 — Seções 02 e 03)
- **Topbar Chrome:** Faixa horizontal em alumínio escovado com logo `suap. IFPB`, seletores rápidos de Campus e Período, barra de busca com atalho `Ctrl K`, botão de notificações com badge vermelho `3` e menu de perfil compacto.
- **Sidebar Shell:** Painel vertical *Brushed Forest Green* com suporte a estado expandido e recolhido (`‹ Recolher`), card do usuário logado, lista de navegação e botão de saída.
- **Breadcrumbs & Pagination:** Trilha hierárquica com separadores `›` sobre papel linho; paginação em botões cromados agrupados (`‹ Anterior`, `1`, `2`, `3`, `Próxima ›`) com página ativa em Emerald Gel.
- **Data Tables:** Cabeçalho em alumínio escovado com setas de ordenação (`↕`), linhas zebradas alternando papel claro e linho sutil, divisores gravados de `1px`, status em pílulas semânticas e rodapé com contagem (`Exibindo 1–3 de 12 processos`) e ações (*Filtrar*, *Exportar CSV*).

### 6.8 Floating Panels, Popovers, Calendar & News (Prancha 03 — Seções 04 e 05)
- **Level +3 Floating Submenu (`ADMINISTRAÇÃO`):** Cantos `10px`, metal verde escovado mais profundo (`#13683B → #09321D`), borda `#052012` e sombra projetada `0 10px 24px rgba(11,61,36,0.24)`.
- **Modals & Notification Popovers:** Papel elevado Level +3 com cabeçalho gravado, botão fechar (`×`) e ações inferiores alinhadas à direita (*Cancelar* + *Confirmar Envio*).
- **Toasts & Priority Strips:** Faixas *Soft Mint Wash* (`#E3F2E8`) para contatos prioritários e banners de sessão/insight com fechamento rápido.
- **Calendar Grid:** Grade de 7 colunas (`gap: 5px`), cabeçalho de dias em micro uppercase, células de `30px` de altura com cantos `5px`, distinção visual para *Dia Letivo*, *Hoje (30)* e *Feriado*.
- **Institutional News List:** Itens separados por divisores gravados com badge de categoria (*Internacional*, *Eventos*, *Institucional*), data tabular e manchete com link para *Ver Todas ↗*.

### 6.9 Login & Public Services Page (Prancha 04)
- **Faixa Governamental Superior:** Barra escura compacta identificando `BRASIL • Ministério da Educação • Rede Federal...` com botão rápido `Acessar GOV.BR`.
- **Header Institucional:** Alumínio escovado com logo `suap. IFPB`, badge `Sistemas SUAP Online` (LED verde), link `Portal IFPB ↗` e botão de ajuda (`?`).
- **Login Card Central (Level +2/+3):** Largura máxima `430px`, cantos `14px`, padding `22px`, gradiente `#FFFFFF → #F5F3EE`, sombra ampla (`0 14px 32px rgba(0,0,0,0.11)`), *Segmented Switch* (*Acessar Conta* / *Primeiro Acesso*), inputs escavados `#F2F0EB`, checkbox *Lembrar meu usuário*, CTA *Acessar o SUAP →* e dois atalhos táteis de demonstração (*Preencher dados de teste* e *Acessar Painel do Aluno Diretamente*).
- **Seção Serviços de Acesso Público:** Âncora suave abaixo do login com título gravado, *Filter Pills* (*Todos*, *Acesso*, *Consultas*, *Estágios*, *Diárias*) e grade responsiva de 8 cartões públicos organizados por categoria (*Pais & Responsáveis*, *Acesso Rápido*, *Validação de Diploma Digital*, *Autenticação de Documentos*, *Processos Eletrônicos & Físicos*, *Estruturas Curriculares*, *Avaliação de Estágio*, *Diárias & Passagens*).
- **Rodapé Institucional:** Chapas de ardósia metálica (`#4A5258 → #333A3F`) com copyright `© 2026 SUAP IFPB` e links institucionais (*Termos de Uso*, *Segurança e Privacidade*, *Diretoria de TI*).

---

## 7. Layout Principles

- **Resolução Base de Pranchas:** `1440px` de largura desktop com padding lateral confortável (`32px 36px 40px` nas pranchas de fundação; containers responsivos centralizados em aplicações web).
- **Ritmo Vertical:** Espaçamento consistente de `28px` entre seções principais e `12px`–`16px` entre controles agrupados.
- **Alinhamento & Grade:**
  - Navegação e formulários seguem alinhamento em eixo único à esquerda com micro-rótulos acima dos campos.
  - Cartões de serviço e grades KPI utilizam CSS Grid simétrico com alturas uniformes.
  - O calendário acadêmico adota estritamente `grid-template-columns: repeat(7, minmax(0, 1fr))` com `gap: 5px`.
- **Hierarquia Visual:** O contraste entre o **fundo linho claro (`#EAE7DF`)**, o **metal verde-floresta (`#0B3D24 → #126338`)** e o **gel esmeralda luminoso (`#2E9E5B → #135E34`)** garante que a ação primária de cada tela seja identificada instantaneamente sem poluição visual.
- **Guia para Prompting no Stitch:** Ao solicitar novas telas alinhadas a este sistema, referencie explicitamente: *Warm Linen Canvas (`#EAE7DF`)*, *Brushed Forest Green sidebar (`#126338 → #0B3D24`)*, *Satin Brushed Aluminum topbar (`#F7F8F9 → #D8DCE0`)*, *Glossy Emerald Gel primary CTAs (`#2E9E5B → #135E34`)*, *Carved Recessed Well inputs (`#E4E2DC` / `#F2F0EB`)* e *Inter + JetBrains Mono com `tabular-nums`*.
