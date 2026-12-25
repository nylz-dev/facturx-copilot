---
title: "Passer de Word ou Excel à Factur-X avant septembre 2027"
description: "Vous facturez encore sur Word ou Excel ? Méthode concrète en cinq étapes pour convertir vos PDF en Factur-X et raccorder une plateforme agréée."
category: Tutoriel
date: 2027-03-26
updated: 2027-03-26
---

Facturer sur Word ou Excel ne suffit plus seul pour l'émission électronique B2B obligatoire au 1er septembre 2027 pour les PME, TPE et micro-entreprises (la réception obligatoire et l'émission des grandes entreprises et ETI s'appliquent déjà depuis le 1er septembre 2026). Sans basculer tout de suite vers un ERP lourd, une petite structure peut garder sa trame bureautique, exporter un PDF natif, le convertir en Factur-X (PDF/A-3 + XML EN 16931), puis déposer le fichier sur une plateforme agréée (PA).

## En bref

- Un fichier `.docx`, `.xlsx` ou un PDF simple exporté d'Office ne contient aucun XML structuré : il ne répond pas à l'obligation d'e-invoicing B2B.
- Deux options existent : adopter un logiciel connecté à une PA, ou garder Word/Excel en amont avec conversion PDF vers Factur-X avant dépôt sur la PA.
- La conversion reste adaptée tant que le volume mensuel est faible à modéré et que vous vérifiez chaque champ extrait (SIREN, TVA, totaux, catégorie d'opération).
- FacturXPro inclut 3 conversions gratuites/mois sans inscription (offre Découverte, profil BASIC) puis 100 conversions à 19 €/mois (offre Pro).
- FacturXPro n'est pas une PA : le Factur-X final doit transiter par une plateforme agréée immatriculée.

## Garder Word/Excel ou passer à un logiciel connecté ?

| Critère | Word/Excel + convertisseur Factur-X + PA | Logiciel de facturation raccordé à une PA |
|---|---|---|
| Volume habituel | Quelques factures à quelques dizaines par mois | Volumes réguliers ou multi-utilisateurs |
| Prise en main | Immédiate avec vos gabarits existants | Recréation du catalogue et des fiches clients |
| Risque de saisie | Plus élevé (numérotation, formules manuelles) | Réduit par la numérotation verrouillée |
| Avoirs et acomptes | Faisable avec discipline | Automatisé depuis les devis |
| Coût de conversion FacturXPro | 0 € (3/mois) ou 19 €/mois (100/mois) + PA | Inclus dans l'éditeur (vérifier l'accès PA) |

