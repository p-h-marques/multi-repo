# Estrutura de projeto

- 3 níveis:
  - apps: web e mobile, implementam frameworks
  - modules: implementam páginas/telas a serem acessadas (divisão por produto), apenas React/RN
  - packages: TS com utilidades

- Projetos iniciais
  - apps: `web`
  - modules: `auth`, `expedition`
  - packages: `client`, `translations`

- Framework de monorepo: **NX**
  - CLI interativa
  - Gráfico de dependências
  - Identificação de cache local mais rápido do que o Turborepo
