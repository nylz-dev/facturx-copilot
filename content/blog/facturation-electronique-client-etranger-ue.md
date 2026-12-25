---
title: "Facturer un client étranger (UE ou hors UE) et e-reporting"
description: "Clients établis dans l'UE ou hors UE : frontière entre e-invoicing et e-reporting, achats autoliquidés, calendrier 2026-2027 et formats de facture attendus."
category: Réglementation
date: 2027-01-29
updated: 2027-01-29
---

Une facture envoyée à un client établi dans l'Union européenne ou hors UE ne circule pas par le réseau français d'e-invoicing. Elle reste soumise au format que vous convenez avec votre client étranger (PDF, UBL, Factur-X), mais ses données fiscales doivent être transmises à la DGFiP via l'e-reporting. Cette obligation est déjà active depuis le 1er septembre 2026 pour les grandes entreprises et ETI, et s'applique aux PME, TPE et micro-entreprises à partir du 1er septembre 2027.

## En bref

- L'e-invoicing prévu à l'article 289 bis du CGI concerne uniquement les opérations B2B entre assujettis établis en France et soumises aux règles françaises de facturation.
- Les ventes à des professionnels établis dans l'UE (livraisons intracommunautaires, prestations B2B) et hors UE (exportations) relèvent de l'e-reporting.
- Les achats auprès de fournisseurs étrangers donnant lieu à une autoliquidation de TVA en France (logiciels SaaS, publicité en ligne, marchandises UE) entrent aussi dans l'e-reporting.
- L'entreprise doit continuer à transmettre la facture à son client étranger par le canal habituel, tout en déclarant les données de transaction et de paiement via sa plateforme agréée (PA, ex-PDP).
- Les déclarations douanières, la DES (déclaration européenne de services) et la DEB/EMEBI suivent leurs propres règles et ne disparaissent pas à ce stade.

## E-invoicing ou e-reporting : tracer la frontière selon le client

L'élément déterminant est le lieu d'établissement fiscal du client (et non sa nationalité ou la langue du contrat). La matrice suivante couvre les situations courantes d'une PME française.

| Type d'opération | Destinataire | Mécanisme DGFiP | Facture remise au client |
|---|---|---|---|
| Vente B2B domestique | Entreprise assujettie établie en France | E-invoicing via PA | Factur-X, UBL ou CII transmis par PA |
| Livraison de biens dans l'UE | Professionnel UE avec numéro de TVA valide | E-reporting (transactions) | PDF ou format convenu (hors réseau français) |
| Prestation de services B2B UE | Professionnel UE avec numéro de TVA valide | E-reporting (transactions et paiements si applicable) | PDF ou format convenu (autoliquidation client) |
| Exportation de biens ou services hors UE | Client établi hors Union européenne | E-reporting (transactions) | PDF ou format convenu (exonération export) |
| Achat de service ou bien auprès d'un fournisseur étranger | Entreprise française acheteuse (autoliquidation) | E-reporting achats / autoliquidation | Facture reçue du fournisseur étranger |
| Vente à un particulier étranger (UE ou hors UE) | Consommateur final (B2C) | E-reporting B2C (si territorialité France / OSS selon cas) | Ticket, reçu ou facture classique |

Pour le cadre général des flux hors B2B domestique, reportez-vous au guide [e-reporting : définition et obligations](/blog/e-reporting-definition-obligations). Si vous réalisez surtout des ventes aux particuliers en France, le fonctionnement du ticket Z est couvert dans notre article sur l'[e-reporting B2C, ticket Z et caisse](/blog/e-reporting-b2c-ticket-z-commerce-caisse).

## Le piège des achats étrangers : SaaS, publicité et prestations UE

De nombreuses TPE pensent échapper à l'e-reporting international parce qu'elles ne vendent qu'en France. Or un abonnement logiciel facturé depuis l'Irlande, un hébergement cloud américain ou une campagne publicitaire facturée hors de France est un achat international soumis à l'autoliquidation de TVA.

Selon la DGFiP, les acquisitions intracommunautaires et les achats de services auprès de fournisseurs étrangers entrent dans l'e-reporting dès lors que l'entreprise française est redevable de la taxe : depuis le 1er septembre 2026 pour les GE et ETI, et au 1er septembre 2027 pour les PME, TPE et micro-entreprises (sous réserve des précisions finales de la spécification externe DGFiP). Vous continuez à récupérer ces factures PDF sur les portails fournisseurs ; votre outil comptable ou votre PA remonte la base HT, le pays et la TVA autoliquidée.

## Exemple illustratif : une agence française qui travaille avec l'Allemagne et la Suisse

