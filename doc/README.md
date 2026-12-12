# Documentation — INNOVA BRIDGE

Bienvenue dans le dossier de documentation du projet **INNOVA BRIDGE**.

Ce dossier regroupe les documents nécessaires pour comprendre, présenter et faire évoluer la plateforme.

## Contenu

| Document | Description | Public |
|---|---|---|
| [`diagramme-cas-utilisation.md`](./diagramme-cas-utilisation.md) | Diagramme des cas d'utilisation (qui fait quoi) | Technique / fonctionnel |
| [`diagramme-classes.md`](./diagramme-classes.md) | Diagramme de classes (modèle de données) | Technique |
| [`diagramme-sequences.md`](./diagramme-sequences.md) | Diagrammes de séquence (flux principaux) | Technique |
| [`cahier-des-charges.md`](./cahier-des-charges.md) | Cahier des charges fonctionnel et technique | Interne / prestataire |
| [`presentation-plateforme.md`](./presentation-plateforme.md) | Présentation publique de la plateforme | Grand public / partenaires |
| [`../FICHE_TECHNOLOGIES.md`](../FICHE_TECHNOLOGIES.md) | Fiche détaillée des technologies utilisées | Technique / débutant |

## Comment lire les diagrammes

Les diagrammes sont écrits en **Mermaid**. Ils s'affichent automatiquement dans :

- **GitHub / GitLab** (aperçu des fichiers `.md`) ;
- **VS Code** avec l'extension *Markdown Preview Mermaid Support* (ou *Mermaid Preview*) ;
- **Mermaid Live Editor** : <https://mermaid.live> (copier/coller le bloc de code).

> Chaque diagramme est fourni sous forme de bloc ``mermaid`` directement dans le fichier Markdown.

## Parcours de lecture conseillé

1. **Découverte / présentation** → [`presentation-plateforme.md`](./presentation-plateforme.md)
2. **Compréhension fonctionnelle** → [`cahier-des-charges.md`](./cahier-des-charges.md)
3. **Qui fait quoi** → [`diagramme-cas-utilisation.md`](./diagramme-cas-utilisation.md)
4. **Flux techniques** → [`diagramme-sequences.md`](./diagramme-sequences.md)
5. **Modèle de données** → [`diagramme-classes.md`](./diagramme-classes.md)
6. **Technologies** → [`../FICHE_TECHNOLOGIES.md`](../FICHE_TECHNOLOGIES.md)

## Vue d'ensemble en une image

- **Acteurs** : Visiteur, Porteur (FOUNDER), Partenaire (PARTNER), Administrateur (ADMIN).
- **Site public** : découverte, WEEKLY, projets, opportunités, contact, soumission.
- **Espaces connectés** : `/dashboard` (porteur), `/partenaire` (partenaire).
- **Administration** : `/admin` (contenus, utilisateurs, suivi, audit).

Pour une explication complète du fonctionnement, voir [`presentation-plateforme.md`](./presentation-plateforme.md) et [`cahier-des-charges.md`](./cahier-des-charges.md).
