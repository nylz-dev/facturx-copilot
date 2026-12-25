---
title: "Sous-traitance BTP et autoliquidation de TVA en Factur-X"
description: "Article 283-2 nonies du CGI, code TVA AE en EN 16931 et mention Autoliquidation : émettre une facture de sous-traitance BTP conforme en 2027."
category: Réglementation
date: 2027-03-09
updated: 2027-03-09
---

En sous-traitance du bâtiment pour un preneur assujetti à la TVA, la facture s'établit hors taxes avec la mention « Autoliquidation », sans TVA facturée par le sous-traitant (article 283-2 nonies du CGI). Avec la réforme de la facturation électronique, cette opération reste pleinement soumise à l'e-invoicing B2B domestique : réception obligatoire déjà en vigueur depuis le 1er septembre 2026, émission active depuis cette date pour les grandes entreprises et ETI, et à compter du 1er septembre 2027 pour les PME, TPE et micro-entreprises.

## En bref

- L'autoliquidation en sous-traitance BTP découle de l'article 283-2 nonies du CGI : le donneur d'ordre assujetti déclare et acquitte la TVA à la place du sous-traitant.
- Une facture sous-traitée reste une facture B2B domestique qui transite par une plateforme agréée (PA) au format Factur-X, UBL ou CII.
- Dans la norme EN 16931 (XML CII de Factur-X), les lignes autoliquidées portent le code catégorie de TVA `AE` avec un taux à `0 %`, jamais le code standard `S`.
- La mention « Autoliquidation » figure sur le PDF lisible et dans le motif d'exonération du XML (`BT-120`).
- Les prestations exclues du dispositif (fournitures sans pose, études intellectuelles isolées) restent soumises à la TVA normale.

## Ce que couvre l'article 283-2 nonies du CGI

Ce mécanisme s'applique aux travaux de construction, de réparation, de nettoyage, d'entretien, de transformation et de démolition réalisés sur un bien immobilier par un sous-traitant pour le compte d'un preneur assujetti à la TVA. La taille juridique importe peu : entreprise individuelle, SASU ou société de gros œuvre relèvent de la règle dès lors que la prestation porte sur des travaux immobiliers sous-traités.

