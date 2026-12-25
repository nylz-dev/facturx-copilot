---
title: "PDF scanné vers Factur-X : OCR et points de contrôle"
description: "Résolution de scan, limites de l'OCR et relecture des champs XML EN 16931 : méthode concrète pour convertir une facture papier scannée en Factur-X."
category: Tutoriel
date: 2027-03-02
updated: 2027-03-02
---

Une facture papier numérisée dans un scanner n'est qu'une image enfermée dans un fichier PDF. Pour obtenir un Factur-X valide (PDF/A-3 contenant un fichier `factur-x.xml` conforme à EN 16931), il faut extraire les données par reconnaissance optique de caractères (OCR) ou par modèle d'extraction documentaire, vérifier chaque champ chiffré et générer le conteneur structuré. Une lecture imparfaite de l'OCR suffit à bloquer la facture sur une plateforme agréée (PA).

## En bref

- Un PDF scanné brut ne respecte pas la réforme de la facturation électronique : il ne contient aucune donnée XML exploitable par une PA.
- Pour réduire les erreurs d'extraction, numérisez à 300 DPI minimum, page droite, sans agrafe ni ombre de téléphone, sur un fond contrasté.
- Les erreurs les plus fréquentes de l'OCR sur des factures françaises touchent le `O` confondu avec `0`, le `I` ou `l` confondu avec `1`, le `8` pris pour `3`, la virgule décimale française et la lecture des SIREN ou IBAN.
- Après extraction, contrôlez systématiquement la cohérence arithmétique (total HT + TVA = TTC par taux), les identifiants vendeur/acheteur et la date au format attendu avant d'émettre ou d'intégrer le fichier en comptabilité.
- Depuis le 1er septembre 2026, les grandes entreprises et ETI émettent déjà en format structuré ; à partir du 1er septembre 2027, les PME, TPE et micro-entreprises doivent aussi transmettre des factures conformes en B2B domestique.

## Pourquoi un scan de mauvaise qualité casse la conversion Factur-X

Les moteurs d'OCR et d'IA lisent des pixels. Contrairement à un PDF natif (exporté depuis Word, Excel ou un logiciel de gestion, où chaque lettre existe comme caractère numérique), une facture scannée peut présenter des défauts invisibles à l'œil pressé : résolution trop faible, pliure sur le montant TTC, tampon encreur sur le numéro de SIREN ou photo prise en biais avec un smartphone.

| Type de fichier source | Fiabilité d'extraction initiale | Risque principal | Correction avant conversion |
|---|---|---|---|
| PDF natif vectoriel (texte sélectionnable) | Élevée | Tableau complexe ou pied de page dense | Vérifier les totaux et les codes TVA |
| Scan à plat 300 DPI noir et blanc / gris net | Bonne | Confusion ponctuelle de caractères (`0/O`, `1/l`, virgule) | Relecture des montants, dates et SIREN |
| Scan 150 DPI ou compression JPEG forte | Faible | Chiffres flous, décimales perdues, lignes fusionnées | Rescanner en 300 DPI sans compression agressive |
| Photo smartphone avec ombre ou perspective | Très variable | Lignes tordues, coins coupés, reflets papier glacé | Reprendre à plat, bonne lumière, mode document |

Si vous avez encore accès au fichier d'origine (Word, Excel ou PDF exporté), préférez toujours la conversion directe d'un PDF natif. Les étapes de base figurent dans notre guide pour [convertir une facture PDF en Factur-X](/blog/convertir-facture-pdf-en-factur-x).

## Procédure étape par étape pour convertir une facture scannée

