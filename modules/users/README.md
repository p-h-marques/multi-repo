# @serrapoc/users

Módulo de gerenciamento de usuários que exporta páginas e componentes React para serem utilizados no Next.js.

## Instalação

Este pacote é interno ao monorepo. Para utilizá-lo no app Next.js:

```bash
pnpm --filter web add @serrapoc/users@workspace:*
```

## Uso no Next.js (App Router)

### Importando páginas completas

```tsx
// app/users/page.tsx
import { UsersListPage } from '@serrapoc/users'

export default function Page() {
  return <UsersListPage />
}
```

### Importando páginas individuais via subpath

```tsx
// app/users/[id]/page.tsx
import UserDetailPage from '@serrapoc/users/pages/detail'

export default function Page({ params }: { params: { id: string } }) {
  return <UserDetailPage userId={params.id} />
}
```

## Estrutura

```
modules/users/
├── src/
│   ├── pages/
│   │   ├── list.tsx      # Página de listagem de usuários
│   │   └── detail.tsx    # Página de detalhes do usuário
│   └── index.ts          # Exports principais
├── package.json
├── tsconfig.json
└── tsup.config.ts
```

## Build

```bash
pnpm --filter @serrapoc/users run build
```

## Desenvolvimento

```bash
pnpm --filter @serrapoc/users run dev
```

## Exports

O pacote exporta:

- `UsersListPage` - Componente de página para listagem de usuários
- `UserDetailPage` - Componente de página para detalhes de usuário
- Subpath exports via `@serrapoc/users/pages/*` para importações diretas
