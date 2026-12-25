---
title: "SCI, location meublée et facturation électronique 2026-2027"
description: "Location nue exonérée, option TVA ou meublé para-hôtelier : obligations exactes des SCI et bailleurs en réception, émission et e-reporting."
category: Réglementation
date: 2027-02-16
updated: 2027-02-16
---

Le régime IR ou IS d'une SCI ne détermine pas son entrée dans la facturation électronique. Selon la fiche pratique de la DGFiP, seul compte l'assujettissement à la TVA (article 289 bis du CGI) : une SCI non assujettie reste hors du dispositif, une SCI assujettie mais exonérée doit recevoir via plateforme agréée (PA) depuis le 1er septembre 2026, et une SCI soumise à la TVA émet aussi au 1er septembre 2027 (ou depuis septembre 2026 pour les GE et ETI).

## En bref

- L'option à l'IR ou à l'IS ne change rien au périmètre de la réforme : tout dépend de l'assujettissement à la TVA et de la nature des loyers.
- Une SCI dédiée à la location nue d'habitation ou à la mise à disposition gratuite aux associés, sans option TVA, reste en principe hors TVA, donc hors e-invoicing et hors e-reporting.
- Une SCI assujettie mais exonérée (par exemple certaines locations visées à l'article 261 D du CGI exercées dans un cadre économique reconnu) doit déjà recevoir ses factures fournisseurs via une PA depuis le 1er septembre 2026, sans émettre sur ses loyers exonérés.
- Une SCI ayant opté pour la TVA sur des locaux professionnels nus (article 260 2° du CGI) ou exerçant une activité para-hôtelière reçoit depuis septembre 2026 et émet au 1er septembre 2027 (plus e-reporting B2C le cas échéant).
- Les quittances de loyer adressées à des particuliers ne sont jamais des factures B2B : elles relèvent au plus de l'e-reporting si la location est taxable.

## Location nue, meublé, option TVA et para-hôtellerie

La confusion la plus courante oppose non-assujettissement et exonération. Une structure non assujettie se situe hors du champ de la TVA ; une structure exonérée exerce une activité économique dans le champ, mais sans collecter la taxe.

| Situation du bailleur | Statut TVA habituel | Réception PA (depuis 01/09/2026) | Émission B2B / e-reporting |
|---|---|---|---|
| Mise à disposition gratuite aux associés | Non assujettie | Non | Non |
| Location nue d'habitation (gestion privée) | Non assujettie ou exonérée (art. 261 D CGI) | Non si non assujettie ; oui si assujettie exonérée | Non sur les loyers exonérés |
| Locaux pro nus sans option TVA | Non assujettie ou exonérée | Non si non assujettie ; oui si assujettie exonérée | Non sur les loyers exonérés |
| Meublé d'habitation sans services | Exonérée (art. 261 D 4° CGI) | Oui si reconnue assujettie exonérée | Non sur les loyers exonérés |
| Locaux pro avec option TVA (art. 260 2° CGI) | Assujettie (ou franchise en base) | Oui | Oui (01/09/2027 PME/TPE ; 01/09/2026 GE/ETI) |
| Meublé para-hôtelier ou résidence services | Assujettie soumise TVA (art. 261 D 4° b CGI) | Oui | Oui (B2B e-invoicing, B2C e-reporting) |

La frontière entre gestion privée et activité économique dépend de chaque dossier, ce qui rejoint le principe détaillé pour les [associations loi 1901 face à la facturation électronique](/blog/facturation-electronique-association-loi-1901).

## Quels flux passent en électronique pour un bailleur taxable ?

Pour les baux commerciaux conclus avec une entreprise assujettie en France, chaque avis d'échéance valant facture devra transiter en format structuré (Factur-X, UBL ou CII) via la PA au 1er septembre 2027 (ou déjà depuis septembre 2026 pour les GE et ETI). Les refacturations de charges et de taxe foncière soumises à TVA suivent le même circuit.

Pour des séjours para-hôteliers facturés à des particuliers, aucune facture électronique n'est envoyée au client : les montants HT et la TVA remontent par l'e-reporting, détaillé dans [l'e-reporting, sa définition et ses obligations](/blog/e-reporting-definition-obligations). Un bailleur mixte (un logement nu exonéré et un local commercial avec option TVA) reçoit par PA pour toute sa structure, mais n'émet électroniquement que sur ses opérations taxables. Les appels de fonds aux associés en compte courant restent hors champ.

## Exemple illustratif : deux SCI aux obligations opposées

Prenons un exemple illustratif en février 2027 avec deux SCI fictives.

La SCI des Tilleuls loue nus deux logements à des particuliers pour 22 800 € par an, sans option TVA ni activité annexe. Elle reste en principe hors TVA, émet des quittances classiques et n'a rien à transmettre en septembre 2027. Côté dépenses (travaux, assurance, syndic), ses fournisseurs vérifient sa fiche d'assujettissement : tant qu'elle demeure non assujettie, elle continue à recevoir du papier ou du PDF.

La SCI du Canal loue un entrepôt 48 000 € HT par an à une PME française avec option TVA (article 260 2° du CGI). Classée petite structure, elle doit déjà disposer d'une PA de réception depuis le 1er septembre 2026 pour les factures de son comptable, de son assureur et des artisans. Au 1er septembre 2027, ses appels de loyers mensuels taxés et ses refacturations de charges partiront en format structuré par cette PA.

## Checklist avant septembre 2027

1. Vérifiez votre mémento fiscal sur impots.gouv.fr ou auprès de votre SIE : non assujettie, exonérée ou redevable de la TVA.
2. Ne confondez pas numéro SIREN et assujettissement TVA, ni impôt sur les sociétés et TVA.
3. Si la SCI est assujettie (même exonérée), rattachez sa réception à un opérateur de la [liste des plateformes agréées](/blog/liste-plateformes-agreees-pa-pdp).
4. Listez les baux avec option TVA soumis à l'échéance de septembre 2027 selon le [calendrier de la facturation électronique](/blog/calendrier-facturation-electronique-obligatoire).
5. Pour des appels de loyers commerciaux créés sous Word ou Excel, convertissez le PDF en Factur-X via [FacturXPro](/#upload) avant dépôt sur votre PA : 3 conversions gratuites/mois sans inscription (Découverte, profil BASIC) ou 100 à 19 €/mois (Pro, EN 16931, Mistral AI en France sans stockage ; FacturXPro n'est pas une PA).

Deux erreurs reviennent souvent : attendre septembre 2027 alors qu'une option TVA imposait la réception dès septembre 2026, ou payer une PA pour une SCI strictement patrimoniale dédiée à la location nue non taxée.

## Questions fréquentes

### Une SCI à l'IS qui loue un logement nu est-elle soumise à l'émission électronique ?

Non sans option TVA ni activité taxable. L'impôt sur les sociétés (IS) ne rend pas une SCI assujettie à la TVA : non assujettie, elle reste hors champ ; reconnue assujettie mais exonérée, seule la réception par PA s'applique depuis septembre 2026.

### Un bailleur LMNP classique doit-il émettre des factures électroniques ?

La location meublée d'habitation sans services para-hôteliers est exonérée (art. 261 D 4° du CGI), donc dispensée d'e-invoicing et d'e-reporting sur les loyers. Si le bailleur a un SIREN et est reconnu assujetti exonéré, la réception par PA reste obligatoire depuis le 1er septembre 2026.

### La location de parkings isolés change-t-elle le statut d'une SCI ?

Oui. Hors lien étroit avec un logement exonéré, la location d'emplacements de stationnement est en principe taxable. Si elle rend la SCI assujettie (redevable ou en franchise en base), la réception par PA s'applique depuis septembre 2026 et l'émission au 1er septembre 2027.

### Comment vérifier si ma SCI est rattachée à l'annuaire central ?

Contrôlez d'abord votre situation TVA dans votre espace professionnel impots.gouv.fr, puis vérifiez votre fiche auprès de la PA choisie. Une SCI assujettie sans PA de réception déclarée s'expose au blocage des factures fournisseurs.
