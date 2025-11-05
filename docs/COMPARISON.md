# Comparação entre `Turborepo` e `NX`

## Instalação e configuração

Ambos foram tranquilos de instalar, mas o Turborepo necessitou de mais passos manuais, enquanto que no NX a CLI ajudou bastante.

## Identificação de cache

Ambos funcionaram com sucesso, porém nos scripts de build, o NX executou a recuperação do cache mais rápido que o Turborepo.

## React Native

NX tem integração nativa com React Native, dá pra gerar código, e ele infere os scripts de start/build. Porém não fui muito a fundo pra ver se dá pra executar o projeto.

## Criação de novos pacotes

- Utilizando NX, consegui criar um pacote TS com apenas um comando, mas pra rodar tá sendo uma dor de cabeça.

## Resumo

- NX oferece uma CLI mais interativa durante o desenvolvimento, além de ter a feature de visualizar o gráfico de dependências entre as aplicações.
- Geração de código do NX me parece que mais atrapalha do que ajuda, ainda precisa de muito ajuste manual pra funcionar com as aplicações já existentes.
- Turborepo é mais leve e simples.
