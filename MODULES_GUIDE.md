# Guia de Módulos com Páginas Next.js

Este guia explica como criar e utilizar módulos que exportam páginas React para serem consumidas pelo Next.js no monorepo.

## Arquitetura

### Por que usar módulos para páginas?

1. **Reutilização**: Páginas podem ser compartilhadas entre múltiplas aplicações Next.js
2. **Organização**: Separação lógica de funcionalidades em módulos independentes
3. **Build independente**: Cada módulo pode ser buildado e testado separadamente
4. **Versionamento**: Controle de versão granular por módulo

### Estrutura de um módulo de páginas

```
modules/users/
├── src/
│   ├── pages/           # Componentes de página
│   │   ├── list.tsx
│   │   └── detail.tsx
│   └── index.ts         # Exports principais
├── package.json         # Configuração do pacote
├── tsconfig.json        # Config TypeScript
└── tsup.config.ts       # Config do bundler
```

## Configuração

### 1. package.json

O `package.json` deve configurar exports para permitir importações flexíveis:

```json
{
  "name": "@serrapoc/users",
  "type": "module",
  "main": "./dist/index.js",
  "types": "./dist/index.d.ts",
  "exports": {
    ".": {
      "import": "./dist/index.js",
      "types": "./dist/index.d.ts"
    },
    "./pages/*": {
      "import": "./dist/pages/*.js",
      "types": "./dist/pages/*.d.ts"
    }
  },
  "peerDependencies": {
    "react": "^19.0.0",
    "react-dom": "^19.0.0"
  }
}
```

**Pontos importantes:**
- `exports` define os pontos de entrada do pacote
- `./pages/*` permite importar páginas individuais
- `peerDependencies` evita duplicação de React no bundle

### 2. tsup.config.ts

Configure o tsup para buildar múltiplos entry points:

```typescript
import { defineConfig } from 'tsup'

export default defineConfig({
  entry: {
    index: 'src/index.ts',
    'pages/list': 'src/pages/list.tsx',
    'pages/detail': 'src/pages/detail.tsx',
  },
  format: ['esm'],
  dts: true,
  external: ['react', 'react-dom'],
})
```

**Pontos importantes:**
- `entry` com múltiplos arquivos cria outputs separados
- `external` marca React como dependência externa
- `dts: true` gera arquivos de definição TypeScript

### 3. Componentes de página

As páginas são componentes React normais:

```tsx
// src/pages/list.tsx
export interface UserListProps {
  title?: string
}

export default function UsersListPage({ title }: UserListProps) {
  return (
    <div>
      <h1>{title}</h1>
      {/* conteúdo da página */}
    </div>
  )
}
```

**Boas práticas:**
- Exporte interfaces de props para tipagem
- Use export default para o componente principal
- Mantenha páginas como componentes client-side ou server-side conforme necessário

## Uso no Next.js

### Instalação

Adicione o módulo como dependência do workspace:

```bash
pnpm --filter web add @serrapoc/users@workspace:*
```

Ou manualmente no `package.json`:

```json
{
  "dependencies": {
    "@serrapoc/users": "workspace:*"
  }
}
```

### Importação via index (recomendado)

```tsx
// app/users/page.tsx
import { UsersListPage } from '@serrapoc/users'

export default function Page() {
  return <UsersListPage title="All Users" />
}
```

### Importação via subpath

```tsx
// app/users/[id]/page.tsx
import UserDetailPage from '@serrapoc/users/pages/detail'

// Note: No Next.js 15+, params é uma Promise
export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  return <UserDetailPage userId={id} />
}
```

## Workflow de desenvolvimento

### 1. Build do módulo

Antes de usar no Next.js, faça o build do módulo:

```bash
pnpm --filter @serrapoc/users run build
```

### 2. Modo watch (desenvolvimento)

Para desenvolvimento contínuo:

```bash
pnpm --filter @serrapoc/users run dev
```

### 3. Executar Next.js

Em outro terminal:

```bash
pnpm --filter web run dev
```

## Vantagens desta abordagem

1. **Type Safety**: TypeScript funciona perfeitamente com exports
2. **Tree Shaking**: Next.js pode otimizar imports não utilizados
3. **Hot Reload**: Mudanças no módulo refletem no Next.js (com watch mode)
4. **Testabilidade**: Páginas podem ser testadas isoladamente
5. **Portabilidade**: Mesmas páginas podem ser usadas em múltiplos apps

## Limitações e considerações

### Server Components vs Client Components

Por padrão, componentes exportados são Client Components. Para Server Components:

```tsx
// No módulo - mantenha como componente normal
export default function UsersListPage() {
  return <div>...</div>
}

// No Next.js - use diretamente (será Server Component por padrão)
import { UsersListPage } from '@serrapoc/users'

export default function Page() {
  return <UsersListPage />
}
```

### Estilos e CSS

- **Tailwind**: Classes Tailwind funcionam se o Next.js tiver Tailwind configurado
- **CSS Modules**: Exporte CSS junto com componentes se necessário
- **Styled Components**: Adicione como peerDependency

### Dados e Server Actions

Para páginas que precisam de dados:

```tsx
// No módulo - exporte o componente puro
export default function UsersListPage({ users }) {
  return <div>{users.map(...)}</div>
}

// No Next.js - busque dados e passe como props
import { UsersListPage } from '@serrapoc/users'
import { getUsers } from '@serrapoc/api-client'

export default async function Page() {
  const users = await getUsers()
  return <UsersListPage users={users} />
}
```

## Troubleshooting

### Erro: "Cannot find module"

1. Verifique se executou `pnpm install`
2. Verifique se o módulo foi buildado (`pnpm --filter @serrapoc/users run build`)
3. Verifique os exports no `package.json`

### Erro: "Module not found: Can't resolve '@serrapoc/users/pages/detail'"

1. Verifique se o subpath export está configurado no `package.json`
2. Verifique se o arquivo foi buildado em `dist/pages/detail.js`

### Mudanças não refletem no Next.js

1. Execute o módulo em watch mode: `pnpm --filter @serrapoc/users run dev`
2. Reinicie o servidor Next.js se necessário

## Próximos passos

- Adicionar testes unitários para páginas
- Configurar Storybook para documentação visual
- Implementar Server Components quando necessário
- Adicionar validação de props com Zod
