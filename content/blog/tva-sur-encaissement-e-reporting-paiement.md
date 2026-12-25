---
title: "TVA sur les encaissements et e-reporting de paiement"
description: "Prestations de services, statut encaissée et fréquences 2027 après fin du RSI : comment déclarer vos paiements via une plateforme agréée."
category: Réglementation
date: 2027-02-26
updated: 2027-02-26
---

Pour une prestation de services sans option pour la TVA sur les débits, la TVA devient exigible le jour où le client règle effectivement la facture. Dans le dispositif de la réforme 2026-2027, l'administration fiscale récupère cette information via la transmission des données de paiement : en B2B domestique, il s'agit du statut obligatoire « encaissée » envoyé dans le cycle de vie de la facture électronique ; sur les flux B2C ou internationaux soumis à l'e-reporting, il s'agit d'un envoi périodique dédié via votre plateforme agréée (PA).

## En bref

- Le statut « encaissée » et l'e-reporting de paiement fixent la date d'exigibilité de la TVA pour les prestations de services sans option sur les débits (article 269 du CGI).
- En B2B domestique, le fournisseur transmet le statut « encaissée » (date et montant reçu) dans le [cycle de vie de la facture électronique](/blog/cycle-de-vie-facture-electronique-statuts) via sa PA.
- En B2C ou hors e-invoicing, les encaissements passent par l'e-reporting de paiement périodique.
- Après la suppression du régime simplifié d'imposition (RSI) en TVA au 1er janvier 2027, les anciennes entreprises au RSI suivent le réel normal (trimestriel sous 1 000 000 € de CA HT, mensuel au-delà).
- L'obligation est active depuis le 1er septembre 2026 pour les GE et ETI, et démarre le 1er septembre 2027 pour les PME, TPE et micro-entreprises.

## Quand faut-il transmettre le statut « encaissée » ?

Une entreprise vendant uniquement des biens ne déclare en principe la TVA à l'encaissement que sur les acomptes (voir la [facture d'acompte et de solde](/blog/facture-acompte-solde-format-electronique)). Un prestataire de services sans option sur les débits doit en revanche signaler chaque paiement reçu.

| Situation | Exigibilité TVA | Donnée transmise |
|---|---|---|
| Services B2B France (sans option débits) | À l'encaissement | Statut « encaissée » via PA (date + montant) |
| Services avec option pour les débits | À l'émission (sauf acompte) | Aucune donnée après émission |
| Biens B2B France (hors acompte) | À la livraison / facture | Pas de statut de paiement fiscal sur le solde |
| Acompte (biens ou services) | À l'encaissement | Statut « encaissée » sur l'acompte (`386`) |
| Services B2C ou client étranger | À l'encaissement (si TVA FR due) | E-reporting de paiement périodique via PA |

Pour chaque règlement partiel, la date et le montant exact sont transmis afin d'affecter la TVA à la bonne période. Le [calculateur de TVA gratuit de Useful Conseil](https://www.useful-conseil.fr/calculateurs/tva) permet de vérifier un HT, une TVA ou un TTC avant saisie.

## Fréquences de transmission en 2027 après la fin du RSI

Depuis le 1er janvier 2027 (article 38 de la loi de finances pour 2025), le RSI TVA est supprimé. Les entreprises concernées basculent au réel normal : trimestriel sous 1 000 000 € de CA HT de l'année précédente (et sous 1 100 000 € en cours), mensuel au-delà ou sur option.

| Régime TVA 2027 | Transactions e-reporting | Paiements (services) | Échéance indicative DGFiP |
|---|---|---|---|
| Réel normal mensuel | Par décade (3 fois/mois) | Mensuelle | Avant le 10 du mois suivant |
| Réel normal trimestriel (< 1 000 000 € CA) | Mensuelle | Mensuelle | Avant le 10 du mois suivant |
| Franchise en base | Bimestrielle civile | Bimestrielle (si concerné) | 25 à 30 du mois suivant |

