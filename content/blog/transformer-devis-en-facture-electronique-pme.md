---
title: "Passer du devis PDF à la facture Factur-X sans ressaisie"
description: "Étapes concrètes pour transformer un devis PDF en facture électronique Factur-X conforme : champs à reprendre, contrôle avant conversion et dépôt sur une PA."
category: Tutoriel
date: 2027-01-26
updated: 2027-01-26
---

Dans beaucoup de PME et de TPE, le cycle de vente part encore d'un devis PDF rédigé sur un tableur, un traitement de texte ou un générateur en ligne. Pour émettre une facture conforme avant l'obligation du 1er septembre 2027 sans tout ressaisir à la main, la méthode la plus directe consiste à verrouiller les champs réglementaires dès le devis, à exporter la facture finale en PDF, puis à la convertir en Factur-X avant de la déposer sur une plateforme agréée (PA, ex-PDP).

## En bref

- Un devis n'entre pas dans le champ de l'e-invoicing français (article 289 bis du CGI), mais il contient déjà presque toutes les données attendues sur la facture finale.
- Recueillir le SIREN du client et la catégorie d'opération dès l'établissement du devis évite les blocages lors de la facturation électronique.
- À compter du 1er septembre 2027, la DGFiP attend 34 données structurées, incluant la désignation, la quantité et le prix unitaire HT de chaque ligne.
- Une conversion directe du PDF final vers Factur-X (PDF/A-3 + XML EN 16931) évite de ressaisir les lignes dans un second logiciel.
- FacturXPro convertit les PDF natifs ou scannés en Factur-X sans stockage des fichiers, mais ne remplace pas la PA chargée d'acheminer la facture.

## Pourquoi la ressaisie commence dès le devis

Une facture électronique bloque rarement sur le XML : elle échoue quand une donnée manquait dès le devis (SIREN absent, adresse de livraison confondue avec le siège, taux de TVA en texte libre ou forfait sans détail unitaire).

