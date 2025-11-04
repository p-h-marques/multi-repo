# Multi-Repo POC

Monorepo de proof of concept utilizando pnpm workspaces.

## Estrutura do Projeto

```
multi-repo/
├── apps/
│   └── web/                 # Aplicação Next.js
├── packages/
│   └── api-client/          # Cliente API para JSONPlaceholder
├── tsconfig.base.json       # Configuração TypeScript base compartilhada
└── package.json             # Configuração raiz do workspace
```

## Tecnologias

- **pnpm** - Gerenciador de pacotes e workspaces
- **TypeScript** - Linguagem tipada
- **Next.js** - Framework React para aplicações web
- **Tailwind CSS** - Framework CSS utilitário
- **tsup** - Bundler para bibliotecas TypeScript
- **Biome** - Linter e formatter

## Configuração TypeScript

O projeto utiliza um `tsconfig.base.json` na raiz que é estendido por todos os pacotes e aplicações. Isso garante:

- Configurações consistentes em todo o monorepo
- Fácil manutenção de regras TypeScript
- Compatibilidade entre pacotes

## Aplicações

### web

Aplicação web construída com Next.js 16, React 19 e Tailwind CSS 4. Utiliza:
- App Router do Next.js
- TypeScript para tipagem
- Biome para linting e formatação

Ver [apps/web/README.md](./apps/web/README.md) para mais detalhes.

## Pacotes

### @serrapoc/api-client

Cliente API para buscar dados do JSONPlaceholder. Exporta funções para:
- Buscar usuários
- Buscar posts

Ver [packages/api-client/README.md](./packages/api-client/README.md) para mais detalhes.

## Comandos

### Instalar dependências

```bash
pnpm install
```

### Build de todos os pacotes

```bash
pnpm -r run build
```

### Build de um pacote específico

```bash
pnpm --filter @serrapoc/api-client run build
```

### Executar aplicação web em desenvolvimento

```bash
pnpm --filter web run dev
```

### Build da aplicação web

```bash
pnpm --filter web run build
```