1. Retirez les agrafes, dépliez la page et vérifiez qu'aucun tampon ne cache le numéro, le SIRET, l'IBAN ou la TVA.
2. Numérisez à 300 DPI en niveaux de gris ou couleur, page droite, un seul document par fichier PDF (conservez ensemble les pages d'une même facture).
3. Lancez la conversion sur [FacturXPro](/#upload) : l'outil lit les PDF natifs ou scannés via Mistral AI en France et produit un PDF/A-3 embarquant `factur-x.xml` (Découverte gratuit : 3 conversions/mois sans inscription en BASIC ; Pro : 19 €/mois pour 100 conversions, édition des champs et export EN 16931 ; Cabinet/API : 49 €/mois illimité), sans stockage.
4. Relisez les six zones critiques ci-dessous avant export.
5. Contrôlez la structure selon notre méthode pour [valider un fichier Factur-X](/blog/valider-fichier-factur-x-conformite-pdf-a3).
6. Transmettez ensuite par votre PA (FacturXPro n'est pas une PA).

## Les champs à relire avant de faire confiance à l'OCR

Dans une facture scannée, une erreur d'un chiffre passe rarement dans le rapport de conformité si la somme des lignes est également faussée. Relisez systématiquement ces six zones :

- Le numéro de facture et la date d'émission (les scanners confondent parfois le format américain `MM/DD/YYYY` et le format français `JJ/MM/AAAA`, ou un `05` avec `06`).
- Le SIREN (9 chiffres) et le SIRET (14 chiffres) du vendeur et du client, sans espace parasite.
- L'IBAN et le BIC en pied de page, où un `B` peut devenir `8` ou un `O` devenir `0`.
- Chaque taux de TVA et son code catégorie (`S` standard, `E` exonéré ou franchise, `AE` autoliquidation).
- Les montants unitaires et remises, surtout lorsqu'un tampon ou une annotation manuscrite touche la colonne HT.
- Le total HT, la TVA ventilée par taux et le TTC : le contrôle doit tomber juste au centime.

Pour comprendre pourquoi un écart minime ou un mauvais code bloque ensuite le transit, consultez notre catalogue des [erreurs XML CII EN 16931 qui provoquent un rejet](/blog/erreurs-xml-cii-en16931-rejet-facture).

## Exemple illustratif : l'impact d'une erreur d'OCR sur un scan de 200 DPI

Prenons un exemple illustratif sur une facture d'artisan scannée en 200 DPI avec un léger flou.

Sur le papier, la ligne indique `18,50 € HT × 10 unités = 185,00 € HT`, TVA `10 %` (`18,50 €`), TTC `203,50 €`. L'OCR lit `18,50` comme `18,60` sur le prix unitaire tout en lisant correctement `185,00` sur le montant total de ligne et `203,50` en TTC. Dans le XML CII généré sans relecture, la règle EN 16931 vérifiant que la quantité multipliée par le prix net unitaire égale le montant net de la ligne renvoie immédiatement une erreur de calcul. Autre cas plus discret : si l'OCR lit le numéro de facture `F-2027-108` comme `F-2027-1O8` (avec la lettre `O`), le schéma XML ne bloque pas, mais la recherche de doublon et le rapprochement client échouent.

Dans les cabinets qui traitent des lots mensuels de factures papier reçues de petits prestataires ou d'étrangers hors réseau PA, ce temps de vérification ciblée est ce qui distingue un import propre d'une cascade de rejets. Vous trouverez l'organisation adaptée par volume dans notre guide sur [le traitement Factur-X par lots en cabinet comptable](/blog/cabinet-comptable-factur-x-traitement-lots).

## Questions fréquentes

### Une facture scannée convertie en PDF/A-3 avec OCR suffit-elle pour la réforme 2026-2027 ?

Non si elle ne contient qu'une couche texte invisible (PDF/A « searchable ») sans pièce jointe XML structurée. Pour être reconnue comme facture Factur-X, l'enveloppe PDF/A-3 doit impérativement embarquer un fichier `factur-x.xml` valide au regard de la norme EN 16931 (profil BASIC au minimum pour l'e-invoicing français) et être transmise via une PA.

### Quelle résolution de scan choisir pour limiter les erreurs de lecture ?

Privilégiez 300 DPI à plat, en niveaux de gris ou en couleur si des zones sont grisées ou pastel. Au-delà de 600 DPI, le fichier devient lourd sans gain notable sur la reconnaissance des caractères imprimés. En dessous de 200 DPI, le risque d'inversion de chiffres augmente nettement.

### Un client peut-il rejeter une facture issue d'un scan même si le XML passe la validation ?

Oui. Un validateur technique ne sait pas si l'image PDF et le XML disent la même chose. Si le numéro de facture, le libellé ou le montant lu sur la page scannée diffère de la valeur inscrite dans le XML, l'acheteur peut suspendre ou refuser la facture pour incohérence documentaire.

### FacturXPro stocke-t-il les factures papier scannées que je téléverse ?

Non. Les fichiers PDF soumis à la conversion sont traités pour extraire les données via Mistral AI (hébergement en France) et générer le fichier Factur-X en sortie, sans stockage permanent des documents. Vérifiez également les conditions de confidentialité et de conservation dans votre propre cabinet ou entreprise avant d'archiver le résultat pendant 10 ans.
