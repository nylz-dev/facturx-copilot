---
title: "Profils Factur-X : choisir entre BASIC, EN 16931 et EXTENDED"
description: "MINIMUM, BASIC WL, BASIC, EN 16931 ou EXTENDED : comparaison détaillée des 5 profils Factur-X et grille de choix pour la réforme française 2026-2027."
category: Factur-X
date: 2027-01-01
updated: 2027-01-01
---

Pour être recevable dans la réforme française de la facturation électronique, une facture Factur-X doit au moins utiliser le profil BASIC, et le profil EN 16931 dès que le document comporte des remises détaillées, des frais annexes ou des références de commande. Les profils MINIMUM et BASIC WL ne suffisent pas pour l'obligation B2B en France, car ils ne contiennent pas les lignes de facture structurées.

## En bref

- Factur-X compte cinq profils normalisés par le FNFE-MPE et le FeRD : MINIMUM, BASIC WL, BASIC, EN 16931 (ex-COMFORT) et EXTENDED.
- Seuls les profils BASIC, EN 16931 et EXTENDED contiennent les données de lignes exigées par la norme européenne EN 16931 dans le cadre de la réforme française.
- À partir du 1er septembre 2027, la DGFiP attend notamment la désignation, la quantité et le prix unitaire HT de chaque ligne parmi les 34 données transmises par les plateformes agréées.
- Le profil EN 16931 convient aux entreprises ayant des remises par ligne, des frais de port ou des numéros de bon de commande à rapprocher automatiquement.
- Un profil EXTENDED ajoute des extensions métier non harmonisées qui demandent un accord préalable entre le fournisseur, le client et leurs plateformes agréées.

## Comparatif technique des 5 profils Factur-X

Dans une facture Factur-X, le fichier XML embarqué (`factur-x.xml`) suit la syntaxe CII (Cross Industry Invoice) de l'UN/CEFACT. Le profil choisi détermine quelles rubriques de la norme sont autorisées et vérifiées lors des contrôles automatisés.

| Critère ou bloc de données | MINIMUM | BASIC WL | BASIC | EN 16931 | EXTENDED |
|---|---|---|---|---|---|
| En-tête, dates et numéro | Oui | Oui | Oui | Oui | Oui |
| SIREN vendeur et acheteur | Oui | Oui | Oui | Oui | Oui |
| Ventilation par taux de TVA | Non | Oui | Oui | Oui | Oui |
| Détail des lignes (libellé, qté, PU HT) | Non | Non | Oui | Oui | Oui |
| Majorations et minorations au niveau global | Non | Oui | Oui | Oui | Oui |
| Majorations et minorations par ligne | Non | Non | Limité | Oui | Oui |
| Adresse de livraison distincte structurée | Non | Oui | Oui | Oui | Oui |
| Références complètes (commande, contrat, projet, pièce) | Non | Limité | Limité | Oui | Oui |
| Règles fiscales et sectorielles étendues | Non | Non | Non | Non | Oui |
| Accepté pour l'e-invoicing B2B France | Non | Non | Oui | Oui | Oui (selon accord et PA) |

Ce tableau complète la présentation générale des [profils Factur-X](/blog/factur-x-definition-profils) et la comparaison entre [Factur-X, UBL et CII](/blog/factur-x-ubl-cii-differences). Notez que depuis le 1er septembre 2026, les grandes entreprises et ETI émettent déjà des factures structurées ; côté PME et TPE, le choix du profil conditionne directement la facilité de rapprochement comptable avant le 1er septembre 2027.

## Pourquoi MINIMUM et BASIC WL sont insuffisants en France

Les profils MINIMUM et BASIC WL (pour « Without Lines ») existent dans la spécification internationale pour faciliter la lecture rapide de factures d'en-tête dans des outils de numérisation simples ou des portails de paiement. Ils restent utiles pour l'archivage interne ou l'échange avec un partenaire étranger hors obligation française.

Dans le cadre de l'article 289 bis du CGI, la DGFiP attend dès le 1er septembre 2027 l'extraction des lignes de facture (désignation, quantité, prix unitaire HT), des remises, des majorations et de l'éco-participation, comme détaillé dans [les données transmises à l'administration](/blog/donnees-facture-transmises-administration). Un fichier MINIMUM ou BASIC WL ne transporte aucune ligne et sera bloqué par une plateforme agréée lors du contrôle de conformité.

## Grille de décision : BASIC, EN 16931 ou EXTENDED

Pour choisir sans surdimensionner votre fichier XML, regardez le contenu réel de vos factures sur les trois derniers mois.

