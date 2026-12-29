# dsh-plugin-dev

Un solo comando para todo el ciclo de desarrollo de complementos de DeepSeek Harness: desde el andamiaje, comprobaciones estáticas y diagnóstico de herramientas hasta pruebas de humo aisladas, validaciones previas al envío y actualizaciones.

[![License](https://img.shields.io/badge/license-Apache--2.0-3366CC?style=flat-square&labelColor=2B3245)](LICENSE) [![npm](https://img.shields.io/npm/v/dsh-plugin-dev?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-plugin-dev) [![CI](https://img.shields.io/github/actions/workflow/status/PerryLink/dsh-plugin-dev/test.yml?branch=main&label=CI&style=flat-square&labelColor=2B3245)](https://github.com/PerryLink/dsh-plugin-dev/actions/workflows/test.yml) [![Node](https://img.shields.io/badge/node-%3E%3D24.9.0-339933?style=flat-square&labelColor=2B3245)](#compatibilidad) [![Gitee](https://img.shields.io/badge/Gitee-mirror-C71D23?style=flat-square&labelColor=2B3245&logo=gitee)](https://gitee.com/perrylink/dsh-plugin-dev)

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [Français](README-fr.md) · [Русский](README-ru.md) · **Español** · [Português](README-pt.md) · [Deutsch](README-de.md) · [日本語](README-ja.md) · [हिन्दी](README-hi.md) · [Configuración](docs/configuration.md) · [Familia de complementos](docs/family.md)

<!-- automd:compat -->
**Compatibility**: DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` · Node.js `>=24.9.0 <25 || >=26.13.1` · License `Apache-2.0` · Last verified `dsh-v0.4.0-rc.1` (2026-12-24)
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> Descargas acumuladas en npm: **3,459** (2026-11-02 a 2026-12-21, [API oficial](https://api.npmjs.org/downloads/point/2026-11-02:2026-12-21/dsh-plugin-dev); conteo bruto de npm incl. CI/espejos/bots)
<!-- /automd:npm-downloads -->

![dsh-plugin-dev real tool-result card](docs/assets/dsh-plugin-dev-tool-card-2026-12-13.png)

*Captura real (2026-12-13, `dsh-v0.3.0-rc.1`): la Web UI de DeepSeek Harness renderizando la tarjeta de herramienta `bash` para `node bin/dsh-dev.js check`, mostrando la salida real de comprobación estática R1–R18 sobre un complemento de demostración generado.*

## Descripción general

`dsh-plugin-dev` (binario CLI `dsh-dev`) es un despachador unificado ligero para autores de complementos de DeepSeek Harness. Delega `new`, `check`, `tools` y `upgrade` a herramientas existentes de la familia mientras orquesta localmente pruebas de humo en un `DSH_HOME` aislado (`test`) y validaciones previas al envío en cinco niveles (`submit`). Es una CLI independiente de Node sin archivos de configuración y sin proceso residente en el host.

Herramienta comunitaria, no afiliada a DeepSeek. Repositorio canónico: [PerryLink/dsh-plugin-dev](https://github.com/PerryLink/dsh-plugin-dev) ([espejo Gitee](https://gitee.com/perrylink/dsh-plugin-dev)).

## Inicio rápido

1. Instala globalmente o ejecuta directamente con `npx`:

```sh
npm i -g dsh-plugin-dev
npx dsh-plugin-dev --help
```

2. Genera un nuevo complemento y ejecuta comprobaciones estáticas:

```sh
dsh-dev new my-plugin
dsh-dev check ./my-plugin
```

3. Ejecuta pruebas de humo aisladas y comprobaciones previas al envío:

```sh
dsh-dev test ./my-plugin
dsh-dev submit ./my-plugin
```

## Capacidades principales

- **CLI unificada de seis acciones**: Agrupa `new`, `check`, `tools`, `test`, `submit` y `upgrade` bajo un único comando global.
- **Subherramientas principales integradas**: Incluye `dsh-plugin-start`, `dsh-plugin-ready` y `dsh-plugin-tools` como dependencias npm regulares para que una sola instalación cubra todo el ciclo.
- **Pruebas de humo en `DSH_HOME` aislado**: `dsh-dev test` crea un `DSH_HOME` desechable para ejecutar `add`, `dump-config` y `remove` (más `--boot` opcional) sin tocar tu estado real de DSH.
- **Validación previa al envío por niveles**: `dsh-dev submit` invoca `entry-validate` cuando `DSH_STANDARDS_DIR` apunta a una copia local de `dsh-standards` y recurre a un subconjunto integrado en caso contrario.

## Cómo funciona

![dsh-plugin-dev dispatch tree and exit codes](docs/assets/dsh-plugin-dev-flow-v5-light.svg)

`dsh-dev` enruta los argumentos de CLI en dos ramas: cuatro delegaciones directas (`new`, `check`, `tools`, `upgrade`) a la izquierda y dos flujos orquestados localmente (`test` sobre un `DSH_HOME` desechable y `submit` sobre una escalera de validación de cinco niveles) a la derecha, convergiendo en códigos de salida deterministas (`0`, `1`, `2`, `3`).

## Comandos, herramientas e interfaz

| Comando | Destino | Descripción |
|---|---|---|
| `dsh-dev new` | `dsh-plugin-start` | Genera un nuevo repositorio de complemento DSH |
| `dsh-dev check` | `dsh-plugin-ready` | Ejecuta comprobaciones estáticas de cumplimiento R1–R18 |
| `dsh-dev tools` | `dsh-plugin-tools` | Inspecciona y diagnostica la cadena de herramientas local |
| `dsh-dev test` | Orquestador local | Ejecuta pruebas de humo add / dump-config / remove en un `DSH_HOME` aislado (`--boot` opcional) |
| `dsh-dev submit` | Orquestador local | Ejecuta comprobaciones de validación previas al envío |
| `dsh-dev upgrade` | `dsh-codemod` | Localiza e invoca codemods de actualización de versión |

## Configuración

`dsh-plugin-dev` no usa archivos de configuración ni registra un `cordis.patch.yml`. Las variables de entorno como `DSH_STANDARDS_DIR` y la semántica de los códigos de salida están documentadas en [docs/configuration.md](docs/configuration.md).

## Límites de seguridad, permisos y limitaciones conocidas

- **Solo CLI independiente**: No se monta en un perfil DSH ni permanece residente en el proceso del host.
- **Aislamiento de perfil**: `dsh-dev test` opera estrictamente dentro de un directorio temporal `DSH_HOME` recién creado.
- **Prerrequisitos de herramientas externas**: `upgrade` espera que `dsh-codemod` sea resoluble y `test` requiere que la CLI `dsh` esté instalada localmente.
- **Nombre del binario**: Usa `dsh-dev` intencionadamente para coexistir limpiamente con el binario `dsh-plugin-dev` que distribuye `dsh-primer`.

## Compatibilidad

| Requisito | Rango admitido |
|---|---|
| DeepSeek Harness objetivo | `>=0.4.0-rc.1 <0.5.0-0` |
| Node.js | `>=24.9.0 <25 || >=26.13.1` |
| Forma de ejecución | CLI independiente de Node ESM (`bin/dsh-dev.js`) |

## Extensiones y uso avanzado

- **Compuertas en CI**: Ejecuta `npx dsh-plugin-dev check .` y `npx dsh-plugin-dev submit .` en pipelines de CI y filtra por códigos de salida (`0` éxito, `1` fallo, `2` error de uso, `3` herramienta externa ausente).
- **Copia completa de estándares**: Apunta `DSH_STANDARDS_DIR` a un clon local de `dsh-standards` para ejecutar todas las reglas de `entry-validate` durante `submit`.
- **API programática**: Importa `./src/dev.js` directamente en scripts personalizados de automatización de lanzamientos.

## Preguntas frecuentes

**¿Por qué el paquete se llama `dsh-plugin-dev` mientras el comando es `dsh-dev`?**
`dsh-primer` ya distribuye un binario `dsh-plugin-dev`; exponer `dsh-dev` evita colisiones y mantiene cortas las invocaciones cotidianas.

**¿Necesito añadir `dsh-plugin-dev` a un perfil DSH?**
No. Instálalo globalmente con `npm i -g dsh-plugin-dev` o ejecútalo mediante `npx`.

**¿Modifica `dsh-dev test` mi perfil personal de DSH?**
No. Cada ejecución aísla `add`, `dump-config` y `remove` dentro de un `DSH_HOME` temporal nuevo.

## Ecosistema e interoperabilidad

`dsh-plugin-dev` actúa como el punto de entrada CLI unificado de la cadena de herramientas de complementos PerryLink, conectando [dsh-plugin-tools](https://github.com/PerryLink/dsh-plugin-tools), [dsh-codemod](https://github.com/PerryLink/dsh-codemod), [dsh-primer](https://github.com/PerryLink/dsh-primer) y [dsh-scaffold](https://github.com/PerryLink/dsh-scaffold). Explora el catálogo completo de 99 complementos en [docs/family.md](docs/family.md).

## Desarrollo y licencia

```sh
pnpm install
pnpm test
pnpm run coverage
```

Licenciado bajo [Apache-2.0](LICENSE). Informa de incidencias en [GitHub Issues](https://github.com/PerryLink/dsh-plugin-dev/issues).

<!-- automd:footer -->
Maintained by [PerryLink](https://github.com/PerryLink) · [dsh-plugin-dev](https://github.com/PerryLink/dsh-plugin-dev)
<!-- /automd:footer -->
