---
title: "Facturation électronique dans le BTP : guide artisans et TPE"
description: "Artisans et TPE du bâtiment : gérer acomptes, situations de travaux, retenue de garantie et autoliquidation en facturation électronique avant septembre 2027."
category: Réglementation
date: 2027-01-12
updated: 2027-01-12
---

Dans le bâtiment, de nombreuses entreprises cumulent plusieurs régimes de facturation sur une même semaine : travaux chez des particuliers, chantiers pour des entreprises privées, sous-traitance autoliquidée et marchés publics. Depuis le 1er septembre 2026, toutes les TPE et artisans du BTP doivent déjà recevoir les factures de leurs fournisseurs par une plateforme agréée (PA, ex-PDP). L'émission électronique obligatoire et l'e-reporting s'appliquent à eux au 1er septembre 2027.

## En bref

- Les factures de vos fournisseurs du bâtiment (négoces, loueurs d'engins, assureurs ou grands groupes) relèvent déjà de la réception électronique obligatoire depuis le 1er septembre 2026.
- À partir du 1er septembre 2027, vos factures adressées à des clients professionnels établis en France passeront obligatoirement par une plateforme agréée au format Factur-X, UBL ou CII.
- Les travaux facturés à des particuliers restent hors facturation électronique interentreprises, mais entrent dans le périmètre de l'e-reporting.
- Les acomptes, situations de travaux, retenues de garantie et opérations d'autoliquidation exigent des champs structurés précis (adresse du chantier, références antérieures, mentions fiscales).
- Les marchés publics passent toujours par Chorus Pro ou par une plateforme agréée raccordée à Chorus Pro.

## Quel flux pour chaque client du bâtiment

Le même artisan émet souvent quatre types de factures différents, qui ne suivent pas le même canal à compter du 1er septembre 2027.

| Type de client ou de chantier | Régime de réforme | Canal cible | Point d'attention |
|---|---|---|---|
| Particulier (résidence principale ou secondaire) | E-reporting (B2C) | Transmission périodique des données via PA | Pas d'e-invoicing, mention du taux de TVA réduit ou intermédiaire selon attestation |
| Entreprise privée établie en France (syndic pro, promoteur, SCI soumise, commerce) | E-invoicing (B2B) | Plateforme agréée (format Factur-X, UBL ou CII) | SIREN du client et adresse du chantier obligatoires si distincte |
| Donneur d'ordre BTP en sous-traitance | E-invoicing (B2B) | Plateforme agréée | Facture HT avec mention « Autoliquidation » (art. 283, 2 nonies du CGI) |
| Mairie, département, hôpital ou bailleur public | Marché public | PA raccordée à Chorus Pro (ou modalité provisoire Chorus Pro) | Numéro d'engagement et code service selon le marché |

Le fonctionnement précis des échanges avec les collectivités et établissements publics est détaillé dans notre article sur [Chorus Pro et la réforme](/blog/facturer-entite-publique-chorus-pro). Pour les règles générales de transmission des ventes aux particuliers, consultez le guide [e-reporting : définition et obligations](/blog/e-reporting-definition-obligations).

## Gérer les acomptes et les situations de travaux en Factur-X

Le BTP fonctionne rarement en facture unique. Les chantiers s'échelonnent sur plusieurs semaines ou plusieurs mois avec des acomptes et des factures d'avancement appelées situations de travaux.

Une facture d'acompte porte un numéro unique, la référence du devis, le taux de TVA et la date d'encaissement si elle diffère de la date d'émission. Sur le solde ou les situations suivantes, déduisez explicitement les montants HT et la TVA déjà facturés.

Les situations de travaux cumulent l'avancement par lot (30 %, 60 %, 100 %). En EN 16931, elles référencent le marché initial et les situations antérieures. Évitez le profil BASIC WL, dépourvu de lignes : choisissez au minimum BASIC, et EN 16931 dès que le chantier cumule plusieurs lots et déductions.

## Retenue de garantie : séparer base imposable et net à payer

Dans de nombreux marchés, le client retient jusqu'à 5 % du montant jusqu'à la levée des réserves. Ne déduisez pas cette retenue du total HT avant calcul de la TVA : elle porte sur le règlement financier, pas sur le prix HT de la prestation (sous réserve des règles d'exigibilité applicables). Le XML conserve ainsi le HT, la TVA et le TTC, puis isole la retenue en déduction du net à payer selon la spécification externe de la DGFiP.

## Exemple illustratif d'une situation de chantier avec retenue

Prenons un exemple illustratif pour une entreprise d'électricité générale intervenant chez un promoteur privé (client B2B établi en France, TVA à 20 %, retenue de garantie contractuelle de 5 %) :
- Montant total du devis signé : `40 000 € HT` (`48 000 € TTC`).
- Acompte initial de 30 % déjà facturé et payé : `12 000 € HT` + `2 400 € TVA` = `14 400 € TTC`.
- Situation n° 1 constatant un avancement cumulé de 60 % : montant cumulé de `24 000 € HT` (`28 800 € TTC`).
- Déduction de l'acompte déjà facturé : `24 000 - 12 000 = 12 000 € HT` facturés sur la situation n° 1, soit `2 400 € TVA` et `14 400 € TTC`.
- Retenue de garantie de 5 % calculée sur le montant TTC de la situation (`14 400 × 5 % = 720 €`).
- Net à payer immédiat pour le client : `14 400 - 720 = 13 680 €`.

Dans la facture électronique, la base HT (`12 000 €`), la TVA (`2 400 €`) et le total TTC (`14 400 €`) restent distincts de la somme retenue (`720 €`) et du net à payer (`13 680 €`).

## Les mentions spécifiques du bâtiment à contrôler avant 2027

Au-delà des mentions classiques de facturation, vérifiez systématiquement :

- l'adresse du chantier dans le champ « adresse de livraison des biens » si elle diffère de l'adresse du siège de votre client (c'est l'une des quatre [nouvelles mentions obligatoires](/blog/nouvelles-mentions-obligatoires-factures)) ;
- la mention « Autoliquidation » et l'absence de TVA facturée lorsque vous intervenez comme sous-traitant pour une entreprise assujettie (article 283, 2 nonies du CGI) ;
- la référence à l'assurance professionnelle décennale obligatoire (assureur, numéro de contrat, couverture géographique) pour les métiers concernés ;
- le SIREN de votre client professionnel et la nature de l'opération (biens, services ou mixte, fréquente quand fourniture et pose sont facturées ensemble) ;
- l'attestation simplifiée TVA à taux réduit ou intermédiaire pour les chantiers de rénovation chez les particuliers, à archiver avec la facture même hors e-invoicing.

## Passer des devis/PDF au Factur-X sans changer toute son organisation

Si vous utilisez un logiciel métier BTP, vérifiez son raccordement à une PA, comme recommandé dans notre [bilan de septembre 2026](/blog/bilan-reforme-septembre-2026-pme-tpe).

Pour les artisans encore sur Word ou Excel, [FacturXPro](/#upload) convertit vos PDF (natifs ou scannés) en Factur-X : 3 conversions gratuites/mois sans inscription (BASIC), ou 100 conversions à 19 €/mois en offre Pro (EN 16931, correction des champs extraits par Mistral AI en France, sans stockage). Transmettez ensuite le fichier par une vraie PA (FacturXPro n'est pas une plateforme agréée) pour suivre le [cycle de vie d'une facture électronique](/blog/cycle-de-vie-facture-electronique-statuts).

## Questions fréquentes

### Un artisan du bâtiment qui ne travaille que pour des particuliers est-il concerné ?

Oui. Il doit déjà être en mesure de recevoir les factures de ses fournisseurs professionnels via une plateforme agréée depuis le 1er septembre 2026. À compter du 1er septembre 2027, ses ventes à des particuliers ne passeront pas par l'e-invoicing, mais il devra transmettre ses données de transaction (e-reporting) via une plateforme agréée.

### Quelle catégorie d'opération indiquer pour une prestation de fourniture et pose ?

Lorsque la facture inclut à la fois la vente de matériaux et la main-d'œuvre d'installation, il s'agit en général d'une opération mixte (« livraison de biens et prestation de services »). Vérifiez la ventilation précise avec votre expert-comptable si vos lignes distinguent des taux de TVA ou des règles d'exigibilité différents.

### La sous-traitance BTP en autoliquidation échappe-t-elle à la facturation électronique ?

Non. Une prestation sous-traitée à une entreprise du bâtiment établie en France reste une opération B2B domestique soumise à l'article 289 bis du CGI. La facture est émise hors taxes via une plateforme agréée à partir du 1er septembre 2027 (ou déjà si le sous-traitant est une ETI ou grande entreprise), avec la mention d'autoliquidation.

### Faut-il renseigner l'adresse du chantier si le client est une société ?

Oui, si l'adresse d'exécution ou de livraison des matériaux diffère de l'adresse de facturation du client. Cette information fait partie des nouvelles mentions obligatoires liées à l'émission électronique.