Prenons un exemple illustratif. En octobre 2027, une agence digitale française au réel normal mensuel émet trois factures distinctes :
- 5 000 € HT (+ 1 000 € de TVA à 20 %) à une PME française : flux d'e-invoicing via la PA, avec extraction automatique des données fiscales (pas d'e-reporting séparé de transaction).
- 4 000 € HT (sans TVA française, mention « Autoliquidation », article 259-1° du CGI et article 196 de la directive 2006/112/CE) à une société allemande : PDF ou Factur-X envoyé directement au client, plus e-reporting.
- 3 000 € HT (hors champ de TVA française) à un client basé en Suisse : envoi classique au client, plus transmission e-reporting.

En parallèle, l'agence règle 200 € HT d'abonnements logiciels auprès d'un éditeur établi dans l'UE (TVA autoliquidée à 20 %, soit 40 € déclarés en collecte et déduction). Cette dépense rejoint aussi le périmètre de déclaration des achats internationaux.

## Quel format envoyer à un client européen ?

Hors du réseau français, aucune loi française n'impose Factur-X, UBL ou CII pour envoyer une facture à un client allemand, belge ou américain. Un PDF simple reste juridiquement recevable pour les échanges transfrontaliers, tant qu'il respecte les mentions françaises (numéro de TVA intracommunautaire vendeur et acheteur, mention d'autoliquidation ou d'exonération, etc.).

En revanche, certains grands groupes européens et administrations publiques demandent déjà un format structuré compatible avec leur réseau local : UBL sur Peppol (courant en Belgique ou dans les pays nordiques) ou Factur-X / ZUGFeRD en Allemagne. La comparaison des trois standards figure dans notre guide [Factur-X, UBL ou CII : différences](/blog/factur-x-ubl-cii-differences).

Si un partenaire allemand ou autrichien vous réclame un Factur-X alors que vous éditez vos documents en PDF, vous pouvez générer le PDF/A-3 embarquant le XML EN 16931 depuis [FacturXPro](/#upload) (3 conversions gratuites par mois sans inscription en offre Découverte, 19 € par mois pour 100 conversions en offre Pro, extraction via Mistral AI en France sans stockage). À noter aussi à moyen terme : l'Union européenne prépare l'harmonisation transfrontalière dans le cadre de la directive ViDA (VAT in the Digital Age), dont le calendrier exact dépasse 2027.

## Checklist avant septembre 2027 et erreurs à éviter

1. Isolez les clients établis hors de France et vérifiez leurs numéros de TVA dans VIES.
2. Séparez les codes TVA (France 20 %, livraison UE, prestation UE autoliquidée, export hors UE).
3. Recensez les fournisseurs étrangers récurrents (SaaS, publicité, prestataires) pour l'e-reporting achats.
4. Vérifiez que votre PA couvre l'e-reporting international et les devises ([choisir sa plateforme agréée](/blog/plateforme-agreee-pa-pdp-choisir)).
5. Distinguez ces flux des [données transmises à l'administration](/blog/donnees-facture-transmises-administration) en e-invoicing B2B.

Ne déposez jamais une facture belge dans le circuit e-invoicing France (client absent de l'annuaire SIREN) et convertissez les montants en euros pour la comptabilité et la déclaration de TVA. Surveillez aussi la DES (déclaration européenne de services) : l'e-reporting ne la remplace pas à ce stade.

## Questions fréquentes

### Une facture adressée à un client en Allemagne ou en Belgique passe-t-elle par la plateforme agréée ?

La facture elle-même ne passe pas par le circuit e-invoicing français pour atteindre le client étranger : vous la lui transmettez par e-mail ou selon le format convenu (PDF, Factur-X, UBL). En revanche, les données fiscales de cette opération sont transmises à la DGFiP via votre plateforme agréée au titre de l'e-reporting.

### Un freelance qui facture un client américain est-il dispensé d'e-reporting ?

Non. Une prestation vendue à une entreprise établie aux États-Unis sort du champ de l'e-invoicing mais entre dans celui de l'e-reporting des opérations internationales. Pour un micro-entrepreneur ou une TPE, cette obligation démarre le 1er septembre 2027.

### Mes abonnements SaaS facturés depuis l'Irlande entrent-ils dans l'e-reporting ?

Oui, dès lors qu'il s'agit d'achats auprès d'un fournisseur établi hors de France pour lesquels votre entreprise française autoliquide la TVA. Prévoyez de transmettre ces pièces à votre circuit comptable ou à votre plateforme agréée selon les spécifications en vigueur.

### Dois-je convertir mes factures export en euros avant l'e-reporting ?

Vous pouvez facturer dans la devise convenue avec votre client étranger (USD, GBP, CHF, etc.). La conversion en euros s'applique toutefois pour la comptabilité et la déclaration de TVA, ainsi que pour les données transmises dans le flux e-reporting selon les règles de taux de change retenues par la DGFiP.
