---
title: "Avoir et facture rectificative en facturation électronique"
description: "Corriger une facture électronique déjà transmise : différence entre rejet, refus, avoir et facture rectificative, mentions XML et erreurs à éviter."
category: Réglementation
date: 2027-01-15
updated: 2027-01-15
---

Une facture électronique transmise via une plateforme agréée (PA, ex-PDP) ne se supprime jamais et ne s'écrase pas sous le même numéro. Pour corriger une erreur de prix, de quantité, de TVA ou de référence après l'envoi, il faut émettre un avoir électronique (total ou partiel) ou une facture rectificative liée au document d'origine, par le même circuit de plateformes agréées.

## En bref

- L'immuabilité comptable et la numérotation chronologique continue interdisent de modifier ou de réémettre une facture électronique déjà acceptée sous le même numéro.
- Le choix de la correction dépend du moment où l'erreur est détectée : avant l'envoi, après un rejet technique par la PA, après un refus motivé du client ou après validation.
- En format structuré Factur-X, UBL ou CII, la nature du document se déclare via un code type UNTDID 1001 (par exemple `380` facture commerciale, `381` avoir, `384` facture rectificative, selon la spécification externe de la DGFiP).
- Le numéro de la facture rectifiée fait partie des 26 données fiscales obligatoires depuis le 1er septembre 2026 ; la date de la facture rectifiée s'ajoute aux 34 données obligatoires au 1er septembre 2027.
- Un avoir ne prend pas la forme d'une facture commerciale à montant négatif : il s'agit d'un type de document distinct avec montants positifs selon la norme EN 16931.

## Quelle correction selon l'état de la facture

La marche à suivre dépend directement du statut visible dans le [cycle de vie d'une facture électronique](/blog/cycle-de-vie-facture-electronique-statuts).

| Situation constatée | La facture a-t-elle atteint la comptabilité client ? | Action à mener |
|---|---|---|
| Erreur repérée avant le dépôt sur la PA | Non | Corriger dans le logiciel source et régénérer le Factur-X ou le XML avant transmission |
| Facture « Rejetée » par une PA (erreur technique, format, SIREN manquant) | Non (rejet en transit) | Corriger l'anomalie et réémettre selon la politique de numérotation du logiciel et de la PA |
| Facture « Refusée » par le client (mauvais destinataire, doublon) | Refus définitif | Laisser la trace du refus, puis émettre un avoir si nécessaire selon la comptabilité et une nouvelle facture au bon client |
| Facture « En litige » ou « Suspendue » | En attente | Fournir le justificatif s'il s'agit d'un manque documentaire, ou émettre un avoir si l'erreur de montant est confirmée |
| Erreur découverte après « Approuvée » ou « Encaissée » | Oui | Émettre un avoir (partiel ou total) suivi si besoin d'une nouvelle facture, ou une facture rectificative |

Ce tableau rappelle la frontière nette entre un rejet technique, un refus motivé et un désaccord commercial, expliquée dans le guide pour [recevoir et refuser une facture électronique](/blog/recevoir-refuser-facture-electronique).

## Avoir partiel ou avoir total plus nouvelle facture

Lorsque la facture initiale comporte une erreur de montant, deux schémas comptables coexistent.

L'avoir partiel convient quand le reste de la facture est exact (remise oubliée, retour partiel, erreur sur une ligne). La facture initiale reste en comptabilité et l'avoir porte sur l'écart HT et la TVA correspondante.

L'avoir total suivi d'une nouvelle facture annule la facture erronée et la remplace par un nouveau numéro séquentiel. Beaucoup de services comptables préfèrent ce schéma à la facture rectificative (« annule et remplace »), car il clarifie le calcul automatique de la TVA.

## Exemple illustratif : corriger une erreur de prix unitaire

Prenons un exemple illustratif. Une PME émet le 10 janvier 2027 une facture `F-2027-014` pour 20 licences matérielles à `120 € HT` au lieu de `100 € HT` convenus sur le devis, avec TVA à `20 %`.
- Montant facturé à tort : `2 400 € HT` + `480 € TVA` = `2 880 € TTC`.
- Montant réellement dû : `2 000 € HT` + `400 € TVA` = `2 400 € TTC`.
- Écart à régulariser : `400 € HT` + `80 € TVA` = `480 € TTC`.

Option A (avoir partiel) : émission d'un avoir `AV-2027-003` (code `381` selon la spécification externe de la DGFiP) de `400 € HT` + `80 € TVA` = `480 € TTC` référençant `F-2027-014` (`10/01/2027`). Le client règle `2 400 € TTC`.

Option B (avoir total + nouvelle facture) : `AV-2027-003` de `2 400 € HT` (`2 880 € TTC`), puis nouvelle facture `F-2027-015` de `2 000 € HT` (`2 400 € TTC`). La différence de `80 €` de TVA est régularisée selon la période fiscale.

## Ce que doit contenir le XML d'un avoir ou d'une facture rectificative

En plus des [nouvelles mentions obligatoires](/blog/nouvelles-mentions-obligatoires-factures) (SIREN vendeur et client, catégorie d'opération, adresse de livraison si distincte, option TVA sur les débits), un document rectificatif exige des champs structurés spécifiques.

1. Code type UNTDID 1001 : `380` (facture), `381` (avoir), `384` (rectificative), selon la spécification externe de la DGFiP.
2. Numéro de la facture d'origine, déjà inclus dans les 26 données transmises depuis septembre 2026 ([données transmises à l'administration](/blog/donnees-facture-transmises-administration)).
3. Date de la facture d'origine, ajoutée aux 34 données obligatoires au 1er septembre 2027.
4. Ventilation exacte de TVA et motif de rectification.

