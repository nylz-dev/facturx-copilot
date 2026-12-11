---
title: "Convertir une facture PDF en Factur-X : le guide pas à pas"
description: "Comment transformer une facture PDF (native ou scannée) en Factur-X conforme EN 16931 en 30 secondes, sans changer de logiciel. Étapes, vérifications et erreurs à éviter."
category: Tutoriel
date: 2026-10-15
updated: 2026-12-11
---

Vous facturez avec Word, Excel, Canva ou un vieux logiciel qui n'exporte que des PDF ? Vous pouvez quand même produire des factures Factur-X, le format hybride PDF + XML accepté par la réforme de la facturation électronique, sans changer d'outil.

## Ce que fait la conversion

Convertir un PDF en Factur-X se fait en trois temps :

1. Lire les données de la facture : vendeur, client, SIREN, numéro, dates, lignes, TVA, totaux, IBAN.
2. Générer avec ces données un fichier XML conforme à la norme européenne EN 16931 (syntaxe CII).
3. Transformer le PDF en PDF/A-3 et y intégrer le XML sous le nom `factur-x.xml`, avec les métadonnées attendues.

Vous obtenez un seul fichier PDF. À l'œil, il est identique à l'original, mais les logiciels comptables et les plateformes agréées peuvent en lire les données.

## Méthode en 3 étapes avec FacturXPro

1. Déposez votre facture PDF sur [la page d'accueil](/#upload). Les PDF natifs sont acceptés, les PDF scannés aussi.
2. L'IA extrait les données : le modèle de Mistral AI (entreprise française, serveurs en Europe) lit la facture et remplit chaque champ. Sur les offres payantes, vous pouvez vérifier et corriger les champs avant la génération.
3. Téléchargez votre Factur-X. Le fichier est généré en profil BASIC (EN 16931 sur les offres Pro et Cabinet), et rien n'est stocké sur nos serveurs.

Avec l'offre Découverte, vous convertissez 3 factures par mois gratuitement. Pour la plupart des [auto-entrepreneurs](/blog/facturation-electronique-auto-entrepreneur), c'est assez pour tester leurs factures.

## Les points à vérifier avant d'envoyer

Même quand l'extraction se passe bien, relisez en priorité :

- le SIREN du vendeur et celui du client, sans lesquels la facture ne peut pas être acheminée ;
- le numéro de facture, qui doit être unique et chronologique ;
- le taux de TVA de chaque ligne, car un taux mal lu fausse les totaux du XML ;
- les totaux HT, TVA et TTC, qui doivent correspondre exactement entre le PDF et le XML ;
- les [nouvelles mentions obligatoires](/blog/nouvelles-mentions-obligatoires-factures) : adresse de livraison, nature des opérations, option TVA sur les débits.

## Les erreurs fréquentes

La plus courante consiste à utiliser un profil MINIMUM ou BASIC WL. Ces profils ne contiennent pas les lignes de facture et ne suffisent pas pour la réforme (voir [les profils Factur-X](/blog/factur-x-definition-profils)).

Autre piège : modifier le PDF après la conversion. Toute modification casse la cohérence entre le PDF et le XML, donc il faut régénérer le fichier.

Enfin, le format ne fait pas tout. Dans le cadre de la réforme, les factures B2B doivent aussi transiter par une [plateforme agréée](/blog/plateforme-agreee-pa-pdp-choisir).

## Que faire du fichier Factur-X ?

Une fois la facture convertie, vous pouvez l'envoyer à votre client, la transmettre à votre expert-comptable, ou la déposer sur votre plateforme agréée si celle-ci accepte l'import de fichiers Factur-X. Si vous avez beaucoup de factures à traiter, l'offre Cabinet donne accès à une API REST de conversion.

## Questions fréquentes

### Peut-on convertir gratuitement un PDF en Factur-X ?

Oui. FacturXPro convertit 3 factures par mois gratuitement, sans inscription. Les offres payantes ajoutent la correction des champs, le profil EN 16931 et l'export XML séparé.

### Une facture scannée peut-elle devenir une facture Factur-X ?

Oui : la reconnaissance de caractères (OCR) de Mistral AI lit les factures scannées et en extrait les données. Pensez quand même à vérifier les montants après l'extraction.

### Le fichier Factur-X généré est-il conforme EN 16931 ?

Le XML est généré selon la spécification Factur-X 1.0 en profil BASIC, conforme à la norme EN 16931, puis intégré dans un PDF/A-3.

### Mes factures sont-elles conservées ?

Non. Le traitement se fait en mémoire, et les fichiers ne sont pas stockés après la conversion.
