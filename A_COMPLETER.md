# Éléments [À compléter] par la direction INNOVA BRIDGE

## Contenu & médias

- Logos des partenaires ayant autorisé l'affichage (page Partenaires).
- Replays des événements WEEKLY (section replays).
- Adresse précise et carte (page Contact).
- Mentions légales complètes.
- Politique de confidentialité complète.
- Conditions d'utilisation complètes.
- Photos/illustrations officielles (remplacer les placeholders).

## Données & configuration

- Brancher le domaine `innovabridge.org` et mettre à jour `NEXT_PUBLIC_SITE_URL`.
- Configurer le SMTP pour l'envoi d'e-mails (vérification d'e-mail actuellement simulée en console).
- Remplacer le mot de passe admin par défaut.
- Générer un `NEXTAUTH_SECRET` fort.
- Remplacer la base PostgreSQL locale par une base permanente (Neon/Supabase) en production.

## Fonctionnalités à renforcer (post-MVP)

- Rate-limiting distribué (Redis) pour les formulaires.
- Notifications e-mail réelles pour les porteurs et partenaires.
- Monitoring et analytics.
- Tests automatisés (unitaires + e2e).

## Charte graphique

- Déposer les versions finales du logo (couleur + blanc) dans `public/logo/`.
- Vérifier la zone de protection (hauteur de la lettre « I ») et largeur minimale 120 px.
