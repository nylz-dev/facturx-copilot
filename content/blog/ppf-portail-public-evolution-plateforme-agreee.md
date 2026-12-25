---
title: "PPF et plateforme agréée : ce qui reste du portail public"
description: "Après le recentrage DGFiP d'octobre 2024, le PPF se limite à l'annuaire central et au concentrateur : pourquoi chaque entreprise doit choisir une PA."
category: Réglementation
date: 2027-03-05
updated: 2027-03-05
---

Depuis le recentrage annoncé par la DGFiP le 15 octobre 2024, le Portail Public de Facturation (PPF) ne permet plus d'émettre ni de recevoir gratuitement des factures B2B entre entreprises privées. L'État a concentré le PPF sur deux infrastructures socles : l'annuaire central des destinataires et le concentrateur des données fiscales. Pour respecter la réforme (réception obligatoire déjà en vigueur depuis le 1er septembre 2026, émission PME/TPE au 1er septembre 2027), chaque entreprise assujettie doit passer par une plateforme agréée (PA, anciennement appelée PDP).

## En bref

- Le 15 octobre 2024, la DGFiP a abandonné le développement du module gratuit d'émission et de réception de factures B2B sur le PPF.
- Le PPF conserve deux fonctions centrales : l'annuaire (qui indique sur quelle plateforme joindre chaque entreprise assujettie) et le concentrateur de données (qui transmet à l'administration les flux d'e-invoicing et d'e-reporting collectés par les PA).
- Depuis l'évolution terminologique retenue par la DGFiP, les anciennes plateformes de dématérialisation partenaires (PDP) sont officiellement désignées sous le nom de plateformes agréées (PA).
- Toute entreprise assujettie établie en France doit contractualiser avec une PA (directement ou via son logiciel / éditeur partenaire) : elle devait être joignable en réception depuis le 1er septembre 2026, et devra émettre ses factures B2B par ce canal dès le 1er septembre 2027 pour les PME, TPE et micro-entreprises (déjà actif depuis septembre 2026 pour les GE et ETI).
- Le circuit Chorus Pro pour les marchés publics (B2G) demeure actif mais s'articule avec les plateformes agréées.

## Avant et après le recentrage d'octobre 2024

Au début de la réforme, le PPF devait jouer un double rôle : socle technique pour l'administration et portail gratuit de facturation pour les petites entreprises ne souhaitant pas payer un prestataire privé. Ce schéma mixte a été écarté le 15 octobre 2024 afin de tenir le calendrier de déploiement et de recentrer l'investissement public sur le cœur de l'infrastructure fiscale.

| Fonction dans l'architecture de la réforme | Projet initial (avant oct. 2024) | Architecture en vigueur en 2027 |
|---|---|---|
| Dépôt, émission et réception directe de factures B2B | PPF (gratuit) ou PDP privée | Plateformes agréées (PA, ex-PDP) uniquement |
| Conversion des formats et contrôles de conformité | PPF et PDP | PA (ou outil amont comme FacturXPro avant dépôt sur la PA) |
| Annuaire central des destinataires (SIREN/SIRET) | PPF | PPF (maintenu) |
| Concentrateur des données fiscales vers la DGFiP | PPF | PPF (maintenu) |
| Transmission des factures au secteur public (B2G) | Chorus Pro | Chorus Pro (raccordement maintenu) |

Ce schéma en « Y » allégé explique pourquoi certaines recherches en ligne mentionnent encore « déposer gratuitement mes factures B2B sur le PPF » ou « utiliser le PPF en septembre 2027 ». Ces informations sont obsolètes depuis octobre 2024 : seules les plateformes immatriculées et agréées par la DGFiP échangent les factures B2B et les statuts du cycle de vie.

## Les deux rôles conservés par le PPF en 2027

