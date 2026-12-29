# dsh-plugin-dev

Одна команда для полного цикла разработки плагина DeepSeek Harness — от создания каркаса, статической проверки и диагностики инструментов до изолированного smoke-теста, проверки перед публикацией и обновления.

[![License](https://img.shields.io/badge/license-Apache--2.0-3366CC?style=flat-square&labelColor=2B3245)](LICENSE) [![npm](https://img.shields.io/npm/v/dsh-plugin-dev?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-plugin-dev) [![CI](https://img.shields.io/github/actions/workflow/status/PerryLink/dsh-plugin-dev/test.yml?branch=main&label=CI&style=flat-square&labelColor=2B3245)](https://github.com/PerryLink/dsh-plugin-dev/actions/workflows/test.yml) [![Node](https://img.shields.io/badge/node-%3E%3D24.9.0-339933?style=flat-square&labelColor=2B3245)](#совместимость) [![Gitee](https://img.shields.io/badge/Gitee-mirror-C71D23?style=flat-square&labelColor=2B3245&logo=gitee)](https://gitee.com/perrylink/dsh-plugin-dev)

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [Français](README-fr.md) · **Русский** · [Español](README-es.md) · [Português](README-pt.md) · [Deutsch](README-de.md) · [日本語](README-ja.md) · [हिन्दी](README-hi.md) · [Конфигурация](docs/configuration.md) · [Семейство плагинов](docs/family.md)

<!-- automd:compat -->
**Совместимость**: DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` · Node.js `>=24.9.0 <25 || >=26.13.1` · Лицензия `Apache-2.0` · Последняя проверка `dsh-v0.4.0-rc.1` (2026-12-24)
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> Суммарные загрузки npm: **3,459** (с 2026-11-02 по 2026-12-21, [проверка официального API](https://api.npmjs.org/downloads/point/2026-11-02:2026-12-21/dsh-plugin-dev); официальный подсчёт npm, включая CI/зеркала/ботов)
<!-- /automd:npm-downloads -->

![Реальная карточка результата инструмента dsh-plugin-dev](docs/assets/dsh-plugin-dev-tool-card-2026-12-13.png)

*Реальный скриншот (2026-12-13, `dsh-v0.3.0-rc.1`): карточка `bash` в DeepSeek Harness Web UI с реальным выводом `node bin/dsh-dev.js check`, выполняющим статические проверки R1–R18 для шаблона demo-plugin.*


### Первая команда после установки

> Используй dsh-plugin-dev для быстрой проверки текущей рабочей области и выведи структурированную сводку.

## Описание

`dsh-plugin-dev` (CLI-команда `dsh-dev`) — лёгкий единый диспетчер для авторов плагинов DSH: перенаправляет `new`, `check`, `tools` и `upgrade` в существующие инструменты семейства и оркестрирует изолированный smoke-тест в `DSH_HOME` (`test`) и пятиуровневую проверку перед публикацией (`submit`). Это обычный Node CLI без файлов конфигурации и без постоянного процесса хоста.

> **Уточнение имён**: пакет в npm называется `dsh-plugin-dev`, а команда CLI — `dsh-dev`; при этом плагин базы знаний `dsh-primer` также включает автономный CLI под именем `dsh-plugin-dev` (для запросов `seams` / `compat`). Они дополняют друг друга и не конфликтуют.

Инструмент сообщества, не аффилированный с DeepSeek. Единственный репозиторий: [PerryLink/dsh-plugin-dev](https://github.com/PerryLink/dsh-plugin-dev) ([зеркало Gitee](https://gitee.com/perrylink/dsh-plugin-dev)).

## Быстрый старт

1. Установите глобально или попробуйте через `npx`:

```sh
npm i -g dsh-plugin-dev
npx dsh-plugin-dev --help
```

2. Создайте каркас плагина и запустите статическую проверку:

```sh
dsh-dev new my-plugin
dsh-dev check ./my-plugin
```

3. Запустите изолированный smoke-тест и проверку перед публикацией:

```sh
dsh-dev test ./my-plugin
dsh-dev submit ./my-plugin
```


### Установка из каталога DSH Desktop

Все плагины PerryLink доступны во встроенном каталоге DSH Desktop: **Каталог → Источники → Добавить источник → Вставить** `https://perrylink-dsh-catalog.perrylink.workers.dev/catalog-source.json` **→ Выбрать**. Установка по-прежнему проходит проверку подлинности npm в каталоге и требует вашего подтверждения.

## Основные возможности

- **Единый вход для шести действий**: объединяет `new`, `check`, `tools`, `test`, `submit` и `upgrade` в одной глобальной установке.
- **Базовые инструменты в комплекте**: `dsh-plugin-start`, `dsh-plugin-ready` и `dsh-plugin-tools` устанавливаются как прямые зависимости.
- **Изолированный smoke-тест `DSH_HOME`**: `dsh-dev test` создаёт временный `DSH_HOME` и последовательно выполняет `add`, `dump-config` и `remove` (опционально `--boot`), не затрагивая рабочую конфигурацию.
- **Многоуровневая проверка перед публикацией**: `dsh-dev submit` может использовать `entry-validate` из локального `dsh-standards` через переменную окружения, а при её отсутствии переключается на встроенный набор проверок.

## Принцип работы

![Дерево диспетчеризации и коды выхода dsh-plugin-dev](docs/assets/dsh-plugin-dev-flow-v5-light.svg)

`dsh-dev` разбирает аргументы и разделяет поток на две ветви: слева `new`, `check`, `tools` и `upgrade` делегируются смежным пакетам; справа `test` (шестишаговая цепочка во временном `DSH_HOME`) и `submit` (пятиступенчатая проверка) выполняются непосредственно здесь и сводятся к чёткому `process.exitCode` (`0` / `1` / `2` / `3`).

## Команды, инструменты и интерфейсы

| Команда | Назначение | Описание |
|---|---|---|
| `dsh-dev new` | `dsh-plugin-start` | Генерация каркаса нового плагина DSH |
| `dsh-dev check` | `dsh-plugin-ready` | Статическая проверка соответствия R1–R18 |
| `dsh-dev tools` | `dsh-plugin-tools` | Обзор и диагностика локальной цепочки инструментов |
| `dsh-dev test` | Встроенная оркестрация | Smoke-проверка установки, dump-config и удаления во временном `DSH_HOME` (поддерживает `--boot`) |
| `dsh-dev submit` | Встроенная оркестрация | Пятиступенчатая проверка перед публикацией |
| `dsh-dev upgrade` | `dsh-codemod` | Поиск и запуск инструмента миграции версий |

## Конфигурация

`dsh-plugin-dev` не использует конфигурационных файлов и не подключает `cordis.patch.yml`. Путь к проверяющему можно задать через переменные окружения вроде `DSH_STANDARDS_DIR`; подробности в [docs/configuration.md](docs/configuration.md).

## Границы безопасности, права и известные ограничения

- **Не хост-плагин**: не регистрирует сервисы Cordis и не работает постоянно в процессе DeepSeek Harness — это только локальный CLI.
- **Изоляция настроек**: `dsh-dev test` работает строго во временном каталоге `DSH_HOME` и не меняет ваш основной профиль DSH.
- **Внешние зависимости по требованию**: для `upgrade` нужен доступный `dsh-codemod` (локально или через `npx`); для `test` — установленный бинарник `dsh`.
- **Разделение имён команд**: бинарник намеренно назван `dsh-dev`, чтобы без конфликтов сосуществовать с командой `dsh-plugin-dev` из `dsh-primer`.

## Совместимость

| Параметр | Требование |
|---|---|
| Целевой DeepSeek Harness | `>=0.4.0-rc.1 <0.5.0-0` |
| Node.js | `>=24.9.0 <25 || >=26.13.1` |
| Формат запуска | Автономный Node ESM CLI (`bin/dsh-dev.js`) |

## Расширенное использование

- **Интеграция в CI**: запускайте `npx dsh-plugin-dev check .` и `npx dsh-plugin-dev submit .` в GitHub Actions, опираясь на коды выхода (`0` — успех, `1` — провал проверки, `2` — ошибка аргументов, `3` — отсутствует инструмент).
- **Подключение полного `dsh-standards`**: задайте `DSH_STANDARDS_DIR` на локальный клон `dsh-standards`, чтобы `dsh-dev submit` задействовал полный набор `entry-validate`.
- **Программный вызов**: пакет экспортирует `./src/dev.js` для использования в собственных релизных скриптах.

## FAQ

**Почему пакет называется `dsh-plugin-dev`, а команда — `dsh-dev`?**
Потому что команду `dsh-plugin-dev` уже регистрирует `dsh-primer`; короткое имя `dsh-dev` позволяет пакетам мирно сосуществовать и удобнее при вводе.

**Нужно ли добавлять его в профиль DSH?**
Нет. Это инструмент разработки, запускаемый через `npm i -g` или `npx`.

**Изменяет ли `dsh-dev test` мои обычные настройки DSH?**
Нет. Каждый запуск создаёт и очищает отдельный временный `DSH_HOME`.

## Экосистема и совместимость

`dsh-plugin-dev` — единая точка входа цепочки инструментов PerryLink, объединяющая [dsh-plugin-tools](https://github.com/PerryLink/dsh-plugin-tools), [dsh-codemod](https://github.com/PerryLink/dsh-codemod), [dsh-primer](https://github.com/PerryLink/dsh-primer) и [dsh-scaffold](https://github.com/PerryLink/dsh-scaffold). Полный каталог: [docs/family.md](docs/family.md).

## Разработка и лицензия

```sh
pnpm install
pnpm test
pnpm run coverage
```

Открытая лицензия [Apache-2.0](LICENSE). Сообщения об ошибках направляйте в [GitHub Issues](https://github.com/PerryLink/dsh-plugin-dev/issues).

<!-- automd:footer -->
Поддерживается [PerryLink](https://github.com/PerryLink) · [dsh-plugin-dev](https://github.com/PerryLink/dsh-plugin-dev)
<!-- /automd:footer -->
