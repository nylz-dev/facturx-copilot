---
title: "API de conversion PDF vers Factur-X : intégration ERP"
description: "Points d'accès POST /api/v1/convert, authentification, formats PDF, JSON et XML, codes HTTP : intégrer la conversion Factur-X dans un ERP."
category: Factur-X
date: 2027-03-12
updated: 2027-03-12
---

Une API de conversion PDF vers Factur-X permet à un ERP ou un outil interne de transformer des factures PDF en fichiers PDF/A-3 avec XML conforme à EN 16931, sans refondre son moteur d'édition. Sur FacturXPro, cette API REST expose trois routes sous `/api/v1/` (`convert`, `profiles` et `health`), incluses en volume illimité dans l'offre Cabinet / API à 49 €/mois. FacturXPro opère en amont : ce n'est pas une plateforme agréée (PA) et l'API ne transmet aucune facture sur le réseau fiscal.

## En bref

- `POST /api/v1/convert` reçoit un PDF (`multipart/form-data`, champ `file`, max 10 Mo) et renvoie un Factur-X PDF/A-3, un XML CII brut ou un JSON structuré selon le paramètre `output`.
- L'authentification accepte une clé de licence (`x-licence-key`), une clé statique serveur (`x-api-key` ou `Authorization: Bearer`) ou l'en-tête RapidAPI (`x-rapidapi-proxy-secret`).
- L'extraction utilise Mistral AI en France sans stockage des PDF ni des champs extraits, avec un timeout serveur de 60 secondes (`maxDuration = 60`).
- `GET /api/v1/health` sert à la supervision et `GET /api/v1/profiles` décrit les profils Factur-X.
- L'API v1 génère le profil `BASIC` : contrôlez toujours les en-têtes `X-PDFA-Font-Warning` et `X-Facturx-Data-Warning` avant dépôt sur une PA.

## Endpoints de l'API FacturXPro

Avant de développer votre connecteur, vérifiez ce que renvoie chaque route de la version `1.0.0`.

| Méthode et route | Rôle | Entrée | Réponse |
|---|---|---|---|
| `POST /api/v1/convert` | Convertir un PDF en Factur-X | `multipart/form-data`, champ `file` (`application/pdf`, max 10 Mo) et `?output=pdf\|json\|xml` | Binaire PDF/A-3, JSON structuré ou XML CII |
| `GET /api/v1/convert` | Fiche descriptive | Aucune | JSON sur les endpoints et le standard |
| `GET /api/v1/health` | Disponibilité | Aucune | `{ status: "ok", timestamp, version: "1.0.0", service }` |
| `GET /api/v1/profiles` | Référentiel des profils | Aucune | Statut de `MINIMUM`, `BASIC_WL`, `BASIC` (actif), `EN16931` (annoncé ensuite), `EXTENDED` |

Sur cette API v1, seul le profil `BASIC` est actif par défaut. Si votre ERP exige un profil `EN 16931` étendu pour des flux complexes, complétez les balises à partir de la sortie `output=json` ou `output=xml`. Le périmètre de chaque niveau est résumé dans le guide des [profils Factur-X](/blog/factur-x-definition-profils).

## Paramètre output : choisir entre PDF, JSON et XML

Le paramètre `?output=` sur `POST /api/v1/convert` adapte la réponse au rôle de votre ERP :

- `output=pdf` (défaut) : retourne le binaire `application/pdf` avec les en-têtes `X-Invoice-Number`, `X-Total-TTC`, `X-Invoice-Date`, `X-Extraction-Method` et `X-Facturx-Profile`.
- `output=json` : retourne `success`, `invoice` (numéro, dates, devise, vendeur, acheteur, lignes, notes, IBAN, BIC), `totals` (`totalHT`, `totalTVA`, `totalTTC`, `vatBreakdown`), `xml` et `metadata`. Utile pour réconcilier les montants avant émission.
- `output=xml` : retourne le XML brut UN/CEFACT CII (`application/xml; charset=utf-8`), pratique si votre système embarque déjà le XML dans son propre PDF/A-3.

En sortie `pdf`, journalisez deux en-têtes d'alerte : `X-PDFA-Font-Warning` (polices non embarquées dans le PDF source) et `X-Facturx-Data-Warning` (écarts de conformité repérés avant envoi vers la PA).

## Appel cURL et gestion des codes HTTP

Exemple d'appel depuis un job serveur avec une clé issue d'un abonnement direct Cabinet / API :

```bash
curl -X POST "https://facturexpro.fr/api/v1/convert?output=pdf" \
  -H "x-licence-key: VOTRE_CLE_LICENCE" \
  -F "file=@facture-2027-042.pdf;type=application/pdf" \
  -D en-tetes.txt \
  -o facturx-2027-042.pdf
```

