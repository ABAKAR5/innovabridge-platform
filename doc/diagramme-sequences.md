# Diagrammes de séquence — INNOVA BRIDGE

Ce document décrit les **flux fonctionnels principaux** de la plateforme sous forme de diagrammes de séquence.

Chaque diagramme montre :

- **qui** déclenche l'action (acteur) ;
- **quelle interface** est utilisée (page / formulaire) ;
- **quelle API** est appelée (route serveur) ;
- **quelles opérations** sont faites en base via Prisma ;
- **les cas d'erreur** et les réponses renvoyées.

> Les diagrammes sont écrits en **Mermaid**. Voir [`README.md`](./README.md) pour les afficher (GitHub, VS Code, Mermaid Live).

## Légende

| Élément | Signification |
|---|---|
| `actor` | Utilisateur (Visiteur, Porteur, Partenaire, Admin) |
| `participant` | Page, API, service ou base de données |
| `->>` | Appel / requête |
| `-->>` | Réponse |
| `alt / else / end` | Cas conditionnels (succès, erreur, alternative) |
| `opt` | Étape optionnelle |
| `Note` | Précision de fonctionnement |

---

## 1. Inscription au WEEKLY

**Objectif :** un visiteur s'inscrit à la prochaine édition publiée du WEEKLY.

**Fichiers concernés :** `src/components/forms/RegistrationForm.tsx`, `src/app/api/weekly/register/route.ts`, `prisma/schema.prisma` (`Event`, `Registration`).

```mermaid
sequenceDiagram
    autonumber
    actor V as Visiteur
    participant UI as Formulaire WEEKLY
    participant API as API /api/weekly/register
    participant ORM as Prisma
    participant DB as PostgreSQL

    V->>UI: Remplit nom, téléphone, e-mail, profil
    Note over UI: Téléphone filtré : chiffres uniquement
    UI->>API: POST JSON (fullName, phone, email, profileType)
    API->>API: Validation Zod

    alt Données invalides
        API-->>UI: 400 Données invalides
        UI-->>V: Message d'erreur
    else Données valides
        API->>ORM: findFirst(Event publié, eventDate >= maintenant)
        ORM->>DB: SELECT event
        DB-->>ORM: événement ou null
        ORM-->>API: événement

        alt Aucun événement à venir
            API-->>UI: 400 Aucun événement à venir
            UI-->>V: Message d'erreur
        else Événement trouvé
            API->>ORM: count(Registration pour cet événement)
            ORM->>DB: SELECT COUNT
            DB-->>ORM: nombre d'inscrits

            alt Capacité atteinte
                API-->>UI: 400 Événement complet
                UI-->>V: Message d'erreur
            else Place disponible
                API->>ORM: create(Registration)
                ORM->>DB: INSERT registration
                DB-->>ORM: inscription créée
                API-->>UI: 200 { ok: true }
                UI-->>V: Confirmation d'inscription
            end
        end
    end
```

---

## 2. Soumission d'un projet

**Objectif :** un porteur dépose un projet. S'il n'a pas encore de compte, un compte `FOUNDER` est créé automatiquement.

**Fichiers concernés :** `src/components/forms/ProjectSubmitForm.tsx`, `src/app/api/projects/submit/route.ts`, `src/lib/upload.ts`, `src/lib/audit.ts`.

```mermaid
sequenceDiagram
    autonumber
    actor P as Porteur
    participant UI as Formulaire de soumission
    participant API as API /api/projects/submit
    participant ORM as Prisma
    participant DB as PostgreSQL
    participant FS as Stockage uploads

    P->>UI: Saisit ses infos, le projet, les consentements
    UI->>API: POST multipart/form-data
    API->>API: Validation Zod

    alt Consentement "traitement des données" absent
        API-->>UI: 400 Consentement requis
        UI-->>P: Message d'erreur
    else Consentement présent
        API->>ORM: findUnique(User par e-mail)
        ORM->>DB: SELECT user

        alt Utilisateur inexistant
            API->>API: Hash d'un mot de passe aléatoire (bcrypt)
            API->>ORM: create(User role FOUNDER)
            ORM->>DB: INSERT user
            API->>ORM: create(AccountToken ACTIVATION, 7 jours)
            ORM->>DB: INSERT token (hash SHA-256)
            API->>API: Envoi e-mail d'activation (SMTP ou console en dev)
        end

        API->>ORM: create(Project status RECEIVED)
        ORM->>DB: INSERT project

        API->>ORM: createMany(ProjectField visibilité PRIVATE)
        ORM->>DB: INSERT project fields (problème, solution, etc.)

        API->>ORM: create(Consent DATA_PROCESSING)
        opt consentPublish fourni
            API->>ORM: create(Consent WEEKLY_PRESENTATION)
        end
        opt consentCatalog fourni
            API->>ORM: create(Consent PUBLICATION)
        end

        opt Fichiers joints
            API->>FS: Contrôle type/taille puis enregistre
            API->>ORM: createMany(ProjectAttachment)
            ORM->>DB: INSERT pièces jointes
        end

        API->>ORM: create(AuditLog PROJECT_SUBMITTED)
        API-->>UI: 200 { ok: true, projectId, activationUrl? }
        UI-->>P: Confirmation + bouton « Activer mon compte »
    end
```

