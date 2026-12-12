# Cahier des charges — INNOVA BRIDGE

## Fiche du document

| Élément | Valeur |
|---|---|
| **Projet** | INNOVA BRIDGE — plateforme d'innovation et de mise en relation |
| **Type de document** | Cahier des charges fonctionnel et technique |
| **Version** | 1.0 |
| **Statut** | Validé pour la phase 1 (MVP) |
| **Langue** | Français |
| **Public** | Équipe projet, prestataires, partenaires techniques |
| **Documents liés** | [`diagramme-classes.md`](./diagramme-classes.md), [`diagramme-sequences.md`](./diagramme-sequences.md), [`diagramme-cas-utilisation.md`](./diagramme-cas-utilisation.md), [`presentation-plateforme.md`](./presentation-plateforme.md), [`../FICHE_TECHNOLOGIES.md`](../FICHE_TECHNOLOGIES.md) |

---

## 1. Contexte

**INNOVA BRIDGE** est une initiative qui accompagne les porteurs de projets innovants et facilite leur rencontre avec les partenaires, les opportunités et les ressources nécessaires à leur développement.

La plateforme web constitue le **point d'entrée central** de l'écosystème :

- elle **présente** la structure, ses pôles et son parcours d'accompagnement ;
- elle **centralise** les projets soumis et leur suivi ;
- elle **organise** le rendez-vous hebdomadaire « WEEKLY » et ses inscriptions ;
- elle **met en relation** les projets et les organisations partenaires de façon encadrée ;
- elle **outille l'administration** pour gérer contenus, utilisateurs, demandes et indicateurs.

Le présent cahier des charges décrit le périmètre, les exigences et les règles de fonctionnement de cette plateforme.

---

## 2. Problématique

Aujourd'hui, l'accompagnement des porteurs de projets repose souvent sur des échanges dispersés (messagerie, réseaux sociaux, documents isolés). Cela entraîne :

- une **perte de suivi** des projets et des demandes ;
- une **visibilité limitée** des opportunités ;
- des **mises en relation peu traçables** ;
- une **gestion manuelle** des inscriptions aux événements ;
- un **manque d'indicateurs** consolidés.

La plateforme vise à remplacer cette dispersion par un **espace unique, structuré et sécurisé**.

---

## 3. Objectifs

### 3.1. Objectifs généraux

| ID | Objectif |
|---|---|
| OBJ-01 | Offrir une vitrine publique claire de l'écosystème INNOVA BRIDGE. |
| OBJ-02 | Centraliser la réception et le suivi des projets. |
| OBJ-03 | Gérer les éditions du WEEKLY et leurs inscriptions. |
| OBJ-04 | Encadrer et tracer les mises en relation projet ↔ partenaire. |
| OBJ-05 | Donner à l'administration des outils complets de pilotage. |
| OBJ-06 | Garantir la sécurité et la confidentialité des données. |

### 3.2. Objectifs mesurables (phase 1)

- Un porteur peut soumettre un projet **sans compte préalable**.
- Un visiteur peut s'inscrire au WEEKLY en **moins d'une minute**.
- L'admin peut créer une édition, importer une image et la publier **sans intervention technique**.
- Chaque action sensible est **tracée** dans le journal d'audit.
- Aucun mot de passe n'est stocké en clair.

---

## 4. Périmètre

### 4.1. Inclus dans le périmètre

- Site public : accueil, à propos, pôles, parcours, projets, opportunités, WEEKLY, partenaires, contact, pages légales.
- Formulaires : inscription WEEKLY, soumission de projet, création de compte, contact, connexion.
- Espaces connectés : porteur (`/dashboard`) et partenaire (`/partenaire`).
- Administration (`/admin`) : événements, projets, partenaires, opportunités, messages, utilisateurs, profil, audit, KPI, mises en relation.
- Gestion des uploads d'images (couvertures d'événements).
- Export CSV des inscrits.
- Journal d'audit.

### 4.2. Exclu du périmètre (phase 1)

