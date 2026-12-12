# Diagramme de cas d'utilisation — INNOVA BRIDGE

Ce document présente **qui peut faire quoi** sur la plateforme, sous forme de diagramme de cas d'utilisation et de tableaux détaillés.

> Les diagrammes sont écrits en **Mermaid**. Voir [`README.md`](./README.md) pour les afficher.

## Acteurs

| Acteur | Rôle technique | Accès | Description |
|---|---|---|---|
| **Visiteur** | `VISITOR` (ou non connecté) | Site public | Consulte le site, s'inscrit au WEEKLY, soumet un projet, contacte l'équipe. |
| **Porteur** | `FOUNDER` | `/dashboard` | Dépose et suit ses projets, répond aux mises en relation. |
| **Partenaire** | `PARTNER` | `/partenaire` | Consulte les projets accessibles et demande des mises en relation (si son organisation est validée). |
| **Administrateur** | `ADMIN` | `/admin` | Gère les contenus, les utilisateurs, le suivi des projets, les événements et l'audit. |

---

## Diagramme global

```mermaid
flowchart LR
    V(["Visiteur"])
    F(["Porteur<br/>FOUNDER"])
    P(["Partenaire<br/>PARTNER"])
    A(["Administrateur<br/>ADMIN"])

    subgraph SITE["Site public"]
        direction TB
        UC01(["Consulter l'accueil et les pôles"])
        UC02(["Consulter le WEEKLY"])
        UC03(["S'inscrire au WEEKLY"])
        UC04(["Consulter les projets publiés"])
        UC05(["Consulter les opportunités"])
        UC06(["Envoyer un message de contact"])
        UC07(["Soumettre un projet"])
        UC08(["Créer un compte"])
        UC09(["Se connecter"])
        UC30(["Proposer une opportunité"])
        UC31(["Activer son compte / réinitialiser son mot de passe"])
    end

    subgraph ESPACE_F["Espace porteur /dashboard"]
        direction TB
        UC10(["Accéder au tableau de bord"])
        UC11(["Suivre ses projets"])
        UC12(["Consulter les opportunités et le WEEKLY"])
        UC13(["Accepter ou refuser une mise en relation"])
    end

    subgraph ESPACE_P["Espace partenaire /partenaire"]
        direction TB
        UC14(["Accéder à l'espace partenaire"])
        UC15(["Consulter les projets accessibles"])
        UC16(["Demander une mise en relation"])
        UC17(["Consulter les opportunités et le WEEKLY"])
    end

    subgraph ADMIN["Administration /admin"]
        direction TB
        UC18(["Consulter le tableau de bord"])
        UC19(["Gérer les événements WEEKLY"])
        UC20(["Gérer les inscrits et l'émargement"])
        UC21(["Suivre et orienter les projets"])
        UC22(["Approuver les mises en relation"])
        UC23(["Valider les partenaires"])
        UC24(["Gérer les opportunités"])
        UC25(["Gérer les messages de contact"])
        UC26(["Gérer les utilisateurs"])
        UC27(["Consulter le journal d'audit"])
        UC28(["Mettre à jour les KPI"])
        UC29(["Gérer son profil et son mot de passe"])
    end

    V --> UC01
    V --> UC02
    V --> UC03
    V --> UC04
    V --> UC05
    V --> UC06
    V --> UC07
    V --> UC08
    V --> UC09
    V --> UC30
    V --> UC31

    F --> UC10
    F --> UC11
    F --> UC12
    F --> UC13

    P --> UC14
    P --> UC15
    P --> UC16
    P --> UC17

    A --> UC18
    A --> UC19
    A --> UC20
    A --> UC21
    A --> UC22
    A --> UC23
    A --> UC24
    A --> UC25
    A --> UC26
    A --> UC27
    A --> UC28
    A --> UC29

    UC03 -.->|prérequis| UC02
    UC20 -.->|include| UC19
    UC16 -.->|prérequis| UC23
    UC13 -.->|prérequis| UC22
    UC07 -.->|peut créer| UC31
    UC30 -.->|vérifiée par| UC24
```

> Les liens en pointillés indiquent une **dépendance** : un cas d'utilisation en nécessite un autre (prérequis) ou l'inclut.

---

## Cas d'utilisation par espace

### 1. Site public