> Le projet démarre au statut `RECEIVED` et n'est **pas publié** par défaut. La publication dépend des consentements et de la validation de l'admin. Les fichiers joints sont enregistrés dans `uploads/` puis rattachés via `ProjectAttachment` ; ils sont téléchargeables par l'admin et par le porteur uniquement.

---

## 2 bis. Activation du compte porteur / réinitialisation du mot de passe

**Objectif :** permettre à un porteur créé automatiquement de définir son mot de passe, puis de retrouver ses projets dans `/dashboard`. Le même parcours sert à la réinitialisation.

**Fichiers concernés :** `src/app/definir-mot-de-passe/page.tsx`, `src/components/forms/SetPasswordForm.tsx`, `src/app/api/auth/set-password/route.ts`, `src/app/api/auth/forgot-password/route.ts`, `src/lib/account-token.ts`, `src/lib/mail.ts`.

```mermaid
sequenceDiagram
    autonumber
    actor P as Porteur
    participant UI as Page /definir-mot-de-passe
    participant API as API /api/auth/set-password
    participant ORM as Prisma
    participant DB as PostgreSQL
    participant BC as bcryptjs

    alt Demande de réinitialisation
        P->>UI: Saisit son e-mail sur /mot-de-passe-oublie
        UI->>API: POST /api/auth/forgot-password
        API->>ORM: findUnique(User par e-mail)
        ORM->>DB: SELECT user
        opt Compte existant
            API->>ORM: create(AccountToken PASSWORD_RESET, 1 heure)
            ORM->>DB: INSERT token (hash SHA-256)
            API->>API: Envoi e-mail (ou affichage devUrl en dev)
        end
        API-->>UI: 200 { ok: true } (réponse identique si le compte n'existe pas)
    end

    P->>UI: Ouvre le lien reçu avec ?token=...
    P->>UI: Saisit et confirme le nouveau mot de passe
    UI->>API: POST { token, password }
    API->>API: Rate limit (10 essais / 15 minutes)
    API->>ORM: findUnique(AccountToken par hash)
    ORM->>DB: SELECT token

    alt Token absent, utilisé ou expiré
        API-->>UI: 400 Lien invalide ou expiré
    else Token valide
        API->>BC: hash(password, 12)
        API->>ORM: update(User passwordHash + emailVerifiedAt)
        API->>ORM: updateMany(AccountToken utilisés)
        ORM->>DB: UPDATE user + tokens
        API->>ORM: create(AuditLog PASSWORD_SET)
        API-->>UI: 200 { ok: true }
        UI-->>P: Confirmation puis lien vers /connexion
    end
```

> Les jetons sont à **usage unique**, expirent (7 jours pour une activation, 1 heure pour une réinitialisation) et ne sont jamais stockés en clair : seul leur hash SHA-256 est conservé.

---

## 3. Connexion (NextAuth / Auth.js)

**Objectif :** authentifier un utilisateur et le rediriger vers l'espace correspondant à son rôle.

**Fichiers concernés :** `src/lib/auth.ts`, `src/app/api/auth/[...nextauth]/route.ts`, `src/lib/roles.ts`.

```mermaid
sequenceDiagram
    autonumber
    actor U as Utilisateur
    participant UI as Page de connexion
    participant NA as NextAuth
    participant ORM as Prisma
    participant DB as PostgreSQL
    participant BC as bcryptjs

    U->>UI: Saisit e-mail + mot de passe
    UI->>NA: signIn("credentials")
    NA->>NA: Rate limit (5 essais / 5 minutes)

    alt Trop de tentatives
        NA-->>UI: Erreur TROP_DE_TENTATIVES
        UI-->>U: Réessayer plus tard
    else Tentatives autorisées
        NA->>ORM: findUnique(User par e-mail)
        ORM->>DB: SELECT user
        DB-->>ORM: utilisateur ou null
        NA->>BC: compare(mot de passe saisi, hash stocké)
        BC-->>NA: true ou false

        alt Identifiants invalides ou compte inactif
            NA-->>UI: Échec de connexion
            UI-->>U: Message d'erreur
        else Identifiants valides
            NA->>NA: Crée un JWT (id + rôle, durée 8 h)
            NA-->>UI: Cookie de session httpOnly
            UI-->>U: Redirection selon le rôle
            Note over U: ADMIN -> /admin<br/>FOUNDER -> /dashboard<br/>PARTNER -> /partenaire
        end
    end
```