Le premier rôle est l'annuaire central. Il répertorie l'ensemble des entités assujetties établies en France et associe chaque identifiant (SIREN, SIRET ou code de routage) à la plateforme agréée choisie pour la réception. Lorsqu'un fournisseur vous envoie une facture, sa PA interroge cet annuaire pour acheminer le document au bon endroit. Le fonctionnement détaillé des lignes d'adressage figure dans notre guide sur [l'annuaire de la facturation électronique](/blog/annuaire-facturation-electronique-siren-adresse).

Le second rôle est le concentrateur de données. Le PPF ne lit pas les factures commerciales comme un logiciel de comptabilité client ; il reçoit de la part des PA les flux structurés nécessaires au contrôle fiscal et au futur pré-remplissage de la TVA (les données obligatoires d'e-invoicing, les statuts obligatoires comme « refusée » ou « encaissée », et les flux d'e-reporting B2C ou internationaux). La liste exacte des champs remontés est détaillée dans notre article sur [les données de facture transmises à l'administration](/blog/donnees-facture-transmises-administration).

## Pourquoi passer par une plateforme agréée (et comment elle se distingue d'un OD)

Le marché distingue deux catégories d'acteurs qui ne portent pas les mêmes droits réglementaires :

- La plateforme agréée (PA, ex-PDP) est immatriculée par l'administration fiscale après vérification de sa conformité technique, de sa sécurité et de son interopérabilité. Elle seule peut émettre et recevoir des factures électroniques dans le réseau, interroger l'annuaire du PPF et transmettre vos données fiscales au concentrateur.
- L'opérateur de dématérialisation (OD) est un logiciel de facturation, un ERP ou un outil de conversion en amont qui prépare vos documents (PDF, Factur-X, tableaux de bord) mais qui ne dispose pas de l'agrément direct de la DGFiP. Il doit obligatoirement se raccorder à une PA pour acheminer les factures.

[FacturXPro](/#upload) prépare ainsi un Factur-X conforme (PDF/A-3 + XML EN 16931, Mistral AI en France sans stockage, 3 conversions gratuites/mois en Découverte, 100 à 19 €/mois en Pro, API illimitée à 49 €/mois). Il n'est pas une PA : le fichier transite ensuite par votre plateforme agréée.

Pour évaluer les offres existantes et comparer coûts, raccordement comptable et couvertures fonctionnelles, appuyez-vous sur notre guide pour [choisir sa plateforme agréée](/blog/plateforme-agreee-pa-pdp-choisir) et vérifiez le statut d'immatriculation dans la [liste officielle des plateformes agréées](/blog/liste-plateformes-agreees-pa-pdp).

## Exemple illustratif : le trajet d'une facture B2B sans dépôt sur le PPF

Prenons un exemple illustratif entre une PME de menuiserie et un client hôtelier français au second semestre 2027.

La PME crée sa facture de 4 800 € TTC dans son outil habituel (ou convertit son PDF vers Factur-X), puis la dépose sur sa PA. Cette plateforme contrôle la conformité EN 16931, interroge l'annuaire central du PPF pour identifier la PA du client hôtelier, puis lui transmet la facture électronique directement (en interopérabilité entre PA). Simultanément, la PA extrait les données fiscales requises et les transmet au concentrateur du PPF. À aucun moment le menuisier ou l'hôtelier ne se connecte à une interface B2B du PPF pour déposer ou télécharger le fichier.

## Ce qui ne change pas pour les factures adressées au secteur public

Pour les fournisseurs des collectivités territoriales, de l'État ou des hôpitaux publics, la plateforme publique Chorus Pro continue de recevoir les factures B2G. Vous pouvez soit y déposer directement vos documents selon les modalités publiques habituelles, soit laisser votre PA s'y connecter en votre nom si elle propose ce routage. Les spécificités de saisie (numéro d'engagement, code service) restent détaillées dans notre article sur la [facturation d'une entité publique via Chorus Pro](/blog/facturer-entite-publique-chorus-pro).

## Questions fréquentes

### Existe-t-il encore une solution publique gratuite pour émettre ses factures B2B ?

Non sur le PPF depuis l'annonce de la DGFiP du 15 octobre 2024. L'État a maintenu Chorus Pro pour les marchés publics (B2G), mais les échanges B2B entre entreprises privées passent obligatoirement par des plateformes agréées (PA). Certaines PA ou éditeurs intègrent toutefois une formule d'entrée gratuite limitée (notamment pour la réception).

### Est-il obligatoire d'utiliser la même plateforme agréée que ses clients ou ses fournisseurs ?

Non. Chaque entreprise choisit librement sa propre PA. Grâce à l'interopérabilité et à l'annuaire central géré par le PPF, votre plateforme route automatiquement les factures vers la plateforme choisie par chaque client, même s'il s'agit d'un prestataire concurrent.

### Pourquoi parle-t-on encore parfois de PDP au lieu de PA ?

PDP (Plateforme de Dématérialisation Partenaire) est l'ancienne appellation utilisée dans les textes et guides initiaux jusqu'en 2025. La DGFiP emploie désormais le terme « plateforme agréée » (PA), mais les deux sigles désignent le même statut d'opérateur immatriculé par l'administration fiscale.

### Peut-on changer de plateforme agréée après avoir commencé à recevoir des factures en septembre 2026 ?

Oui. Une entreprise peut changer de PA en cours d'année en choisissant un nouvel opérateur agréé qui mettra à jour son adresse de réception dans l'annuaire central du PPF. Pensez à exporter votre historique et vos justificatifs avant la résiliation pour respecter l'obligation légale de conservation.
