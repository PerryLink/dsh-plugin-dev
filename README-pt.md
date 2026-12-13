<div align="center">

<img src="https://raw.githubusercontent.com/PerryLink/dsh-plugin-dev/main/docs/assets/dsh-plugin-dev-tool-card-2026-12-13.png" width="100%" alt="dsh-plugin-dev cartão real de resultado de ferramenta (interface Web do DeepSeek Harness): a chamada bash expandida mostrando a saída real de node bin/dsh-dev.js check — as linhas de verificação estática R1–R18 (16 pass / 1 warn / 0 fail) e o resumo do preflight">

<sub>Captura real (2026-12-13, DSH <code>dsh-v0.3.0-rc.1</code>): a interface Web do DeepSeek Harness exibindo o cartão de resultado da ferramenta <code>bash</code> — o comando <code>node bin/dsh-dev.js check /tmp/cli-card-demo</code> foi realmente executado neste repositório e o cartão mostra a sua saída genuína (as linhas de verificação estática R1–R18 (16 pass / 1 warn / 0 fail) e o resumo do preflight); o alvo verificado é um esqueleto demo-plugin criado por <code>dsh-dev new</code>. A sessão foi construída como um fixture v4 validado pelo host a partir dessa saída real, renderizada num <code>DSH_HOME</code> isolado e capturada com Playwright; o comando, os seletores, as asserções e o sha256 estão registrados no <code>capture.json</code> na raiz do repositório. A imagem hero gerada continua a ser um recurso ilustrativo mantido em <code>docs/assets/</code> para links antigos.</sub>

# dsh-plugin-dev

**Um comando cobre todo o ciclo do plugin DSH: scaffold, preflight, teste de fumaça e checagem antes da publicação.**

Um despachante fino para autores de plugins do DeepSeek Harness: seis ações apontam para ferramentas que a família já publica, e instalá-lo adiciona exatamente um executável, `dsh-dev` — sem arquivo de configuração, sem daemon, sai ao terminar.

Última verificação: DeepSeek Harness `dsh-v0.3.0-rc.1` (2026-12-12).

