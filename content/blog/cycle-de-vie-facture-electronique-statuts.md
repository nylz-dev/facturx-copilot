---
title: "Cycle de vie d'une facture électronique : tous les statuts"
description: "Déposée, rejetée, refusée, suspendue, encaissée : comprendre les statuts du cycle de vie DGFiP d'une facture électronique, qui les émet et leurs effets."
category: Réglementation
date: 2027-01-08
updated: 2027-01-08
---

Une facture électronique ne se résume plus à un fichier envoyé et oublié dans une boîte e-mail. Dans le cadre de la réforme encadrée par la DGFiP (article 289 bis du CGI), chaque facture transmise via une plateforme agréée (PA, ex-PDP) traverse une succession de statuts qui forment son cycle de vie. Certains sont obligatoires et transmis à l'administration, d'autres restent facultatifs mais servent à piloter les validations et les litiges entre fournisseur et client.

## En bref

- Le cycle de vie repose sur quatre statuts obligatoires selon la spécification externe de la DGFiP : déposée, rejetée, refusée et encaissée.
- Une facture rejetée l'est par une plateforme agréée pour anomalie technique ou réglementaire, tandis qu'une facture refusée est écartée de manière définitive par le client avec un motif.
- Les statuts intermédiaires (mise à disposition, prise en charge, approuvée, en litige, suspendue, complétée, paiement transmis) ne sont pas tous obligatoires mais facilitent le suivi commercial.
- Le statut « encaissée » compte particulièrement pour les prestataires de services soumis à la TVA sur les encaissements, car il alimente le suivi fiscal de paiement.
- Les libellés précis, les sous-statuts et les codes numériques peuvent évoluer selon les versions de la spécification externe publiée par la DGFiP.

## Statuts obligatoires et statuts facultatifs

La spécification externe de la DGFiP classe les statuts selon leur acteur émetteur (plateforme agréée d'émission, plateforme de réception, vendeur ou acheteur) et leur caractère obligatoire ou recommandé.

| Statut | Qui l'émet | Caractère (DGFiP) | Signification pratique |
|---|---|---|---|
| Déposée | PA de l'émetteur | Obligatoire | La facture est déposée et prise en charge par la plateforme d'émission |
| Rejetée | PA (émission ou réception) ou concentrateur | Obligatoire | Anomalie technique, format invalide, SIREN introuvable ou mention absente |
| Refusée | Client (via sa PA) | Obligatoire | Décision motivée et définitive de l'acheteur (ex. mauvais destinataire) |
| Encaissée | Fournisseur (via sa PA) | Obligatoire (paiement) | Confirmation de l'encaissement effectif de la facture |
| Émise par la plateforme / Reçue par la plateforme | PA | Intermédiaire / suivi | Confirmation technique de transit entre les deux plateformes |
| Mise à disposition | PA du destinataire | Recommandé / suivi | La facture est visible et téléchargeable par le client dans son espace |
| Prise en charge | Client (via sa PA) | Facultatif | Le service comptable du client a ouvert et intégré la facture dans son circuit |
| Approuvée / Approuvée partiellement | Client (via sa PA) | Facultatif | Validation du bon à payer, sur la totalité ou une partie du montant |
| En litige / Suspendue | Client (via sa PA) | Facultatif | Blocage provisoire pour écart de prix, erreur de livraison ou pièce manquante |
| Complétée | Fournisseur (via sa PA) | Facultatif | Pièce justificative ou réponse apportée à une demande liée à une suspension |
| Paiement transmis | Client (via sa PA) | Facultatif | Le client indique que l'ordre de règlement a été déclenché |

Le détail des codes et sous-statuts évolue selon les mises à jour de la spécification externe de la DGFiP : vérifiez la documentation de votre plateforme. Pour les autres guides de la réforme, parcourez [le blog FacturXPro](/blog).

## Ne pas confondre rejet, refus et litige

Ces trois situations bloquent le paiement, mais elles appellent des réactions totalement différentes.

Le rejet intervient automatiquement au niveau des plateformes agréées (émission ou réception) pour un défaut de forme : XML invalide au regard d'EN 16931, PDF/A-3 corrompu, SIREN absent ou format hors Factur-X, UBL et CII. La facture n'est pas remise au client ; il faut corriger puis renvoyer un document valide.

Le refus est une décision humaine du client sur sa PA de réception. Depuis le 1er septembre 2026, toutes les entreprises assujetties reçoivent des factures électroniques et peuvent exercer ce droit motivé et définitif (voir [recevoir et refuser une facture électronique](/blog/recevoir-refuser-facture-electronique)), par exemple pour un mauvais destinataire ou un doublon.

Le litige (ou la suspension) signale au contraire un désaccord provisoire sur le fond (tarif, livraison partielle, pièce manquante). Après échange, le client peut approuver la facture ou demander un avoir.

## Exemple illustratif d'un parcours complet B2B

Prenons un exemple illustratif : une PME envoie une facture de 3 600 € TTC à une ETI cliente (rappel : les ETI émettent et reçoivent déjà depuis septembre 2026 ; les PME émettront au 1er septembre 2027).

- Jour 1 : dépôt du Factur-X sur la PA de la PME (« Déposée »), contrôle XML et mise à disposition chez l'ETI (« Mise à disposition »).
- Jour 3 : le client relève un numéro de contrat absent et passe la facture en « Suspendue ».
- Jour 4 : la PME ajoute la référence via sa PA (« Complétée »).
- Jour 8 : validation par l'ETI (« Approuvée »).
- Jour 30 : virement lancé (« Paiement transmis »).
- Jour 32 : fonds reçus, la PME déclare « Encaissée » via sa PA.

## Pourquoi le statut « encaissée » compte pour la TVA

Si vous facturez des prestations de services sans avoir opté pour la TVA sur les débits, la TVA devient exigible à l'encaissement. Le statut « Encaissée » (transmis par la plateforme du fournisseur dans le cadre des obligations liées à l'[e-reporting et aux données de paiement](/blog/e-reporting-definition-obligations)) informe l'administration de la date effective de règlement et du montant encaissé.