---

## 4. Création d'un événement WEEKLY avec image de couverture

**Objectif :** un administrateur importe une image depuis son appareil, puis crée ou modifie l'édition du WEEKLY.

**Fichiers concernés :** `src/components/admin/EventAdmin.tsx`, `src/app/api/admin/evenements/upload/route.ts`, `src/app/api/admin/evenements/route.ts`, `src/app/api/admin/evenements/[id]/route.ts`, `src/lib/upload.ts`, `src/lib/admin-guards.ts`.

```mermaid
sequenceDiagram
    autonumber
    actor A as Admin
    participant UI as Interface /admin/evenements
    participant UP as API /api/admin/evenements/upload
    participant EV as API /api/admin/evenements
    participant G as requireAdminApi
    participant FS as uploads/events
    participant ORM as Prisma
    participant DB as PostgreSQL

    A->>UI: Choisit une image de couverture
    UI->>UP: POST FormData(file)
    UP->>G: Vérifie session + rôle ADMIN

    alt Non autorisé
        G-->>UP: 401 / 403
        UP-->>UI: Erreur d'autorisation
    else Admin confirmé
        UP->>FS: saveUploadedImage(file)
        Note over FS: Formats JPG, PNG, WebP, GIF<br/>Taille max 5 Mo
        FS-->>UP: URL /api/uploads/events/<fichier>
        UP->>ORM: logAudit(EVENT_COVER_UPLOADED)
        UP-->>UI: { ok: true, url }
        UI-->>A: Aperçu de l'image
    end

    A->>UI: Valide le formulaire de l'événement
    UI->>EV: POST (création) ou PATCH (modification)
    EV->>G: Vérifie session + rôle ADMIN
    EV->>EV: Validation Zod
    EV->>ORM: create / update Event
    ORM->>DB: INSERT / UPDATE event
    EV->>ORM: logAudit(EVENT_CREATED / EVENT_UPDATED)
    EV-->>UI: { ok: true, id }
    UI-->>A: Événement enregistré
```

> À la suppression ou au remplacement de l'image, `deleteUploadedFile()` nettoie l'ancien fichier dans `uploads/events/`.

---

## 5. Mise en relation projet ↔ partenaire

**Objectif :** un partenaire validé demande une mise en relation, l'admin l'approuve, puis le porteur accepte ou refuse.

**Fichiers concernés :** `src/app/api/introductions/route.ts`, `src/app/api/introductions/[id]/decision/route.ts`, `src/app/api/admin/introductions/[id]/route.ts`, `prisma/schema.prisma` (`Introduction`, `IntroductionStatus`).

```mermaid
sequenceDiagram
    autonumber
    actor P as Partenaire
    actor A as Admin
    actor F as Porteur
    participant API as API /api/introductions
    participant ADM as API admin introductions
    participant DEC as API /api/introductions/[id]/decision
    participant ORM as Prisma
    participant DB as PostgreSQL

    P->>API: POST { projectId, reason }
    API->>API: Vérifie session + rôle PARTNER
    API->>ORM: findFirst(Organization du partenaire)
    ORM->>DB: SELECT organization

    alt Organisation absente ou non validée
        API-->>P: 403 Organisation non validée
    else Organisation validée
        API->>ORM: create(Introduction status REQUESTED)
        ORM->>DB: INSERT introduction
        API->>ORM: logAudit(INTRODUCTION_REQUESTED)
        API-->>P: 200 Demande envoyée

        A->>ADM: Approuve la demande
        ADM->>ORM: update(status APPROVED_BY_ADMIN)
        ORM->>DB: UPDATE introduction
        ADM->>ORM: logAudit(INTRODUCTION_APPROVED_BY_ADMIN)

        F->>DEC: PATCH { accept: true / false }
        DEC->>DEC: Vérifie propriétaire du projet + statut APPROVED_BY_ADMIN

        alt Décision autorisée
            DEC->>ORM: update(status ACCEPTED_BY_FOUNDER ou REJECTED)
            ORM->>DB: UPDATE introduction
            DEC->>ORM: logAudit(décision du porteur)
            DEC-->>F: 200 { ok: true }
        else Non autorisé
            DEC-->>F: 403 Action impossible
        end
    end
```

---

## 6. Envoi d'un message de contact

**Objectif :** un visiteur envoie un message via le formulaire de contact ; l'admin le consulte ensuite dans `/admin/messages`.

**Fichiers concernés :** `src/components/forms/ContactForm.tsx`, `src/app/api/contact/route.ts`.

