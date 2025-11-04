# Guia de Desenvolvimento - Multi-Repo POC

Documentação completa para desenvolver e buildar o monorepo.

## 📋 Índice

- [Visão Geral](#visão-geral)
- [Instalação Inicial](#instalação-inicial)
- [Como Desenvolver](#como-desenvolver)
- [Como Buildar](#como-buildar)
- [Criar Novos Módulos](#criar-novos-módulos)
- [Tailwind CSS](#tailwind-css)
- [Troubleshooting](#troubleshooting)

---

## Visão Geral

### Estrutura do Projeto

```
multi-repo/
├── apps/
│   └── web/                 # Aplicação Next.js 16 + React 19
├── modules/
│   └── users/               # Módulo de páginas de usuários
├── packages/
│   └── api-client/          # Cliente API para JSONPlaceholder
└── tsconfig.base.json       # Config TypeScript compartilhada
```

### Stack Tecnológica

- **pnpm** - Gerenciador de pacotes e workspaces
- **TypeScript** - Linguagem tipada
- **Next.js 16** - Framework React com App Router
- **React 19** - Biblioteca UI
- **Tailwind CSS v4** - Framework CSS utilitário
- **tsup** - Bundler para bibliotecas TypeScript
- **Biome** - Linter e formatter

---

## Instalação Inicial

### 1. Instalar dependências

```bash
pnpm install
```

### 2. Build inicial de todos os pacotes

```bash
pnpm -r run build
```

---

## Como Desenvolver

### Desenvolvimento da Aplicação Web

#### Opção 1: Apenas o Next.js

```bash
pnpm --filter web run dev
```

Acesse: http://localhost:3000

> ⚠️ **Importante**: Módulos devem estar buildados antes de usar no Next.js

#### Opção 2: Next.js + Watch Mode em Módulos

Para desenvolvimento com hot reload nos módulos:

**Terminal 1** - Watch mode no módulo:
```bash
pnpm --filter @serrapoc/users run dev
```

**Terminal 2** - Next.js dev server:
```bash
pnpm --filter web run dev
```

Com isso, mudanças nos módulos são automaticamente rebuildadas e refletidas no Next.js.

## Como Buildar

### Build Completo (Produção)

#### 1. Build de todos os pacotes e módulos

```bash
pnpm -r run build
```

#### 2. Build apenas módulos

```bash
pnpm -r --filter './modules/*' run build
```

#### 3. Build apenas pacotes

```bash
pnpm -r --filter './packages/*' run build
```

#### 4. Build da aplicação web

```bash
pnpm --filter web run build
```

### Build Específico

```bash
# Módulo específico
pnpm --filter @serrapoc/users run build

# Pacote específico
pnpm --filter @serrapoc/api-client run build

# App específico
pnpm --filter web run build
```

### Ordem Recomendada para Produção

```bash
# 1. Build pacotes base
pnpm --filter @serrapoc/api-client run build

# 2. Build módulos (dependem dos pacotes)
pnpm --filter @serrapoc/users run build

# 3. Build aplicação (depende de tudo)
pnpm --filter web run build

# Ou simplesmente:
pnpm -r run build
```

---

## Criar Novos Módulos

### 1. Estrutura de Diretórios

```bash
mkdir -p modules/novo-modulo/src/pages
```

### 2. Configurar package.json

```json
{
  "name": "@serrapoc/novo-modulo",
  "version": "0.1.0",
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
  "scripts": {
    "build": "tsup",
    "dev": "tsup --watch"
  },
  "peerDependencies": {
    "react": "^19.0.0",
    "react-dom": "^19.0.0"
  },
  "devDependencies": {
    "@serrapoc/api-client": "workspace:*",
    "tsup": "^8.3.5",
    "typescript": "^5.7.2"
  }
}
```

### 3. Configurar tsup.config.ts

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

### 4. Configurar tsconfig.json

```json
{
  "extends": "../../tsconfig.base.json",
  "compilerOptions": {
    "outDir": "./dist",
    "rootDir": "./src"
  },
  "include": ["src/**/*"]
}
```

### 5. Criar Componentes

```tsx
// src/pages/list.tsx
export interface ListPageProps {
  title?: string
}

export default function ListPage({ title = "Lista" }: ListPageProps) {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold">{title}</h1>
      {/* conteúdo */}
    </div>
  )
}
```

```tsx
// src/index.ts
export { default as ListPage } from './pages/list'
export { default as DetailPage } from './pages/detail'
```

### 6. Build e Usar

```bash
# Build do módulo
pnpm --filter @serrapoc/novo-modulo run build

# Adicionar no Next.js
pnpm --filter web add @serrapoc/novo-modulo@workspace:*
```

```tsx
// apps/web/src/app/novo/page.tsx
import { ListPage } from '@serrapoc/novo-modulo'

export default function Page() {
  return <ListPage title="Minha Lista" />
}
```

### ✨ Tailwind Automático

As classes Tailwind funcionam automaticamente! O glob pattern já configurado escaneia todos os módulos `@serrapoc/*`:

```css
/* apps/web/src/app/globals.css */
@source "../../node_modules/@serrapoc/*/dist/**/*.js";
```

**Não precisa editar nada!** 🎉

---

## Comandos Rápidos

### Desenvolvimento

```bash
# Next.js dev
pnpm --filter web run dev

# Módulo em watch mode
pnpm --filter @serrapoc/users run dev

# Ambos (em terminais separados)
pnpm --filter @serrapoc/users run dev
pnpm --filter web run dev
```

### Build

```bash
# Build tudo
pnpm -r run build

# Build apenas módulos
pnpm -r --filter './modules/*' run build

# Build específico
pnpm --filter @serrapoc/users run build
pnpm --filter web run build
```

### Limpeza

```bash
# Limpar node_modules
rm -rf node_modules apps/*/node_modules modules/*/node_modules packages/*/node_modules

# Limpar builds
rm -rf apps/*/.next modules/*/dist packages/*/dist

# Reinstalar tudo
pnpm install
pnpm -r run build
```

---

## Exemplo Completo: Criar Módulo de Produtos

```bash
# 1. Criar estrutura
mkdir -p modules/products/src/pages

# 2. Criar package.json (copiar de users e ajustar)
# 3. Criar tsup.config.ts
# 4. Criar tsconfig.json
# 5. Criar componentes

# 6. Build
pnpm --filter @serrapoc/products run build

# 7. Adicionar no Next.js
pnpm --filter web add @serrapoc/products@workspace:*

# 8. Usar
# apps/web/src/app/products/page.tsx
# import { ProductsListPage } from '@serrapoc/products'
```

**✨ Classes Tailwind funcionam automaticamente!**

---

## Recursos Adicionais

### Links Úteis

- [Next.js Documentation](https://nextjs.org/docs)
- [pnpm Workspaces](https://pnpm.io/workspaces)
- [Tailwind CSS v4](https://tailwindcss.com/docs)
- [tsup Documentation](https://tsup.egoist.dev/)

---

## Resumo

### Para Desenvolver

1. `pnpm install` - Instalar dependências
2. `pnpm -r run build` - Build inicial
3. `pnpm --filter @serrapoc/users run dev` - Watch mode no módulo
4. `pnpm --filter web run dev` - Next.js dev server

### Para Buildar (Produção)

1. `pnpm -r run build` - Build tudo
2. `pnpm --filter web run build` - Build Next.js

### Para Criar Novo Módulo

1. Copiar estrutura de `modules/users`
2. Ajustar `package.json`, `tsup.config.ts`, `tsconfig.json`
3. Criar componentes em `src/`
4. `pnpm --filter @serrapoc/novo-modulo run build`
5. `pnpm --filter web add @serrapoc/novo-modulo@workspace:*`
6. Importar e usar no Next.js

**✨ Tailwind funciona automaticamente para todos os módulos!**
