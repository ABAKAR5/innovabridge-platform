<<<<<<< HEAD
# INNOVA BRIDGE - Plateforme web

Plateforme officielle d'INNOVA BRIDGE, Abéché (Tchad). Slogan : « Connecting Ideas to Opportunities ».

## Stack technique

- Next.js 16 (App Router, TypeScript)
- Tailwind CSS v4
- Prisma 7 + PostgreSQL
- NextAuth.js v5 (credentials)
- Zod (validation), bcryptjs (mots de passe)
- next-intl (i18n FR/EN)

## Installation locale

### Prérequis

- Node.js 20+
- PostgreSQL 16+ installé localement (ou Docker)

### Étapes

```bash
# 1. Installer les dépendances
npm install

# 2. Configurer l'environnement
cp .env.example .env
# Éditer .env si nécessaire (par défaut : postgresql://postgres:postgres@localhost:5432/innovabridge_db)

# 3. Créer la base de données locale
psql -U postgres -c "CREATE DATABASE innovabridge_db;"

# 4. Générer le client Prisma
npx prisma generate

# 5. Appliquer les migrations
npx prisma migrate deploy

# 6. (Optionnel) Charger les données initiales (admin + événement WEEKLY)
npx prisma db seed

# 7. Lancer en développement
npm run dev
```

L'application est disponible sur http://localhost:3000.

Compte admin par défaut (à changer) :
- E-mail : `admin@innovabridge.org`
- Mot de passe : `ChangeMe!2027`

### Alternative : Docker

```bash
docker compose up -d
```
Cela lance PostgreSQL 16 avec un volume persistant (`postgres_data`) et l'application. La base ne perdra jamais de données et n'expirera jamais.

## Déploiement en production (base gratuite permanente)

1. Créer une base PostgreSQL gratuite sur **Neon** (neon.tech) ou **Supabase**.
2. Importer le dépôt sur **Vercel**.
3. Configurer `DATABASE_URL` avec l'URL fournie par Neon/Supabase dans les variables d'environnement Vercel.
4. Vercel exécute `npm run build` ; ajouter la commande de migration dans les build settings :
   `npx prisma migrate deploy && npm run build`.
5. Lancer le seed une fois : `npx prisma db seed` (via Vercel CLI ou console).

## Sauvegarde de la base de données

- **Locale :**
  ```bash
  pg_dump "postgresql://postgres:postgres@localhost:5432/innovabridge_db" | gzip > backup_$(date +%F).sql.gz
  ```
- **Neon/Supabase :** sauvegardes automatiques quotidiennes selon l'offre.
- Conserver les fichiers téléversés (`uploads/`) avec la même stratégie.

## Sécurité

- Mots de passe hachés (bcrypt, cost 12).
- Validation Zod côté serveur sur toutes les entrées.
- Uploads stockés hors racine publique (`uploads/`), vérification MIME + taille max 5 Mo.
- RBAC : routes `/admin/*` réservées au rôle ADMIN ; `/dashboard` aux FOUNDERS ; `/partenaire` aux PARTNERS.
- Rate-limiting sur les formulaires d'authentification.
- Variables sensibles dans `.env` (jamais committé).
- Journal d'audit (`AuditLog`) pour toutes les actions sensibles.

## Performance (mobile / 3G)

- Server Components par défaut, Client Components uniquement pour l'interactivité.
- Images en WebP, lazy-loading, `next/image`.
- Fonts auto-hébergées via `next/font` avec `display: swap`.
- Tailwind purge automatique.

## Accessibilité

- Contrastes WCAG AA, balises `alt`, navigation clavier.
- Taille de texte minimum 16 px.

## Internationalisation

- Sélecteur FR | EN dans l'en-tête.
- Toutes les pages publiques, formulaires et espaces utilisateurs sont traduits.

## Éléments à compléter

Voir `A_COMPLETER.md`.

## Licence

Propriétaire — INNOVA BRIDGE. Tous droits réservés.
=======
# innovabridge-platform
>>>>>>> d621eecd0c8be1415a4c007caf760a1625359a40
