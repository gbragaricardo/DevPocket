# DevPocket

Ferramenta web para salvar, organizar, buscar e copiar rapidamente comandos de terminal e trechos de código usados no dia a dia (`Git`, `Docker`, `.NET CLI`, `SQL`, `Angular`, etc.).

Projeto prático construído com **Angular moderno + TypeScript** em arquitetura desacoplada, preparado para futura integração com uma API própria em **C# / .NET**.

---

## Estrutura do Repositório

Este repositório segue uma estrutura de **monorepo simples**:

```text
DevPocket/
├── docs/          # Documentação técnica e ADRs (Architecture Decision Records)
│   └── adr/
├── web/           # Frontend em Angular 22 + TypeScript + Tailwind CSS
└── api/           # (Fase 4) Backend em C# / .NET
```

---

## Stack (Frontend)

- **Angular 22** (Standalone Components, Control Flow `@if`/`@for`, `input()`/`output()`, `inject()`)
- **TypeScript** (`strict: true`)
- **Signals** para estado de UI + **RxJS (`Observable`)** nos contratos de repositório
- **Reactive Forms** com validações tipadas
- **Tailwind CSS v4** para estilização

---

## Como Rodar Localmente

### Pré-requisitos
- Node.js (v20+ recomendado)
- npm

### Executando o frontend (`web/`)

```bash
cd web
npm install
npm start
```

A aplicação ficará disponível em `http://localhost:4200`.

---

## Decisões de Arquitetura (ADRs)

As principais decisões técnicas do projeto estão registradas em [docs/adr/](docs/adr/):

- [ADR 001 — Arquitetura Inicial e Stack](docs/adr/001-arquitetura-inicial-e-stack.md)

---

## Roadmap

### Fase 1 — MVP Funcional (100% Local, sem login)
- [x] Setup do projeto Angular 22 + Tailwind CSS em `web/`
- [ ] Modelos TypeScript (`Snippet`, `SnippetTag`) e `LocalStorageSnippetRepository`
- [ ] Tela principal com listagem de snippets e estado vazio
- [ ] Componente `SnippetCard` com botão de copiar e feedback visual
- [ ] Formulário de criação/edição com `Reactive Forms` e validações
- [ ] Busca por texto + filtros por tag e favoritos com `computed()` Signals

### Fase 2 — Login Simulado & Multi-usuário
- [ ] Rotas `/login`, `/register` e `/snippets`
- [ ] `AuthService` + `LocalStorageAuthRepository` com sessão em Signal
- [ ] Guards funcionais (`authGuard` e `guestGuard`)
- [ ] Isolamento de snippets por `userId`

### Fase 3 — Polimento & Produtividade
- [ ] Diretiva customizada `appCopyToClipboard` e/ou Pipe customizado
- [ ] Atalho de teclado para focar a busca (`/` ou `Ctrl + K`)
- [ ] Exportar e importar backup em `.json`
- [ ] Destaque monoespaçado para comandos e notificações (toast)

### Fase 4 — Integração com API Própria (.NET)
- [ ] Criar projeto backend em `api/` (C# / .NET)
- [ ] `HttpAuthRepository` e `HttpSnippetRepository` com `HttpClient`
- [ ] `authInterceptor` (`HttpInterceptorFn`) para JWT e tratamento de `401`
- [ ] Trocar providers no `app.config.ts` para as implementações HTTP
