---
title: "Coût de la facturation électronique pour TPE et PME"
description: "Plateforme agréée, logiciel, conversion Factur-X et archivage : les postes de coût réels pour budgéter la mise en conformité avant septembre 2027."
category: Réglementation
date: 2027-03-19
updated: 2027-03-19
---

Le budget de mise en conformité ne se limite pas à un abonnement de plateforme agréée (PA, ex-PDP). Pour une TPE, une PME ou un indépendant, le coût total rassemble la PA, la mise à jour ou le changement de logiciel de facturation, l'éventuelle conversion PDF vers Factur-X, l'archivage légal 10 ans et le temps interne de préparation. Alors que la réception obligatoire et l'émission GE/ETI sont actives depuis le 1er septembre 2026, et que l'émission PME/TPE démarre le 1er septembre 2027, raisonner par postes évite les devis incomplets.

## En bref

- Depuis le recentrage du PPF annoncé en octobre 2024, aucune solution publique gratuite n'émet de factures B2B : il faut passer par une PA dont le prix dépend du prestataire et du volume.
- Certaines PA ou éditeurs incluent une entrée gratuite limitée (parfois en réception seule), mais facturent souvent l'émission, l'e-reporting ou la conservation longue durée.
- Sur la seule brique conversion PDF vers Factur-X, FacturXPro coûte 0 € jusqu'à 3 conversions/mois (Découverte), 19 €/mois pour 100 conversions (Pro) ou 49 €/mois en illimité avec API REST (Cabinet / API).
- Le temps interne (nettoyage des SIREN, tests, procédures) reste le poste le plus souvent oublié du budget.
- Les amendes légales (15 € par facture non électronique, 250 € par défaut d'e-reporting, plafond annuel de 15 000 € chacune) donnent la mesure du risque financier d'un retard.

## Les cinq postes budgétaires à prévoir

Les tarifs des plateformes agréées sont libres : abonnement mensuel, palier au volume ou offre groupée avec un outil comptable. Lors de vos comparatifs, isolez ces cinq lignes.

| Poste | Ce qu'il couvre | Ce qui fait varier le prix | Vigilance au devis |
|---|---|---|---|
| Plateforme agréée (PA) | Réception, émission B2B, e-reporting, annuaire | Volume, nombre de SIREN, mode d'envoi | Vérifier si e-reporting et Chorus Pro sont inclus |
| Logiciel / ERP | Devis, factures, statuts, connecteur PA | Utilisateurs, modules métiers | Confirmer si le connecteur PA est compris |
| Conversion Factur-X | PDF vers PDF/A-3 + XML EN 16931 | Volume mensuel, OCR, API | FacturXPro n'est pas une PA : prévoir la PA à part |
| Archivage 10 ans | Intégrité, piste d'audit fiable | Volume stocké, réversibilité | Vérifier les frais d'export à la résiliation |
| Préparation interne | SIREN, modèles, tests TVA | Taille de la base clients | Planifier avant l'été 2027 |

Les obligations de conservation figurent dans le guide sur l'[archivage légal des factures électroniques pendant 10 ans](/blog/archivage-legal-facture-electronique-10-ans). Pour le contexte du recentrage d'État, relisez notre article sur [le PPF et les plateformes agréées](/blog/ppf-portail-public-evolution-plateforme-agreee).

Dans votre prévisionnel, séparez bien les coûts ponctuels de la première année (audit des flux, collecte et vérification des numéros SIREN, refonte des modèles de factures, tests sur cas réels et formation courte des équipes) des coûts récurrents mensuels ou annuels (abonnement PA, logiciel métier, conversion Factur-X selon le volume et stockage long terme). Pour les entreprises qui facturent aussi l'État ou les collectivités locales, rappelons que le dépôt public Chorus Pro demeure accessible pour le secteur public (B2G), sans remplacer le circuit B2B privé soumis à une plateforme agréée.

## Simulation illustrative sur trois profils

Cette simulation porte uniquement sur la couche conversion FacturXPro, à laquelle s'ajoute le tarif réel de la PA choisie auprès de votre éditeur ou de votre expert-comptable :

1. Micro-entrepreneur émettant 2 à 3 factures B2B par mois depuis un tableur : offre Découverte de FacturXPro à 0 €/mois (3 conversions sans inscription, profil BASIC), soit 0 €/an, plus l'offre d'entrée ou l'abonnement de sa PA.
2. TPE ou artisan émettant 30 à 80 factures par mois : offre Pro à 19 €/mois (100 conversions, profils BASIC et EN 16931, correction des champs et export XML), soit 228 €/an, plus la PA retenue (à comparer à un logiciel tout-en-un raccordé à une PA).
3. Cabinet comptable ou PME reliant un outil interne via l'[API de conversion PDF vers Factur-X](/blog/api-conversion-pdf-factur-x-integrer-erp) : offre Cabinet / API à 49 €/mois (conversions illimitées et API REST), soit 588 €/an, hors hébergement interne et hors PA.

Les conditions exactes de chaque formule sont publiées sur la page [tarifs de FacturXPro](/#pricing).

## Comparer ce budget au coût d'une non-conformité

Reportez-vous aux règles décrites dans notre article sur les [sanctions de la facturation électronique](/blog/sanctions-facturation-electronique). Prenons un exemple chiffré illustratif : une PME émettant 50 factures B2B par mois en PDF simple après le 1er septembre 2027 s'exposerait, hors droit à l'erreur sur un premier manquement régularisé, à `50 × 15 € = 750 €` par mois d'amende théorique (9 000 € par an, sous le plafond de 15 000 €). Deux transmissions mensuelles d'e-reporting omises ajouteraient `2 × 250 € = 500 €` par mois théoriques (dans un autre plafond annuel de 15 000 €).

À cela s'ajoute l'effet trésorerie : un PDF rejeté ou refusé bloque le règlement client et allonge les délais d'encaissement.

## Six vérifications avant de signer un devis

- Le prestataire est-il immatriculé comme PA par la DGFiP, ou seulement opérateur de dématérialisation ? Utilisez notre guide pour [choisir sa plateforme agréée](/blog/plateforme-agreee-pa-pdp-choisir).
- L'e-reporting B2C et international est-il inclus dans le forfait, à la bonne fréquence ?
- Quel est le coût hors forfait par facture ou par transmission supplémentaire ?
- L'archivage 10 ans et l'export complet à la sortie sont-ils facturés en plus ?
- Le support pendant la bascule de notre [checklist PME avant septembre 2027](/blog/checklist-preparation-pme-6-mois-septembre-2027) est-il compris ?
- Les frais de paramétrage initial et d'import des clients sont-ils ponctuels ?

## Questions fréquentes

### Existe-t-il une plateforme agréée totalement gratuite pour émettre en B2B ?

L'État n'impose pas la gratuité d'émission depuis le recentrage du PPF en octobre 2024. Certaines offres comprennent un accès gratuit limité (souvent en réception seule), mais vérifiez le tarif dès que l'émission, l'e-reporting et l'archivage s'ajoutent.

### Les frais de mise en conformité sont-ils déductibles fiscalement ?

Au régime réel (société ou entreprise individuelle au réel), les abonnements logiciels, frais de PA et paramétrages liés à l'exploitation sont des charges déductibles selon les règles habituelles. En micro-entreprise, l'abattement forfaitaire couvre les frais sans déduction au réel.

### Passer par son expert-comptable réduit-il le budget ?

De nombreux cabinets mutualisent l'accès à une PA avec leur logiciel comptable. Vérifiez toutefois le périmètre couvert (émission, e-reporting, archivage) et la récupération directe de vos fichiers si vous quittez le cabinet.

### FacturXPro suffit-il pour être conforme à 0 € ou 19 € par mois ?

Non. FacturXPro prépare des fichiers Factur-X conformes en amont, mais n'est pas une PA. Vous devez l'associer à une plateforme agréée immatriculée pour émettre, recevoir et transmettre vos données à l'administration.
