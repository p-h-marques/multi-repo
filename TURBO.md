# Adicionando Turborepo no repositório

Aqui eu documento o passo a passo para adicionar o [Turborepo](https://turborepo.com/docs/getting-started/add-to-existing-repository) no repositório já estruturado utilizando **pnpm workspaces**.

### Instalei a biblioteca `turbo`

```bash
pnpm add turbo --save-dev --workspace-root
```

### Criei o arquivo `turbo.json`

```json
{
  "$schema": "https://turborepo.com/schema.json",
  "tasks": {
    "build": {
      "dependsOn": ["^build"],
      "outputs": [".next/**", "!.next/cache/**", "dist/**"]
    },
    "dev": {
      "persistent": true,
      "cache": false
    }
  }
}

```

### `gitignore`

Adicionei .turbo no gitignore

### Revisões

- Garanti que o `packageManager` estava presente no `package.json` raiz
- Garanti que o `workspaces` estava presente no `pnpm-workspace.yaml`

### Scripts de build

- Adicionei `turbo run build` no `package.json` raiz
- Build funcionou, cache funcionou, tudo certinho

### Script de desenvolvimento

- Revisei a presença do script `dev` nos `package.json` diversos
- Adicionei `turbo run dev` no `package.json` raiz
- Ele já sai observando tudo, top demais

### Observações finais

- Demorei menos de 30min pra configurar e editar o projeto;
- Scripts de desenvolvimento e build ficaram de acordo com o esperado;