```mermaid
sequenceDiagram
    autonumber
    actor V as Visiteur
    participant UI as Formulaire de contact
    participant API as API /api/contact
    participant ORM as Prisma
    participant DB as PostgreSQL

    V->>UI: Saisit nom, contact, sujet, message
    UI->>API: POST JSON
    API->>API: Validation Zod

    alt Données invalides
        API-->>UI: 400 Données invalides
        UI-->>V: Message d'erreur
    else Données valides
        API->>ORM: create(ContactMessage)
        ORM->>DB: INSERT contact message
        API->>ORM: logAudit(CONTACT_MESSAGE_RECEIVED)
        API-->>UI: 200 { ok: true }
        UI-->>V: Message envoyé
    end
```

> Le champ « Téléphone ou e-mail » du formulaire de contact accepte **les deux formats** : il n'est donc pas limité aux chiffres (contrairement aux champs strictement téléphoniques).

---

## 6 bis. Proposition d'une opportunité depuis le site public

**Objectif :** un visiteur propose un appel à projets, un concours ou une formation. La proposition est enregistrée en **brouillon** ; l'admin la vérifie avant publication.

**Fichiers concernés :** `src/app/proposer-une-opportunite/page.tsx`, `src/components/forms/OpportunityProposalForm.tsx`, `src/app/api/opportunities/propose/route.ts`, `src/app/admin/opportunites/page.tsx`.

```mermaid
sequenceDiagram
    autonumber
    actor V as Visiteur
    participant UI as Formulaire /proposer-une-opportunite
    participant API as API /api/opportunities/propose
    participant ORM as Prisma
    participant DB as PostgreSQL
    actor A as Admin

    V->>UI: Saisit titre, type, description, date limite, lien
    V->>UI: Saisit son nom et son contact
    UI->>API: POST JSON
    API->>API: Validation Zod + rate limit (5 / heure / IP)

    alt Données invalides
        API-->>UI: 400 Données invalides
        UI-->>V: Message d'erreur
    else Données valides
        API->>ORM: create(Opportunity isPublished=false + submittedByName/Contact)
        ORM->>DB: INSERT opportunity (brouillon)
        API->>ORM: logAudit(OPPORTUNITY_PROPOSED)
        API-->>UI: 200 { ok: true }
        UI-->>V: Confirmation « Proposition envoyée »
    end

    A->>ORM: Ouvre /admin/opportunites?status=proposals
    ORM->>DB: SELECT opportunités brouillon avec proposant
    DB-->>A: Titre, type, contact, date
    A->>A: Vérifie l'annonce puis publie ou supprime
```

> Une proposition n'apparaît **jamais** immédiatement sur le site public : elle reste un brouillon tant que l'admin ne l'a pas publiée. Le nom et le contact du proposant ne sont pas affichés publiquement.

---

## 7. Consultation d'une page publique

**Objectif :** comprendre le rendu d'une page côté serveur, sans passer par une API.

**Exemple :** la page `/weekly` lit les événements et les affiche.

```mermaid
sequenceDiagram
    autonumber
    actor V as Visiteur
    participant BR as Navigateur
    participant NEXT as Next.js (serveur)
    participant ORM as Prisma
    participant DB as PostgreSQL

    V->>BR: Ouvre /weekly
    BR->>NEXT: GET /weekly
    NEXT->>ORM: findMany(Event publiés)
    ORM->>DB: SELECT events
    DB-->>ORM: liste des événements
    ORM-->>NEXT: données
    NEXT->>NEXT: Rendu du HTML (Server Component)
    NEXT-->>BR: HTML + composants clients
    BR-->>V: Page affichée
    Note over BR: Les composants "use client" deviennent interactifs
```

---

## Récapitulatif des flux

| N° | Flux | Acteur principal | Route API |
|---|---|---|---|
| 1 | Inscription WEEKLY | Visiteur | `POST /api/weekly/register` |
| 2 | Soumission de projet | Porteur | `POST /api/projects/submit` |
| 3 | Connexion | Tous | `/api/auth/[...nextauth]` |
| 4 | Événement + couverture | Admin | `POST /api/admin/evenements/upload` + `/api/admin/evenements` |
| 5 | Mise en relation | Partenaire → Admin → Porteur | `POST /api/introductions` + décision |
| 6 | Message de contact | Visiteur | `POST /api/contact` |
| 7 | Page publique | Visiteur | Rendu serveur (Prisma) |
| 8 | Activation / réinitialisation | Porteur | `POST /api/auth/set-password` + `POST /api/auth/forgot-password` |
| 9 | Proposition d'opportunité | Visiteur → Admin | `POST /api/opportunities/propose` |

> Les diagrammes de classes et les cycles de vie sont dans [`diagramme-classes.md`](./diagramme-classes.md).
