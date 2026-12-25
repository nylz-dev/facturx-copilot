---
title: "Facture d'acompte et de solde en facturation électronique"
description: "Codes UNTDID 1001 (386, 380, 381), cadre BT-23 et référence BT-25 : comment structurer une facture d'acompte et sa facture de solde en Factur-X."
category: Réglementation
date: 2027-02-23
updated: 2027-02-23
---

En facturation électronique, une facture d'acompte et la facture de solde finale ne peuvent pas être émises comme deux factures indépendantes. Selon les spécifications externes de la DGFiP et la norme européenne EN 16931 (déclinée en France dans la norme AFNOR XP Z12-012), il faut attribuer le bon code type UNTDID 1001 (`386` pour l'acompte, `380` pour la facture commerciale de solde, `381` pour un avoir), renseigner le cadre de facturation (`BT-23`), lier les documents via `BT-25` et déduire l'acompte sans doubler la TVA.

## En bref

- Une facture est obligatoire dès l'encaissement d'un acompte taxable, biens ou services (article 289 du CGI).
- Dans la norme EN 16931 (`BT-3`, liste UNTDID 1001), l'acompte porte le code `386`, la facture de solde le code `380` et l'avoir standard le code `381` (la spécification externe DGFiP prévoit aussi `503` pour certains avoirs sur acompte : vérifiez votre PA).
- La facture de solde emploie le cadre `BT-23` de la série 4 (`B4`, `S4` ou `M4`) et référence l'acompte via `BT-25` (`BG-3`).
- Deux méthodes coexistent pour déduire l'acompte : lignes négatives ou champ `BT-113` (montant déjà payé).
- L'émission B2B est active depuis le 1er septembre 2026 pour les GE et ETI, et démarre le 1er septembre 2027 pour les PME, TPE et micro-entreprises.

## Les codes UNTDID 1001 (BT-3) et cadres BT-23 à connaître

Les plateformes agréées (PA) s'appuient sur la sémantique structurée du fichier XML pour éviter que la TVA d'un acompte soit comptée deux fois lors du pré-remplissage fiscal. Une simple mention visuelle « acompte » sur le PDF ne suffit pas.

| Document émis | Code `BT-3` (UNTDID 1001) | Cadre `BT-23` courant | Lien avec un autre document |
|---|---|---|---|
| Facture d'acompte (biens, services ou mixte) | `386` (Prepayment invoice) | `B1`, `S1` ou `M1` selon le cas | Référence à la commande ou au devis |
| Facture définitive de solde après acompte | `380` (Commercial invoice) | `B4` (biens), `S4` (services), `M4` (mixte) | Numéro (`BT-25`) et date (`BT-26`) de la facture d'acompte |
| Avoir sur facture définitive | `381` (Credit note) | Selon la facture corrigée | Référence `BT-25` à la facture d'origine |
| Avoir portant sur un acompte | `381` ou code dédié `503` selon la version DGFiP / PA | Cohérent avec l'acompte initial | Référence `BT-25` à la facture d'acompte `386` |

Pour les avoirs et factures rectificatives (`384`), consultez [l'avoir et la facture rectificative électronique](/blog/facture-avoir-rectificative-electronique). Les sous-codes pouvant évoluer entre versions de la spécification externe DGFiP, validez la table acceptée par votre PA avant la production.

## Deux méthodes pour déduire un acompte sur la facture de solde

La méthode par lignes négatives liste les prestations ou biens à leur montant total, puis ajoute une ligne négative (quantité `-1`) au même taux de TVA pour l'acompte déjà facturé. La base taxable `BT-116` et la TVA totale ne portent alors que sur le solde, ce qui évite tout double calcul dans la comptabilité et le concentrateur fiscal.

La méthode `BT-113` (« Paid amount ») affiche le HT, la TVA et le TTC intégraux, puis retranche la somme TTC déjà réglée dans le champ `BT-113` pour obtenir le net à payer (`BT-115`). Elle exige que le logiciel et la PA rapprochent correctement les factures `386` pour éviter de compter deux fois la TVA.

Dans le bâtiment, ce mécanisme s'articule avec les situations de travaux et la retenue de garantie, traitées dans la [facturation électronique dans le BTP et l'artisanat](/blog/facturation-electronique-tpe-artisan-batiment).

## Exemple illustratif : 10 000 € HT avec acompte de 30 %