| Situation sur le chantier | Régime de TVA | Code XML (EN 16931) | Canal cible |
|---|---|---|---|
| Travaux sous-traités avec pose pour une entreprise assujettie | Autoliquidation (art. 283-2 nonies CGI) | `AE`, taux `0` | E-invoicing via PA |
| Fourniture seule de matériaux sans pose | TVA normale (20 % en général) | `S`, taux `20` | E-invoicing via PA |
| Étude intellectuelle seule (plan, bureau d'études) | TVA normale | `S`, taux `20` | E-invoicing via PA |
| Travaux directs pour un particulier | TVA applicable (20 %, 10 % ou 5,5 %) | Hors e-invoicing | E-reporting B2C via PA |
| Marché public sous-traité à paiement direct | Autoliquidation si le titulaire est assujetti | `AE`, taux `0` | Chorus Pro ou PA raccordée |

Un contrat combinant fourniture et pose pour des travaux sous-traités relève en principe de l'autoliquidation. À l'inverse, une vente de matériel sans mise en œuvre reste taxée normalement. Pour les acomptes, situations de travaux et retenues de garantie du secteur, reportez-vous au guide [facturation électronique dans le BTP pour artisans et TPE](/blog/facturation-electronique-tpe-artisan-batiment).

## Coder l'autoliquidation dans un fichier Factur-X

Sur un PDF envoyé autrefois par e-mail, écrire « Autoliquidation » en pied de page suffisait visuellement. Dans Factur-X (PDF/A-3 + XML CII conforme à EN 16931), la plateforme agréée contrôle directement les balises structurées de `factur-x.xml`.

1. Choisir le code document adapté (`380` pour une facture, `381` pour un avoir) et le profil `BASIC` au minimum, ou `EN 16931` pour les références de chantier détaillées.
2. Attribuer à chaque ligne autoliquidée le code catégorie `AE` (`BT-118` / `BT-151`) et le taux `0` (`BT-119` / `BT-152`), puis reprendre ce bloc dans la ventilation globale (`ApplicableTradeTax`).
3. Renseigner « Autoliquidation » dans le motif (`BT-120`) et, si le validateur l'exige, le code `VATEX-EU-AE` (`BT-121`). Les règles `BR-AE-xx` contrôlent que la taxe du bloc `AE` vaut `0,00` et que la justification apparaît dans le XML.

Déclarer `0 %` sous le code standard `S` ou omettre la mention dans `BT-120` déclenche un rejet immédiat. Les autres anomalies de syntaxe figurent dans le catalogue des [erreurs XML CII EN 16931 qui bloquent une facture Factur-X](/blog/erreurs-xml-cii-en16931-rejet-facture).

## Mentions obligatoires de la facture sous-traitée

Le code `AE` complète les mentions légales ordinaires et les [nouvelles mentions obligatoires des factures électroniques](/blog/nouvelles-mentions-obligatoires-factures) :

- le SIREN du donneur d'ordre français (9 chiffres, schéma `0002`) et ses coordonnées complètes ;
- la catégorie d'opération (biens, services ou mixte) ;
- l'adresse du chantier si elle diffère de l'adresse du siège client ;
- la mention « Autoliquidation » et la référence à l'article 283-2 nonies du CGI (exigence de mention issue de l'annexe II, article 242 nonies A du CGI) ;
- la référence au contrat de sous-traitance et l'assurance décennale pour les métiers concernés ;
- le décompte des acomptes déjà facturés et de la retenue de garantie, selon les règles du guide sur la [facture d'acompte et de solde au format électronique](/blog/facture-acompte-solde-format-electronique).

Un sous-traitant en franchise en base de TVA (article 293 B du CGI) ne transfère pas la TVA au preneur : il indique « TVA non applicable, article 293 B du CGI » et utilise le code catégorie `E`, pas `AE`.

## Exemple illustratif d'une facture sous-traitée

Prenons un exemple illustratif : une PME de plaquisterie à Nantes (preneur assujetti, soumis à la réception depuis septembre 2026) confie en octobre 2027 la pose de cloisons à un artisan sous-traitant assujetti, pour 8 500,00 € HT.

- Total des lignes HT (`BT-106`) : `8 500,00 EUR`.
- Catégorie de TVA (`BT-118`) : `AE`, taux `0 %`, base taxable `8 500,00 EUR`, taxe `0,00 EUR`.
- Motif (`BT-120`) : « Autoliquidation, article 283-2 nonies du CGI ».
- Total TTC (`BT-112`) et net à payer (`BT-115`) : `8 500,00 EUR` (hors retenue éventuelle).

L'entreprise principale déclare elle-même la TVA applicable (1 700,00 € à 20 %) en TVA collectée et la déduit si les conditions légales sont réunies. Si le sous-traitant avait facturé 1 700,00 € de TVA par erreur, le client devrait refuser la pièce via le [cycle de vie de la facture électronique](/blog/cycle-de-vie-facture-electronique-statuts) : cette TVA facturée à tort n'est pas déductible.

## Tester ses modèles avant septembre 2027

Si votre outil BTP ne gère pas encore le code `AE`, [FacturXPro](/#upload) convertit vos PDF (natifs ou scannés) en Factur-X (PDF/A-3 + XML EN 16931) via Mistral AI en France sans stockage. L'offre Découverte inclut 3 conversions gratuites/mois sans inscription (profil BASIC), et l'offre Pro (19 €/mois, 100 conversions) autorise la correction des champs et l'export XML séparé. FacturXPro n'est pas une PA : contrôlez le code `AE`, le taux `0` et la mention dans le XML avant dépôt sur votre plateforme agréée.

## Questions fréquentes

### Un sous-traitant en franchise en base de TVA écrit-il « Autoliquidation » ?

Non. En franchise en base (article 293 B du CGI), aucune TVA n'est exigible. Il indique « TVA non applicable, article 293 B du CGI » et utilise le code catégorie `E` dans le XML.

### Que faire si une facture de sous-traitance BTP inclut par erreur de la TVA à 20 % ?

Le donneur d'ordre doit refuser la facture via sa plateforme agréée et réclamer une facture rectificative hors taxes avec la mention « Autoliquidation ». La TVA facturée à tort sous le régime de l'article 283-2 nonies du CGI n'est pas déductible pour le client.

### Une facture mixte peut-elle contenir une ligne à 20 % et une ligne autoliquidée ?

Oui, si elle couvre deux prestations distinctes (fourniture seule sans pose et travaux sous-traités). Chaque ligne porte alors son propre code (`S` à `20 %` ou `AE` à `0 %`) et la ventilation globale sépare les deux bases.

### Quand l'émission électronique devient-elle obligatoire pour un sous-traitant BTP ?

Les grandes entreprises et ETI émettent déjà au format électronique depuis le 1er septembre 2026. Les PME, TPE et micro-entreprises passent à l'émission obligatoire le 1er septembre 2027, et toutes doivent déjà recevoir les factures fournisseurs par une PA depuis septembre 2026.