Pour comparer ces postes sur l'année, consultez le guide sur le [coût de mise en conformité à la facturation électronique](/blog/cout-mise-en-conformite-facturation-electronique). En régime micro, reportez-vous aussi à l'article sur la [facturation électronique de l'auto-entrepreneur](/blog/facturation-electronique-auto-entrepreneur).

## Préparer une trame Word ou Excel propre

Une mise en page nette réduit nettement les corrections après extraction :

- un en-tête lisible portant la mention « Facture » (ou « Avoir »), un numéro séquentiel sans trou, la date d'émission et l'échéance ;
- vendeur et client en deux blocs distincts avec les SIREN à 9 chiffres ;
- un tableau de lignes simple (désignation, quantité, prix unitaire HT, taux de TVA, total HT), sans cellules fusionnées dans les montants ;
- un bloc totaux séparant total HT, base et montant de TVA par taux, TTC et net à payer ;
- les mentions obligatoires (catégorie d'opération, adresse de livraison si distincte, franchise article 293 B ou autoliquidation) ;
- des polices standards embarquées lors de l'export.

Exportez toujours en PDF natif (`Enregistrer sous > PDF`) plutôt qu'en imprimant puis scannant : le texte sélectionnable est plus fiable à extraire. Adoptez aussi une règle simple de nommage et de suivi : nommez le PDF source de manière unique (par exemple `F-2027-014_source.pdf`), distinguez clairement le Factur-X généré (`F-2027-014_facturx.pdf`), et maintenez un onglet récapitulatif `Journal_Factures` regroupant numéro, date, SIREN client, HT, TVA, TTC et statut transmis par la PA. Ce tableau interne facilite le rapprochement bancaire et évite les doublons lors des déclarations mensuelles ou trimestrielles.

## Tutoriel en cinq étapes vers la PA

1. Compléter la facture dans Word ou Excel en vérifiant le numéro séquentiel et les formules (`=ARRONDI(...)` à deux décimales).
2. Exporter en PDF natif de moins de 10 Mo et contrôler qu'aucune colonne ne déborde.
3. Déposer ce PDF sur [FacturXPro](/#upload) pour générer le Factur-X (PDF/A-3 + XML EN 16931). L'extraction repose sur Mistral AI en France sans stockage, comme détaillé dans l'article [conversion par IA et conformité RGPD](/blog/securite-donnees-factures-conversion-ia-rgpd).
4. Vérifier tous les champs extraits (SIREN, date, lignes, code TVA, HT, TVA, TTC). L'offre Pro (19 €/mois, 100 conversions) permet la correction manuelle et l'export XML séparé.
5. Télécharger le Factur-X, l'archiver pendant 10 ans et le transmettre via votre PA, qui contrôle le fichier, interroge l'annuaire et remonte les données à l'administration.

Les bases techniques figurent dans [convertir une facture PDF en Factur-X](/blog/convertir-facture-pdf-en-factur-x) et dans la méthode pour [valider un fichier Factur-X](/blog/valider-fichier-factur-x-conformite-pdf-a3).

## Exemple illustratif : un formateur émettant trois factures par mois

Prenons un exemple illustratif : un formateur indépendant facture trois prestations B2B par mois depuis Excel.

En fin de mois, il duplique son onglet `Modele_Facture`, génère ses PDF natifs (`F-2027-014` à `F-2027-016`), puis les convertit avec l'offre Découverte (3 conversions gratuites/mois, profil BASIC, détails sur les [tarifs FacturXPro](/#pricing)). Il contrôle les montants avant de déposer chaque Factur-X sur la PA choisie avec son expert-comptable. Au-delà de dix ou quinze factures mensuelles, ou avec de nombreux acomptes, un logiciel relié à une PA devient plus rentable en temps.

Si vous partez déjà d'un devis PDF, suivez la démarche du guide [passer du devis PDF à la facture électronique](/blog/transformer-devis-en-facture-electronique-pme) et planifiez les étapes avec la [checklist PME avant septembre 2027](/blog/checklist-preparation-pme-6-mois-septembre-2027).

## Quatre erreurs à éviter avec Word et Excel

- écraser un fichier `.xlsx` déjà facturé : chaque PDF/A-3 émis reste figé et toute correction passe par un avoir ;
- dupliquer un onglet sans changer le numéro de facture ;
- masquer les décimales par formatage sans arrondir la formule réelle, ce qui crée un écart de 0,01 € dans le XML ;
- envoyer le Factur-X par simple e-mail au client sans passer par une plateforme agréée après le 1er septembre 2027.

## Questions fréquentes

### Peut-on importer directement un fichier Excel ou Word dans FacturXPro ?

Non. L'outil accepte uniquement des fichiers PDF (`application/pdf`). Exportez d'abord votre feuille Excel ou votre document Word en PDF avant la conversion.

### La conversion depuis Excel couvre-t-elle aussi les ventes aux particuliers ?

Les ventes B2C n'entrent pas dans l'e-invoicing : aucun Factur-X n'est envoyé au particulier via une PA. Elles relèvent de l'e-reporting dès le 1er septembre 2027 pour les PME, TPE et micro-entreprises, à transmettre par votre PA ou votre logiciel de caisse.

### Comment gérer un fichier Excel multi-taux ou avec remise globale ?

Séparez nettement la base HT et la TVA par taux ainsi que l'affectation de la remise dans le PDF. Après conversion, vérifiez dans le récapitulatif ou le XML que la somme des lignes concorde au centime près avant envoi sur la PA.

### Quand faut-il quitter Excel pour un logiciel raccordé à une PA ?

Dès que la double saisie vous ralentit, que le volume dépasse une quinzaine de factures par mois ou que vous gérez des acomptes multiples, des relances et des situations de travaux.
