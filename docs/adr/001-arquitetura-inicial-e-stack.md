# ADR 001 — Arquitetura Inicial e Stack

- **Data:** 2026-11-29
- **Status:** Aceito

## Contexto

O **DevPocket** nasceu com dois objetivos paralelos: criar uma ferramenta útil para uso diário (gerenciador de comandos e snippets) e aprender **Angular moderno e TypeScript** na prática, aproveitando a base prévia em **C# / .NET / WPF**.

A estratégia definida é construir todo o frontend primeiro (sem depender de backend), simulando persistência e autenticação no navegador, e apenas na etapa final conectar a uma API própria em C# / .NET sem precisar reescrever os componentes da interface.

## Decisão

1. **Monorepo simples:** manter frontend (`web/`), documentação (`docs/`) e o futuro backend (`api/`) no mesmo repositório Git.
2. **Angular 22 moderno:** usar Standalone Components, TypeScript em modo `strict`, nova sintaxe de control flow (`@if`, `@for`), `inject()`, `input()`/`output()`, Reactive Forms e Signals para estado de UI.
3. **Tailwind CSS v4:** adotado como estratégia de estilização para agilizar a construção de uma interface limpa e responsiva.
4. **SPA sem SSR (`--ssr=false`):** desativar Server-Side Rendering, pois o aplicativo é uma ferramenta client-side que inicialmente depende diretamente de APIs do navegador (`localStorage`, `navigator.clipboard`).
5. **Padrão Repository com Inversão de Dependência:** definir contratos abstratos (`SnippetRepository`, `AuthRepository`) retornando `Observable<T>` (RxJS), registrados via DI no `app.config.ts`. Inicialmente serão providas implementações em `localStorage`, que na Fase 4 serão substituídas por implementações `HttpClient`.

## Consequências

### Positivas
- **Troca limpa na Fase 4:** migrar do `localStorage` para a API .NET exigirá apenas criar as implementações HTTP e trocar o registro de providers no `app.config.ts`.
- **Histórico unificado:** manter `web/` e `api/` no mesmo repo facilita sincronizar contratos/DTOs e contar a história completa do projeto no portfólio.
- **Curva de aprendizado alinhada ao mercado:** uso das APIs modernas do Angular (sem padrões legados como `NgModules`) e conceitos diretamente mapeáveis para quem vem de .NET/WPF.

### Trade-offs
- **Persistência local inicial:** até a Fase 4, os dados ficam restritos ao navegador local (mitigado na Fase 3 com exportação/importação em `.json`).
- **Autenticação simulada na Fase 2:** o login via `localStorage` serve apenas para exercitar o fluxo de sessão, rotas e guards no Angular, sem segurança real até a introdução de JWT na API .NET.