| Situation de facturation | Profil recommandé | Raison pratique |
|---|---|---|
| Prestation simple sans remise complexe (forfait, mission au TJM, abonnement mensuel) | BASIC | Contient l'en-tête, les SIREN, la TVA, les lignes et les coordonnées bancaires |
| Vente de marchandises avec remises par article, frais de port ou éco-participation | EN 16931 | Permet de détailler les minorations, majorations et identifiants article normalisés |
| Facture rattachée à un bon de commande, contrat, marché ou période de facturation précise | EN 16931 | Transport structuré des références acheteur (BT-13, contrat, période) |
| Sous-traitance, chantiers ou secteur public avec informations comptables riches | EN 16931 | Alignement direct avec la norme européenne et Chorus Pro |
| Grand groupe, industrie, logistique multi-livraisons avec données spécifiques convenues | EXTENDED | Champs additionnels hors noyau EN 16931, sous réserve de prise en charge par la PA |

Un principe pragmatique guide la plupart des PME : si toutes vos factures tiennent en quelques lignes standard avec un seul taux de TVA et aucune remise en cascade, BASIC suffit. Dès que vous travaillez avec des services achats équipés d'un rapprochement automatique commande-livraison-facture, EN 16931 évite de renvoyer un PDF annoté en parallèle.

## Exemple illustratif : une même facture en BASIC et en EN 16931

Prenons un exemple illustratif. Une entreprise facture à un client professionnel 10 capteurs à 120 € HT (1 200 € HT) avec une remise de 5 % sur cette ligne (-60 € HT), une mise en service à 300 € HT, la référence de commande `BC-2027-0412` et une période du 4 au 8 janvier 2027. Avec TVA à 20 %, le total vaut 1 440 € HT, 288 € de TVA et 1 728 € TTC.

En BASIC, les lignes et totaux passent, mais la remise par ligne et le poste de commande n'ont pas toujours de champ dédié selon la version. En EN 16931, chaque donnée occupe une balise normalisée (remise sur ligne, référence commande, période, ventilation TVA), ce qui permet au logiciel acheteur de rapprocher la facture sans saisie manuelle.

## Générer le bon profil sans changer d'outil

Si votre logiciel exporte du Factur-X, vérifiez quel profil il active. D'anciens connecteurs restent réglés sur BASIC WL, incompatible avec septembre 2027 (voir notre [bilan de septembre 2026](/blog/bilan-reforme-septembre-2026-pme-tpe)).

Depuis un PDF natif ou scanné, suivez la procédure pour [convertir une facture PDF en Factur-X](/blog/convertir-facture-pdf-en-factur-x). Sur [FacturXPro](/#upload), l'offre Découverte (gratuite, 3 conversions/mois sans inscription) génère du BASIC via Mistral AI (France), sans stockage. L'offre Pro (19 €/mois, 100 conversions) ajoute le profil EN 16931, la correction des champs et l'export XML. FacturXPro n'est pas une plateforme agréée : le fichier est ensuite transmis via votre PA.

## Erreurs fréquentes lors du choix de profil

Utiliser EXTENDED par défaut en pensant « qui peut le plus peut le moins » expose à des rejets inutiles. Toutes les plateformes agréées ne traitent pas de la même façon les extensions facultatives au-delà de l'EN 16931. Limitez EXTENDED aux échanges explicitement convenus avec un partenaire équipé.

Autre erreur courante : déclarer dans les métadonnées XMP du PDF un profil EN 16931 alors que le fichier XML embarqué utilise le schéma ou l'identifiant d'un profil BASIC. Un validateur automatique rejette immédiatement cette incohérence, même si le montant affiché sur le PDF est exact.

## Questions fréquentes

### Le profil BASIC est-il encore valable après le 1er septembre 2027 ?

Oui. Le profil BASIC contient l'en-tête, les identifiants SIREN, la ventilation de TVA et le détail des lignes de facture. Il reste recevable pour la réforme française, y compris après le 1er septembre 2027, pour les factures ne nécessitant pas de données avancées.

### Quelle différence entre EN 16931 et l'ancien nom COMFORT ?

Il s'agit du même profil. Dans les premières versions de ZUGFeRD et de Factur-X, ce profil portait le nom COMFORT. Il est désormais désigné sous le nom EN 16931, en référence directe à la norme européenne sémantique.

### Faut-il un accord préalable du client pour envoyer une facture en EXTENDED ?

Oui, en pratique il vaut mieux le vérifier avant l'envoi. Même si la norme décrit le profil EXTENDED, les données spécifiques hors noyau EN 16931 peuvent varier selon les secteurs et ne sont pas toujours exploitées ou acceptées automatiquement par la plateforme de réception du client.

### Peut-on passer d'une facture BASIC à une facture EN 16931 sans changer le visuel PDF ?

Oui. La couche visuelle PDF/A-3 reste identique à l'écran et à l'impression. Seul le fichier XML joint factur-x.xml et la mention du profil dans les métadonnées XMP changent pour inclure les champs normalisés supplémentaires.
