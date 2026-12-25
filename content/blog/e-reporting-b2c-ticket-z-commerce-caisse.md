---
title: "E-reporting B2C : ticket Z, caisse et fréquences de TVA"
description: "Commerçants et ventes B2C : transmettre le ticket Z en e-reporting, calendrier 2026-2027, fréquences selon le régime de TVA et règles du logiciel de caisse."
category: Réglementation
date: 2027-01-22
updated: 2027-01-22
---

Pour les ventes aux particuliers (B2C), un commerçant ne transmet pas chaque ticket de caisse individuellement à l'administration fiscale. L'obligation d'e-reporting porte sur des données journalières agrégées issues du ticket Z, ventilées par taux de TVA, envoyées par une plateforme agréée (PA, ex-PDP). Ce flux est déjà actif depuis le 1er septembre 2026 pour les grandes entreprises et ETI ; il démarre le 1er septembre 2027 pour les PME, TPE et micro-entreprises.

## En bref

- Les ventes B2C ne donnent pas lieu à une facture électronique au sens de l'article 289 bis du CGI : elles relèvent de l'e-reporting de transaction.
- Un commerçant équipé d'une caisse enregistreuse transmet le récapitulatif journalier (ticket Z) agrégé par jour et par taux de TVA, sans transmettre l'identité du client particulier.
- La fréquence de transmission dépend du régime de TVA : trois envois par mois (par décade) au réel normal mensuel, un envoi mensuel au réel normal trimestriel, et un envoi tous les deux mois en franchise en base.
- Le régime simplifié d'imposition (RSI) en TVA est supprimé au 1er janvier 2027 : les entreprises concernées basculent vers le réel normal et doivent mettre à jour leur profil auprès de leur PA.
- En l'absence d'opération relevant de l'e-reporting sur une période donnée, aucun envoi « néant » n'est exigé selon les modalités publiées par la DGFiP.
- Le logiciel de caisse reste soumis aux règles anti-fraude TVA de l'article 286 du CGI (inaltérabilité, sécurisation, conservation et archivage).

## Ce que contient le ticket Z transmis en e-reporting

Le ticket Z est la clôture journalière d'une caisse enregistreuse : il agrège les ventes entre l'ouverture et la fermeture, puis remet le compteur journalier à zéro de façon sécurisée.

En e-reporting, vous n'envoyez ni image papier du ticket ni détail par ticket client. La PA transmet un flux structuré indiquant, par date et par taux de TVA, le total HT, la TVA collectée et la catégorie d'opération (biens ou services).

Si un particulier réclame une facture nominative, vous continuez à lui remettre un PDF ou un papier classique : cette vente reste rattachée au flux B2C journalier. La frontière complète figure dans notre guide [e-reporting : définition et obligations](/blog/e-reporting-definition-obligations). Les balises techniques exactes pouvant évoluer dans la spécification externe de la DGFiP, validez le format d'export auprès de votre éditeur de caisse avant septembre 2027.

## Fréquences de transmission selon votre régime de TVA

Depuis le 1er janvier 2027, la fin du régime simplifié d'imposition (RSI) en TVA change la périodicité de nombreux commerces. Les anciennes déclarations annuelles CA12 basculent automatiquement au réel normal (trimestriel sous 1 000 000 € de chiffre d'affaires de référence, mensuel au-delà ou sur option).

| Régime de TVA en 2027 | Fréquence transactions B2C | Échéance indicative DGFiP | Paiements (services) |
|---|---|---|---|
| Réel normal mensuel | Par décade (3 fois/mois) | 20 du mois (1-10), 30 sauf fév. (11-20), 10 suivant (21-fin) | Mensuelle (avant le 10 suivant) |
| Réel normal trimestriel | Mensuelle | Avant le 10 du mois suivant | Mensuelle (avant le 10 suivant) |
| Franchise en base | Bimestrielle civile | Entre le 25 et le 30 du mois suivant | Bimestrielle (25-30 suivant) |

Chaque taux de TVA (5,5 %, 10 %, 20 %) figure sur une ligne distincte. Sans aucune opération sur la période, aucune transmission à zéro n'est attendue. Le déploiement global (GE/ETI depuis septembre 2026, PME/TPE/micro au 1er septembre 2027) est repris dans le [calendrier de la facturation électronique](/blog/calendrier-facturation-electronique-obligatoire).

## Exemple illustratif : une journée en boulangerie