- Paiement en ligne et facturation.
- Messagerie instantanée / chat temps réel.
- Application mobile native (le site est responsive).
- Gestion documentaire avancée (versioning, signatures électroniques).
- Envoi d'e-mails transactionnels réels en production (SMTP prévu mais optionnel ; vérification d'e-mail simulée en développement).
- Gestion multi-tenant / multi-organisations complexes.

---

## 5. Acteurs et rôles

| Acteur | Rôle | Droits principaux |
|---|---|---|
| **Visiteur** | `VISITOR` ou non connecté | Consulter le site public, s'inscrire au WEEKLY, soumettre un projet, contacter l'équipe, créer un compte. |
| **Porteur** | `FOUNDER` | Accéder à `/dashboard`, suivre ses projets, répondre aux mises en relation. |
| **Partenaire** | `PARTNER` | Accéder à `/partenaire`, consulter les projets accessibles, demander une mise en relation (organisation validée). |
| **Administrateur** | `ADMIN` | Accéder à `/admin`, gérer l'ensemble des contenus, utilisateurs, suivis et paramètres. |

### Règles de rôle

- Le rôle est stocké en base (`User.role`) et embarqué dans le JWT de session.
- Les routes d'administration vérifient le rôle **côté serveur** (`requireAdminApi()`), pas uniquement dans l'interface.
- Un partenaire ne peut demander une mise en relation que si son `Organization.isValidated = true`.

---

## 6. Exigences fonctionnelles

> Priorités : **Must** (indispensable), **Should** (important), **Could** (souhaitable).

### 6.1. Site public

| ID | Exigence | Priorité |
|---|---|---|
| EF-PUB-01 | Afficher une page d'accueil présentant la mission et les accès clés. | Must |
| EF-PUB-02 | Afficher une page « À propos ». | Must |
| EF-PUB-03 | Afficher les pôles d'action et le détail d'un pôle. | Must |
| EF-PUB-04 | Afficher le parcours d'accompagnement. | Must |
| EF-PUB-05 | Afficher les projets publiés (uniquement ceux autorisés). | Must |
| EF-PUB-06 | Afficher les opportunités publiées. | Must |
| EF-PUB-07 | Afficher la page WEEKLY (prochaine édition + éditions publiées). | Must |
| EF-PUB-08 | Afficher les pages légales (mentions, CGU, confidentialité). | Must |
| EF-PUB-09 | Être responsive (mobile, tablette, ordinateur). | Must |

### 6.2. WEEKLY et inscriptions

| ID | Exigence | Priorité |
|---|---|---|
| EF-WK-01 | Permettre à un visiteur de s'inscrire à la prochaine édition publiée. | Must |
| EF-WK-02 | Valider les champs (nom, téléphone, e-mail optionnel, profil). | Must |
| EF-WK-03 | N'accepter que des **chiffres** dans le champ téléphone. | Must |
| EF-WK-04 | Refuser l'inscription si la capacité est atteinte. | Must |
| EF-WK-05 | Refuser l'inscription s'il n'y a aucun événement à venir. | Must |
| EF-WK-06 | Afficher une confirmation ou un message d'erreur clair. | Must |
| EF-WK-07 | Enregistrer chaque inscription liée à l'événement. | Must |

### 6.3. Projets

