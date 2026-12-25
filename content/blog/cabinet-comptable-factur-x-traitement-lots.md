---
title: "Factur-X en cabinet comptable : traiter les PDF par lots"
description: "Organiser la collecte et la conversion des factures PDF fournisseurs en Factur-X au cabinet : contrôles OCR, export XML, API REST et articulation avec la PA."
category: Tutoriel
date: 2027-02-02
updated: 2027-02-02
---

Depuis le 1er septembre 2026, les cabinets d'expertise comptable absorbent deux flux de pièces pour leurs dossiers TPE et PME : les factures électroniques déjà structurées issues des grandes entreprises via plateforme agréée (PA, ex-PDP), et un volume encore important de PDF natifs ou scannés provenant de petits fournisseurs ou de prestataires étrangers. Convertir ces PDF hétérogènes en Factur-X permet d'homogénéiser l'entrée dans l'outil de production comptable et de réduire la saisie manuelle.

## En bref

- La cohabitation entre factures structurées et PDF classiques dure au moins jusqu'au 1er septembre 2027 pour les fournisseurs TPE et PME français, et reste permanente pour les fournisseurs étrangers et les tickets papier.
- Convertir un PDF fournisseur en Factur-X (PDF/A-3 + XML EN 16931) alimente la pré-comptabilité avec des données normalisées (SIREN, taux de TVA, lignes HT) tout en conservant le visuel lisible.
- Pour un traitement en volume au cabinet, l'extraction automatisée par API REST évite d'ouvrir manuellement chaque facture à l'écran.
- Un contrôle humain par exception reste nécessaire sur les scans dégradés, les factures manuscrites et les arrondis de TVA.
- FacturXPro propose une offre Cabinet / API (49 € par mois, conversions illimitées et API REST), sans stockage des fichiers, mais n'a pas le statut de PA.

## Pourquoi les cabinets traitent encore des PDF en 2027

Malgré la réception électronique obligatoire depuis le 1er septembre 2026, les boîtes mail des clients reçoivent encore des PDF simples. Jusqu'au 1er septembre 2027, artisans, TPE, micro-entrepreneurs et professions libérales peuvent émettre au format PDF. Après cette date, fournisseurs étrangers et justificatifs papier scannés (hôtels, parkings) resteront aussi en PDF ou en image.

Structurer ces pièces entrantes en Factur-X unifie l'entrée comptable : le logiciel lit `factur-x.xml`, et le collaborateur garde le visuel PDF/A-3 pour contrôle.

| Source de la facture | Format reçu en 2027 | Intégration au dossier comptable |
|---|---|---|
| Fournisseur GE / ETI en France | Factur-X, UBL ou CII via PA | Lecture directe du XML, contrôle du statut |
| Fournisseur TPE / PME avant sept. 2027 | PDF natif ou scanné par e-mail | Conversion en Factur-X puis contrôle par exception |
| Fournisseur UE ou hors UE | PDF par e-mail ou portail | Conversion Factur-X pour saisie et e-reporting achats |
| Client du cabinet émettant sous Word/Excel | PDF natif généré en interne | Conversion vers Factur-X avant dépôt sur la PA |

Avant d'automatiser l'intégration, rappelez aux clients les règles de rejet et de litige décrites dans notre article [recevoir et refuser une facture électronique](/blog/recevoir-refuser-facture-electronique).

## Choisir le bon workflow : dépôt unitaire ou pipeline API REST

Deux organisations coexistent selon le volume de dossiers géré par le cabinet.

Pour un petit cabinet ou pour assister ponctuellement un client qui transforme ses propres factures d'émission (comme expliqué dans notre tutoriel pour [passer du devis PDF à la facture Factur-X](/blog/transformer-devis-en-facture-electronique-pme)), le dépôt via l'interface web suffit. L'offre Pro de FacturXPro (19 € par mois, 100 conversions, profils BASIC et EN 16931, correction manuelle des champs et export XML séparé) couvre ce besoin sans intégration informatique.

Dès qu'un cabinet traite plusieurs centaines ou milliers de PDF par mois sur plusieurs dossiers clients, la conversion manuelle par fichier devient un goulot d'étranglement. L'offre Cabinet / API à 49 € par mois (conversions illimitées, API REST, correction des champs, détails sur la page [tarifs de FacturXPro](/#pricing)) permet de raccorder directement un dossier de collecte, un outil GED interne ou un script métier.

