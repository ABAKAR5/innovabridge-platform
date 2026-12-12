# Diagramme de classes — INNOVA BRIDGE

Ce diagramme représente le **modèle de données** de la plateforme, tel qu'il est défini dans `prisma/schema.prisma`.

## Diagramme

```mermaid
classDiagram
    direction LR

    class User {
        +String id
        +String fullName
        +String email
        +String? phone
        +String passwordHash
        +Role role
        +Language language
        +Boolean isActive
        +DateTime emailVerifiedAt
        +DateTime createdAt
    }

    class Organization {
        +String id
        +String name
        +OrganizationType type
        +String? description
        +Boolean isValidated
        +Boolean displayConsent
        +DateTime createdAt
    }

    class Project {
        +String id
        +String title
        +String domain
        +ProjectStage stage
        +MainNeed mainNeed
        +Pole? assignedPole
        +ProjectStatus status
        +Boolean isPublished
        +String? internalNotes
        +DateTime createdAt
    }

    class ProjectField {
        +String id
        +String fieldName
        +String fieldValue
        +Visibility visibility
    }

    class Consent {
        +String id
        +ConsentType consentType
        +String consentTextSnapshot
        +DateTime acceptedAt
    }

    class ProjectAttachment {
        +String id
        +String filename
        +String originalName
        +String mimeType
        +Int size
        +DateTime createdAt
    }

    class AccountToken {
        +String id
        +String tokenHash
        +AccountTokenType type
        +DateTime expiresAt
        +DateTime? usedAt
        +DateTime createdAt
    }

    class Introduction {
        +String id
        +IntroductionStatus status
        +String? reason
        +String? rejectionReason
        +DateTime createdAt
    }

    class Event {
        +String id
        +String title
        +DateTime eventDate
        +DateTime? endDate
        +String location
        +Int capacity
        +String? description
        +String? invitedProject
        +String? experts
        +String? coverImage
        +Boolean isPublished
        +DateTime createdAt
    }

    class Registration {
        +String id
        +String fullName
        +String phone
        +String email
        +String profileType
        +Boolean attended
        +DateTime createdAt
    }

    class Opportunity {
        +String id
        +String title
        +OpportunityType type
        +String description
        +DateTime? deadline
        +String? link
        +Boolean isPublished
        +String? submittedByName
        +String? submittedByContact
        +DateTime createdAt
    }

    class ContactMessage {
        +String id
        +String senderName
        +String senderContact
        +String subject
        +String content
        +Boolean isRead
        +DateTime createdAt
    }

    class AuditLog {
        +String id
        +String? userId
        +String action
        +String entityType
        +String? entityId
        +String? details
        +DateTime createdAt
    }

    class KpiManual {
        +String id
        +Int partnerships
        +Int fundedProjects
        +Int jobsCreated
        +String? proofNote
        +DateTime updatedAt
    }

    %% Relations
    User "1" --> "*" Project : possède (owner)
    User "1" --> "*" Project : accompagne (staff)
    User "1" --> "*" Organization : gère
    User "1" --> "*" AuditLog : génère
    User "1" --> "*" AccountToken : possède

    Project "1" --> "*" ProjectField : contient
    Project "1" --> "*" Consent : a
    Project "1" --> "*" ProjectAttachment : joint
    Project "1" --> "*" Introduction : fait l'objet

    Organization "1" --> "*" Introduction : demande

    Event "1" --> "*" Registration : reçoit

    %% Énumérations
    class Role {
        <<enumeration>>
        VISITOR
        FOUNDER
        PARTNER
        ADMIN
    }

    class Language {
        <<enumeration>>
        fr
        en
    }

    class Visibility {
        <<enumeration>>
        PRIVATE
        PARTNERS_ONLY
        PUBLIC
    }

    class ProjectStage {
        <<enumeration>>
        IDEA
        PROTOTYPE
        IN_PROGRESS
    }

    class MainNeed {
        <<enumeration>>
        ADVICE
        PARTNER
        FUNDING
        TRAINING
    }

    class ProjectStatus {
        <<enumeration>>
        RECEIVED
        EVALUATION
        ORIENTED
        ACCOMPANIED
        INTRODUCED
        PRESENTED
        FOLLOWUP
        CLOSED
    }

    class Pole {
        <<enumeration>>
        INCUBATION
        INVEST
        PARTNERS
        LAB
        ACADEMY
        EVENTS
    }

    class OrganizationType {
        <<enumeration>>
        COMPANY
        BANK
        MUNICIPALITY
        UNIVERSITY
        NGO
        OTHER
    }

    class IntroductionStatus {
        <<enumeration>>
        REQUESTED
        APPROVED_BY_ADMIN
        ACCEPTED_BY_FOUNDER
        REJECTED
    }

    class OpportunityType {
        <<enumeration>>
        CALL_FOR_PROJECTS
        CONTEST
        TRAINING
        OTHER
    }

    class ConsentType {
        <<enumeration>>
        PUBLICATION
        WEEKLY_PRESENTATION
        DATA_PROCESSING
    }

    class AccountTokenType {
        <<enumeration>>
        ACTIVATION
        PASSWORD_RESET
    }

    User ..> Role
    User ..> Language
    Organization ..> OrganizationType
    Project ..> ProjectStage
    Project ..> MainNeed
    Project ..> ProjectStatus
    Project ..> Pole
    ProjectField ..> Visibility
    Introduction ..> IntroductionStatus
    Opportunity ..> OpportunityType
    Consent ..> ConsentType
    AccountToken ..> AccountTokenType
```