| ID | Exigence | Priorité |
|---|---|---|
| EF-PRJ-01 | Permettre à un porteur de soumettre un projet sans compte préalable. | Must |
| EF-PRJ-02 | Créer automatiquement un compte `FOUNDER` si l'e-mail est inconnu. | Must |
| EF-PRJ-03 | Exiger le consentement de traitement des données. | Must |
| EF-PRJ-04 | Proposer les consentements optionnels : présentation WEEKLY et publication catalogue. | Must |
| EF-PRJ-05 | Enregistrer le projet au statut `RECEIVED`, non publié par défaut. | Must |
| EF-PRJ-06 | Stocker les champs détaillés avec un niveau de visibilité (`PRIVATE`, `PARTNERS_ONLY`, `PUBLIC`). | Must |
| EF-PRJ-07 | Permettre l'ajout de fichiers joints (PDF/images, max 5 Mo), les enregistrer comme pièces jointes du projet et les rendre visibles à l'admin et au porteur. | Must |
| EF-PRJ-08 | Tracer la soumission dans le journal d'audit. | Should |
| EF-PRJ-09 | Permettre à l'admin de suivre et faire évoluer le statut du projet. | Must |
| EF-PRJ-10 | Permettre à l'admin d'assigner un pôle et un membre du staff. | Should |
| EF-PRJ-11 | Permettre à l'admin de publier un projet uniquement si le consentement requis existe. | Must |
| EF-PRJ-12 | Permettre au porteur de suivre ses projets dans `/dashboard`. | Must |
| EF-PRJ-13 | Restreindre le téléchargement d'une pièce jointe à l'admin et au porteur propriétaire du projet. | Must |
| EF-PRJ-14 | Permettre à un nouveau porteur d'activer son compte via un lien à usage unique. | Must |

### 6.4. Partenaires et mises en relation

| ID | Exigence | Priorité |
|---|---|---|
| EF-PAR-01 | Permettre la création d'un compte `PARTNER` avec organisation associée. | Must |
| EF-PAR-02 | Une organisation doit être validée par l'admin pour agir. | Must |
| EF-PAR-03 | Permettre à un partenaire validé de demander une mise en relation sur un projet. | Must |
| EF-PAR-04 | Enregistrer la demande au statut `REQUESTED`. | Must |
| EF-PAR-05 | Permettre à l'admin d'approuver une demande (`APPROVED_BY_ADMIN`). | Must |
| EF-PAR-06 | Permettre au porteur d'accepter (`ACCEPTED_BY_FOUNDER`) ou refuser (`REJECTED`) après approbation admin. | Must |
| EF-PAR-07 | Tracer chaque étape dans le journal d'audit. | Must |
| EF-PAR-08 | Afficher les partenaires validés sur la page publique dédiée. | Should |

### 6.5. Opportunités

| ID | Exigence | Priorité |
|---|---|---|
| EF-OPP-01 | Permettre à l'admin de créer une opportunité (titre, type, description, deadline, lien). | Must |
| EF-OPP-02 | Publier ou dépublier une opportunité. | Must |
| EF-OPP-03 | Modifier et supprimer une opportunité. | Must |
| EF-OPP-04 | Afficher les opportunités publiées côté public et espaces connectés. | Must |
| EF-OPP-05 | Permettre à un visiteur de proposer une opportunité depuis `/proposer-une-opportunite`, avec son nom et son contact. | Must |
| EF-OPP-06 | Enregistrer une proposition en brouillon non publié et la signaler à l'admin (badge « Proposition » + filtre dédié). | Must |

### 6.6. Contact et messages

| ID | Exigence | Priorité |
|---|---|---|
| EF-CON-01 | Permettre à un visiteur d'envoyer un message (nom, contact, sujet, contenu). | Must |
| EF-CON-02 | Accepter un téléphone **ou** un e-mail dans le champ contact. | Must |
| EF-CON-03 | Enregistrer le message et le tracer dans l'audit. | Must |
| EF-CON-04 | Permettre à l'admin de lire les messages et de les marquer comme lus. | Should |

### 6.7. Comptes et authentification