Prenons un exemple illustratif : une PME de conseil facture 10 000 € HT (TVA 20 %, soit 12 000 € TTC) à une ETI française.

Acompte (2 mars 2027) : facture `FA-2027-012`, `BT-3 = 386`, 3 000,00 € HT, TVA 600,00 €, TTC 3 600,00 €. Au règlement, la TVA de 600,00 € devient exigible et le statut « encaissée » est transmis dans le [cycle de vie de la facture électronique](/blog/cycle-de-vie-facture-electronique-statuts).

Solde en lignes négatives (15 avril 2027) : facture `F-2027-045`, `BT-3 = 380`, `BT-23 = S4`, `BT-25 = FA-2027-012` et `BT-26 = 2027-03-02` (`BG-3`). Elle affiche une ligne à `10 000,00 € HT` et une ligne d'acompte à `-3 000,00 € HT` (20 %). Total HT net : `7 000,00 €`, TVA : `1 400,00 €`, net à payer (`BT-115`) : `8 400,00 € TTC`. Total cumulé de TVA sur les deux factures : `600,00 + 1 400,00 = 2 000,00 €`.

Avec l'option `BT-113`, `F-2027-045` afficherait `10 000,00 € HT`, `2 000,00 € TVA`, `12 000,00 € TTC`, `BT-113 = 3 600,00 €` et `BT-115 = 8 400,00 €`.

## Erreurs XML fréquentes qui déclenchent un rejet

- Utiliser le code `380` sur une facture d'acompte : la plateforme et la comptabilité client l'enregistrent comme un produit définitif au lieu d'un acompte.
- Omettre la référence `BT-25` sur la facture de solde : sans lien explicite vers le numéro de la facture `386`, le contrôle de réconciliation fiscale devient impossible.
- Soustraire l'acompte HT après le calcul de la TVA ou appliquer un taux différent entre l'acompte et la ligne négative : cela génère un écart de validation Schematron détaillé dans notre revue des [erreurs XML CII EN 16931](/blog/erreurs-xml-cii-en16931-rejet-facture).
- Émettre une facture d'acompte sans TVA pour un vendeur redevable (sous prétexte que la prestation n'est pas terminée) : la TVA est exigible à l'encaissement de l'acompte.

Si vous préparez vos factures sous tableur, [FacturXPro](/#upload) convertit vos PDF natifs ou scannés en Factur-X (Découverte : 3 conversions gratuites/mois sans inscription, profil BASIC ; Pro : 19 €/mois pour 100 conversions avec EN 16931, extraction Mistral AI en France sans stockage). Vérifiez `BT-3`, `BT-23` et `BT-25` avant envoi par votre PA (FacturXPro n'est pas une PA).

## Questions fréquentes

### Une facture d'acompte doit-elle être transmise par plateforme agréée comme une facture finale ?

Oui. Dès que l'entreprise est soumise à l'obligation d'émission électronique (depuis le 1er septembre 2026 pour les GE et ETI, à compter du 1er septembre 2027 pour les PME, TPE et micro-entreprises), les factures d'acompte B2B domestiques doivent passer par la PA avec le code UNTDID 1001 `386`.

### Doit-on émettre une facture d'acompte pour un client en franchise en base de TVA ?

Le vendeur en franchise en base de TVA établit la facture d'acompte sans TVA (avec la mention de l'article 293 B du CGI et la catégorie de taxe appropriée dans le XML), et passe par la facturation électronique B2B à compter du 1er septembre 2027 s'il facture une entreprise assujettie en France.

### Peut-on imputer plusieurs acomptes sur une même facture de solde ?

Oui. Le bloc `BG-3` de la norme EN 16931 est répétable, ce qui permet de renseigner plusieurs numéros (`BT-25`) et dates (`BT-26`) de factures d'acompte sur la facture définitive. Chaque acompte est ensuite repris en ligne négative ou additionné dans le montant déjà payé `BT-113`.

### Quelle différence entre un acompte 386 et une simple demande de paiement non facturée ?

Une demande d'acompte ou un devis signé ne remplace pas la facture d'acompte exigée fiscalement dès l'encaissement d'un acompte taxable. Il faut émettre le document numéroté de type `386` et le rattacher à sa facture de solde `380` pour sécuriser la déduction chez le client et le calcul de la TVA.
