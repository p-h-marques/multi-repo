# Comparação entre `Turborepo` e `NX`

## Instalação e configuração

Ambos foram tranquilos de instalar, mas o Turborepo necessitou de mais passos manuais, enquanto que no NX a CLI ajudou bastante.

## Identificação de cache

Ambos funcionaram com sucesso, porém nos scripts de build, o NX executou a recuperação do cache mais rápido que o Turborepo.

## React Native

NX tem integração nativa com React Native, dá pra gerar código, e ele infere os scripts de start/build. Porém não fui muito a fundo pra ver se dá pra executar o projeto.

## Criação de código

Consegui criar um pacote TS com apenas um comando, mas pra rodar tá sendo uma dor de cabeça...

## Criação de pacote na mão

- Criar pasta
- pnpm init
- cria .gitignore
- Troca o nome da lib
- cria src/index.ts
- pnpm add tsup typescript
- cria tsup.config.ts
- cria tsconfig.json
- espelha package.json
- testa scripts de build & dev

## Adicionando em módulo/app

- pnpm -filter web add @serrapoc/translations@workspace:*