| ID | Exigence | Priorité |
|---|---|---|
| EF-AUTH-01 | Permettre la création d'un compte `FOUNDER` ou `PARTNER`. | Must |
| EF-AUTH-02 | Vérifier l'unicité de l'e-mail. | Must |
| EF-AUTH-03 | Exiger un mot de passe de 8 caractères minimum. | Must |
| EF-AUTH-04 | Hasher les mots de passe avec bcrypt. | Must |
| EF-AUTH-05 | Permettre la connexion par e-mail + mot de passe. | Must |
| EF-AUTH-06 | Limiter les tentatives de connexion (anti-bruteforce). | Must |
| EF-AUTH-07 | Rediriger l'utilisateur vers son espace selon son rôle. | Must |
| EF-AUTH-08 | Permettre la déconnexion. | Must |
| EF-AUTH-09 | Permettre la réinitialisation du mot de passe par e-mail avec un lien à usage unique. | Must |
| EF-AUTH-10 | Activer un compte créé automatiquement via un jeton `ACTIVATION` (7 jours). | Must |
| EF-AUTH-11 | Invalider les jetons après usage et ne stocker que leur hash (SHA-256). | Must |

### 6.8. Administration

| ID | Exigence | Priorité |
|---|---|---|
| EF-ADM-01 | Protéger toutes les pages et API admin par un contrôle de rôle serveur. | Must |
| EF-ADM-02 | Afficher un tableau de bord d'administration. | Must |
| EF-ADM-03 | Gérer les événements WEEKLY : créer, modifier, publier, supprimer. | Must |
| EF-ADM-04 | Importer, remplacer et supprimer une image de couverture d'événement. | Must |
| EF-ADM-05 | Voir l'édition publiée sur le site depuis l'admin. | Should |
| EF-ADM-06 | Gérer les inscrits : liste, présence (émargement), export CSV. | Must |
| EF-ADM-07 | Gérer les projets : statut, pôle, staff, notes internes, publication. | Must |
| EF-ADM-08 | Gérer les partenaires et valider les organisations. | Must |
| EF-ADM-09 | Gérer les opportunités, y compris les propositions reçues depuis le site public. | Must |
| EF-ADM-10 | Gérer les messages de contact. | Should |
| EF-ADM-11 | Gérer les utilisateurs (création, modification, activation/désactivation). | Must |
| EF-ADM-12 | Gérer son profil et changer son mot de passe. | Must |
| EF-ADM-13 | Consulter le journal d'audit. | Should |
| EF-ADM-14 | Mettre à jour les indicateurs manuels (KPI). | Should |

### 6.9. KPI et audit

| ID | Exigence | Priorité |
|---|---|---|
| EF-KPI-01 | Stocker les indicateurs manuels : partenariats, projets financés, emplois créés. | Should |
| EF-KPI-02 | Permettre la mise à jour de ces indicateurs par l'admin. | Should |
| EF-AUD-01 | Journaliser les actions sensibles (soumission, création/modification/suppression, décisions, uploads). | Must |
| EF-AUD-02 | Afficher le journal avec utilisateur, action, entité, date et détails. | Should |

---

## 7. Exigences non fonctionnelles

| ID | Catégorie | Exigence |
|---|---|---|
| ENF-01 | **Performance** | Les pages publiques doivent s'afficher en moins de 2 secondes sur une connexion correcte. |
| ENF-02 | **Performance** | Les requêtes base doivent être indexées sur les champs fréquemment filtrés (rôle, statut, date, e-mail). |
| ENF-03 | **Sécurité** | Mots de passe hashés avec bcrypt (coût 12), jamais stockés en clair. |
| ENF-04 | **Sécurité** | Session JWT stockée dans un cookie `httpOnly`, `sameSite=lax`, `secure` en production. |
| ENF-05 | **Sécurité** | Contrôle d'accès serveur sur toutes les routes admin. |
| ENF-06 | **Sécurité** | Validation systématique des entrées avec Zod côté serveur. |
| ENF-07 | **Sécurité** | Rate limiting sur la connexion et l'inscription. |
| ENF-08 | **Sécurité** | Uploads limités à 5 Mo, types autorisés, noms de fichiers aléatoires (UUID). |
| ENF-09 | **Protection des données** | Consentements explicites pour le traitement, la publication et la présentation WEEKLY. |
| ENF-10 | **Traçabilité** | Journal d'audit pour les actions sensibles. |
| ENF-11 | **Compatibilité** | Site responsive (mobile, tablette, desktop) et compatible navigateurs modernes. |
| ENF-12 | **Accessibilité** | Contrastes suffisants, libellés de formulaires, navigation clavier. |
| ENF-13 | **Maintenabilité** | Code TypeScript typé, composants réutilisables, lint et vérification de types. |
| ENF-14 | **Internationalisation** | Structure de traduction prévue (français / anglais). |
| ENF-15 | **Disponibilité** | Objectif de disponibilité de 99 % hors maintenance. |
| ENF-16 | **Sauvegarde** | Base PostgreSQL sauvegardable ; uploads à sauvegarder séparément. |

