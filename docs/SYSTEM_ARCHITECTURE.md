# Resumo da Arquitetura do Sistema para Verificação Externa

Este documento detalha a arquitetura, estrutura de dados e principais lógicas implementadas no sistema de gestão de projetos "Berton". O objetivo é fornecer um contexto completo para uma IA de verificação externa.

## 1. Tech Stack Principal

- **Framework:** Next.js 15 (com App Router)
- **Linguagem:** TypeScript
- **Estilização:** Tailwind CSS com componentes ShadCN UI
- **Inteligência Artificial:** Genkit (Google AI)
- **Backend Simulado:** Firebase (Firestore, Cloud Functions, Remote Config)
- **Persistência de Dados (Simulação):** `localStorage` e arquivos estáticos em `src/lib/*-data.ts`.

---

## 2. Estrutura de Diretórios Chave

- **`src/app/(app)`:** Contém as páginas principais da aplicação, seguindo a convenção do App Router.
- **`src/app/(app)/[page]/_components`:** Componentes específicos de cada página (co-localização).
- **`src/components`:** Componentes reutilizáveis em toda a aplicação (`ui/` para ShadCN, `app/` para componentes de layout como `app-header`).
- **`src/lib`:** Lógica de negócios, definições de tipos (`types.ts`), e dados mockados (`data.ts`, `courses-data.ts`, etc.).
- **`src/config`:** Configurações globais, como a estrutura de navegação e permissões (`nav.ts`).
- **`src/ai`:** Lógica relacionada à IA, com os fluxos do Genkit em `src/ai/flows`.
- **`src/hooks`:** Hooks customizados, como `useToast`.

---

## 3. Gestão de Dados e Persistência

A aplicação simula um backend robusto utilizando o `localStorage` para persistir o estado entre as sessões.

- **Inicialização:** Os dados iniciais são carregados de arquivos estáticos em `src/lib/*-data.ts`.
- **Persistência:** O hook `useEffect` é utilizado nas páginas principais para salvar qualquer alteração no estado (ex: `tasks`, `teamMembers`) no `localStorage`.
- **Carregamento:** O hook `useEffect` também é usado para carregar os dados do `localStorage` na montagem inicial dos componentes, garantindo que o estado do usuário seja preservado.

---

## 4. Lógicas de Negócio e Funcionalidades Implementadas

### 4.1. Navegação e Controle de Acesso
- **Arquivo de Configuração:** `src/config/nav.ts` centraliza todos os itens de menu, seus ícones, cores e submenus.
- **Controle de Acesso (RBAC):** O mesmo arquivo (`nav.ts`) contém um objeto `permissions` que mapeia `UserRole` para um array de IDs de rotas permitidas.
- **Renderização Dinâmica:** O componente `src/components/app/app-header.tsx` utiliza essa configuração para renderizar dinamicamente a navegação, respeitando as permissões do usuário mockado.
- **Prevenção de Hydration Mismatch:** O cabeçalho implementa um padrão com `useState` e `useEffect` para renderizar um esqueleto no servidor e o menu completo apenas no cliente, evitando erros de hidratação do Next.js.

### 4.2. Logbook (Gestão de Tarefas)
- **Kanban "Minhas Tarefas":** Visualização principal das tarefas ativas (`Aberto`, `Em Andamento`).
  - **Drag-and-Drop:** Permite mover tarefas entre colunas, atualizando seu status.
- **Lógica de Arquivamento:** A coluna "Concluído" exibe apenas as 10 últimas tarefas. As demais são movidas para o status `Arquivado` e podem ser visualizadas na aba "Registro de Tarefas".
- **Tarefas Compartilhadas:**
  - O modal de visualização de tarefas possui uma seção "Progresso dos Designados".
  - Cada `assignee` pode marcar sua parte como "Concluída".
  - **Automação:** Quando o último `assignee` conclui sua parte, a tarefa é automaticamente movida para o status `Arquivado`.
- **Comentários:** Utiliza uma estrutura de dados aninhada (simulada) para permitir comentários em cada tarefa, com autor e data.

### 4.3. Gestão de Pessoas (Equipe)
- **Perfis de Colaboradores:** Página dinâmica (`/team/[memberId]`) que exibe informações detalhadas do membro, incluindo:
  - Radar de Soft Skills
  - Progresso de Objetivos (OKRs)
  - Plano de Desenvolvimento
  - Contribuições em projetos do portfólio.
- **Avaliações de Perfil (Assessments):**
  - **Motor de Testes:** Componente (`/team/assessments/[testId]/page.tsx`) que renderiza um teste por vez.
  - **Navegação:** Permite avançar e **voltar** entre as perguntas, editando respostas antes do envio.
  - **Submissão e Histórico:** Ao finalizar, o teste é enviado para o "gestor". O sistema salva cada resultado como um novo documento (preservando o histórico), permitindo que gestores visualizem a evolução do perfil ao longo do tempo.
  - **Reset de Testes:** Colaboradores podem solicitar refazer um teste (`request_reset: true`), e gestores podem aprovar o reset.

### 4.4. Universidade Berton (LXP)
- **Catálogo e Recomendações:**
  - Apresenta um catálogo de cursos.
  - **Motor de Recomendação:** Uma função em `university/page.tsx` analisa os resultados dos testes de perfil do usuário e os cruza com o `recommendationMapping` de cada curso para sugerir treinamentos personalizados.
- **Progresso e Certificados:**
  - O progresso do usuário em cada curso é salvo localmente.
  - Ao concluir um curso, um **certificado dinâmico** é gerado em PDF utilizando `jsPDF` e `html2canvas`, com nome, curso, instrutor e ID de validação.

### 4.5. Institucional
- **Cultura:** Página estática com design premium para Missão, Visão e Valores.
- **Portfólio de Projetos:**
  - Um mural dinâmico exibe projetos com imagens, descrições e depoimentos de clientes.
  - Permite a gestão (CRUD) de projetos, incluindo a vinculação de membros da equipe a cada obra.

### 4.6. Gestão de IA
- **Orquestrador de IA:** Um painel de controle (`ai-orchestrator-card.tsx`) permite selecionar qual modelo de IA (`Gemini`, `GPT-4o`, etc.) processa cada teste de perfil. A configuração é salva localmente, simulando uma chamada para atualizar o Firebase Remote Config.
- **Prompts:** Uma seção para visualizar e gerenciar os prompts mestres do sistema, incluindo a **"Diretriz de Preservação de Código"**, que serve como uma salvaguarda para o desenvolvimento contínuo.

---

## 5. Diretriz de Desenvolvimento Chave

- **Diretriz de Preservação de Código:** Um prompt mestre armazenado em `src/lib/prompts-data.ts` instrui a IA a adotar uma **arquitetura aditiva**, garantindo que novas funcionalidades não removam ou quebrem implementações existentes. Esta é uma regra fundamental para a manutenção da integridade do sistema durante o desenvolvimento iterativo.
