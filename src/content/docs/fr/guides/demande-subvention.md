---
title: Demande de subvention
description: Les grandes étapes d'une demande de subvention pour un projet des industries culturelles, expliquées avec des schémas.
---

Ce guide explique, étape par étape, comment se passe une **demande de subvention** pour un projet culturel (musique, édition, arts visuels, cinéma, jeu vidéo, métiers d'art...). Une subvention est une **somme d'argent donnée par un organisme public** pour aider un projet : elle ne se rembourse pas, mais elle doit servir au projet prévu.

:::note[Exemple général]
Ce guide décrit un **parcours type**. Chaque financeur (Conseil des arts du Canada, CALQ, SODEC, ville, MRC...) a ses propres règles, montants et dates limites : lisez toujours son programme avant de commencer.
:::

## Le parcours en un coup d'œil

```mermaid
flowchart TD
  A["Idée de projet"]:::person --> B["Trouver un programme<br/>de financement"]:::external
  B --> C{"Mon projet est-il<br/>admissible ?"}
  C -- Non --> B
  C -- Oui --> D["Préparer le dossier :<br/>description, budget,<br/>calendrier, CV, lettres"]:::data
  D --> E["Déposer la demande<br/>avant la date limite"]
  E --> F["Analyse par<br/>le financeur et un jury"]:::external
  F --> G{"Décision"}
  G -- Refusée --> H["Lire les commentaires,<br/>améliorer le dossier"]:::risk
  H --> E
  G -- Acceptée --> I["Signer l'entente,<br/>recevoir le 1er versement"]:::new
  I --> J["Réaliser le projet"]:::new
  J --> K["Envoyer le rapport final,<br/>recevoir le solde"]:::data
```

## Qui fait quoi

```mermaid
sequenceDiagram
  participant P as Porteur de projet
  participant F as Financeur
  participant J as Jury
  P->>F: Questions sur le programme
  F-->>P: Conseils et admissibilité
  P->>F: Dépôt du dossier complet
  F->>J: Transmission des dossiers admissibles
  J-->>F: Évaluation et recommandation
  F-->>P: Lettre de décision
  P->>F: Entente signée
  F-->>P: Premier versement
  P->>F: Rapport final et pièces justificatives
  F-->>P: Versement du solde
```

## Calendrier type

Il faut souvent compter **près d'un an** entre la première idée et la fin du projet. L'analyse des dossiers prend à elle seule plusieurs mois.

```mermaid
gantt
  title Exemple de calendrier sur un an
  dateFormat YYYY-MM-DD
  axisFormat %b
  section Préparation
  Chercher un programme       :a1, 2027-01-01, 30d
  Monter le dossier           :a2, after a1, 45d
  section Dépôt
  Date limite de dépôt        :milestone, m1, after a2, 0d
  Analyse et jury             :a3, after a2, 90d
  section Projet
  Réalisation                 :a4, after a3, 150d
  Rapport final               :a5, after a4, 30d
```

## Exemple de budget

Un financeur paie rarement **tout** le projet. Il demande souvent que le budget montre d'autres sources d'argent : autres subventions, revenus prévus (ventes, billets), et votre propre apport (argent ou temps de travail).

```mermaid
pie title D'où vient l'argent (exemple de projet de 20 000 $)
  "Subvention principale" : 10000
  "Autre subvention" : 4000
  "Revenus prévus" : 3000
  "Apport du porteur" : 2000
  "Commandites" : 1000
```

## Les étapes en détail

### 1. Trouver le bon programme

1. Faites la liste des financeurs possibles : fédéral, provincial, municipal, fondations privées.
2. Lisez le **guide du programme** : qui peut demander, quels projets, quels montants, quelle date limite.
3. En cas de doute, **appelez l'agent du programme** : c'est son rôle de vous conseiller.

### 2. Préparer le dossier

1. **Description du projet** : quoi, pourquoi, pour qui, avec qui. Restez clair et concret.
2. **Budget** : dépenses et revenus doivent être **équilibrés** (le total des revenus égale le total des dépenses).
3. **Calendrier** : les grandes étapes et leurs dates.
4. **Pièces jointes** : CV, exemples de réalisations (portfolio), lettres d'appui, devis.

### 3. Déposer la demande

1. Déposez en ligne, sur le portail du financeur, **quelques jours avant** la date limite (les portails ralentissent le dernier jour).
2. Gardez une copie complète de votre dossier et l'accusé de réception.

### 4. Après la décision

- **Acceptée** : lisez et signez l'entente, notez les dates de rapport, gardez toutes vos factures.
- **Refusée** : demandez les commentaires du jury. Un refus est fréquent : améliorez le dossier et redéposez à la prochaine date limite.

## Fiche récapitulative

Cette fiche résume les documents à préparer. Imprimez-la pour cocher au fur et à mesure.

<div class="safety-sheet">

<button type="button" class="safety-print" data-print-sheet>Imprimer</button>

<div class="safety-sheet-header">
  <p class="safety-sheet-kicker">Fiche récapitulative</p>
  <p class="safety-sheet-machine">Demande de subvention (projet culturel)</p>
</div>

#### Avant de commencer

- ☐ Programme choisi et guide du programme lu
- ☐ Admissibilité vérifiée (personne, organisme, type de projet)
- ☐ Date limite notée dans l'agenda

#### Le dossier

- ☐ Description du projet (objectifs, public, partenaires)
- ☐ Budget équilibré (dépenses = revenus)
- ☐ Calendrier de réalisation
- ☐ CV des personnes clés
- ☐ Portfolio ou exemples de réalisations
- ☐ Lettres d'appui et devis

#### Le dépôt

- ☐ Dossier relu par une autre personne
- ☐ Dépôt fait quelques jours avant la date limite
- ☐ Copie du dossier et accusé de réception conservés

#### Après la décision

- ☐ Entente lue et signée
- ☐ Factures et preuves de dépenses conservées
- ☐ Rapport final envoyé à temps

</div>