---

## 8. Architecture technique

### 8.1. Vue d'ensemble

```mermaid
flowchart TB
    U["Navigateur<br/>Visiteur / Porteur / Partenaire / Admin"]
    N["Next.js 16<br/>App Router<br/>Pages + API"]
    P["Prisma 7<br/>ORM"]
    DB[("PostgreSQL")]
    FS["Stockage local<br/>uploads/"]

    U -->|HTTP / HTTPS| N
    N -->|Requêtes typées| P
    P -->|SQL| DB
    N -->|Lecture / écriture| FS
```

### 8.2. Stack

| Couche | Technologie |
|---|---|
| Framework | Next.js 16 (App Router) |
| Interface | React 19, TypeScript |
| Styles | Tailwind CSS 4 |
| Base de données | PostgreSQL |
| ORM | Prisma 7 (+ adaptateur `@prisma/adapter-pg`) |
| Authentification | NextAuth / Auth.js v5 (Credentials, JWT) |
| Validation | Zod |
| Hachage | bcryptjs |
| Upload / images | `src/lib/upload.ts`, `sharp` |
| Export CSV | `papaparse` |
| Internationalisation | next-intl |

### 8.3. Organisation du code

| Dossier | Contenu |
|---|---|
| `src/app/` | Pages (App Router) et routes API |
| `src/components/` | Composants réutilisables (admin, formulaires, auth, layout, public) |
| `src/lib/` | Utilitaires serveur (Prisma, auth, audit, upload, rôles, rate limit) |
| `prisma/` | Schéma et seed |
| `uploads/` | Fichiers importés (non versionné) |
| `doc/` | Documentation |

### 8.4. Routes principales

**Pages publiques :** `/`, `/a-propos`, `/poles`, `/poles/[slug]`, `/parcours`, `/projets`, `/opportunites`, `/weekly`, `/contact`, `/partenaires`, `/soumettre-projet`, `/connexion`, `/inscription`, `/mot-de-passe-oublie`, pages légales.

**Espaces connectés :** `/dashboard`, `/dashboard/projets/[id]`, `/partenaire`, `/partenaire/projets/[id]`.

**Administration :** `/admin`, `/admin/audit`, `/admin/evenements`, `/admin/evenements/[id]`, `/admin/kpi`, `/admin/login`, `/admin/messages`, `/admin/mises-en-relation`, `/admin/opportunites`, `/admin/partenaires`, `/admin/profil`, `/admin/projets`, `/admin/projets/[id]`, `/admin/utilisateurs`, `/admin/weekly`.

**API :** `/api/auth/[...nextauth]`, `/api/auth/register`, `/api/weekly/register`, `/api/projects/submit`, `/api/projects/[id]/consents`, `/api/projects/[id]/fields/[fieldId]`, `/api/contact`, `/api/introductions`, `/api/introductions/[id]/decision`, `/api/uploads/[...path]`, et les routes `/api/admin/*`.

---

## 9. Modèle de données

### 9.1. Entités