Dans la logique de pré-remplissage décrite dans [les données de facture transmises à l'administration](/blog/donnees-facture-transmises-administration), un oubli fausse le rapprochement fiscal. Plusieurs PA incluent un rapprochement bancaire automatique pour déclencher ce statut sans ressaisie.

## Points à vérifier dans votre plateforme agréée

Tous les opérateurs n'affichent pas le même niveau d'ergonomie pour piloter le cycle de vie. Avant de valider votre contrat pour l'émission d'ici septembre 2027, vérifiez :

- si la plateforme envoie une alerte par e-mail ou API en cas de rejet, refus ou litige ;
- si les statuts facultatifs sont visibles et exportables vers la comptabilité ;
- comment se déclenche « Encaissée » (manuel, import bancaire ou Open Banking) ;
- quel historique horodaté reste consultable en cas de litige.

Ces points complètent les critères pour [choisir sa plateforme agréée](/blog/plateforme-agreee-pa-pdp-choisir) et notre [bilan de septembre 2026](/blog/bilan-reforme-septembre-2026-pme-tpe).

## Questions fréquentes

### Quels sont les quatre statuts obligatoires du cycle de vie ?

Selon la spécification externe de la DGFiP, les quatre statuts obligatoires sont déposée, rejetée, refusée et encaissée. Les autres statuts, comme prise en charge, approuvée ou en litige, servent au suivi opérationnel entre les plateformes et leurs utilisateurs.

### Que se passe-t-il si une facture est refusée par mon client ?

Le refus est définitif et vous êtes informé du motif via votre plateforme agréée. Si le client avait raison de refuser (par exemple un envoi vers la mauvaise filiale), la facture initiale reste refusée et vous devez émettre une nouvelle facture conforme adressée au bon destinataire, en régularisant votre comptabilité.

### Un statut « encaissée » doit-il être envoyé si je suis à la TVA sur les débits ou en franchise ?

Les règles exactes dépendent du régime de TVA et de la nature de l'opération. Pour les prestations de services soumises à la TVA sur les encaissements, la transmission des données de paiement est obligatoire pour l'exigibilité de la taxe ; pour une entreprise en franchise ou sur les débits, reportez-vous aux instructions de votre plateforme agréée et à la spécification externe de la DGFiP.

### Les libellés de statuts sont-ils identiques chez toutes les plateformes agréées ?

Le socle normé est défini par la DGFiP, mais l'affichage dans l'interface utilisateur peut varier d'une plateforme à l'autre. Certaines plateformes ajoutent aussi des statuts internes propres à leur workflow de validation comptable.