| ID | Cas d'utilisation | Acteur | Description | Priorité |
|---|---|---|---|---|
| UC01 | Consulter l'accueil et les pôles | Visiteur | Découvrir la plateforme, la mission et les pôles d'action. | Must |
| UC02 | Consulter le WEEKLY | Visiteur | Voir la prochaine édition, les éditions publiées et les infos pratiques. | Must |
| UC03 | S'inscrire au WEEKLY | Visiteur | Remplir le formulaire d'inscription (nom, téléphone, e-mail, profil). | Must |
| UC04 | Consulter les projets publiés | Visiteur | Voir les projets rendus publics (selon consentement et validation). | Must |
| UC05 | Consulter les opportunités | Visiteur | Voir les appels à projets, concours, formations publiés. | Must |
| UC06 | Envoyer un message de contact | Visiteur | Envoyer un message à l'équipe via le formulaire. | Must |
| UC07 | Soumettre un projet | Visiteur / Porteur | Déposer un projet avec ses informations et consentements. | Must |
| UC08 | Créer un compte | Visiteur | Créer un compte `FOUNDER` ou `PARTNER`. | Must |
| UC09 | Se connecter | Tous | S'authentifier par e-mail + mot de passe. | Must |
| UC30 | Proposer une opportunité | Visiteur | Proposer un appel à projets, un concours ou une formation. La proposition arrive en brouillon dans l'admin. | Must |
| UC31 | Activer son compte / réinitialiser son mot de passe | Visiteur / Porteur | Définir un mot de passe depuis un lien à usage unique, puis se connecter. | Must |

### 2. Espace porteur — `/dashboard`

| ID | Cas d'utilisation | Acteur | Description | Priorité |
|---|---|---|---|---|
| UC10 | Accéder au tableau de bord | Porteur | Voir une vue d'ensemble de son activité. | Must |
| UC11 | Suivre ses projets | Porteur | Consulter ses projets et leur statut d'avancement. | Must |
| UC12 | Consulter les opportunités et le WEEKLY | Porteur | Retrouver les contenus utiles dans son espace. | Should |
| UC13 | Accepter ou refuser une mise en relation | Porteur | Répondre à une mise en relation approuvée par l'admin. | Must |

### 3. Espace partenaire — `/partenaire`

| ID | Cas d'utilisation | Acteur | Description | Priorité |
|---|---|---|---|---|
| UC14 | Accéder à l'espace partenaire | Partenaire | Voir une vue d'ensemble de son espace. | Must |
| UC15 | Consulter les projets accessibles | Partenaire | Voir les projets autorisés selon leur visibilité. | Must |
| UC16 | Demander une mise en relation | Partenaire | Proposer une mise en relation sur un projet (organisation validée requise). | Must |
| UC17 | Consulter les opportunités et le WEEKLY | Partenaire | Retrouver les contenus utiles dans son espace. | Should |

### 4. Administration — `/admin`

| ID | Cas d'utilisation | Acteur | Description | Priorité |
|---|---|---|---|---|
| UC18 | Consulter le tableau de bord | Admin | Vue d'ensemble des indicateurs et activités. | Must |
| UC19 | Gérer les événements WEEKLY | Admin | Créer, modifier, publier, supprimer une édition et sa couverture. | Must |
| UC20 | Gérer les inscrits et l'émargement | Admin | Voir les inscrits, cocher la présence, exporter la liste. | Must |
| UC21 | Suivre et orienter les projets | Admin | Changer le statut, assigner un pôle/un staff, publier. | Must |
| UC22 | Approuver les mises en relation | Admin | Valider une demande avant la décision du porteur. | Must |
| UC23 | Valider les partenaires | Admin | Valider une organisation partenaire. | Must |
| UC24 | Gérer les opportunités | Admin | Créer, publier, modifier, supprimer une opportunité ; vérifier les propositions reçues depuis le site public. | Must |
| UC25 | Gérer les messages de contact | Admin | Lire les messages et les marquer comme lus. | Should |
| UC26 | Gérer les utilisateurs | Admin | Créer, modifier, activer/désactiver des comptes. | Must |
| UC27 | Consulter le journal d'audit | Admin | Voir l'historique des actions sensibles. | Should |
| UC28 | Mettre à jour les KPI | Admin | Renseigner les indicateurs manuels. | Should |
| UC29 | Gérer son profil et son mot de passe | Admin | Modifier ses informations et changer son mot de passe. | Must |