| Entité | Rôle |
|---|---|
| `User` | Compte utilisateur (rôle, e-mail, hash, langue, statut). |
| `Organization` | Organisation partenaire (type, validation, consentement d'affichage). |
| `Project` | Projet soumis (domaine, stade, besoin, pôle, statut, publication). |
| `ProjectField` | Champs détaillés d'un projet avec visibilité. |
| `Consent` | Consentements du porteur (traitement, WEEKLY, publication). |
| `Introduction` | Mise en relation projet ↔ organisation avec statut. |
| `Event` | Édition du WEEKLY (date, lieu, capacité, image, publication). |
| `Registration` | Inscription à un événement (présence). |
| `Opportunity` | Opportunité publiée (appel à projets, concours, formation, autre). |
| `ContactMessage` | Message reçu via le formulaire de contact. |
| `AuditLog` | Trace des actions sensibles. |
| `KpiManual` | Indicateurs manuels. |

### 9.2. Énumérations

`Role`, `Language`, `Visibility`, `ProjectStage`, `MainNeed`, `ProjectStatus`, `Pole`, `OrganizationType`, `IntroductionStatus`, `OpportunityType`, `ConsentType`.

> Le détail des attributs et des relations est dans [`diagramme-classes.md`](./diagramme-classes.md).

---

## 10. Règles métier

| ID | Règle |
|---|---|
| RM-01 | Un projet non publié n'apparaît jamais sur le site public. |
| RM-02 | La publication d'un projet nécessite un consentement `PUBLICATION`. |
| RM-03 | La présentation d'un projet au WEEKLY nécessite un consentement `WEEKLY_PRESENTATION`. |
| RM-04 | Le consentement `DATA_PROCESSING` est obligatoire pour soumettre un projet. |
| RM-05 | Un partenaire ne peut demander une mise en relation que si son organisation est validée. |
| RM-06 | Le porteur ne peut décider d'une mise en relation qu'après approbation de l'admin. |
| RM-07 | Une inscription au WEEKLY est refusée si la capacité est atteinte. |
| RM-08 | Une édition du WEEKLY n'est visible que si elle est publiée. |
| RM-09 | Les champs téléphoniques strictement téléphoniques n'acceptent que des chiffres. |
| RM-10 | Le champ « Téléphone ou e-mail » du contact accepte les deux formats. |
| RM-11 | Toute action sensible est journalisée. |
| RM-12 | Une image de couverture remplacée ou supprimée est nettoyée du stockage. |

---

## 11. Sécurité et conformité

### 11.1. Mesures techniques

- Authentification par **NextAuth / Auth.js** (provider Credentials).
- Session **JWT** signée, durée 8 heures.
- Cookie `httpOnly`, `sameSite=lax`, `secure` en production.
- Mots de passe **bcrypt** (coût 12).
- **Rate limiting** sur connexion et inscription.
- **Validation Zod** systématique côté serveur.
- **Contrôle de rôle** serveur sur les routes admin.
- **Uploads** : taille max 5 Mo, types MIME contrôlés, noms UUID, protection contre les traversées de chemin.
- **Audit log** des actions importantes.
- Secrets dans `.env` (non versionné).

### 11.2. Données personnelles

- Consentement explicite pour le traitement des données.
- Distinction claire entre données privées, réservées aux partenaires et publiques.
- Droit de publication conditionné au consentement.
- Pages légales : mentions légales, CGU, politique de confidentialité.

---

## 12. Contraintes

| ID | Contrainte |
|---|---|
| CT-01 | Environnement Node.js compatible avec Next.js 16. |
| CT-02 | Base PostgreSQL accessible via `DATABASE_URL`. |
| CT-03 | Les fichiers importés sont stockés localement dans `uploads/` : prévoir un volume persistant en production (non adapté à un système de fichiers éphémère). |
| CT-04 | Le déploiement doit permettre l'écriture dans `uploads/`. |
| CT-05 | L'interface est en français (structure i18n prête pour l'anglais). |
| CT-06 | Les uploads ne doivent pas être versionnés (`.gitignore`). |
| CT-07 | Le fichier `.env` ne doit jamais être exposé. |

---

## 13. Livrables

| ID | Livrable |
|---|---|
| LIV-01 | Application web fonctionnelle (site public + espaces + administration). |
| LIV-02 | Schéma de base de données Prisma et script de seed. |
| LIV-03 | Documentation technique : fiche technologies, diagrammes de classes, de séquences et de cas d'utilisation. |
| LIV-04 | Cahier des charges (le présent document). |
| LIV-05 | Document de présentation publique de la plateforme. |
| LIV-06 | Fichier `.env.example` décrivant les variables nécessaires. |

