# dsh-plugin-dev

Um único comando para todo o ciclo de desenvolvimento de plugins do DeepSeek Harness — desde scaffolding, verificações estáticas e diagnóstico da cadeia de ferramentas até testes de fumaça isolados, validações pré-envio e atualizações.

[![License](https://img.shields.io/badge/license-Apache--2.0-3366CC?style=flat-square&labelColor=2B3245)](LICENSE) [![npm](https://img.shields.io/npm/v/dsh-plugin-dev?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-plugin-dev) [![CI](https://img.shields.io/github/actions/workflow/status/PerryLink/dsh-plugin-dev/test.yml?branch=main&label=CI&style=flat-square&labelColor=2B3245)](https://github.com/PerryLink/dsh-plugin-dev/actions/workflows/test.yml) [![Node](https://img.shields.io/badge/node-%3E%3D24.9.0-339933?style=flat-square&labelColor=2B3245)](#compatibilidade) [![Gitee](https://img.shields.io/badge/Gitee-mirror-C71D23?style=flat-square&labelColor=2B3245&logo=gitee)](https://gitee.com/perrylink/dsh-plugin-dev)

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [Français](README-fr.md) · [Русский](README-ru.md) · [Español](README-es.md) · **Português** · [Deutsch](README-de.md) · [日本語](README-ja.md) · [हिन्दी](README-hi.md) · [Configuração](docs/configuration.md) · [Família de plugins](docs/family.md)

<!-- automd:compat -->
**Compatibility**: DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` · Node.js `>=24.9.0 <25 || >=26.13.1` · License `Apache-2.0` · Last verified `dsh-v0.4.0-rc.1` (2026-12-24)
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> Downloads acumulados no npm: **3,459** (2026-11-02 a 2026-12-21, [API oficial](https://api.npmjs.org/downloads/point/2026-11-02:2026-12-21/dsh-plugin-dev); contagem bruta do npm incl. CI/espelhos/bots)
<!-- /automd:npm-downloads -->

![dsh-plugin-dev real tool-result card](docs/assets/dsh-plugin-dev-tool-card-2026-12-13.png)

*Captura real (2026-12-13, `dsh-v0.3.0-rc.1`): DeepSeek Harness Web UI renderizando o cartão da ferramenta `bash` para `node bin/dsh-dev.js check`, exibindo a saída real de verificação estática R1–R18 em um plugin de demonstração gerado.*

## Visão geral

`dsh-plugin-dev` (binário CLI `dsh-dev`) é um despachante unificado leve para autores de plugins do DeepSeek Harness. Ele delega `new`, `check`, `tools` e `upgrade` para ferramentas existentes da família enquanto orquestra localmente testes de fumaça em um `DSH_HOME` isolado (`test`) e validação pré-envio em cinco níveis (`submit`). É uma CLI Node independente, sem arquivos de configuração e sem processo residente no host.

Ferramenta comunitária, sem afiliação com a DeepSeek. Repositório canônico: [PerryLink/dsh-plugin-dev](https://github.com/PerryLink/dsh-plugin-dev) ([espelho Gitee](https://gitee.com/perrylink/dsh-plugin-dev)).

## Início rápido

1. Instale globalmente ou execute diretamente com `npx`:

```sh
npm i -g dsh-plugin-dev
npx dsh-plugin-dev --help
```

2. Crie a estrutura de um novo plugin e execute verificações estáticas:

```sh
dsh-dev new my-plugin
dsh-dev check ./my-plugin
```

3. Execute testes de fumaça isolados e verificações pré-envio:

```sh
dsh-dev test ./my-plugin
dsh-dev submit ./my-plugin
```

## Recursos principais

- **CLI unificada de seis ações**: Reúne `new`, `check`, `tools`, `test`, `submit` e `upgrade` sob um único comando global.
- **Subferramentas principais integradas**: Inclui `dsh-plugin-start`, `dsh-plugin-ready` e `dsh-plugin-tools` como dependências npm regulares para que uma única instalação cubra todo o ciclo.
- **Testes de fumaça em `DSH_HOME` isolado**: `dsh-dev test` cria um `DSH_HOME` descartável para executar `add`, `dump-config` e `remove` (além de `--boot` opcional) sem tocar no seu estado real do DSH.
- **Validação pré-envio em níveis**: `dsh-dev submit` invoca `entry-validate` quando `DSH_STANDARDS_DIR` aponta para um checkout local de `dsh-standards`, recorrendo a um subconjunto integrado caso contrário.

## Como funciona

![dsh-plugin-dev dispatch tree and exit codes](docs/assets/dsh-plugin-dev-flow-v5-light.svg)

`dsh-dev` roteia argumentos de CLI por dois ramos: quatro delegações diretas (`new`, `check`, `tools`, `upgrade`) à esquerda e dois fluxos orquestrados localmente (`test` sobre um `DSH_HOME` descartável e `submit` sobre uma escada de validação de cinco níveis) à direita, convergindo em códigos de saída determinísticos (`0`, `1`, `2`, `3`).

## Comandos, ferramentas e interface

| Comando | Destino | Descrição |
|---|---|---|
| `dsh-dev new` | `dsh-plugin-start` | Gera a estrutura de um novo repositório de plugin DSH |
| `dsh-dev check` | `dsh-plugin-ready` | Executa verificações estáticas de conformidade R1–R18 |
| `dsh-dev tools` | `dsh-plugin-tools` | Inspeciona e diagnostica a cadeia de ferramentas local |
| `dsh-dev test` | Orquestrador local | Executa testes de fumaça add / dump-config / remove em um `DSH_HOME` isolado (`--boot` opcional) |
| `dsh-dev submit` | Orquestrador local | Executa verificações de validação pré-envio |
| `dsh-dev upgrade` | `dsh-codemod` | Localiza e invoca codemods de atualização de versão |

## Configuração

`dsh-plugin-dev` não usa arquivos de configuração e não registra um `cordis.patch.yml`. Variáveis de ambiente como `DSH_STANDARDS_DIR` e a semântica dos códigos de saída estão documentadas em [docs/configuration.md](docs/configuration.md).

## Limites de segurança, permissões e limitações conhecidas

- **Somente CLI independente**: Não monta em um perfil DSH nem permanece residente no processo do host.
- **Isolamento de perfil**: `dsh-dev test` opera estritamente dentro de um diretório temporário `DSH_HOME` recém-criado.
- **Pré-requisitos de ferramentas externas**: `upgrade` espera que `dsh-codemod` seja resolvível e `test` exige a CLI `dsh` instalada localmente.
- **Nomeação do binário**: Usa `dsh-dev` intencionalmente para coexistir sem conflito com o binário `dsh-plugin-dev` fornecido pelo `dsh-primer`.

## Compatibilidade

| Requisito | Faixa suportada |
|---|---|
| DeepSeek Harness de destino | `>=0.4.0-rc.1 <0.5.0-0` |
| Node.js | `>=24.9.0 <25 || >=26.13.1` |
| Forma de execução | CLI independente Node ESM (`bin/dsh-dev.js`) |

## Extensões e uso avançado

- **Portas em CI**: Execute `npx dsh-plugin-dev check .` e `npx dsh-plugin-dev submit .` em pipelines de CI e controle por códigos de saída (`0` aprovado, `1` falha, `2` erro de uso, `3` ferramenta externa ausente).
- **Checkout completo de padrões**: Aponte `DSH_STANDARDS_DIR` para um clone local de `dsh-standards` para executar todas as regras de `entry-validate` durante `submit`.
- **API programática**: Importe `./src/dev.js` diretamente em scripts personalizados de automação de lançamentos.

## Perguntas frequentes

**Por que o pacote se chama `dsh-plugin-dev` enquanto o comando é `dsh-dev`?**
O `dsh-primer` já distribui um binário `dsh-plugin-dev`; expor `dsh-dev` evita colisões e mantém curtas as invocações diárias.

**Preciso adicionar `dsh-plugin-dev` a um perfil DSH?**
Não. Instale globalmente com `npm i -g dsh-plugin-dev` ou execute via `npx`.

**O `dsh-dev test` modifica meu perfil pessoal do DSH?**
Não. Cada execução isola `add`, `dump-config` e `remove` dentro de um `DSH_HOME` temporário novo.

## Ecossistema e interoperabilidade

`dsh-plugin-dev` atua como o ponto de entrada CLI unificado para a cadeia de ferramentas de plugins PerryLink, conectando [dsh-plugin-tools](https://github.com/PerryLink/dsh-plugin-tools), [dsh-codemod](https://github.com/PerryLink/dsh-codemod), [dsh-primer](https://github.com/PerryLink/dsh-primer) e [dsh-scaffold](https://github.com/PerryLink/dsh-scaffold). Navegue pelo catálogo completo de 99 plugins em [docs/family.md](docs/family.md).

## Desenvolvimento e licença

```sh
pnpm install
pnpm test
pnpm run coverage
```

Licenciado sob [Apache-2.0](LICENSE). Relate problemas em [GitHub Issues](https://github.com/PerryLink/dsh-plugin-dev/issues).

<!-- automd:footer -->
Maintained by [PerryLink](https://github.com/PerryLink) · [dsh-plugin-dev](https://github.com/PerryLink/dsh-plugin-dev)
<!-- /automd:footer -->