---

## Description détaillée de quelques cas clés

### UC03 — S'inscrire au WEEKLY

- **Acteur :** Visiteur
- **Préconditions :** une édition du WEEKLY est publiée et à venir.
- **Déclencheur :** le visiteur remplit le formulaire puis valide.
- **Scénario nominal :**
  1. Le visiteur saisit son nom, son téléphone (chiffres uniquement), son e-mail et son profil.
  2. Le formulaire envoie les données à `POST /api/weekly/register`.
  3. L'API valide les données et retrouve la prochaine édition publiée.
  4. L'API vérifie que la capacité n'est pas atteinte.
  5. L'inscription est enregistrée.
  6. Le visiteur voit une confirmation.
- **Exceptions :**
  - Données invalides → message d'erreur.
  - Aucun événement à venir → « Aucun événement à venir ».
  - Capacité atteinte → « Événement complet ».

### UC07 — Soumettre un projet

- **Acteur :** Visiteur / Porteur
- **Préconditions :** acceptation du traitement des données (obligatoire).
- **Déclencheur :** validation du formulaire de soumission.
- **Scénario nominal :**
  1. Le porteur renseigne ses informations et celles du projet.
  2. Il accepte le traitement des données ; il peut aussi autoriser la présentation WEEKLY et/ou la publication catalogue.
  3. L'API valide les données.
  4. Si l'e-mail est inconnu, un compte `FOUNDER` est créé automatiquement.
  5. Le projet est créé au statut `RECEIVED`.
  6. Les champs détaillés sont enregistrés en visibilité `PRIVATE`.
  7. Les consentements sont enregistrés et l'action est tracée dans l'audit.
- **Exceptions :**
  - Consentement obligatoire absent → refus.
  - Données invalides → message d'erreur.
- **Postconditions :** le projet est visible par l'admin, pas encore publié publiquement.

### UC16 — Demander une mise en relation

- **Acteur :** Partenaire
- **Préconditions :** être connecté avec le rôle `PARTNER` et disposer d'une organisation **validée**.
- **Déclencheur :** le partenaire soumet une demande sur un projet.
- **Scénario nominal :**
  1. Le partenaire indique le projet et le motif de la demande.
  2. L'API vérifie le rôle et l'organisation validée.
  3. La demande est créée au statut `REQUESTED`.
  4. L'admin est chargé de l'approuver (`APPROVED_BY_ADMIN`).
  5. Le porteur accepte (`ACCEPTED_BY_FOUNDER`) ou refuse (`REJECTED`).
- **Exceptions :**
  - Organisation non validée → refus.
  - Décision du porteur hors statut autorisé → refus.

### UC19 — Gérer un événement WEEKLY

- **Acteur :** Admin
- **Préconditions :** être connecté avec le rôle `ADMIN`.
- **Scénario nominal :**
  1. L'admin crée ou modifie une édition (titre, dates, lieu, capacité, description, projet invité, experts).
  2. Il peut importer une image de couverture depuis son appareil.
  3. L'API vérifie les droits, valide les données et enregistre l'événement.
  4. L'admin peut publier l'édition pour la rendre visible.
- **Actions possibles :** voir sur le site, modifier, supprimer, gérer les inscrits.
- **Exceptions :** image trop lourde ou format non autorisé → refus ; utilisateur non admin → refus.

---

## Matrice acteurs / cas d'utilisation

| Cas | Visiteur | Porteur | Partenaire | Admin |
|---|:---:|:---:|:---:|:---:|
| Consulter le site public | ✅ | ✅ | ✅ | ✅ |
| S'inscrire au WEEKLY | ✅ | ✅ | ✅ | ✅ |
| Soumettre un projet | ✅ | ✅ | — | ✅ (suivi) |
| Suivre ses projets | — | ✅ | — | ✅ |
| Demander une mise en relation | — | — | ✅ | — |
| Décider d'une mise en relation | — | ✅ | — | — |
| Approuver une mise en relation | — | — | — | ✅ |
| Gérer le WEEKLY | — | — | — | ✅ |
| Gérer les utilisateurs | — | — | — | ✅ |
| Consulter l'audit | — | — | — | ✅ |

> La matrice reflète les **droits fonctionnels**. Les contrôles réels sont appliqués côté serveur (session + rôle), pas seulement dans l'interface.