Prenons un exemple illustratif pour une boulangerie au réel normal mensuel le mardi 14 septembre 2027 :
- Ventes à emporter (TVA 5,5 %) : 1 000,00 € HT, 55,00 € TVA (1 055,00 € TTC).
- Consommation sur place (TVA 10 %) : 350,00 € HT, 35,00 € TVA (385,00 € TTC).
- Boissons alcoolisées (TVA 20 %) : 50,00 € HT, 10,00 € TVA (60,00 € TTC).

Total du ticket Z : 1 400,00 € HT, 100,00 € de TVA, 1 500,00 € TTC. Cette journée appartient à la décade du 11 au 20 septembre 2027 ; la PA transmet les trois lignes agrégées au plus tard le 30 septembre 2027. Un buffet facturé 600 € HT à une société française disposant d'un SIREN sort du flux ticket Z et relève de l'e-invoicing B2B, point déjà relevé dans le [bilan de septembre 2026](/blog/bilan-reforme-septembre-2026-pme-tpe).

## Logiciel de caisse et raccordement à la PA

L'article 286 du CGI impose inaltérabilité, sécurisation, conservation et archivage des encaissements. Après la suppression votée en loi de finances pour 2025, l'article 125 de la loi de finances pour 2026 a rétabli l'attestation individuelle de l'éditeur, qui coexiste avec les certificats accrédités (NF525 ou LNE).

Cette attestation ne gère pas l'envoi fiscal. Avant le 1er septembre 2027 :
1. Vérifiez avec votre éditeur que la caisse exporte un ticket Z structuré par jour et taux de TVA.
2. Précisez si l'envoi passe directement par une PA partenaire ou par un export comptable.
3. Renseignez votre nouveau régime de TVA si vous avez quitté le RSI au 1er janvier 2027.
4. Séparez touches B2C et ventes B2B facturées afin d'éviter tout double comptage.
5. Contrôlez que la PA couvre bien l'e-reporting B2C ([choisir sa plateforme agréée](/blog/plateforme-agreee-pa-pdp-choisir)).

## Factures fournisseurs, B2B occasionnel et erreurs à éviter

Un commerce reçoit déjà ses factures fournisseurs par PA depuis le 1er septembre 2026. Si vous émettez aussi des factures PDF B2B vers des professionnels français, elles devront être structurées au 1er septembre 2027 sous peine des [sanctions de la facturation électronique](/blog/sanctions-facturation-electronique) (jusqu'à 250 € par envoi e-reporting manquant ou tardif, plafonnés à 15 000 € par an, avec droit à l'erreur au premier manquement régularisé).

Pour ces factures PDF ponctuelles, voyez les [tarifs de FacturXPro](/#pricing) : offre Découverte gratuite (3 conversions/mois sans inscription, profil BASIC) et offre Pro à 19 € par mois (100 conversions, EN 16931, extraction Mistral AI en France sans stockage). FacturXPro n'est pas une PA et ne transmet pas les tickets Z.

Évitez deux erreurs courantes : ressaisir le ticket Z à la main sans séparer les taux réduits, et compter une vente B2B à la fois sur le ticket Z et en facture électronique. Vérifiez aussi votre avis TVA avant l'été 2027 pour caler le bon calendrier sur votre PA.

## Questions fréquentes

### Un commerçant doit-il envoyer chaque ticket de caisse un par un à la DGFiP ?

Non. Pour les ventes aux particuliers (B2C), l'e-reporting porte sur des données agrégées par journée et par taux de TVA, généralement tirées du ticket Z de clôture. L'identité du client particulier n'est pas transmise.

### Que se passe-t-il si ma boutique est fermée pendant une décade entière ?

Si aucune vente et aucun encaissement relevant de l'e-reporting n'ont été réalisés sur la période, vous n'avez pas d'envoi à effectuer. La réglementation ne prévoit pas de transmission néant à zéro.

### Une attestation éditeur de logiciel de caisse est-elle toujours acceptée en 2027 ?

Oui. L'article 125 de la loi de finances pour 2026 a rétabli l'attestation individuelle conforme remise par l'éditeur, qui coexiste avec les certificats délivrés par des organismes accrédités comme NF525 ou le LNE. Les quatre conditions techniques d'inaltérabilité, sécurisation, conservation et archivage restent obligatoires.

### Mon commerce fait 95 % de B2C : suis-je quand même concerné par la réception depuis septembre 2026 ?

Oui. Dès lors que votre entreprise est assujettie à la TVA et établie en France, la réception électronique de vos factures fournisseurs B2B via une plateforme agréée est obligatoire depuis le 1er septembre 2026, même si vous ne réalisez presque que des ventes au comptoir.