---

## 14. Critères d'acceptation (recette)

| ID | Critère | Vérification |
|---|---|---|
| CA-01 | Un visiteur peut s'inscrire au WEEKLY et l'inscription apparaît côté admin. | Scénario de bout en bout. |
| CA-02 | Une inscription est refusée si l'événement est complet. | Test avec capacité atteinte. |
| CA-03 | Un porteur peut soumettre un projet sans compte ; un compte `FOUNDER` est créé. | Vérification en base. |
| CA-04 | La soumission sans consentement de traitement est refusée. | Test formulaire. |
| CA-05 | Un projet non publié n'apparaît pas sur `/projets`. | Vérification publique. |
| CA-06 | Un admin peut créer une édition avec image, la modifier, la supprimer ; le fichier est nettoyé. | Scénario admin. |
| CA-07 | Un partenaire non validé ne peut pas demander de mise en relation. | Test API (403). |
| CA-08 | Le porteur ne peut décider qu'après approbation admin. | Test API (403). |
| CA-09 | Les routes admin refusent un utilisateur non admin. | Test API (401/403). |
| CA-10 | Les champs téléphone rejettent lettres, espaces et `+`. | Saisie navigateur. |
| CA-11 | Les actions sensibles apparaissent dans le journal d'audit. | Vérification `/admin/audit`. |
| CA-12 | `npx tsc --noEmit` et `npm run lint` passent sans erreur. | Exécution locale. |
| CA-13 | Après soumission avec fichier, l'admin voit et télécharge la pièce jointe ; le porteur la voit dans son projet. | Test navigateur + API. |
| CA-14 | Un porteur créé automatiquement reçoit un lien d'activation, définit son mot de passe et accède à `/dashboard`. | Test de bout en bout. |
| CA-15 | Un utilisateur non administrateur et non propriétaire reçoit `403` sur le téléchargement d'une pièce jointe. | Test API. |
| CA-16 | Une opportunité proposée depuis le site public apparaît en brouillon dans `/admin/opportunites` avec le nom et le contact du proposant, et n'est pas visible sur `/opportunites`. | Test navigateur. |

---

## 15. Glossaire

| Terme | Définition |
|---|---|
| **WEEKLY** | Rendez-vous hebdomadaire de présentation de projets et d'échanges. |
| **Porteur / FOUNDER** | Personne qui soumet et porte un projet. |
| **Partenaire / PARTNER** | Organisation ou personne accompagnant les projets (financement, expertise, etc.). |
| **Mise en relation** | Demande encadrée de connexion entre un projet et une organisation partenaire. |
| **Pôle** | Axe d'action de l'écosystème (incubation, investissement, partenaires, lab, académie, événements). |
| **Émargement** | Enregistrement de la présence des inscrits à un événement. |
| **Consentement** | Accord explicite du porteur pour le traitement, la publication ou la présentation de son projet. |
| **Visibilité** | Niveau d'accès à un champ de projet : privé, partenaires uniquement, public. |
| **Pièce jointe** | Fichier déposé avec un projet, stocké hors racine publique et accessible uniquement à l'admin et au porteur. |
| **Activation** | Définition du premier mot de passe d'un compte créé automatiquement, via un jeton à usage unique. |
| **Proposition d'opportunité** | Annonce soumise par un visiteur depuis le site public ; elle reste en brouillon jusqu'à validation par l'admin. |
| **KPI** | Indicateur clé de performance. |
| **Audit log** | Journal des actions importantes réalisées sur la plateforme. |
| **JWT** | Jeton signé utilisé pour maintenir la session utilisateur. |
| **ORM** | Outil qui fait le lien entre le code et la base de données (ici Prisma). |

---

*Fin du cahier des charges — version 1.0.*