Contrôlez le fichier avant dépôt grâce au guide pour [valider un fichier Factur-X](/blog/valider-fichier-factur-x-conformite-pdf-a3). Un avoir PDF créé sur Word ou Excel peut passer par [FacturXPro](/#upload) (3 conversions gratuites/mois sans inscription ; 100 conversions à 19 €/mois en Pro avec EN 16931, extraction Mistral AI en France et non-stockage), puis être transmis par votre PA (FacturXPro n'est pas une PA).

## Erreurs fréquentes à éviter sur les avoirs électroniques

La faute technique la plus courante consiste à créer un avoir comme une facture ordinaire (code `380`) portant un signe moins devant les montants. De nombreuses règles EN 16931 et plateformes agréées rejettent ces signes inversés ou interprètent mal la ventilation de TVA.

Deuxième erreur : utiliser la même séquence numérique pour un avoir sans distinguer clairement le type de document, ou réutiliser un numéro déjà passé par la PA. Même une séquence dédiée (`AV-2027-XXX`) reste valable dès lors qu'elle est continue, chronologique et sans trou ni doublon.

Enfin, oublier d'envoyer l'avoir à travers la plateforme agréée est un défaut de conformité dès que votre entreprise est soumise à l'émission électronique (depuis septembre 2026 pour les GE/ETI, au 1er septembre 2027 pour les PME/TPE). Un avoir envoyé en PDF par e-mail ne régularise pas la déclaration fiscale d'une facture électronique.

## Questions fréquentes

### Peut-on modifier directement le XML d'une facture déjà transmise ?

Non. Une fois déposée et transmise à la plateforme de réception du client, une facture électronique ne doit plus être altérée. Il faut émettre un avoir électronique ou une facture rectificative avec un nouveau numéro séquentiel et la référence à la facture d'origine.

### Un avoir doit-il comporter des montants négatifs en Factur-X ?

Non dans la majorité des profils conformes à la norme EN 16931 : un avoir utilise le code type de document 381 (selon la spécification externe de la DGFiP) et porte des montants positifs. Ce sont le code document et la logique de la plateforme qui indiquent qu'il s'agit d'un crédit qui vient en déduction.

### Faut-il mentionner la facture d'origine sur un avoir de remise de fin d'année ?

Lorsque l'avoir se rapporte à une facture précise, le numéro (et à partir du 1er septembre 2027 la date) de la facture rectifiée doit figurer dans le flux structuré. Pour un avoir global lié à plusieurs factures ou à une ristourne annuelle, reportez-vous au paramétrage de votre logiciel et aux précisions de la spécification externe de la DGFiP sur les références multiples.

### Quelle différence entre un refus client et un avoir ?

Le refus est une décision définitive du client sur une facture qu'il estime ne pas devoir recevoir (mauvais destinataire, doublon), exercée avant acceptation. L'avoir est un document comptable et fiscal émis par le fournisseur pour annuler ou réduire une facture déjà émise et comptabilisée.
