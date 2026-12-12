# Fiche — Technologies et fonctionnement du projet INNOVA BRIDGE

Ce document explique **ce qui est utilisé dans ce projet**, **à quoi ça sert**, et **comment ça marche ensemble**. Il est écrit pour une première prise en main.

---

## 1. Vue d'ensemble

INNOVA BRIDGE est une application web complète (site public + espace connecté + administration) construite avec **Next.js**.

Le projet fait 4 choses principales :
- **Afficher des pages publiques** (accueil, WEEKLY, projets, opportunités, contact, etc.).
- **Gérer des comptes et des rôles** (visiteur, porteur/fondateur, partenaire, administrateur).
- **Stocker des données** dans une base PostgreSQL (utilisateurs, projets, événements WEEKLY, inscriptions, messages, etc.).
- **Exposer des API** pour les formulaires et les actions admin (création d'événement, inscription, upload d'image, etc.).

En résumé : **une seule application Next.js** contient le frontend (l'interface), le backend (les routes API) et la connexion à la base de données.

---

## 2. Les technologies principales

### 2.1. Next.js 16 (le framework)
- **Ce que c'est :** un framework React pour créer des sites web modernes.
- **Rôle dans le projet :** il gère les pages, la navigation, le rendu côté serveur, et aussi les routes API (le « backend »).
- **Version utilisée :** `next` 16.4.6 (voir `package.json`).
- **Point important :** le projet utilise l'**App Router** (dossier `src/app/`). Chaque dossier/fichier dans `src/app/` correspond à une URL.
  - `src/app/page.tsx` → `/` (accueil)
  - `src/app/weekly/page.tsx` → `/weekly`
  - `src/app/admin/evenements/page.tsx` → `/admin/evenements`
  - `src/app/api/contact/route.ts` → API `POST/GET /api/contact`

Documentation locale (spécifique à cette version) : `node_modules/next/dist/docs/`.

### 2.2. React 19 (l'interface)
- **Ce que c'est :** la bibliothèque qui sert à construire l'interface en composants.
- **Rôle :** les boutons, formulaires, cartes, tableaux, etc. sont des composants React (`.tsx`).
- **Deux types de composants dans ce projet :**
  - **Server Components** (par défaut) : s'exécutent côté serveur, peuvent lire la base directement. Exemple : les pages `page.tsx` qui chargent les événements avec Prisma.
  - **Client Components** (`"use client"` en haut du fichier) : s'exécutent dans le navigateur, nécessaires pour les interactions (formulaire, bouton, état). Exemple : `src/components/forms/RegistrationForm.tsx`, `src/components/admin/EventAdmin.tsx`.

### 2.3. TypeScript (le langage)
- **Ce que c'est :** du JavaScript avec des types.
- **Rôle :** aide à éviter des erreurs (par exemple savoir qu'un événement a un `title`, une `eventDate`, etc.).
- **Fichiers :** `.ts` (logique) et `.tsx` (composants React).
- **Vérification :** `npx tsc --noEmit`.

### 2.4. Tailwind CSS 4 (le style)
- **Ce que c'est :** un framework CSS utilitaire.
- **Rôle :** le design se fait avec des classes dans le HTML/JSX, par exemple `className="rounded-xl bg-brand-deep px-4 py-2 text-white"`.
- **Fichiers clés :**
  - `src/app/globals.css` : styles globaux et couleurs du thème (`--color-brand-deep`, `--color-brand-turquoise`, `--color-brand-yellow`).
  - Les composants utilisent directement les classes Tailwind.
- **Dans ce projet :** les couleurs de marque sont `brand-deep` (bleu foncé), `brand-turquoise`, `brand-yellow`, `brand-gray`.

### 2.5. PostgreSQL (la base de données)
- **Ce que c'est :** une base de données relationnelle (tables, lignes, relations).
- **Rôle :** stocke toutes les données réelles : utilisateurs, projets, événements, inscriptions, messages, consentements, logs d'audit, etc.
- **Connexion :** définie par la variable `DATABASE_URL` dans `.env`.
- **Exemple local :** `postgresql://postgres:postgres@localhost:5432/innovabridge_db?schema=public`

### 2.6. Prisma 7 (l'ORM / accès à la base)
- **Ce que c'est :** un outil qui permet de manipuler la base PostgreSQL depuis le code TypeScript, sans écrire du SQL à la main la plupart du temps.
- **Rôle :**
  - décrire la structure des données (le « schéma »),
  - générer un client typé,
  - lire/écrire en base (`prisma.event.findMany()`, `prisma.user.create()`, etc.).
- **Fichiers clés :**
  - `prisma/schema.prisma` : la définition des tables/modèles (User, Project, Event, Registration, etc.).
  - `prisma.config.ts` : configuration Prisma 7 (chemin du schéma, migrations, URL de la base).
  - `src/lib/prisma.ts` : création du client Prisma utilisé par l'application.
  - `src/generated/prisma/` : client Prisma généré (ne pas modifier à la main).
- **Commande utile :** `npm run db:push` (pousse le schéma vers la base), `npm run db:migrate` (migration), `npm run seed` (données initiales).

> Note Prisma 7 : ce projet utilise l'adaptateur PostgreSQL (`@prisma/adapter-pg` + `pg`) et un client généré dans `src/generated/prisma`.

### 2.7. NextAuth / Auth.js v5 (authentification)
- **Ce que c'est :** la librairie d'authentification pour Next.js.
- **Rôle :** connexion par e-mail + mot de passe, session utilisateur, rôle (ADMIN / FOUNDER / PARTNER / VISITOR).
- **Fichiers clés :**
  - `src/lib/auth.ts` : configuration NextAuth (provider "Credentials", vérification du mot de passe avec bcrypt, session JWT).
  - `src/app/api/auth/[...nextauth]/route.ts` : route API NextAuth.
  - `src/lib/admin-guards.ts` : protection des API admin (`requireAdminApi()`).
  - `src/lib/roles.ts` : logique des rôles / redirections.
- **Comment ça marche :**
  1. L'utilisateur envoie e-mail + mot de passe.
  2. Le serveur cherche l'utilisateur en base.
  3. `bcryptjs` compare le mot de passe saisi avec le hash stocké.
  4. Si c'est bon, une session JWT est créée (cookie).
  5. Les pages/API vérifient la session et le rôle.

### 2.8. Zod (validation des données)
- **Ce que c'est :** une librairie de validation.
- **Rôle :** vérifier les données reçues par les API avant de les enregistrer (ex. e-mail valide, titre obligatoire, capacité > 0).
- **Exemple :** `src/app/api/admin/evenements/route.ts` valide le corps de la requête avec un schéma Zod.

### 2.9. bcryptjs (sécurité des mots de passe)
- **Ce que c'est :** une librairie de hachage.
- **Rôle :** on ne stocke jamais un mot de passe en clair. On stocke un **hash** (empreinte). À la connexion, on compare le mot de passe au hash.

### 2.10. next-intl (internationalisation)
- **Ce que c'est :** gestion des traductions.
- **Rôle :** préparer le site en français/anglais.
- **Fichiers :** `src/messages/fr.json`, `src/messages/en.json`, `src/i18n/`.

---

## 3. Outils de développement

| Outil | Rôle |
|---|---|
| **Node.js / npm** | Exécuter le projet et installer les dépendances (`package.json`). |
| **TypeScript** | Typage du code. |
| **ESLint** | Vérifie la qualité du code (`npm run lint`). |
| **Tailwind CSS** | Styles. |
| **tsx** | Exécute des scripts TypeScript (ex. le seed Prisma). |
| **Git** | Historique des versions du code. |
| **Prisma CLI** | Commandes base de données (`prisma db push`, `prisma migrate dev`, etc.). |

---

## 4. Structure du projet (où trouver quoi)

```text
INNOVA_BRIDGE/
├── prisma/
│   ├── schema.prisma        # Modèles de données (tables)
│   └── seed.ts              # Données de départ (admin, etc.)
├── public/
│   └── images/              # Images statiques du site
├── uploads/                 # Fichiers importés (images d'événements) - généré à l'exécution
├── src/
│   ├── app/                 # Pages (App Router) + routes API
│   │   ├── page.tsx         # Accueil
│   │   ├── weekly/          # Page publique WEEKLY
│   │   ├── admin/           # Pages administration
│   │   ├── dashboard/       # Espace porteur/fondateur
│   │   ├── partenaire/      # Espace partenaire
│   │   └── api/             # Routes API (backend)
│   ├── components/          # Composants réutilisables
│   │   ├── admin/           # Composants admin
│   │   ├── forms/           # Formulaires
│   │   ├── auth/            # Écrans de connexion/inscription
│   │   ├── layout/          # Navbar, footer, shells
│   │   └── public/          # Composants du site public
│   ├── lib/                 # Utilitaires serveur/partagés
│   │   ├── prisma.ts        # Client base de données
│   │   ├── auth.ts          # Configuration NextAuth
│   │   ├── upload.ts        # Sauvegarde/suppression de fichiers uploadés
│   │   ├── account-token.ts # Jetons d'activation / réinitialisation (hash SHA-256)
│   │   ├── mail.ts          # Envoi d'e-mails (SMTP ou console en dev)
│   │   ├── admin-guards.ts  # Protection des API admin
│   │   └── roles.ts         # Rôles et redirections
│   ├── messages/            # Traductions fr/en
│   └── generated/prisma/    # Client Prisma généré
├── .env                     # Variables secrètes/locales (NON commité)
├── .env.example             # Exemple de configuration
├── package.json             # Dépendances et scripts
├── prisma.config.ts         # Config Prisma 7
└── next.config.ts           # Config Next.js
```

---

## 5. Comment ça marche (flux concrets)

### 5.1. Afficher une page
1. L'utilisateur ouvre une URL (ex. `/weekly`).
2. Next.js trouve le fichier `src/app/weekly/page.tsx`.
3. La page (Server Component) lit les données avec Prisma.
4. Next.js renvoie le HTML au navigateur.
5. Les composants `"use client"` deviennent interactifs dans le navigateur.

### 5.2. Soumettre un formulaire
Exemple : inscription WEEKLY.
1. L'utilisateur remplit `RegistrationForm.tsx` (composant client).
2. Le formulaire envoie un `fetch()` vers `POST /api/weekly/register`.
3. La route API (`src/app/api/weekly/register/route.ts`) valide les données avec Zod.
4. Prisma enregistre l'inscription dans PostgreSQL.
5. L'API renvoie une réponse JSON (`ok` ou erreur).
6. Le formulaire affiche le message de succès/erreur.

### 5.3. Connexion
1. L'utilisateur saisit e-mail/mot de passe.
2. NextAuth (Credentials) cherche l'utilisateur en base.
3. bcrypt compare le mot de passe avec le hash.
4. Si OK, un cookie de session JWT est créé.
5. Le rôle détermine l'espace accessible (admin, dashboard porteur, espace partenaire).

### 5.4. Upload d'image (couverture d'événement)
1. L'admin choisit un fichier dans `EventAdmin.tsx`.
2. Le navigateur envoie le fichier en `FormData` à `POST /api/admin/evenements/upload`.
3. L'API vérifie que c'est un admin, vérifie le type/taille du fichier.
4. `src/lib/upload.ts` enregistre le fichier dans `uploads/events/`.
5. L'API renvoie l'URL `/api/uploads/events/<nom>.png`.
6. Cette URL est stockée dans le champ `coverImage` de l'événement (en base).
7. L'image est servie publiquement par `GET /api/uploads/[...path]`.

### 5.5. Pièces jointes d'un projet
1. Le porteur joint un ou plusieurs PDF/images dans `ProjectSubmitForm.tsx`.
2. `POST /api/projects/submit` contrôle le type et la taille (5 Mo max), puis `src/lib/upload.ts` stocke les fichiers dans `uploads/`.
3. Chaque fichier devient une ligne `ProjectAttachment` liée au projet (nom d'origine, nom stocké, type MIME, taille).
4. L'admin voit la liste dans `/admin/projets/<id>` et le porteur dans `/dashboard/projets/<id>`.
5. Le téléchargement passe par `GET /api/projects/[id]/attachments/[attachmentId]`, qui vérifie la session : seul l'admin ou le porteur propriétaire peut ouvrir le fichier.

### 5.6. Activation de compte et mot de passe oublié
1. Quand un projet est soumis avec un e-mail inconnu, l'API crée le compte `FOUNDER` et un jeton `ACTIVATION` (usage unique, 7 jours).
2. Le lien `/definir-mot-de-passe?token=...` est affiché dans l'écran de confirmation et envoyé par e-mail si `SMTP_*` est configuré (sinon écrit dans la console du serveur en développement).
3. Le porteur choisit son mot de passe : `POST /api/auth/set-password` vérifie le hash du jeton, met à jour le mot de passe (bcrypt) et invalide tous les jetons en attente.
4. Le parcours `/mot-de-passe-oublie` → `POST /api/auth/forgot-password` crée un jeton `PASSWORD_RESET` (1 heure). En développement, le lien est affiché directement.

### 5.7. Proposition d'une opportunité
1. Un visiteur ouvre `/proposer-une-opportunite` et remplit `OpportunityProposalForm.tsx`.
2. `POST /api/opportunities/propose` valide les données (Zod + rate limit) et crée une `Opportunity` avec `isPublished: false`, `submittedByName` et `submittedByContact`.
3. La proposition n'apparaît pas sur `/opportunites`. L'admin la retrouve dans `/admin/opportunites?status=proposals` avec un badge « Proposition ».
4. L'admin vérifie l'annonce, puis la publie, la modifie ou la supprime.

---

## 6. Les rôles utilisateurs

Définis dans le schéma Prisma (`enum Role`) :

| Rôle | Usage |
|---|---|
| `VISITOR` | Visiteur / compte simple |
| `FOUNDER` | Porteur de projet (espace `/dashboard`) |
| `PARTNER` | Partenaire (espace `/partenaire`) |
| `ADMIN` | Administration (`/admin`) |

Les routes API admin sont protégées par `requireAdminApi()`.

---

## 7. Les modèles de données (base)

Les principaux modèles (voir `prisma/schema.prisma`) :

- **User** : compte utilisateur (nom, e-mail, hash mot de passe, rôle).
- **Project** : projet soumis (porteur, domaine, stade, besoin, statut, visibilité).
- **ProjectField** : champs détaillés d'un projet (avec visibilité).
- **ProjectAttachment** : fichiers joints à un projet, téléchargeables uniquement par l'admin et le porteur.
- **Consent** : consentements liés à un projet.
- **AccountToken** : jetons à usage unique (`ACTIVATION`, `PASSWORD_RESET`), stockés sous forme de hash SHA-256.
- **Event** : événement WEEKLY (titre, date, lieu, capacité, image, publié).
- **Registration** : inscription à un événement.
- **Organization** : organisation partenaire.
- **Introduction** : mise en relation projet ↔ organisation.
- **Opportunity** : opportunité (appel à projets, concours, formation). Une proposition publique est stockée en brouillon avec le nom et le contact du proposant.
- **ContactMessage** : message reçu via le formulaire de contact.
- **AuditLog** : trace des actions importantes.
- **KpiManual** : indicateurs manuels.

---

## 8. Variables d'environnement (.env)

À créer à partir de `.env.example` (le fichier `.env` ne doit pas être commité).

- `DATABASE_URL` : connexion PostgreSQL.
- `NEXTAUTH_SECRET` : secret de session (longue valeur aléatoire).
- `NEXTAUTH_URL` : URL de l'app (ex. `http://localhost:3000`).
- `ADMIN_EMAIL` / `ADMIN_PASSWORD` : utilisés par le seed pour créer l'admin.
- `NEXT_PUBLIC_SITE_URL` : URL publique du site.
- `SMTP_*` : envoi d'e-mails (optionnel). En développement, les liens d'activation et de réinitialisation sont aussi affichés dans l'interface ou la console.
- `NEXT_PUBLIC_WHATSAPP_NUMBER` : numéro WhatsApp.

> Les variables qui commencent par `NEXT_PUBLIC_` sont accessibles côté navigateur. Les autres restent côté serveur.

---

## 9. Commandes utiles

```bash
# Installer les dépendances
npm install

# Lancer le serveur de développement
npm run dev
# puis ouvrir http://localhost:3000

# Vérifier les types TypeScript
npx tsc --noEmit

# Vérifier le lint
npm run lint

# Pousser le schéma Prisma vers la base
npm run db:push

# Créer/appliquer une migration
npm run db:migrate

# Injecter les données de départ (seed)
npm run seed

# Build de production
npm run build
npm run start
```

---

## 10. Comment modifier quelque chose (repères rapides)

- **Changer un texte / une page publique** → `src/app/<nom-page>/page.tsx` ou le composant dans `src/components/`.
- **Changer un formulaire** → `src/components/forms/`.
- **Changer une règle de validation API** → `src/app/api/.../route.ts` (schéma Zod).
- **Changer la structure de la base** → `prisma/schema.prisma` puis `npm run db:push` (ou migration).
- **Changer l'authentification** → `src/lib/auth.ts`.
- **Changer les styles globaux / couleurs** → `src/app/globals.css`.
- **Ajouter une image statique** → `public/images/`.

---

## 11. Points importants à retenir

- **Le mot de passe n'est jamais stocké en clair** (bcrypt hash).
- **Les actions admin sont protégées** côté serveur (pas seulement dans l'interface).
- **La validation se fait côté serveur** avec Zod, même si le formulaire a déjà des contraintes.
- **Les fichiers uploadés** vont dans `uploads/` (dossier local, ignoré par Git) et sont servis via `/api/uploads/...`.
- **Les pièces jointes des projets** ne passent pas par `/api/uploads/...` : elles sont protégées par `/api/projects/[id]/attachments/[attachmentId]` (admin ou porteur propriétaire).
- **Les jetons d'activation / réinitialisation** sont à usage unique, expirent et ne sont stockés que sous forme de hash.
- **`.env` contient des secrets** : ne pas le committer ni le partager.
- **Le dossier `src/generated/prisma` est généré** : on ne le modifie pas à la main.

---

## 12. Résumé simple

- **Next.js + React + TypeScript** = l'application (pages + interface).
- **Tailwind** = le design.
- **PostgreSQL** = la base de données.
- **Prisma** = le pont entre le code et la base.
- **NextAuth + bcrypt** = connexion sécurisée.
- **Zod** = vérification des données.
- **npm run dev** = lancer le projet en local.