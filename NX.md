# Adicionando NX no repositório

Aqui eu documento o passo a passo para adicionar o [NX](https://nx.dev/docs/getting-started/start-with-existing-project) no repositório já estruturado utilizando **pnpm workspaces**.

### Instalação

- Executei `npx nx@latest init`
- Segui perguntas
- Tive erro ao instalar `pnpm exec nx add @nx/next`
  - Erro na leitura do `next.config.ts`

### Configuração

- Rodei `npx nx show project web` e as dependências foram visualizadas com sucesso
- Adicionei no `package.json` raiz os seguintes scripts:

```json
{
  "nx:build": "nx run-many -t build",
  "nx:dev": "nx run-many -t dev"
}
```

### Scripts de build

- Rodei `npm run nx:build`, o terminal ficou mais bonitinho, e a sequência correta foi executada;
- Cache funcionou perfeitamente, mais rápido que o Turborepo localmente;

### Scripts de desenvolvimento

- Rodei `npm run nx:dev`, o terminal ficou mais bonitinho, e a sequência correta foi executada;

### Observações finais

- A configuração foi mais rápida que o Turborepo;
- Scripts funcionaram, assim como no Turborepo;
- Localmente, scripts de `build` identificaram cache mais rápido que o Turborepo;
