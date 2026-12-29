# dsh-plugin-dev

Une seule commande pour tout le cycle de développement d'un plugin DeepSeek Harness — du squelette, des contrôles statiques et du diagnostic de la chaîne d'outils jusqu'aux tests de fumée isolés, contrôles pré-soumission et mises à niveau.

[![License](https://img.shields.io/badge/license-Apache--2.0-3366CC?style=flat-square&labelColor=2B3245)](LICENSE) [![npm](https://img.shields.io/npm/v/dsh-plugin-dev?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-plugin-dev) [![CI](https://img.shields.io/github/actions/workflow/status/PerryLink/dsh-plugin-dev/test.yml?branch=main&label=CI&style=flat-square&labelColor=2B3245)](https://github.com/PerryLink/dsh-plugin-dev/actions/workflows/test.yml) [![Node](https://img.shields.io/badge/node-%3E%3D24.9.0-339933?style=flat-square&labelColor=2B3245)](#compatibilité) [![Gitee](https://img.shields.io/badge/Gitee-mirror-C71D23?style=flat-square&labelColor=2B3245&logo=gitee)](https://gitee.com/perrylink/dsh-plugin-dev)

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · **Français** · [Русский](README-ru.md) · [Español](README-es.md) · [Português](README-pt.md) · [Deutsch](README-de.md) · [日本語](README-ja.md) · [हिन्दी](README-hi.md) · [Configuration](docs/configuration.md) · [Famille de plugins](docs/family.md)

<!-- automd:compat -->
**Compatibilité** : DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` · Node.js `>=24.9.0 <25 || >=26.13.1` · Licence `Apache-2.0` · Dernière vérification `dsh-v0.4.0-rc.1` (2026-12-24)
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> Téléchargements npm cumulés : **3,459** (du 2026-11-02 au 2026-12-21, [vérification API officielle](https://api.npmjs.org/downloads/point/2026-11-02:2026-12-21/dsh-plugin-dev) ; comptage officiel npm incluant CI/miroirs/robots)
<!-- /automd:npm-downloads -->

![Carte réelle de résultat d'outil dsh-plugin-dev](docs/assets/dsh-plugin-dev-tool-card-2026-12-13.png)

*Capture réelle (2026-12-13, `dsh-v0.3.0-rc.1`) : la carte `bash` dans l'interface Web DeepSeek Harness affichant la sortie réelle de `node bin/dsh-dev.js check` exécutant les vérifications statiques R1–R18 sur le squelette demo-plugin.*


### Premier essai après installation

> Utilisez dsh-plugin-dev pour effectuer un contrôle rapide de l'espace de travail courant et produire un résumé structuré.

## Présentation

`dsh-plugin-dev` (commande CLI `dsh-dev`) est le répartiteur léger unifié destiné aux auteurs de plugins DSH : il délègue `new`, `check`, `tools` et `upgrade` aux outils existants de la famille, tout en orchestrant localement les tests de fumée isolés sous `DSH_HOME` (`test`) et les vérifications pré-soumission en cinq niveaux (`submit`). C'est un outil CLI Node classique, sans fichier de configuration ni démon résident.

> **Clarification de nommage** : le paquet npm de ce dépôt est `dsh-plugin-dev` et sa commande CLI est `dsh-dev` ; le plugin base de connaissances `dsh-primer` embarque de son côté une CLI hors ligne nommée `dsh-plugin-dev` (pour les requêtes `seams` / `compat`). Les deux sont complémentaires et sans conflit.

Outil communautaire sans affiliation avec DeepSeek. Dépôt unique : [PerryLink/dsh-plugin-dev](https://github.com/PerryLink/dsh-plugin-dev) ([miroir Gitee](https://gitee.com/perrylink/dsh-plugin-dev)).

## Démarrage rapide

1. Installez globalement ou essayez directement via `npx` :

```sh
npm i -g dsh-plugin-dev
npx dsh-plugin-dev --help
```

2. Générez un squelette de plugin et lancez le contrôle statique :

```sh
dsh-dev new my-plugin
dsh-dev check ./my-plugin
```

3. Lancez le test de fumée isolé et la validation pré-soumission :

```sh
dsh-dev test ./my-plugin
dsh-dev submit ./my-plugin
```


### Installer depuis le marché DSH Desktop

Tous les plugins PerryLink sont consultables dans le marché intégré de DSH Desktop : **Marché → Sources → Ajouter une source → Coller** `https://perrylink-dsh-catalog.perrylink.workers.dev/catalog-source.json` **→ Sélectionner**. L'installation reste soumise à la vérification d'identité npm du marché et à votre confirmation.

## Capacités clés

- **Point d'entrée unique en six actions** : unifie `new`, `check`, `tools`, `test`, `submit` et `upgrade` avec une seule installation globale.
- **Sous-outils clés inclus** : `dsh-plugin-start`, `dsh-plugin-ready` et `dsh-plugin-tools` sont installés directement comme dépendances prêtes à l'emploi.
- **Test de fumée sous `DSH_HOME` isolé** : `dsh-dev test` crée un `DSH_HOME` temporaire et enchaîne `add`, `dump-config` et `remove` (avec `--boot` en option) sans toucher à votre configuration réelle.
- **Validation pré-soumission en couches** : `dsh-dev submit` peut se raccorder à `entry-validate` d'un dépôt local `dsh-standards` via variable d'environnement, ou basculer automatiquement sur le sous-ensemble intégré.

## Fonctionnement

![Arbre de répartition et codes de sortie de dsh-plugin-dev](docs/assets/dsh-plugin-dev-flow-v5-light.svg)

`dsh-dev` analyse les arguments et emprunte deux branches : à gauche, `new`, `check`, `tools` et `upgrade` sont transférés aux outils frères ; à droite, `test` (chaîne en 6 étapes sous `DSH_HOME` temporaire) et `submit` (échelle de validation à 5 niveaux) sont orchestrés directement ici avant de converger vers un `process.exitCode` explicite (`0` / `1` / `2` / `3`).

## Commandes, outils et interfaces

| Commande | Cible | Description |
|---|---|---|
| `dsh-dev new` | `dsh-plugin-start` | Génère un nouveau squelette de plugin DSH |
| `dsh-dev check` | `dsh-plugin-ready` | Exécute les contrôles statiques R1–R18 |
| `dsh-dev tools` | `dsh-plugin-tools` | Inventorie et diagnostique la chaîne d'outils locale |
| `dsh-dev test` | Orchestré ici | Teste installation, dump-config et désinstallation dans un `DSH_HOME` temporaire (`--boot` optionnel) |
| `dsh-dev submit` | Orchestré ici | Exécute l'échelle de vérifications pré-soumission |
| `dsh-dev upgrade` | `dsh-codemod` | Localise et lance l'outil de migration multi-versions |

## Configuration

`dsh-plugin-dev` n'utilise aucun fichier de configuration et ne monte pas `cordis.patch.yml`. Des variables d'environnement comme `DSH_STANDARDS_DIR` permettent de pointer vers un vérificateur local ; voir [docs/configuration.md](docs/configuration.md).

## Limites de sécurité, permissions et restrictions connues

- **Pas un plugin hôte** : n'enregistre aucun service Cordis et ne reste pas résident dans DeepSeek Harness ; s'exécute uniquement comme CLI locale.
- **Isolation de configuration** : `dsh-dev test` opère exclusivement dans un `DSH_HOME` temporaire sans modifier le profil DSH par défaut.
- **Outils externes à la demande** : `upgrade` requiert `dsh-codemod` local ou via `npx` ; `test` requiert l'exécutable `dsh` installé localement.
- **Distinction de commande** : le binaire s'appelle volontairement `dsh-dev` pour coexister sans conflit avec la commande `dsh-plugin-dev` de `dsh-primer`.

## Compatibilité

| Dimension | Exigence |
|---|---|
| DeepSeek Harness cible | `>=0.4.0-rc.1 <0.5.0-0` |
| Node.js | `>=24.9.0 <25 || >=26.13.1` |
| Format d'exécution | CLI Node ESM autonome (`bin/dsh-dev.js`) |

## Aller plus loin

- **Intégration CI** : lancez `npx dsh-plugin-dev check .` et `npx dsh-plugin-dev submit .` dans GitHub Actions et exploitez les codes de sortie (`0` succès, `1` échec de contrôle, `2` erreur d'usage, `3` outil manquant).
- **Couplage au dépôt `dsh-standards`** : définissez `DSH_STANDARDS_DIR` vers votre clone local pour activer l'ensemble complet des règles `entry-validate` dans `dsh-dev submit`.
- **Utilisation programmatique** : le paquet exporte `./src/dev.js` pour réutilisation dans vos propres scripts de publication.

## FAQ

**Pourquoi le paquet s'appelle-t-il `dsh-plugin-dev` et la commande `dsh-dev` ?**
Parce que `dsh-primer` enregistre déjà la commande `dsh-plugin-dev` ; le nom court `dsh-dev` évite tout conflit sur une même machine et reste plus rapide à saisir.

**Faut-il l'ajouter à un profil DSH ?**
Non. C'est une CLI de développement qui se lance via `npm i -g` ou `npx`.

**`dsh-dev test` modifie-t-il ma configuration DSH habituelle ?**
Non. Chaque exécution crée puis nettoie un répertoire `DSH_HOME` temporaire isolé.

## Écosystème et interopérabilité

`dsh-plugin-dev` est le point d'entrée unifié de la chaîne d'outils PerryLink, réunissant [dsh-plugin-tools](https://github.com/PerryLink/dsh-plugin-tools), [dsh-codemod](https://github.com/PerryLink/dsh-codemod), [dsh-primer](https://github.com/PerryLink/dsh-primer) et [dsh-scaffold](https://github.com/PerryLink/dsh-scaffold). Catalogue complet : [docs/family.md](docs/family.md).

## Développement et licence

```sh
pnpm install
pnpm test
pnpm run coverage
```

Distribué sous licence [Apache-2.0](LICENSE). Signalez tout problème sur [GitHub Issues](https://github.com/PerryLink/dsh-plugin-dev/issues).

<!-- automd:footer -->
Maintenu par [PerryLink](https://github.com/PerryLink) · [dsh-plugin-dev](https://github.com/PerryLink/dsh-plugin-dev)
<!-- /automd:footer -->
