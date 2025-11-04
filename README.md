# Multi-Repo POC

Monorepo de proof of concept utilizando pnpm workspaces.

## Estrutura do Projeto

```
multi-repo/
├── packages/
│   └── api-client/          # Cliente API para JSONPlaceholder
├── tsconfig.base.json       # Configuração TypeScript base compartilhada
└── package.json             # Configuração raiz do workspace
```

## Tecnologias

- **pnpm** - Gerenciador de pacotes e workspaces
- **TypeScript** - Linguagem tipada
- **tsup** - Bundler para bibliotecas TypeScript

## Configuração TypeScript

O projeto utiliza um `tsconfig.base.json` na raiz que é estendido por todos os pacotes e aplicações. Isso garante:

- Configurações consistentes em todo o monorepo
- Fácil manutenção de regras TypeScript
- Compatibilidade entre pacotes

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
