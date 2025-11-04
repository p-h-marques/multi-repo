# Multi-Repo POC

Monorepo de proof of concept utilizando pnpm workspaces.

## Estrutura do Projeto

```
multi-repo/
├── apps/
│   └── web/                 # Aplicação Next.js
├── modules/
│   └── users/               # Módulo de páginas de usuários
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

## Módulos

### @serrapoc/users

Módulo de gerenciamento de usuários que exporta páginas React para serem utilizadas no Next.js. Inclui:
- Página de listagem de usuários
- Página de detalhes do usuário

Ver [modules/users/README.md](./modules/users/README.md) para mais detalhes.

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

### Build de um módulo específico

```bash
pnpm --filter @serrapoc/users run build
```

## Exemplo de Uso

O módulo `@serrapoc/users` demonstra como exportar páginas React de um pacote interno para uso no Next.js:

```tsx
// apps/web/src/app/users/page.tsx
import { UsersListPage } from '@serrapoc/users'

export default function Page() {
  return <UsersListPage title="All Users" />
}
```

### Guias Disponíveis

- **[MODULES_GUIDE.md](./MODULES_GUIDE.md)** - Guia completo sobre como criar e utilizar módulos de páginas
- **[TAILWIND_MODULES.md](./TAILWIND_MODULES.md)** - Configurar Tailwind CSS em módulos
- **[TAILWIND_AUTOMATION.md](./TAILWIND_AUTOMATION.md)** - Automação de Tailwind para múltiplos módulos