La réception par PA et l'émission GE/ETI sont déjà actives depuis le 1er septembre 2026. Pour préparer l'échéance PME/TPE du 1er septembre 2027, vous pouvez structurer vos devis avec le [générateur de devis gratuit de Useful Conseil](https://www.useful-conseil.fr/calculateurs/generateur-devis) afin d'y figer coordonnées légales, lignes HT et acomptes.

## Tableau de correspondance : du devis PDF à la facture Factur-X

Toutes les mentions d'un devis ne deviennent pas obligatoires au même endroit dans le fichier XML `factur-x.xml`. Ce tableau montre ce que vous devez figer dès l'étape commerciale et ce qui s'ajoute au moment d'émettre la facture.

| Information | Sur le devis PDF | Sur la facture Factur-X | Point de contrôle |
|---|---|---|---|
| Identité vendeur et client | Raison sociale, adresse, SIREN | Obligatoire (adressage PA) | Contrôler les 9 chiffres du SIREN et le SIRET si nécessaire |
| Catégorie d'opération | Facultative (recommandée) | Obligatoire | Préciser livraison de biens, prestation de services ou mixte |
| Référence commerciale | Numéro de devis | Optionnelle (très utile) | Reprendre le numéro de devis ou de bon de commande (BT-13) |
| Numéro de pièce et dates | Date devis et durée de validité | Numéro chronologique unique et date d'émission | Ne jamais conserver le numéro du devis comme numéro de facture |
| Détail des lignes | Libellé, quantité, PU HT, TVA | Obligatoire dès septembre 2027 | Vérifier l'unité de facturation et la cohérence des arrondis |
| Conditions de TVA | Taux, exonération ou franchise | Obligatoire (ventilation par taux) | Ajouter l'option TVA sur les débits si applicable |
| Coordonnées de paiement | RIB/IBAN et échéance | Recommandées en XML | Vérifier la concordance exacte entre PDF et XML |

Les mentions spécifiques à la réforme sont détaillées dans le guide des [nouvelles mentions obligatoires sur les factures](/blog/nouvelles-mentions-obligatoires-factures). Pour vérifier la bonne maille d'adressage destinataire (SIREN seul, SIRET ou code routage), consultez également notre article sur l'[annuaire de la facturation électronique](/blog/annuaire-facturation-electronique-siren-adresse).

## Procédure étape par étape sans double saisie

Voici un enchaînement concret applicable à une PME ou un indépendant qui prépare ses documents dans un outil simple avant de déposer ses factures sur une PA compatible Factur-X.

1. Préparez un devis ligne par ligne (libellé, quantité, PU HT, TVA) avec le SIREN client.
2. Une fois signé, dupliquez le document en « Facture », donnez-lui un numéro chronologique unique et actualisez les dates.
3. Ajoutez échéance, pénalités de retard, indemnité forfaitaire de 40 €, référence du devis et éventuel acompte déduit.
4. Exportez en PDF natif (texte sélectionnable, sans numérisation ni compression forte).
5. Déposez le PDF sur [FacturXPro](/#upload) pour extraction via Mistral AI (France) et génération Factur-X (voir comment [convertir une facture PDF en Factur-X](/blog/convertir-facture-pdf-en-factur-x)).
6. Sélectionnez BASIC (facture simple) ou EN 16931 (remises par ligne, commande) selon le guide [BASIC, EN 16931 et EXTENDED](/blog/factur-x-minimum-basic-en16931-quel-profil).
7. Contrôlez SIREN, TVA et totaux, puis déposez le PDF/A-3 tel quel sur votre PA.

## Exemple illustratif : un devis de prestation transformé en facture

Prenons un exemple illustratif. Un prestataire informatique établit le devis `DEV-2027-018` pour une PME cliente (SIREN fictif `123456789`) portant sur deux lignes :
- Audit technique : 2 jours × 650,00 € HT = 1 300,00 € HT (TVA 20 %).
- Rédaction du plan de remédiation : 1 forfait × 900,00 € HT = 900,00 € HT (TVA 20 %).

Total du devis : 2 200,00 € HT, 440,00 € de TVA, soit 2 640,00 € TTC. Une fois la mission achevée, le prestataire duplique le document pour générer la facture `FAC-2027-042` en conservant la référence `DEV-2027-018` et en précisant « Prestation de services ».

Lors du passage sur FacturXPro, les deux lignes, les taux à 20 %, le montant TTC de 2 640,00 € et les coordonnées bancaires sont extraits automatiquement. Si le prestataire utilise l'offre Pro (19 € par mois, 100 conversions), il vérifie chaque champ à l'écran et exporte un profil EN 16931 qui intègre la référence de devis dans la balise de commande. Pour un test ponctuel, l'offre Découverte (3 conversions gratuites par mois, sans inscription) génère un profil BASIC. Dans les deux cas, aucun fichier n'est stocké par FacturXPro.

## Quatre contrôles avant d'envoyer la facture convertie

Avant le dépôt sur la PA, quatre vérifications rapides évitent la majorité des rejets :

- Retirer toute mention résiduelle du devis comme « Bon pour accord », « Devis valable 30 jours » ou « Sous réserve de disponibilité » qui rend le document ambigu.
- Vérifier que le total HT de chaque ligne correspond à la quantité multipliée par le prix unitaire HT, sans remise cachée dans le libellé.
- Confirmer que le fichier n'a pas subi de réduction de taille PDF après génération Factur-X, ce qui détruit souvent la pièce jointe XML.
- Appliquer la grille présentée dans notre tutoriel pour [valider un fichier Factur-X](/blog/valider-fichier-factur-x-conformite-pdf-a3) sur vos deux ou trois premiers modèles de l'année.

## Questions fréquentes

### Un devis signé doit-il être envoyé via une plateforme agréée ?

Non. Les devis, bons de commande et pro forma ne sont pas des factures au sens fiscal de l'article 289 bis du CGI. Vous pouvez continuer à les envoyer par e-mail en PDF classique à vos clients professionnels ou particuliers.

### Peut-on convertir un devis PDF directement en Factur-X sans le modifier ?

Non, il ne faut jamais déposer un devis tel quel comme facture électronique. Il faut d'abord générer le document de facture avec son numéro chronologique unique, sa date d'émission, la mention de la catégorie d'opération et les mentions légales de paiement, puis convertir ce PDF de facture en Factur-X.

### La conversion dans FacturXPro transmet-elle la facture à mon client ?

Non. FacturXPro est un outil de conversion en amont qui produit un fichier Factur-X (PDF/A-3 + XML). La transmission légale entre entreprises françaises passe par votre plateforme agréée (PA), sur laquelle vous déposez le fichier généré.

### Comment gérer une remise négociée sur le devis dans le profil Factur-X ?

Si la remise porte sur l'ensemble du devis, vérifiez qu'elle apparaît en ligne distincte ou en minoration globale avant export. Si vous appliquez des remises différentes par article ou ligne de service, privilégiez le profil EN 16931 plutôt que BASIC afin de transporter chaque minoration dans une balise dédiée.
