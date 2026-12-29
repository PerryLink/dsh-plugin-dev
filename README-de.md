# dsh-plugin-dev

Ein einziger Befehl für den kompletten DeepSeek-Harness-Plugin-Entwicklungszyklus — vom Scaffolding über statische Prüfungen und Toolchain-Diagnose bis hin zu isolierten Smoke-Tests, Vorabprüfungen vor dem Einreichen und Upgrades.

[![License](https://img.shields.io/badge/license-Apache--2.0-3366CC?style=flat-square&labelColor=2B3245)](LICENSE) [![npm](https://img.shields.io/npm/v/dsh-plugin-dev?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-plugin-dev) [![CI](https://img.shields.io/github/actions/workflow/status/PerryLink/dsh-plugin-dev/test.yml?branch=main&label=CI&style=flat-square&labelColor=2B3245)](https://github.com/PerryLink/dsh-plugin-dev/actions/workflows/test.yml) [![Node](https://img.shields.io/badge/node-%3E%3D24.9.0-339933?style=flat-square&labelColor=2B3245)](#kompatibilität) [![Gitee](https://img.shields.io/badge/Gitee-mirror-C71D23?style=flat-square&labelColor=2B3245&logo=gitee)](https://gitee.com/perrylink/dsh-plugin-dev)

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [Français](README-fr.md) · [Русский](README-ru.md) · [Español](README-es.md) · [Português](README-pt.md) · **Deutsch** · [日本語](README-ja.md) · [हिन्दी](README-hi.md) · [Konfiguration](docs/configuration.md) · [Plugin-Familie](docs/family.md)

<!-- automd:compat -->
**Kompatibilität**: DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` · Node.js `>=24.9.0 <25 || >=26.13.1` · Lizenz `Apache-2.0` · Zuletzt geprüft `dsh-v0.4.0-rc.1` (2026-12-24)
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> Kumulierte npm-Downloads: **3,459** (2026-11-02 bis 2026-12-21, [offizielle API-Prüfung](https://api.npmjs.org/downloads/point/2026-11-02:2026-12-21/dsh-plugin-dev); offizielle npm-Zählung inkl. CI/Mirrors/Crawler)
<!-- /automd:npm-downloads -->

![Echte Tool-Ergebniskarte von dsh-plugin-dev](docs/assets/dsh-plugin-dev-tool-card-2026-12-13.png)

*Echter Screenshot (2026-12-13, `dsh-v0.3.0-rc.1`): Die `bash`-Toolkarte in der DeepSeek Harness Web UI zeigt die echte Ausgabe von `node bin/dsh-dev.js check` für die statischen R1–R18-Prüfungen auf dem demo-plugin-Grundgerüst.*


### Erster Test nach der Installation

> Prüfe den aktuellen Arbeitsbereich kurz mit dsh-plugin-dev und gib eine strukturierte Zusammenfassung aus.

## Überblick

`dsh-plugin-dev` (CLI-Befehl `dsh-dev`) ist der schlanke zentrale Dispatcher für DSH-Plugin-Autoren: Er leitet `new`, `check`, `tools` und `upgrade` an die bestehenden Werkzeuge der Familie weiter und orchestriert lokal isolierte `DSH_HOME`-Smoke-Tests (`test`) sowie eine fünfstufige Vorabprüfung (`submit`). Es handelt sich um eine reguläre Node-CLI ohne Konfigurationsdatei und ohne dauerhaften Host-Prozess.

> **Namensklärung**: Das npm-Paket dieses Repositories heißt `dsh-plugin-dev` und sein CLI-Befehl `dsh-dev`; das Wissensbasis-Plugin `dsh-primer` enthält zusätzlich eine eigene Offline-CLI namens `dsh-plugin-dev` (für `seams`-/ `compat`-Abfragen). Beide ergänzen sich ohne Konflikt.

Community-Tool ohne Zugehörigkeit zu DeepSeek. Einziges Repository: [PerryLink/dsh-plugin-dev](https://github.com/PerryLink/dsh-plugin-dev) ([Gitee-Spiegel](https://gitee.com/perrylink/dsh-plugin-dev)).

## Schnellstart

1. Global installieren oder direkt per `npx` testen:

```sh
npm i -g dsh-plugin-dev
npx dsh-plugin-dev --help
```

2. Neues Plugin-Grundgerüst erstellen und statisch prüfen:

```sh
dsh-dev new my-plugin
dsh-dev check ./my-plugin
```

3. Isolierten Smoke-Test und Vorabprüfung ausführen:

```sh
dsh-dev test ./my-plugin
dsh-dev submit ./my-plugin
```


### Installation über den DSH-Desktop-Marktplatz

Alle PerryLink-Plugins lassen sich im integrierten Marktplatz von DSH Desktop durchsuchen: **Marktplatz → Quellen → Quelle hinzufügen → Einfügen** `https://perrylink-dsh-catalog.perrylink.workers.dev/catalog-source.json` **→ Auswählen**. Die Installation durchläuft weiterhin die npm-Identitätsprüfung des Marktplatzes und erfordert Ihre Bestätigung.

## Kernfunktionen

- **Sechs Aktionen unter einem Dach**: bündelt `new`, `check`, `tools`, `test`, `submit` und `upgrade` in einer einzigen globalen Installation.
- **Zentrale Untertools mitgeliefert**: `dsh-plugin-start`, `dsh-plugin-ready` und `dsh-plugin-tools` werden als direkte Abhängigkeiten direkt mitinstalliert.
- **Isolierter `DSH_HOME`-Smoke-Test**: `dsh-dev test` legt ein temporäres `DSH_HOME` an und führt nacheinander `add`, `dump-config` und `remove` (optional `--boot`) aus, ohne lokale Profile anzutasten.
- **Abgestufte Vorabprüfung**: `dsh-dev submit` bindet über Umgebungsvariablen optional `entry-validate` aus einem lokalen `dsh-standards` ein und fällt sonst auf die integrierte Teilmenge zurück.

## Funktionsweise

![Dispatch-Baum und Exit-Codes von dsh-plugin-dev](docs/assets/dsh-plugin-dev-flow-v5-light.svg)

`dsh-dev` wertet die CLI-Argumente aus und verzweigt in zwei Pfade: links werden `new`, `check`, `tools` und `upgrade` direkt an die Schwestertools übergeben; rechts orchestriert dieses Repo `test` (sechsstufige Kette im temporären `DSH_HOME`) und `submit` (fünfstufige Prüfleiter) mit klarem `process.exitCode` (`0` / `1` / `2` / `3`).

## Befehle, Werkzeuge & Schnittstellen

| Befehl | Ziel | Beschreibung |
|---|---|---|
| `dsh-dev new` | `dsh-plugin-start` | Erzeugt ein neues DSH-Plugin-Grundgerüst |
| `dsh-dev check` | `dsh-plugin-ready` | Führt die statischen R1–R18-Prüfungen aus |
| `dsh-dev tools` | `dsh-plugin-tools` | Listet und diagnostiziert die lokale Toolchain |
| `dsh-dev test` | Lokal orchestriert | Führt Install-, Dump-Config- und Uninstall-Smoke-Tests im temporären `DSH_HOME` aus (`--boot` optional) |
| `dsh-dev submit` | Lokal orchestriert | Führt die fünfstufige Vorabprüfung aus |
| `dsh-dev upgrade` | `dsh-codemod` | Sucht und startet das Upgrade-Tool |

## Konfiguration

`dsh-plugin-dev` benötigt keine Konfigurationsdatei und bindet kein `cordis.patch.yml` ein. Über Umgebungsvariablen wie `DSH_STANDARDS_DIR` lässt sich der Pfad zum Prüfer steuern; Details siehe [docs/configuration.md](docs/configuration.md).

## Sicherheitsgrenzen, Berechtigungen & bekannte Einschränkungen

- **Kein Host-Plugin**: registriert keine Cordis-Dienste und läuft nicht dauerhaft im DeepSeek-Harness-Prozess, sondern rein als lokale Entwickler-CLI.
- **Konfigurationsisolation**: `dsh-dev test` arbeitet ausschließlich in einem temporären `DSH_HOME` und verändert niemals Ihr Standard-DSH-Profil.
- **Externe Werkzeuge bei Bedarf**: `upgrade` erfordert `dsh-codemod` lokal oder über `npx`; `test` erfordert ein lokal installiertes `dsh`-Binary.
- **Klare Befehlsabgrenzung**: die ausführbare Datei heißt bewusst `dsh-dev`, damit sie konfliktfrei neben `dsh-plugin-dev` aus `dsh-primer` läuft.

## Kompatibilität

| Dimension | Anforderung |
|---|---|
| Ziel-DeepSeek Harness | `>=0.4.0-rc.1 <0.5.0-0` |
| Node.js | `>=24.9.0 <25 || >=26.13.1` |
| Laufzeitform | Eigenständige Node-ESM-CLI (`bin/dsh-dev.js`) |

## Erweiterung & Vertiefung

- **CI-Integration**: führen Sie in GitHub Actions `npx dsh-plugin-dev check .` und `npx dsh-plugin-dev submit .` aus und nutzen Sie die Exit-Codes (`0` bestanden, `1` Prüfung fehlgeschlagen, `2` Aufruffehler, `3` fehlendes Tool).
- **Vollständiges Standard-Repo anbinden**: mit `DSH_STANDARDS_DIR` auf einen lokalen `dsh-standards`-Checkout aktiviert `dsh-dev submit` das komplette `entry-validate`-Regelwerk.
- **Programmatische Nutzung**: das Paket exportiert `./src/dev.js` zur Wiederverwendung in eigenen Release-Skripten.

## FAQ

**Warum heißt das Paket `dsh-plugin-dev`, der Befehl aber `dsh-dev`?**
Weil `dsh-primer` bereits den Befehl `dsh-plugin-dev` registriert; der Kurzname `dsh-dev` verhindert Konflikte auf demselben Rechner und tippt sich schneller.

**Muss es in ein DSH-Profil eingetragen werden?**
Nein. Es ist eine reine Entwicklungs-CLI für `npm i -g` oder `npx`.

**Verändert `dsh-dev test` meine reguläre DSH-Konfiguration?**
Nein. Jeder Lauf erzeugt und bereinigt ein eigenes temporäres `DSH_HOME`.

## Ökosystem & Interoperabilität

`dsh-plugin-dev` ist der zentrale Einstiegspunkt der PerryLink-Toolchain und verbindet [dsh-plugin-tools](https://github.com/PerryLink/dsh-plugin-tools), [dsh-codemod](https://github.com/PerryLink/dsh-codemod), [dsh-primer](https://github.com/PerryLink/dsh-primer) und [dsh-scaffold](https://github.com/PerryLink/dsh-scaffold). Vollständiger Katalog: [docs/family.md](docs/family.md).

## Entwicklung & Lizenz

```sh
pnpm install
pnpm test
pnpm run coverage
```

Open Source unter der [Apache-2.0](LICENSE)-Lizenz. Probleme bitte über [GitHub Issues](https://github.com/PerryLink/dsh-plugin-dev/issues) melden.

<!-- automd:footer -->
Gepflegt von [PerryLink](https://github.com/PerryLink) · [dsh-plugin-dev](https://github.com/PerryLink/dsh-plugin-dev)
<!-- /automd:footer -->