| Code HTTP | Code interne | Action recommandée dans l'ERP |
|---|---|---|
| `200` | (succès) | Lire les en-têtes d'avertissement, puis archiver ou pousser vers la PA |
| `400` | `missing_file`, `invalid_type`, `file_too_large` | Corriger l'envoi (champ `file`, MIME PDF ou taille <= 10 Mo) |
| `401` | `unauthorized` | Vérifier la clé dans les en-têtes |
| `402` | `quota_exceeded` | Quota mensuel atteint sur une formule plafonnée (`used` et `limit` renvoyés) : suspendre la file et alerter l'administrateur |
| `422` | `extraction_failed`, `no_lines` | Numéro, date, vendeur ou lignes absents : basculer en contrôle manuel |
| `500` | `internal_error` | Erreur ponctuelle : journaliser et réessayer avec délai progressif |

## Intégrer l'API dans une chaîne ERP avant la PA

L'API prépare le document sans remplacer la plateforme agréée décrite dans l'article sur [le PPF et les plateformes agréées](/blog/ppf-portail-public-evolution-plateforme-agreee). Le flux cible suit quatre étapes :

1. L'ERP génère le PDF habituel et l'envoie vers `POST /api/v1/convert?output=pdf` (ou `json` pour vérification automatique).
2. Le serveur rapproche les totaux retournés avec la comptabilité et examine tout `X-Facturx-Data-Warning`.
3. Un contrôle externe vérifie la conformité PDF/A-3 et Schematron, selon le guide pour [valider un fichier Factur-X](/blog/valider-fichier-factur-x-conformite-pdf-a3), afin d'écarter les [erreurs XML CII EN 16931](/blog/erreurs-xml-cii-en16931-rejet-facture).
4. Le connecteur dépose le fichier validé sur la PA, qui gère le routage, l'e-reporting éventuel et les statuts.

Pour les équipes comptables qui convertissent des lots fournisseurs ou clients, cette architecture prolonge le guide sur le [traitement Factur-X par lots en cabinet comptable](/blog/cabinet-comptable-factur-x-traitement-lots). Les formules (Découverte gratuit 3 conversions/mois sans inscription, Pro 19 €/mois 100 conversions, Cabinet / API 49 €/mois illimité + API REST) figurent sur la page [tarifs FacturXPro](/#pricing).

## Précautions d'exploitation

Fixez un timeout HTTP client d'au moins 60 secondes pour les PDF scannés de plusieurs pages et limitez la concurrence pour simplifier la reprise sur erreur `422` ou `500`. Ajoutez un contrôle périodique sur `GET /api/v1/health` pour surveiller la disponibilité (`status`, `timestamp`, `version` et `service`) avant le lancement d'un traitement par lots nocturne.

En sortie `output=json`, utilisez directement les champs retournés (`invoice.number`, `invoice.date`, `invoice.dueDate`, `totals.vatBreakdown` et `metadata.extractionMethod`) pour tracer dans vos journaux internes si la facture provenait d'un PDF natif ou d'un scan OCR, puis conservez le détail d'éventuelles anomalies signalées par `X-Facturx-Data-Warning`. Pour les déploiements passant par RapidAPI, l'authentification repose sur `x-rapidapi-proxy-secret` ; en accès direct serveur à serveur, stockez `x-licence-key` ou `x-api-key` dans les variables d'environnement serveur, jamais côté navigateur. Archivez localement le PDF d'origine, le Factur-X retourné et la réponse de la PA, car FacturXPro ne conserve aucun fichier.

## Questions fréquentes

### L'API FacturXPro envoie-t-elle la facture au client final ou au PPF ?

Non. FacturXPro n'est pas une PA. L'API produit le Factur-X (PDF/A-3 + XML) ou les données structurées, puis votre connecteur transmet le fichier à votre plateforme agréée.

### Peut-on soumettre des images JPG ou PNG directement à l'endpoint de conversion ?

Non. L'API exige le type MIME `application/pdf` et 10 Mo maximum. Convertissez d'abord les scans image en PDF avant l'appel.

### Quelle différence entre les clés x-licence-key et x-api-key ?

`x-licence-key` identifie un abonnement direct Cabinet / API souscrit sur facturexpro.fr. `x-api-key` (ou `Authorization: Bearer`) correspond aux clés statiques dédiées aux intégrations serveur à serveur.

### Faut-il revérifier les totaux retournés par l'API ?

Oui. Même si l'API ajuste un écart d'arrondi inférieur à 1 € sur la dernière ligne lorsque le total HT déclaré diffère de la somme calculée, comparez toujours les montants extraits à votre base interne avant émission sur la PA.
