<div align="center">

<img src="https://raw.githubusercontent.com/PerryLink/dsh-plugin-dev/main/docs/assets/dsh-plugin-dev-tool-card-2026-12-13.png" width="100%" alt="dsh-plugin-dev tarjeta real de resultado de herramienta (interfaz Web de DeepSeek Harness): la llamada bash expandida mostrando la salida real de node bin/dsh-dev.js check — las líneas de comprobación estática R1–R18 (16 pass / 1 warn / 0 fail) y el resumen de preflight">

<sub>Captura real (2026-12-13, DSH <code>dsh-v0.3.0-rc.1</code>): la interfaz Web de DeepSeek Harness mostrando la tarjeta de resultado de la herramienta <code>bash</code> — el comando <code>node bin/dsh-dev.js check /tmp/cli-card-demo</code> se ejecutó de verdad en este repositorio y la tarjeta muestra su salida real (las líneas de comprobación estática R1–R18 (16 pass / 1 warn / 0 fail) y el resumen de preflight); el objetivo comprobado es un esqueleto demo-plugin creado por <code>dsh-dev new</code>. La sesión se construyó como un fixture v4 validado por el host a partir de esa salida real, se renderizó bajo un <code>DSH_HOME</code> aislado y se capturó con Playwright; el comando, los selectores, las aserciones y el sha256 están en <code>capture.json</code>, en la raíz del repositorio. La imagen hero generada sigue siendo un recurso ilustrativo conservado en <code>docs/assets/</code> para enlaces antiguos.</sub>

# dsh-plugin-dev

**Un solo comando cubre todo el ciclo del plugin DSH: andamiaje, preflight, prueba de humo y revisión previa a la publicación.**

Un despachador delgado para autores de plugins de DeepSeek Harness: seis acciones apuntan a herramientas que la familia ya publica, e instalarlo añade exactamente un ejecutable, `dsh-dev` — sin archivo de configuración, sin demonio, y sale al terminar.

Última verificación: DeepSeek Harness `dsh-v0.3.0-rc.1` (2026-12-12).