## Explication des entités

| Entité | Rôle |
|---|---|
| **User** | Compte utilisateur (visiteur, porteur, partenaire, admin). Le mot de passe est stocké sous forme de hash. |
| **Organization** | Organisation rattachée à un partenaire (entreprise, banque, mairie, université, ONG, autre). Une organisation doit être validée par l'admin pour agir. |
| **Project** | Projet soumis par un porteur. Contient le domaine, le stade, le besoin principal, le pôle assigné et le statut du cycle de vie. |
| **ProjectField** | Champs détaillés du projet (problème, solution, etc.) avec un niveau de visibilité (`PRIVATE`, `PARTNERS_ONLY`, `PUBLIC`). |
| **Consent** | Consentements du porteur (traitement des données, présentation WEEKLY, publication catalogue). |
| **ProjectAttachment** | Fichier joint à un projet (nom d'origine, nom stocké, type MIME, taille). Téléchargement réservé à l'admin et au porteur du projet. |
| **AccountToken** | Jeton à usage unique pour l'activation d'un compte ou la réinitialisation d'un mot de passe. Seul le hash SHA-256 est stocké. |
| **Introduction** | Mise en relation entre un projet et une organisation partenaire, avec un statut d'avancement. |
| **Event** | Édition du WEEKLY (date, lieu, capacité, image, publication). |
| **Registration** | Inscription à un événement WEEKLY (émargement, présence). |
| **Opportunity** | Opportunité publiée (appel à projets, concours, formation, autre). Une opportunité proposée depuis le site public est stockée en brouillon avec le nom et le contact du proposant. |
| **ContactMessage** | Message reçu via le formulaire de contact. |
| **AuditLog** | Journal des actions importantes (traçabilité). |
| **KpiManual** | Indicateurs manuels (partenariats, projets financés, emplois créés). |

## Cycle de vie d'un projet

```mermaid
stateDiagram-v2
    [*] --> RECEIVED
    RECEIVED --> EVALUATION
    EVALUATION --> ORIENTED
    ORIENTED --> ACCOMPANIED
    ACCOMPANIED --> INTRODUCED
    INTRODUCED --> PRESENTED
    PRESENTED --> FOLLOWUP
    FOLLOWUP --> CLOSED
    CLOSED --> [*]
```

## Cycle de vie d'une mise en relation

```mermaid
stateDiagram-v2
    [*] --> REQUESTED
    REQUESTED --> APPROVED_BY_ADMIN
    APPROVED_BY_ADMIN --> ACCEPTED_BY_FOUNDER
    APPROVED_BY_ADMIN --> REJECTED
    ACCEPTED_BY_FOUNDER --> [*]
    REJECTED --> [*]
```

> Source de vérité : `prisma/schema.prisma`. Toute évolution du modèle doit être répercutée dans ce diagramme.