Ces délais complètent les règles détaillées pour les ventes au comptoir dans [l'e-reporting B2C et ticket Z](/blog/e-reporting-b2c-ticket-z-commerce-caisse). Sans encaissement sur la période, aucun envoi à zéro n'est attendu.

## Exemple illustratif : un règlement partiel en conseil

Prenons un exemple illustratif en septembre 2027 : une agence de conseil (PME au réel normal trimestriel, TVA sur les encaissements) facture `F-2027-088` de 6 000,00 € HT, TVA 20 % (1 200,00 €), soit 7 200,00 € TTC, le 3 septembre 2027. Aucune TVA n'est exigible à l'émission.

Le 28 septembre 2027, le client règle 3 600,00 € TTC : le statut « encaissée » partiel affecte 600,00 € de TVA au 3e trimestre 2027. Le solde de 3 600,00 € TTC est viré le 18 octobre 2027 : le second statut affecte les 600,00 € restants au 4e trimestre 2027.

En cas de règlement par chèque, la date retenue est celle de la remise en banque (ou de l'encaissement effectif selon les règles fiscales applicables) ; pour un virement, il s'agit de la date de crédit sur votre compte. Si une facture reste impayée puis fait l'objet d'un avoir total avant tout règlement, aucun statut « encaissée » n'est à transmettre et aucune TVA n'est devenue exigible sur cette opération. En revanche, un avoir remboursant une prestation déjà payée vient régulariser la TVA antérieurement déclarée sur la période du remboursement.

## Ce qu'il faut vérifier avant septembre 2027

1. Confirmez sur impots.gouv.fr votre régime TVA actif depuis le 1er janvier 2027 et toute option pour les débits.
2. Vérifiez si votre PA envoie « encaissée » via rapprochement bancaire ou saisie manuelle.
3. Testez la ventilation des règlements partiels et des factures multi-taux.
4. Distinguez le statut facultatif « paiement transmis » (acheteur) du statut obligatoire « encaissée » (fournisseur).
5. Anticipez les [sanctions de la facturation électronique](/blog/sanctions-facturation-electronique) (250 € par envoi e-reporting omis ou tardif, plafonnés à 15 000 €/an, avec tolérance au premier manquement régularisé).

Pour convertir un PDF de services en Factur-X (PDF/A-3 + XML EN 16931) avant dépôt sur votre PA, [FacturXPro](/#upload) offre 3 conversions gratuites/mois sans inscription (Découverte) ou 100 à 19 €/mois (Pro, Mistral AI en France sans stockage ; FacturXPro n'est pas une PA).

## Questions fréquentes

### Une entreprise ayant opté pour la TVA sur les débits doit-elle quand même déclarer « encaissée » ?

Pour ses factures définitives de services couvertes par l'option sur les débits, la TVA est exigible à l'émission : elle n'a pas à envoyer la donnée de paiement après facturation, sous réserve d'indiquer correctement la mention d'option sur les débits dans la facture. L'encaissement reste toutefois suivi pour les factures d'acompte (`386`).

### Quelle différence entre le statut « paiement transmis » et « encaissée » ?

« Paiement transmis » est un statut facultatif envoyé par l'acheteur pour signaler que l'ordre de virement est parti. « Encaissée » est le statut obligatoire émis par le fournisseur (via sa PA) une fois la somme créditée sur son compte : c'est lui qui déclenche l'information fiscale sur la date d'exigibilité de la TVA.

### Un retard d'envoi du statut « encaissée » sur une facture de septembre provoque-t-il une erreur de CA3 ?

Oui si votre déclaration s'appuie sur le pré-remplissage ou le rapprochement avec les données de votre PA. La TVA risque alors d'être comptabilisée sur une période ultérieure ou de faire ressortir un écart entre la CA3 déclarée et les encaissements connus de la DGFiP.

### Les frais bancaires retenus sur un paiement par carte réduisent-ils le montant « encaissée » à déclarer ?

Non. Le montant encaissé à transmettre correspond au montant TTC réglé par le client pour éteindre la facture, et non au net viré après commission bancaire ou frais de plateforme de paiement. Les commissions forment une charge fournisseur distincte.