[Instalación](#instalación-en-tres-pasos) · [Configuración](#configuración) · [FAQ](#faq) · [简体中文](README.md) · [English](README-en.md) · [Español](README-es.md) · [Português](README-pt.md) · [हिन्दी](README-hi.md)

[![License](https://img.shields.io/badge/license-Apache--2.0-3366CC?style=flat-square&labelColor=2B3245)](LICENSE)
[![npm](https://img.shields.io/npm/v/dsh-plugin-dev?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-plugin-dev)
[![CI](https://img.shields.io/github/actions/workflow/status/PerryLink/dsh-plugin-dev/test.yml?branch=main&label=CI&style=flat-square&labelColor=2B3245)](https://github.com/PerryLink/dsh-plugin-dev/actions/workflows/test.yml)
[![Node](https://img.shields.io/badge/node-%3E%3D24.9.0-339933?style=flat-square&labelColor=2B3245)](#instalación-en-tres-pasos)

[![Stars](https://img.shields.io/github/stars/PerryLink/dsh-plugin-dev?style=flat-square&labelColor=2B3245)](https://github.com/PerryLink/dsh-plugin-dev/stargazers)
[![npm downloads](https://img.shields.io/npm/dm/dsh-plugin-dev?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-plugin-dev)
[![Gitee](https://img.shields.io/badge/Gitee-mirror-C71D23?style=flat-square&labelColor=2B3245&logo=gitee)](https://gitee.com/perrylink/dsh-plugin-dev)

```sh
npm i -g dsh-plugin-dev    # instala el comando dsh-dev
npx dsh-plugin-dev --help  # o pruébalo sin instalar
```

</div>

<sub>Herramienta comunitaria, sin afiliación con DeepSeek. Repositorio canónico: <https://github.com/PerryLink/dsh-plugin-dev> (Gitee es un espejo).</sub>

## Qué es

`dsh-dev` es el punto de entrada único del ciclo de desarrollo de plugins DSH: andamiaje, preflight, cadena de herramientas, prueba de humo aislada, revisión previa a la publicación y actualización comparten un solo comando. Apenas implementa nada por sí mismo: `new` delega en `dsh-plugin-start`, `check` en `dsh-plugin-ready`, `tools` en `dsh-plugin-tools`, y `upgrade` solo localiza y llama a `dsh-codemod`; lo que este repositorio orquesta de verdad es `test` y `submit`. Las tres subherramientas llegan como dependencias npm normales, así que una instalación global te da las seis acciones.

El paquete se llama `dsh-plugin-dev` y el comando se llama `dsh-dev` a propósito: `dsh-primer` ya ocupa un ejecutable `dsh-plugin-dev`, y un nombre más corto permite que ambos convivan. Y como no es un plugin DSH — no monta ningún profile, no necesita `cordis.patch.yml` y no vive dentro del proceso anfitrión — es simplemente una CLI de Node que termina al acabar.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/PerryLink/dsh-plugin-dev/main/docs/assets/dsh-plugin-dev-flow-v5-dark.svg">
  <img src="https://raw.githubusercontent.com/PerryLink/dsh-plugin-dev/main/docs/assets/dsh-plugin-dev-flow-v5-light.svg" width="100%" alt="Árbol de despacho de dsh-plugin-dev: la raíz argv se abre en dos subárboles de distinta profundidad — cuatro delegaciones a la izquierda (new / check / tools / upgrade) y los dos comandos que este repositorio orquesta a la derecha (la cadena de seis pasos de test en un DSH_HOME temporal y la escalera de cinco niveles de submit); ambos devuelven un process.exitCode 0 / 1 / 2 / 3">
</picture>

![dsh-plugin-dev: mockup ilustrativo (salida real renderizada) de terminal](https://raw.githubusercontent.com/PerryLink/dsh-plugin-dev/main/docs/assets/dsh-plugin-dev-demo.gif)

*Repetición animada de una mockup ilustrativo (salida real renderizada) de este repositorio (2026-11-21).*

## Instalación en tres pasos

1. **Instala** (Node `>=24.9.0`):

   ```sh
   npm i -g dsh-plugin-dev      # instalación global; luego usa dsh-dev
   npx dsh-plugin-dev --version # o ejecútalo sin instalar
   ```

   No hay paso de compilación ni profile que elegir: no registra ninguna extensión del anfitrión.

2. **Crea el andamiaje y pasa el preflight**:

   ```sh
   dsh-dev new my-plugin --dir ./my-plugin
   cd my-plugin
   dsh-dev check . --strict
   ```

   `new` es un alias de `dsh-plugin-start`; `--client` también genera la mitad de navegador. `check` es un alias de `dsh-plugin-ready`; `--strict` trata los avisos como fallos.

3. **Prueba de humo en aislamiento**:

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

   `test` apunta `DSH_HOME` a un directorio temporal nuevo, ejecuta allí instalación, volcado de configuración y desinstalación, y luego borra todo el directorio; `--boot` solo captura una URL de arranque, y no obtenerla significa `blocked`, no un plugin roto.

   *Observed from `src/dev.js:41-59`; `src/host-test.js:28-118`*

**Desinstalación**: `npm uninstall -g dsh-plugin-dev`.

## Capacidades principales

Seis acciones, un solo punto de entrada. `dsh-dev` solo normaliza argumentos y los entrega; la comprobación real vive en las subherramientas. `--help` y `--version` vienen integrados, y un comando desconocido imprime el uso y devuelve 1.

- **`new` — inicia un plugin.** Delega en `dsh-plugin-start`: `--dir` elige el directorio de destino y `--client` genera también la mitad de navegador.
- **`check` — preflight antes de enviar.** Delega en `dsh-plugin-ready`: `--json` da salida legible por máquina y `--strict` convierte los avisos en fallos.
- **`tools` — gestión de la cadena de herramientas.** Delega en `dsh-plugin-tools`, con los subcomandos `list`, `doctor`, `install` y `update`; imprime el comando exacto `npm install -g` en lugar de instalar nada.
- **`test` — prueba de humo aislada.** Ejecuta instalación, volcado de configuración y desinstalación dentro de un `DSH_HOME` temporal; `--boot` además arranca una sonda `--port 0` y captura la URL. Código de salida `0` aprueba, `2` falla, `3` está bloqueado.
- **`submit` — revisión previa a la publicación.** Prefiere un checkout `entry-validate` de `dsh-plugin-spec` (el nombre heredado `dsh-standards` también vale), si no usa el mismo comprobador empaquetado en este paquete y, como último recurso, un subconjunto compatible. C3 es solo FLOW: sin evidencia del anfitrión es `not-applicable`, y no se produce puntuación, ranking ni certificación.
- **`upgrade` — traspaso al codemod.** Sondea `dsh-codemod`: si existe le pasa el control, y si falta imprime la instalación y devuelve 3.

```text
dsh-dev new     ──▶ dsh-plugin-start
dsh-dev check   ──▶ dsh-plugin-ready
dsh-dev tools   ──▶ dsh-plugin-tools
dsh-dev test    ──▶ temp DSH_HOME · add → dump-config → remove
dsh-dev submit  ──▶ entry-validate · compat subset
dsh-dev upgrade ──▶ dsh-codemod
```

### Resumen de comandos

| Comando | Alias | Opciones clave | Delega en |
|---|---|---|---|
| `dsh-dev new` | `start` | `--dir` `--client` | `dsh-plugin-start` |
| `dsh-dev check` | `ready` | `--json` `--strict` | `dsh-plugin-ready` |
| `dsh-dev tools` | — | `list` `doctor` `install` `update` | `dsh-plugin-tools` |
| `dsh-dev test` | — | `--json` `--boot` | este repo: `DSH_HOME` temporal |
| `dsh-dev submit` | — | `--standards` `--meta` `--host-evidence` `--host-version` `--json` | `entry-validate` o el comprobador empaquetado |
| `dsh-dev upgrade` | — | — | `dsh-codemod` |

## Configuración

`dsh-dev` no tiene archivo de configuración ni estado global que escribir: todos los interruptores son opciones de línea de comandos y la mayoría se pasan tal cual a la herramienta de destino. La única variable de entorno que lee es `DSH_STANDARDS_DIR`: `submit` la consulta primero al detectar un checkout del comprobador.

Opciones más usadas:

| Opción | Comandos | Significado |
|---|---|---|
| `--help` / `-h` | todos | Imprime el uso completo; sin argumentos equivale a esto |
| `--version` / `-v` | todos | Imprime la versión |
| `--dir <dir>` | `new` | Directorio de destino; por defecto, el nombre del plugin |
| `--json` | `check` `test` `submit` | Salida JSON legible por máquina |
| `--strict` | `check` | Trata los avisos como fallos (se pasa tal cual) |
| `--boot` | `test` | Además sondea una URL de arranque del anfitrión |
| `--meta <file>` | `submit` | Metadatos del repo: `repo`, `topics`, `archived` |

<details>
<summary>Tabla completa de opciones (11)</summary>

| Opción | Comandos | Por defecto | Significado |
|---|---|---|---|
| `--help` / `-h` | todos | — | Imprime el uso y sale con 0 |
| `--version` / `-v` | todos | — | Imprime la versión y sale con 0 |
| `--dir <dir>` | `new` | nombre del plugin | Directorio de destino |
| `--client` | `new` | no | Genera también la mitad de navegador (se pasa tal cual) |
| `--json` | `check` `test` `submit` | no | Salida JSON legible por máquina |
| `--strict` | `check` | no | Avisos como fallos (se pasa tal cual) |
| `--boot` | `test` | no | Además ejecuta `dsh --profile test --no-open --port 0` y captura la URL |
| `--standards <checkout>` | `submit` | autodetección | Checkout explícito de `dsh-plugin-spec` o `dsh-standards` |
| `--meta <file>` | `submit` | ninguno | Metadatos del repo (`repo` / `topics` / `archived`) |
| `--host-evidence <file>` | `submit` | ninguno | Evidencia del anfitrión; `dsh-evidence/1` se convierte solo |
| `--host-version <ver>` | `submit` | ninguno | Versión del anfitrión que se pasa a C4 |

</details>

### Códigos de salida

| Código | Significado | Dónde |
|---|---|---|
| `0` | Aprobado o finalización normal | todos los comandos |
| `1` | Comando desconocido o argumentos inválidos | `dsh-dev`, traspaso fallido de `upgrade` |
| `2` | La comprobación falló | `test`, `submit` |
| `3` | Bloqueado o incompleto | `test` (entorno incompleto), `submit` (incomplete), `upgrade` (sin `dsh-codemod`) |

## FAQ

<details>
<summary>¿Cómo se relaciona con las tres subherramientas?</summary>

Es un despachador delgado sobre los paquetes de implementación. `dsh-plugin-start`, `dsh-plugin-ready` y `dsh-plugin-tools` son dependencias npm normales de `dsh-plugin-dev` y se instalan con él de una vez: nunca hace falta instalarlas por separado. `dsh-dev` solo pasa argumentos a sus puntos de entrada. Llamar a las subherramientas directamente también funciona; solo hay que recordar tres comandos en lugar de uno.

</details>

<details>
<summary>¿`test` toca mi ~/.dsh real?</summary>

No. `test` crea un directorio temporal con `mkdtemp` y apunta `DSH_HOME` allí, de modo que la instalación, el volcado de configuración y la desinstalación ocurren dentro. Si la ruta resuelta coincidiera con el `~/.dsh` real, se niega a ejecutarse. La limpieza está en un bloque `finally`, así que el directorio temporal siempre se borra.

</details>

<details>
<summary>¿Cuál es la diferencia entre `blocked` y `fail`?</summary>

`blocked` significa que el entorno no cumple una precondición —no hay `package.json` en el directorio de destino, o no hay `dsh` / `pnpm` en `PATH`— y no es un aprobado; el código de salida es `3`. `fail` significa que un comando falló de verdad; el código de salida es `2`. Ninguno de los dos está en verde.

</details>

<details>
<summary>¿`submit` puntúa o certifica mi plugin?</summary>

No. `submit` solo comprueba la coherencia previa a la publicación: prefiere `entry-validate`, luego el comprobador empaquetado y luego un subconjunto compatible, y su salida dice `not a certification`. C3 es solo FLOW, se registra como `not-applicable` cuando no hay evidencia del anfitrión y nunca cuenta como fallo. No hay puntuación, ranking ni respaldo oficial.

</details>

<details>
<summary>¿Necesito DSH instalado para usarlo?</summary>

No para los comandos estáticos: `new`, `check`, `tools`, `submit` y `upgrade` se ejecutan en local y nunca arrancan un anfitrión. Solo `test` llama al `dsh` y al `pnpm` del `PATH` (y `--boot` lanza `dsh` una vez de verdad); si faltan, el resultado es `blocked`. La herramienta en sí solo exige Node `>=24.9.0`.

</details>

## Limitaciones conocidas

- **Solo despacha, no implementa.** El andamiaje, las comprobaciones estáticas y la lógica de la cadena de herramientas viven en las subherramientas, así que el comportamiento sigue sus versiones (ahora fijadas a `dsh-plugin-start@0.2.1`, `dsh-plugin-ready@0.2.2`, `dsh-plugin-tools@0.2.2`).
- **`test` no es una prueba completa de UI/arranque.** Solo valida instalación, volcado de configuración y desinstalación; `--boot` sigue capturando una única URL de arranque y registra `blocked` cuando no la hay. La salida dice literalmente `not claimed: full UI/boot`.
- **`submit` no certifica.** Sin checkout de estándares usa el comprobador empaquetado o el subconjunto compatible y llega como máximo a `pass-with-warnings`; C3 sin evidencia del anfitrión es `not-applicable`; no se produce puntuación, ranking ni certificación.
- **`upgrade` no incluye el codemod.** Solo sondea y llama a `dsh-codemod`; si el comando falta, devuelve 3 con instrucciones de instalación.
- **Se necesitan comandos externos.** `dsh`, `pnpm` y `dsh-codemod` deben estar en `PATH`; el sondeo usa `where` en Windows y `which` en el resto.
- **La versión de Node es un mínimo estricto.** `>=24.9.0`; con versiones anteriores no se instala ni se ejecuta.

## Desarrollo

```sh
npm install
npm test                          # node --test, 10 casos
node bin/dsh-dev.js --help        # ejecuta desde el código fuente
npm pack                          # genera el tarball publicado
```

Estructura:

| Ruta | Función |
|---|---|
| `bin/dsh-dev.js` | Entrada ejecutable: llama a `main` y fija el código de salida |
| `src/dev.js` | Despacho de comandos, texto de uso, análisis de `test`/`submit` |
| `src/host-test.js` | Implementación aislada de `test` |
| `src/submit.js` | Detección del comprobador y subconjunto compatible de `submit` |
| `src/evidence.js` | Generación y conversión de `dsh-evidence/1` |
| `src/vendor/` | El comprobador `entry-validate` empaquetado |
| `test/` | Casos de `node --test` |
| `scripts/gen-readme-assets.py` | Genera los hero en webp y el SVG de estructura (Pillow + sonda de fuente CJK) |

Las imágenes se generan por programa y se pueden regenerar:

```sh
python scripts/gen-readme-assets.py   # escribe hero-{zh,en}-{light,dark}.webp y flow-v5-{light,dark}.svg
```

## Familia y créditos

Este proyecto forma parte de la cadena de herramientas de plugins DSH de PerryLink (todo Apache-2.0): `dsh-plugin-start` se ocupa del andamiaje, `dsh-plugin-ready` del preflight, `dsh-plugin-tools` de la cadena de herramientas y `dsh-dev` los reúne en un solo punto de entrada. Si te ahorra unas cuantas pulsaciones, **dale una estrella**: no desbloquea nada, pero ayuda a que el siguiente autor de plugins lo encuentre.

## Licencia

[LICENSE](LICENSE) (Apache License 2.0) © 2026 dsh-plugin-dev contributors

<p align="center"><sub>Apache-2.0 · Herramienta comunitaria, sin afiliación con DeepSeek.</sub></p>

## Compatibilidad

- DeepSeek Harness: `dsh-v0.3.0-rc.1` (verificado el 2026-12-13)
- Requisitos de Node y runtime: ver `package.json#engines`


## Familia y agradecimientos

<details>
<summary>Desplegar todos los plugins</summary>

| Plugin | Estado |
|---|---|
| **[dsh-aqua-input-check](https://github.com/PerryLink/dsh-aqua-input-check)** |  |
| **[dsh-archive-check](https://github.com/PerryLink/dsh-archive-check)** |  |
| **[dsh-auto-review](https://github.com/PerryLink/dsh-auto-review)** |  |
| **[dsh-autotier](https://github.com/PerryLink/dsh-autotier)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-background-agents](https://github.com/PerryLink/dsh-background-agents)** | 🚫 RETIRADO — ver el README del repositorio |
| **[dsh-bid-ca-precheck](https://github.com/PerryLink/dsh-bid-ca-precheck)** |  |
| **[dsh-bid-qual-check](https://github.com/PerryLink/dsh-bid-qual-check)** |  |
| **[dsh-budget](https://github.com/PerryLink/dsh-budget)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-cert-mcp](https://github.com/PerryLink/dsh-cert-mcp)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-check-pack](https://github.com/PerryLink/dsh-check-pack)** |  |
| **[dsh-checkpoint-rewind](https://github.com/PerryLink/dsh-checkpoint-rewind)** |  |
| **[dsh-claude-move](https://github.com/PerryLink/dsh-claude-move)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-click](https://github.com/PerryLink/dsh-click)** |  |
| **[dsh-clinic](https://github.com/PerryLink/dsh-clinic)** |  |
| **[dsh-codemod](https://github.com/PerryLink/dsh-codemod)** |  |
| **[dsh-community-bench](https://github.com/PerryLink/dsh-community-bench)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-composer-history](https://github.com/PerryLink/dsh-composer-history)** |  |
| **[dsh-contract-stance](https://github.com/PerryLink/dsh-contract-stance)** |  |
| **[dsh-customs-doc-check](https://github.com/PerryLink/dsh-customs-doc-check)** |  |
| **[dsh-data-quality](https://github.com/PerryLink/dsh-data-quality)** | 🧊 CONGELADO — ver el README del repo |
| **[dsh-defend](https://github.com/PerryLink/dsh-defend)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-demurrage-ledger](https://github.com/PerryLink/dsh-demurrage-ledger)** |  |
| **[dsh-dida](https://github.com/PerryLink/dsh-dida)** |  |
| **[dsh-doublecheck](https://github.com/PerryLink/dsh-doublecheck)** |  |
| **[dsh-draw](https://github.com/PerryLink/dsh-draw)** | 🧊 CONGELADO — ver el README del repositorio |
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
| **[dsh-memento](https://github.com/PerryLink/dsh-memento)** | 🧊 CONGELADO — ver el README del repo |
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
| **[dsh-reach](https://github.com/PerryLink/dsh-reach)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-repair-order-qc](https://github.com/PerryLink/dsh-repair-order-qc)** |  |
| **[dsh-research-report](https://github.com/PerryLink/dsh-research-report)** |  |
| **[dsh-review-reply-check](https://github.com/PerryLink/dsh-review-reply-check)** |  |
| **[dsh-rulefile-check](https://github.com/PerryLink/dsh-rulefile-check)** |  |
| **[dsh-safety-brief-check](https://github.com/PerryLink/dsh-safety-brief-check)** |  |
| **[dsh-scaffold](https://github.com/PerryLink/dsh-scaffold)** |  |
| **[dsh-score](https://github.com/PerryLink/dsh-score)** | 🧊 CONGELADO — ver el README del repo |
| **[dsh-security-pack](https://github.com/PerryLink/dsh-security-pack)** |  |
| **[dsh-session-pin](https://github.com/PerryLink/dsh-session-pin)** | 🚫 RETIRADO — ver el README del repositorio |
| **[dsh-session-sync](https://github.com/PerryLink/dsh-session-sync)** |  |
| **[dsh-site-log-check](https://github.com/PerryLink/dsh-site-log-check)** |  |
| **[dsh-soe-decision-check](https://github.com/PerryLink/dsh-soe-decision-check)** |  |
| **[dsh-soilwater-check](https://github.com/PerryLink/dsh-soilwater-check)** |  |
| **[dsh-sop-sync-check](https://github.com/PerryLink/dsh-sop-sync-check)** |  |
| **[dsh-spc-gbt-adapter](https://github.com/PerryLink/dsh-spc-gbt-adapter)** |  |
| **[dsh-talk](https://github.com/PerryLink/dsh-talk)** |  |
| **[dsh-team-rooms](https://github.com/PerryLink/dsh-team-rooms)** | 🚫 RETIRADO — ver el README del repositorio |
| **[dsh-tender-extract](https://github.com/PerryLink/dsh-tender-extract)** |  |
| **[dsh-tender-matrix](https://github.com/PerryLink/dsh-tender-matrix)** |  |
| **[dsh-test-drive](https://github.com/PerryLink/dsh-test-drive)** |  |
| **[dsh-warranty-calc](https://github.com/PerryLink/dsh-warranty-calc)** |  |

</details>
