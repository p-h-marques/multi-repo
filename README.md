# Prova de Conceito - Monorepo

Documentação completa sobre a estrutura e os testes feitos nessa prova de conceito.

## Visão Geral

### Estrutura do Monorepo

```
multi-repo/
├── apps/
│   └── web/                 # Exemplo de aplicação
├── modules/
│   └── users/               # Módulo de componentes React exportados (sem framework)
├── packages/
│   └── api-client/          # Pacotes TS
└── tsconfig.base.json       # Config TypeScript compartilhada
```

### Stack Tecnológica

- **pnpm** - Gerenciador de pacotes e workspaces
- **TypeScript** - Linguagem tipada
- **Next.js 16** - Framework React com App Router
- **React 19** - Biblioteca UI
- **Tailwind CSS v4** - Framework CSS utilitário
- **tsup** - Bundler para bibliotecas TypeScript

## Trabalhando no projeto

### 1. Instalar dependências

```bash
pnpm install
```

### 2. Build das aplicações

```bash
pnpm run nx:build
```

### 3. Desenvolvimento

```bash
pnpm run nx:dev       # Executando todos os scripts DEV
pnpm run nx:web:dev   # Executando apenas o script DEV da aplicação web e de suas dependências
```

## Criar novos projetos

### 1. Criar novo diretório

```bash
mkdir -p {apps/modules/packages}/{name}
```

### 2. Iniciar e configurar `package.json`

```bash
pnpm init
```

```json
{
  "name": "@serrapoc/{name}",
  "version": "1.0.0",
  "description": "",
  "type": "module",
  "main": "./dist/index.js",
  "module": "./dist/index.js",
  "types": "./dist/index.d.ts",
  "exports": {
    ".": {
      "import": "./dist/index.js",
      "types": "./dist/index.d.ts"
    }
  },
  "files": [
    "dist"
  ],
  "scripts": {
    "build": "tsup",
    "dev": "tsup --watch"
  },
  "keywords": [],
  "author": "",
  "license": "ISC",
  "packageManager": "pnpm@10.8.1",
  "dependencies": {
    "tsup": "^8.0.0",
    "typescript": "^5.9.3"
  }
}

```

Além disso, é ideal já criar o arquivo `.gitignore`.

### 3. Adicionar dependências

```bash
pnpm add tsup typescript
```

### 4. Configurar tsup.config.ts

```typescript
import { defineConfig } from 'tsup'

export default defineConfig({
  entry: ['src/index.ts'],
  format: ['esm'],
  dts: true,
  sourcemap: true,
  clean: true,
  minify: false,
  treeshake: true,
  splitting: false,
})
```

### 5. Configurar tsconfig.json

```json
{
  "extends": "../../tsconfig.base.json",
  "compilerOptions": {
    "outDir": "./dist",
    "rootDir": "./src",
    "noEmit": false
  },
  "include": ["src/**/*"],
  "exclude": ["node_modules", "dist"]
}
```

### 6. Certificar funcionamento

Executar os scripts de build e dev para certificar que tudo está funcionando.

## Limpeza

```bash
# Limpar node_modules
rm -rf node_modules apps/*/node_modules modules/*/node_modules packages/*/node_modules

# Limpar builds
rm -rf apps/*/.next modules/*/dist packages/*/dist

# Reinstalar tudo
pnpm install
pnpm -r run build
```

## Histórico de testes

No diretório `docs` estão os arquivos de histórico de testes.