[Instalação](#instalação-em-três-passos) · [Configuração](#configuração) · [FAQ](#faq) · [简体中文](README.md) · [English](README-en.md) · [Español](README-es.md) · [Português](README-pt.md) · [हिन्दी](README-hi.md)

[![License](https://img.shields.io/badge/license-Apache--2.0-3366CC?style=flat-square&labelColor=2B3245)](LICENSE)
[![npm](https://img.shields.io/npm/v/dsh-plugin-dev?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-plugin-dev)
[![CI](https://img.shields.io/github/actions/workflow/status/PerryLink/dsh-plugin-dev/test.yml?branch=main&label=CI&style=flat-square&labelColor=2B3245)](https://github.com/PerryLink/dsh-plugin-dev/actions/workflows/test.yml)
[![Node](https://img.shields.io/badge/node-%3E%3D24.9.0-339933?style=flat-square&labelColor=2B3245)](#instalação-em-três-passos)

[![Stars](https://img.shields.io/github/stars/PerryLink/dsh-plugin-dev?style=flat-square&labelColor=2B3245)](https://github.com/PerryLink/dsh-plugin-dev/stargazers)
[![npm downloads](https://img.shields.io/npm/dm/dsh-plugin-dev?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-plugin-dev)
[![Gitee](https://img.shields.io/badge/Gitee-mirror-C71D23?style=flat-square&labelColor=2B3245&logo=gitee)](https://gitee.com/perrylink/dsh-plugin-dev)

```sh
npm i -g dsh-plugin-dev    # instala o comando dsh-dev
npx dsh-plugin-dev --help  # ou experimente sem instalar
```

</div>

<sub>Ferramenta comunitária, sem vínculo com a DeepSeek. Repositório canônico: <https://github.com/PerryLink/dsh-plugin-dev> (o Gitee é um espelho).</sub>

## O que é

`dsh-dev` é o ponto de entrada único do ciclo de desenvolvimento de plugins DSH: scaffold, preflight, cadeia de ferramentas, teste de fumaça isolado, checagem antes da publicação e atualização compartilham um só comando. Ele quase não implementa nada disso: `new` delega ao `dsh-plugin-start`, `check` ao `dsh-plugin-ready`, `tools` ao `dsh-plugin-tools`, e `upgrade` apenas localiza e chama o `dsh-codemod`; o que este repositório realmente orquestra é `test` e `submit`. As três subferramentas chegam como dependências npm comuns, então uma instalação global entrega as seis ações.

O pacote se chama `dsh-plugin-dev` e o comando se chama `dsh-dev` de propósito: o `dsh-primer` já ocupa um executável `dsh-plugin-dev`, e um nome mais curto permite que os dois convivam. E como não é um plugin DSH — não monta profile, não precisa de `cordis.patch.yml` e não vive dentro do processo anfitrião — é apenas uma CLI Node comum, que encerra ao terminar.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/PerryLink/dsh-plugin-dev/main/docs/assets/dsh-plugin-dev-flow-v5-dark.svg">
  <img src="https://raw.githubusercontent.com/PerryLink/dsh-plugin-dev/main/docs/assets/dsh-plugin-dev-flow-v5-light.svg" width="100%" alt="Árvore de despacho do dsh-plugin-dev: a raiz argv se abre em duas subárvores de profundidades diferentes — quatro delegações à esquerda (new / check / tools / upgrade) e os dois comandos que este repositório orquestra à direita (a cadeia de seis passos do test em um DSH_HOME temporário e a escada de cinco níveis do submit); ambas retornam um process.exitCode 0 / 1 / 2 / 3">
</picture>

![dsh-plugin-dev: mockup ilustrativo (saída real renderizada) de terminal](https://raw.githubusercontent.com/PerryLink/dsh-plugin-dev/main/docs/assets/dsh-plugin-dev-demo.gif)

*Repetição animada de uma mockup ilustrativo (saída real renderizada) deste repositório (2026-11-21).*

## Instalação em três passos

1. **Instale** (Node `>=24.9.0`):

   ```sh
   npm i -g dsh-plugin-dev      # instalação global; depois use dsh-dev
   npx dsh-plugin-dev --version # ou execute sem instalar
   ```

   Não há etapa de build nem profile para escolher: ele não registra nenhuma extensão do anfitrião.

2. **Crie o scaffold e rode o preflight**:

   ```sh
   dsh-dev new my-plugin --dir ./my-plugin
   cd my-plugin
   dsh-dev check . --strict
   ```

   `new` é um alias de `dsh-plugin-start`; `--client` também gera a metade de navegador. `check` é um alias de `dsh-plugin-ready`; `--strict` trata avisos como falhas.

3. **Teste de fumaça em isolamento**:

   ```sh
   dsh-dev test . --boot
   ```

   ```text
   dsh-dev test: pass
   target: /path/to/my-plugin
     PASS dsh plugin --profile test add /path/to/my-plugin
     PASS dsh --profile test --dump-config
     PASS dsh --profile test --no-open --port 0
     PASS dsh plugin --profile test remove my-plugin
   not claimed: full UI/boot, C3 certification, security audit
   ```

   `test` aponta `DSH_HOME` para um diretório temporário novo, executa ali instalação, despejo de configuração e remoção, e depois apaga o diretório inteiro; `--boot` apenas captura uma URL de inicialização, e não obtê-la significa `blocked`, não um plugin quebrado.

   *Observed from `src/dev.js:41-59`; `src/host-test.js:28-118`*

**Desinstalação**: `npm uninstall -g dsh-plugin-dev`.

## Recursos principais

Seis ações, um ponto de entrada. `dsh-dev` apenas normaliza argumentos e os repassa; a checagem real vive nas subferramentas. `--help` e `--version` são embutidos, e um comando desconhecido imprime o uso e retorna 1.

- **`new` — inicia um plugin.** Delega ao `dsh-plugin-start`: `--dir` escolhe o diretório de destino e `--client` gera também a metade de navegador.
- **`check` — preflight antes de enviar.** Delega ao `dsh-plugin-ready`: `--json` produz saída legível por máquina e `--strict` transforma avisos em falhas.
- **`tools` — gestão da cadeia de ferramentas.** Delega ao `dsh-plugin-tools`, com os subcomandos `list`, `doctor`, `install` e `update`; ele imprime o comando exato `npm install -g` em vez de instalar qualquer coisa.
- **`test` — teste de fumaça isolado.** Executa instalação, despejo de configuração e remoção dentro de um `DSH_HOME` temporário; `--boot` ainda inicia uma sonda `--port 0` e captura a URL. Código de saída `0` aprova, `2` falha, `3` fica bloqueado.
- **`submit` — checagem antes da publicação.** Prefere um checkout `entry-validate` do `dsh-plugin-spec` (o nome legado `dsh-standards` também vale); se não houver, usa o mesmo verificador embutido neste pacote e, por último, um subconjunto compatível. C3 é apenas FLOW: sem evidência do anfitrião é `not-applicable`, e não há pontuação, ranking nem certificação.
- **`upgrade` — repasse ao codemod.** Sonda o `dsh-codemod`: se existir, repassa; se faltar, imprime a instalação e retorna 3.

```text
dsh-dev new     ──▶ dsh-plugin-start
dsh-dev check   ──▶ dsh-plugin-ready
dsh-dev tools   ──▶ dsh-plugin-tools
dsh-dev test    ──▶ temp DSH_HOME · add → dump-config → remove
dsh-dev submit  ──▶ entry-validate · compat subset
dsh-dev upgrade ──▶ dsh-codemod
```

### Resumo dos comandos

| Comando | Alias | Opções principais | Delega para |
|---|---|---|---|
| `dsh-dev new` | `start` | `--dir` `--client` | `dsh-plugin-start` |
| `dsh-dev check` | `ready` | `--json` `--strict` | `dsh-plugin-ready` |
| `dsh-dev tools` | — | `list` `doctor` `install` `update` | `dsh-plugin-tools` |
| `dsh-dev test` | — | `--json` `--boot` | este repo: `DSH_HOME` temporário |
| `dsh-dev submit` | — | `--standards` `--meta` `--host-evidence` `--host-version` `--json` | `entry-validate` ou o verificador embutido |
| `dsh-dev upgrade` | — | — | `dsh-codemod` |

## Configuração

`dsh-dev` não tem arquivo de configuração nem estado global para escrever: todas as opções são de linha de comando e a maioria é repassada sem alteração à ferramenta de destino. A única variável de ambiente lida é `DSH_STANDARDS_DIR` — o `submit` a consulta primeiro ao detectar um checkout do verificador.

Opções mais usadas:

| Opção | Comandos | Significado |
|---|---|---|
| `--help` / `-h` | todos | Imprime o uso completo; sem argumentos equivale a isso |
| `--version` / `-v` | todos | Imprime a versão |
| `--dir <dir>` | `new` | Diretório de destino; por padrão, o nome do plugin |
| `--json` | `check` `test` `submit` | Saída JSON legível por máquina |
| `--strict` | `check` | Trata avisos como falhas (repassado) |
| `--boot` | `test` | Também sonda uma URL de inicialização do anfitrião |
| `--meta <file>` | `submit` | Metadados do repo: `repo`, `topics`, `archived` |

<details>
<summary>Tabela completa de opções (11)</summary>

| Opção | Comandos | Padrão | Significado |
|---|---|---|---|
| `--help` / `-h` | todos | — | Imprime o uso e sai com 0 |
| `--version` / `-v` | todos | — | Imprime a versão e sai com 0 |
| `--dir <dir>` | `new` | nome do plugin | Diretório de destino |
| `--client` | `new` | não | Gera também a metade de navegador (repassado) |
| `--json` | `check` `test` `submit` | não | Saída JSON legível por máquina |
| `--strict` | `check` | não | Avisos como falhas (repassado) |
| `--boot` | `test` | não | Também executa `dsh --profile test --no-open --port 0` e captura a URL |
| `--standards <checkout>` | `submit` | autodetecção | Checkout explícito de `dsh-plugin-spec` ou `dsh-standards` |
| `--meta <file>` | `submit` | nenhum | Metadados do repo (`repo` / `topics` / `archived`) |
| `--host-evidence <file>` | `submit` | nenhum | Evidência do anfitrião; `dsh-evidence/1` é convertido automaticamente |
| `--host-version <ver>` | `submit` | nenhum | Versão do anfitrião repassada ao C4 |

</details>

### Códigos de saída

| Código | Significado | Onde |
|---|---|---|
| `0` | Aprovado ou encerramento normal | todos os comandos |
| `1` | Comando desconhecido ou argumentos inválidos | `dsh-dev`, repasse falho do `upgrade` |
| `2` | A checagem falhou | `test`, `submit` |
| `3` | Bloqueado ou incompleto | `test` (ambiente incompleto), `submit` (incomplete), `upgrade` (sem `dsh-codemod`) |

## FAQ

<details>
<summary>Como ele se relaciona com as três subferramentas?</summary>

É um despachante fino sobre os pacotes de implementação. `dsh-plugin-start`, `dsh-plugin-ready` e `dsh-plugin-tools` são dependências npm comuns do `dsh-plugin-dev` e são instaladas junto com ele de uma vez: nunca é preciso instalá-las separadamente. O `dsh-dev` só repassa argumentos para os pontos de entrada delas. Chamar as subferramentas diretamente também funciona; você só precisa lembrar de três comandos em vez de um.

</details>

<details>
<summary>O `test` mexe no meu ~/.dsh real?</summary>

Não. O `test` cria um diretório temporário com `mkdtemp` e aponta o `DSH_HOME` para lá, então instalação, despejo de configuração e remoção acontecem dentro dele. Se o caminho resolvido coincidir com o `~/.dsh` real, ele se recusa a executar. A limpeza fica em um bloco `finally`, então o diretório temporário sempre é apagado.

</details>

<details>
<summary>Qual é a diferença entre `blocked` e `fail`?</summary>

`blocked` significa que o ambiente não cumpre uma precondição — não há `package.json` no diretório de destino, ou não há `dsh` / `pnpm` no `PATH` — e isso não é aprovação; o código de saída é `3`. `fail` significa que um comando realmente falhou; o código de saída é `2`. Nenhum dos dois está verde.

</details>

<details>
<summary>O `submit` pontua ou certifica meu plugin?</summary>

Não. O `submit` só verifica a coerência antes da publicação: prefere o `entry-validate`, depois o verificador embutido e por fim um subconjunto compatível, e a saída diz `not a certification`. C3 é apenas FLOW, registrado como `not-applicable` quando não há evidência do anfitrião, e nunca conta como falha. Não há pontuação, ranking nem endosso oficial.

</details>

<details>
<summary>Preciso ter o DSH instalado para usar?</summary>

Não para os comandos estáticos: `new`, `check`, `tools`, `submit` e `upgrade` rodam localmente e nunca iniciam um anfitrião. Apenas o `test` chama o `dsh` e o `pnpm` do `PATH` (e o `--boot` realmente inicia o `dsh` uma vez); se faltarem, o resultado é `blocked`. A ferramenta em si exige apenas Node `>=24.9.0`.

</details>

## Limitações conhecidas

- **Apenas despacha, não implementa.** Scaffold, checagens estáticas e lógica da cadeia de ferramentas vivem nas subferramentas, então o comportamento segue as versões delas (hoje fixadas em `dsh-plugin-start@0.2.1`, `dsh-plugin-ready@0.2.2`, `dsh-plugin-tools@0.2.2`).
- **O `test` não é um teste completo de UI/inicialização.** Ele valida apenas instalação, despejo de configuração e remoção; o `--boot` ainda captura uma única URL de inicialização e registra `blocked` quando não há. A saída diz literalmente `not claimed: full UI/boot`.
- **O `submit` não certifica.** Sem checkout de padrões ele usa o verificador embutido ou o subconjunto compatível e chega no máximo a `pass-with-warnings`; C3 sem evidência do anfitrião é `not-applicable`; não há pontuação, ranking nem certificação.
- **O `upgrade` não inclui o codemod.** Ele só sonda e chama o `dsh-codemod`; se o comando faltar, retorna 3 com instruções de instalação.
- **Comandos externos são necessários.** `dsh`, `pnpm` e `dsh-codemod` precisam estar no `PATH`; a sondagem usa `where` no Windows e `which` nas demais plataformas.
- **A versão do Node é um piso rígido.** `>=24.9.0`; versões anteriores não instalam nem executam.

## Desenvolvimento

```sh
npm install
npm test                          # node --test, 10 casos
node bin/dsh-dev.js --help        # executa a partir do código-fonte
npm pack                          # gera o tarball publicado
```

Estrutura:

| Caminho | Função |
|---|---|
| `bin/dsh-dev.js` | Entrada executável: chama `main` e define o código de saída |
| `src/dev.js` | Despacho de comandos, texto de uso, parsing de `test`/`submit` |
| `src/host-test.js` | Implementação isolada do `test` |
| `src/submit.js` | Detecção do verificador e subconjunto compatível do `submit` |
| `src/evidence.js` | Geração e conversão de `dsh-evidence/1` |
| `src/vendor/` | O verificador `entry-validate` embutido |
| `test/` | Casos de `node --test` |
| `scripts/gen-readme-assets.py` | Gera os hero em webp e o SVG de estrutura (Pillow + sonda de fonte CJK) |

As imagens são geradas por programa e podem ser regeneradas:

```sh
python scripts/gen-readme-assets.py   # escreve hero-{zh,en}-{light,dark}.webp e flow-v5-{light,dark}.svg
```

## Família e créditos

Este projeto faz parte da cadeia de ferramentas de plugins DSH da PerryLink (tudo Apache-2.0): `dsh-plugin-start` cuida do scaffold, `dsh-plugin-ready` do preflight, `dsh-plugin-tools` da cadeia de ferramentas, e `dsh-dev` reúne tudo em um único ponto de entrada. Se ele economiza algumas teclas, **deixe uma estrela** — não desbloqueia nada, mas ajuda o próximo autor de plugins a encontrá-lo.

## Licença

[LICENSE](LICENSE) (Apache License 2.0) © 2026 dsh-plugin-dev contributors

<p align="center"><sub>Apache-2.0 · Ferramenta comunitária, sem vínculo com a DeepSeek.</sub></p>

## Compatibilidade

- DeepSeek Harness: `dsh-v0.3.0-rc.1` (verificado em 2026-12-13)
- Requisitos de Node e runtime: ver `package.json#engines`


## Família e agradecimentos

<details>
<summary>Expandir todos os plugins</summary>

| Plugin | Estado |
|---|---|
| **[dsh-aqua-input-check](https://github.com/PerryLink/dsh-aqua-input-check)** |  |
| **[dsh-archive-check](https://github.com/PerryLink/dsh-archive-check)** |  |
| **[dsh-auto-review](https://github.com/PerryLink/dsh-auto-review)** |  |
| **[dsh-autotier](https://github.com/PerryLink/dsh-autotier)** | 🧊 CONGELADO — ver o README do repositório |
| **[dsh-background-agents](https://github.com/PerryLink/dsh-background-agents)** | 🚫 RETIRADO — ver o README do repositório |
| **[dsh-bid-ca-precheck](https://github.com/PerryLink/dsh-bid-ca-precheck)** |  |
| **[dsh-bid-qual-check](https://github.com/PerryLink/dsh-bid-qual-check)** |  |
| **[dsh-budget](https://github.com/PerryLink/dsh-budget)** | 🧊 CONGELADO — ver o README do repositório |
| **[dsh-cert-mcp](https://github.com/PerryLink/dsh-cert-mcp)** | 🧊 CONGELADO — ver o README do repositório |
| **[dsh-check-pack](https://github.com/PerryLink/dsh-check-pack)** |  |
| **[dsh-checkpoint-rewind](https://github.com/PerryLink/dsh-checkpoint-rewind)** |  |
| **[dsh-claude-move](https://github.com/PerryLink/dsh-claude-move)** | 🧊 CONGELADO — ver o README do repositório |
| **[dsh-click](https://github.com/PerryLink/dsh-click)** |  |
| **[dsh-clinic](https://github.com/PerryLink/dsh-clinic)** |  |
| **[dsh-codemod](https://github.com/PerryLink/dsh-codemod)** |  |
| **[dsh-community-bench](https://github.com/PerryLink/dsh-community-bench)** | 🧊 CONGELADO — ver o README do repositório |
| **[dsh-composer-history](https://github.com/PerryLink/dsh-composer-history)** |  |
| **[dsh-contract-stance](https://github.com/PerryLink/dsh-contract-stance)** |  |
| **[dsh-customs-doc-check](https://github.com/PerryLink/dsh-customs-doc-check)** |  |
| **[dsh-data-quality](https://github.com/PerryLink/dsh-data-quality)** | 🧊 CONGELADO — ver o README do repo |
| **[dsh-defend](https://github.com/PerryLink/dsh-defend)** | 🧊 CONGELADO — ver o README do repositório |
| **[dsh-demurrage-ledger](https://github.com/PerryLink/dsh-demurrage-ledger)** |  |
| **[dsh-dida](https://github.com/PerryLink/dsh-dida)** |  |
| **[dsh-doublecheck](https://github.com/PerryLink/dsh-doublecheck)** |  |
| **[dsh-draw](https://github.com/PerryLink/dsh-draw)** | 🧊 CONGELADO — ver o README do repositório |
| **[dsh-drill-script-check](https://github.com/PerryLink/dsh-drill-script-check)** |  |
| **[dsh-eia-guide-check](https://github.com/PerryLink/dsh-eia-guide-check)** |  |
| **[dsh-emergency-plan](https://github.com/PerryLink/dsh-emergency-plan)** |  |
| **[dsh-essay-rubric-check](https://github.com/PerryLink/dsh-essay-rubric-check)** |  |
| **[dsh-evidence-check](https://github.com/PerryLink/dsh-evidence-check)** |  |
| **[dsh-export-ctl-check](https://github.com/PerryLink/dsh-export-ctl-check)** |  |
| **[dsh-fast](https://github.com/PerryLink/dsh-fast)** |  |
| **[dsh-fmea-table-check](https://github.com/PerryLink/dsh-fmea-table-check)** |  |
| **[dsh-forecast-penalty](https://github.com/PerryLink/dsh-forecast-penalty)** |  |
| **[dsh-fund-research](https://github.com/PerryLink/dsh-fund-research)** |  |
| **[dsh-github-bot](https://github.com/PerryLink/dsh-github-bot)** |  |
| **[dsh-gongwen-flow-check](https://github.com/PerryLink/dsh-gongwen-flow-check)** |  |
| **[dsh-gongwen-word-check](https://github.com/PerryLink/dsh-gongwen-word-check)** |  |
| **[dsh-guard-plan-qc](https://github.com/PerryLink/dsh-guard-plan-qc)** |  |
| **[dsh-hazchem-check](https://github.com/PerryLink/dsh-hazchem-check)** |  |
| **[dsh-hazplan-check](https://github.com/PerryLink/dsh-hazplan-check)** |  |
| **[dsh-hidden-risk-map](https://github.com/PerryLink/dsh-hidden-risk-map)** |  |
| **[dsh-hs-classify](https://github.com/PerryLink/dsh-hs-classify)** |  |
| **[dsh-icd-rule-check](https://github.com/PerryLink/dsh-icd-rule-check)** |  |
| **[dsh-industry-research](https://github.com/PerryLink/dsh-industry-research)** |  |
| **[dsh-lawcite-adapter](https://github.com/PerryLink/dsh-lawcite-adapter)** |  |
| **[dsh-laya](https://github.com/PerryLink/dsh-laya)** |  |
| **[dsh-lc-doc-check](https://github.com/PerryLink/dsh-lc-doc-check)** |  |
| **[dsh-learning-gap-check](https://github.com/PerryLink/dsh-learning-gap-check)** |  |
| **[dsh-library](https://github.com/PerryLink/dsh-library)** |  |
| **[dsh-local-ai](https://github.com/PerryLink/dsh-local-ai)** |  |
| **[dsh-lsp-actions](https://github.com/PerryLink/dsh-lsp-actions)** |  |
| **[dsh-mask](https://github.com/PerryLink/dsh-mask)** |  |
| **[dsh-mcp-panel](https://github.com/PerryLink/dsh-mcp-panel)** |  |
| **[dsh-medrec-qc](https://github.com/PerryLink/dsh-medrec-qc)** |  |
| **[dsh-memento](https://github.com/PerryLink/dsh-memento)** | 🧊 CONGELADO — ver o README do repo |
| **[dsh-nsfc-form-check](https://github.com/PerryLink/dsh-nsfc-form-check)** |  |
| **[dsh-nurse-record-check](https://github.com/PerryLink/dsh-nurse-record-check)** |  |
| **[dsh-observe](https://github.com/PerryLink/dsh-observe)** |  |
| **[dsh-origin-rvc-check](https://github.com/PerryLink/dsh-origin-rvc-check)** |  |
| **[dsh-ota-review-check](https://github.com/PerryLink/dsh-ota-review-check)** |  |
| **[dsh-output-styles](https://github.com/PerryLink/dsh-output-styles)** |  |
| **[dsh-paper-doc-adapter](https://github.com/PerryLink/dsh-paper-doc-adapter)** |  |
| **[dsh-param-repair](https://github.com/PerryLink/dsh-param-repair)** |  |
| **[dsh-permission-rules](https://github.com/PerryLink/dsh-permission-rules)** |  |
| **[dsh-permit-report-check](https://github.com/PerryLink/dsh-permit-report-check)** |  |
| **[dsh-phocinae](https://github.com/PerryLink/dsh-phocinae)** |  |
| **[dsh-phone-inbox](https://github.com/PerryLink/dsh-phone-inbox)** |  |
| **[dsh-pipeline-check](https://github.com/PerryLink/dsh-pipeline-check)** |  |
| **[dsh-pleading-draft](https://github.com/PerryLink/dsh-pleading-draft)** |  |
| **[dsh-policy-brief-draft](https://github.com/PerryLink/dsh-policy-brief-draft)** |  |
| **[dsh-power-loss-split](https://github.com/PerryLink/dsh-power-loss-split)** |  |
| **[dsh-power-ticket-check](https://github.com/PerryLink/dsh-power-ticket-check)** |  |
| **[dsh-ppap-check](https://github.com/PerryLink/dsh-ppap-check)** |  |
| **[dsh-primer](https://github.com/PerryLink/dsh-primer)** |  |
| **[dsh-protest-deadline](https://github.com/PerryLink/dsh-protest-deadline)** |  |
| **[dsh-railway-window](https://github.com/PerryLink/dsh-railway-window)** |  |
| **[dsh-reach](https://github.com/PerryLink/dsh-reach)** | 🧊 CONGELADO — ver o README do repositório |
| **[dsh-repair-order-qc](https://github.com/PerryLink/dsh-repair-order-qc)** |  |
| **[dsh-research-report](https://github.com/PerryLink/dsh-research-report)** |  |
| **[dsh-review-reply-check](https://github.com/PerryLink/dsh-review-reply-check)** |  |
| **[dsh-rulefile-check](https://github.com/PerryLink/dsh-rulefile-check)** |  |
| **[dsh-safety-brief-check](https://github.com/PerryLink/dsh-safety-brief-check)** |  |
| **[dsh-scaffold](https://github.com/PerryLink/dsh-scaffold)** |  |
| **[dsh-score](https://github.com/PerryLink/dsh-score)** | 🧊 CONGELADO — ver o README do repo |
| **[dsh-security-pack](https://github.com/PerryLink/dsh-security-pack)** |  |
| **[dsh-session-pin](https://github.com/PerryLink/dsh-session-pin)** | 🚫 RETIRADO — ver o README do repositório |
| **[dsh-session-sync](https://github.com/PerryLink/dsh-session-sync)** |  |
| **[dsh-site-log-check](https://github.com/PerryLink/dsh-site-log-check)** |  |
| **[dsh-soe-decision-check](https://github.com/PerryLink/dsh-soe-decision-check)** |  |
| **[dsh-soilwater-check](https://github.com/PerryLink/dsh-soilwater-check)** |  |
| **[dsh-sop-sync-check](https://github.com/PerryLink/dsh-sop-sync-check)** |  |
| **[dsh-spc-gbt-adapter](https://github.com/PerryLink/dsh-spc-gbt-adapter)** |  |
| **[dsh-talk](https://github.com/PerryLink/dsh-talk)** |  |
| **[dsh-team-rooms](https://github.com/PerryLink/dsh-team-rooms)** | 🚫 RETIRADO — ver o README do repositório |
| **[dsh-tender-extract](https://github.com/PerryLink/dsh-tender-extract)** |  |
| **[dsh-tender-matrix](https://github.com/PerryLink/dsh-tender-matrix)** |  |
| **[dsh-test-drive](https://github.com/PerryLink/dsh-test-drive)** |  |
| **[dsh-warranty-calc](https://github.com/PerryLink/dsh-warranty-calc)** |  |

</details>