| Critère | Offre Découverte | Offre Pro | Offre Cabinet / API |
|---|---|---|---|
| Tarif mensuel | Gratuit (sans inscription) | 19 € / mois | 49 € / mois |
| Volume mensuel | 3 conversions | 100 conversions | Illimité |
| Profils Factur-X | BASIC | BASIC et EN 16931 | BASIC et EN 16931 |
| Export XML séparé | Non | Oui | Oui |
| Accès API REST | Non | Non | Oui |
| Stockage des PDF | Aucun | Aucun | Aucun |

L'extraction passe par Mistral AI (France) et les fichiers PDF sont traités en mémoire sans être conservés sur les serveurs de FacturXPro. Cela ne dispense pas le cabinet d'archiver ensuite les originaux et les pièces validées dans son propre coffre ou outil comptable.

## Mettre en place une chaîne de contrôle qualité sur les lots convertis

Automatiser l'extraction ne veut pas dire comptabiliser à l'aveugle. Voici une séquence en six étapes pour limiter les erreurs sur un lot de factures fournisseurs :

1. Triez les lots en amont entre factures natives (texte sélectionnable) et factures scannées (résolution conseillée d'au moins 300 dpi, sans pages inclinées ni reçus froissés).
2. Convertissez les PDF natifs et scannés vers Factur-X en suivant les bonnes pratiques de [conversion PDF vers Factur-X](/blog/convertir-facture-pdf-en-factur-x). Activez le profil EN 16931 dès que le dossier comporte des remises par ligne ou des numéros de commande, comme détaillé dans le comparatif [BASIC, EN 16931 et EXTENDED](/blog/factur-x-minimum-basic-en16931-quel-profil).
3. Passez automatiquement chaque fichier obtenu dans un contrôle technique (présence de `factur-x.xml`, schéma XSD et règles Schematron) décrit dans notre guide pour [valider un fichier Factur-X](/blog/valider-fichier-factur-x-conformite-pdf-a3).
4. Routez automatiquement les fichiers sans erreur bloquante vers la pré-comptabilité, et isolez dans une file d'exception tout document présentant un écart entre total HT, TVA et TTC.
5. Faites relire uniquement les exceptions : SIREN fournisseur illisible, facture multi-taux ou document en devise étrangère.
6. Verrouillez l'archivage dans la GED du cabinet et n'écrasez jamais la pièce originale reçue du fournisseur.

## Exemple illustratif : gain de structuration sur un dossier de 150 factures par mois

Prenons un exemple illustratif pour un cabinet suivant un artisan qui remet chaque mois 150 factures d'achat en PDF, dont 30 scans papier.

Après conversion et contrôle automatique des totaux, les factures dont la somme HT + TVA égale TTC et dont le SIREN est valide sortent avec un XML prêt pour l'outil comptable. Les anomalies (un `8` lu comme un `3`, un avoir mal qualifié) remontent en alerte pour relecture humaine, sans ressaisir les 150 en-têtes.

Attention toutefois à une limite métier importante : un XML créé par conversion OCR d'une facture PDF reçue d'un tiers est un outil de saisie comptable interne. Si le fournisseur est une entreprise française assujettie soumise à l'obligation d'émission (GE/ETI depuis septembre 2026, PME/TPE dès septembre 2027), cette conversion ne régularise pas un envoi illicite hors PA.

## Questions fréquentes

### Convertir un PDF fournisseur reçu par e-mail le rend-il conforme à l'e-invoicing ?

Non. Entre entreprises assujetties établies en France soumises à l'obligation d'émission, la facture doit être émise au format structuré et transiter par une plateforme agréée. Convertir un PDF reçu hors PA aide uniquement le cabinet à intégrer la pièce en comptabilité en attendant la mise en conformité du fournisseur ou pour des fournisseurs hors champ français.

### FacturXPro peut-il recevoir directement les factures des clients d'un cabinet comme une PA ?

Non. FacturXPro n'est pas une plateforme agréée et ne dispose pas d'immatriculation auprès de la DGFiP pour recevoir ou acheminer des flux fiscaux. Il sert en amont à convertir des PDF natifs ou scannés en Factur-X (PDF/A-3 + XML), à l'unité ou via API REST.

### Les factures des clients du cabinet sont-elles conservées sur les serveurs de FacturXPro ?

Non. Selon la politique RGPD de FacturXPro, les fichiers déposés sont traités en mémoire via Mistral AI (France) et ne sont pas stockés après génération du fichier Factur-X. Le cabinet reste responsable de la conservation et de l'archivage de ses pièces dans ses propres systèmes.

### Quel profil choisir pour importer un lot de factures fournisseurs en comptabilité ?

Le profil BASIC couvre la majorité des factures simples (en-tête, SIREN, TVA, lignes). Dès qu'un dossier contient des remises par ligne, des frais annexes structurés ou des références de bon de commande à rapprocher, le profil EN 16931 est préférable.
