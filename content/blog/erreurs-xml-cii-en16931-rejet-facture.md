---
title: "Erreurs XML CII EN 16931 qui bloquent une facture Factur-X"
description: "SIRET manquant, codes TVA, écarts d'arrondi et totaux incohérents : catalogue des erreurs XML EN 16931 qui provoquent un rejet et méthodes de correction."
category: Factur-X
date: 2027-02-09
updated: 2027-02-09
---

Lorsqu'une plateforme agréée (PA, ex-PDP) rejette une facture Factur-X, le problème vient rarement de la mise en page du PDF. Le rejet technique est presque toujours déclenché par une erreur dans le fichier `factur-x.xml` (syntaxe CII) qui enfreint une règle de validation de la norme européenne EN 16931 : identifiant SIREN mal typé, code catégorie de TVA incohérent, écart d'arrondi de 0,01 € ou balise obligatoire absente.

## En bref

- Le XML embarqué dans Factur-X suit la syntaxe CII (Cross Industry Invoice) et doit satisfaire à la fois le schéma XSD et les règles métier Schematron (identifiées par des codes `BR-xx`, `BR-CO-xx`, `BR-S-xx` ou `BR-FR-xx`).
- Les causes de rejet les plus fréquentes concernent les identifiants vendeur/acheteur, les codes TVA et devise normalisés, les écarts arithmétiques sur les totaux et l'absence de données attendues par la DGFiP.
- Un écart d'un seul centime entre le total calculé par ligne et la ventilation de TVA par taux bloque la transmission.
- Les codes exacts et contrôles nationaux peuvent évoluer avec les versions de la spécification externe publiée par la DGFiP : vérifiez les règles en vigueur avant la généralisation PME du 1er septembre 2027.
- En cas de rejet technique avant remise au client, vous corrigez la donnée source et régénérez la facture ; ce cas diffère d'un avoir après acceptation.

## Comprendre les familles d'erreurs XML CII et EN 16931

Les validateurs basés sur la norme EN 16931 (et ses extensions françaises) renvoient des codes d'erreur standardisés. Les grandes familles à connaître lors d'un test technique se répartissent ainsi :

| Famille de règle | Exemples de codes ou thèmes | Cause fréquente | Correction concrète |
|---|---|---|---|
| Structure XSD CII | Balise hors ordre, date non `YYYYMMDD` (format `102`), caractère spécial non échappé | XML bricolé manuellement ou export ancien | Utiliser `YYYYMMDD` avec `format="102"` et régénérer en UTF-8 |
| Règles générales (`BR-xx`) | `BR-01` à `BR-16` : numéro, date, devise, vendeur, acheteur absents | Modèle source incomplet | Renseigner les balises d'en-tête et le code devise ISO 4217 (`EUR`) |
| Identifiants et routage | `schemeID` absent, SIREN de 8 ou 10 chiffres, code pays invalide | Mauvais copier-coller ou champ libre | Utiliser `0002` pour le SIREN (9 chiffres) ou `0009` pour le SIRET (14 chiffres) |
| Calculs et totaux (`BR-CO-xx`) | `BR-CO-10` à `BR-CO-16` : somme des lignes, base taxable, TTC | Écart d'arrondi de 0,01 € ou remise non déduite | Recalculer tous les sous-totaux à deux décimales selon la règle EN 16931 |
| Catégories de TVA (`BR-S-xx`, `BR-E-xx`, `BR-AE-xx`) | Taux à 0 % déclaré en code `S` au lieu de `E` ou `AE` | Confusion entre exonération, franchise et autoliquidation | Associer le bon code (`S`, `E`, `AE`, `Z`, `O`) et la mention légale |
| Règles françaises spécifiques | Catégorie d'opération, profil minimum `BASIC`, date/numéro de facture rectifiée | Utilisation de `BASIC WL` ou données DGFiP absentes | Passer au profil BASIC ou EN 16931 et compléter les mentions françaises |

Pour bien situer la syntaxe CII par rapport à UBL et aux profils Factur-X, voyez nos guides [Factur-X, UBL ou CII](/blog/factur-x-ubl-cii-differences) et [choisir entre BASIC, EN 16931 et EXTENDED](/blog/factur-x-minimum-basic-en16931-quel-profil).

## Cinq erreurs qui provoquent un rejet immédiat

Des identifiants mal formatés arrivent en tête : SIREN avec espaces (`123 456 789`), SIRET placé dans un champ `schemeID="0002"` (réservé au SIREN) ou absence du code pays `FR`, ce qui casse le routage décrit dans notre article sur l'[annuaire de la facturation électronique](/blog/annuaire-facturation-electronique-siren-adresse).

Les codes TVA bloquent aussi souvent les tests. En franchise en base ou exonération, déclarer un taux de `0` sous le code `S` (standard) déclenche une erreur : il faut le code `E` (avec motif légal, ex. article 293 B du CGI), et `AE` pour l'autoliquidation.

Un avoir émis sous le code document UNTDID 1001 `380` avec des lignes négatives pose également problème : utilisez le code `381` avec montants positifs, comme rappelé dans le guide [avoir et facture rectificative électronique](/blog/facture-avoir-rectificative-electronique).

Côté formats, écrivez `EUR` (jamais `EURO` ni `€`), `20270212` au format `102` (pas `12/02/2027`) et les codes d'unité UN/ECE Rec. 20 (`DAY`, `HUR`, `C62`). Enfin, évitez toute incohérence entre le profil déclaré dans les métadonnées XMP du PDF/A-3 et l'URI présente dans le XML.

## Exemple illustratif : corriger une erreur `BR-CO-14` et `BR-S-08` sur une facture multi-taux

Prenons un exemple illustratif avec deux lignes vendues par une PME à des taux différents et une remise globale :
- Ligne 1 : 3 pièces à 33,33 € HT = 99,99 € HT (TVA 20 %).
- Ligne 2 : 1 prestation à 100,00 € HT = 100,00 € HT (TVA 10 %).
- Remise globale mal saisie : 10,00 € HT déduits du TTC affiché sans être ventilés dans la balise de minoration par taux de TVA.

Dans le XML CII, le validateur contrôle que :
1. La somme des montants nets de lignes (`BT-106`) vaut `99,99 + 100,00 = 199,99 €`.
2. La base taxable par taux (`BT-116`) correspond bien aux lignes nettes ajustées des remises globales ventilées par taux.
3. La taxe totale (`BT-110`) vaut exactement la somme des taxes arrondies par bloc de taux (`BR-CO-14`), et non une TVA recalculée arbitrairement sur un total mélangé.

Si la remise de `10,00 € HT` s'applique au taux de `20 %`, la base à `20 %` devient `89,99 €` (TVA `18,00 €`), la base à `10 %` reste `100,00 €` (TVA `10,00 €`), le total HT net (`BT-109`) passe à `189,99 €`, le total TVA à `28,00 €` et le TTC (`BT-112`) à `217,99 €`. Sans cette ventilation par bloc TVA dans le XML, le fichier est rejeté même si le PDF imprimé paraît exact.

## Checklist de débogage avant un nouvel envoi

1. Relevez le code exact (`XSD`, `BR-xx`, `BR-FR-xx`) renvoyé par la PA.
2. Vérifiez les 26 données exigées depuis septembre 2026 et les 34 attendues au 1er septembre 2027 ([données transmises à l'administration](/blog/donnees-facture-transmises-administration)).
3. Corrigez la fiche source plutôt que le XML à la main, puis alignez HT + TVA = TTC au centime.
4. Contrôlez le fichier régénéré selon la méthode pour [valider un fichier Factur-X](/blog/valider-fichier-factur-x-conformite-pdf-a3).

Depuis un PDF natif ou scanné, [FacturXPro](/#upload) évite de manipuler les balises CII : Découverte gratuit (3 conversions/mois sans inscription, BASIC) et Pro à 19 € par mois (100 conversions, correction des champs et export XML EN 16931 séparé, extraction Mistral AI en France sans stockage). FacturXPro n'est pas une PA.

## Questions fréquentes

### Que veut dire une erreur de schéma XSD par rapport à une erreur Schematron ?

Une erreur XSD indique que la forme du fichier XML est invalide : balise mal nommée, ordre incorrect, encodage cassé ou date mal formatée. Une erreur Schematron signale que le XML est techniquement bien formé, mais qu'il viole une règle métier ou arithmétique de la norme EN 16931, comme un total de TVA faux ou un code exonération incompatible avec le taux.

### Peut-on réutiliser le même numéro de facture après un rejet XML de la PA ?

Oui, dans la mesure où un rejet technique par la plateforme agréée intervient avant que la facture ne soit transmise et enregistrée chez le client. Corrigez l'anomalie dans votre outil source, régénérez le fichier Factur-X sous le même numéro et soumettez-le de nouveau.

### Quel code schemeID faut-il utiliser pour le SIREN et le SIRET dans Factur-X ?

Dans la syntaxe CII et les spécifications de la réforme française, le SIREN (9 chiffres) utilise l'identifiant de schéma 0002 et le SIRET (14 chiffres) utilise le schéma 0009. Vérifiez toujours que le nombre de chiffres sans espace correspond exactement au schéma déclaré.

### Pourquoi une facture à 0 % de TVA échoue-t-elle parfois en validation EN 16931 ?

La validation échoue souvent parce que le fichier associe un taux à 0 % à la catégorie S (taux standard). En norme EN 16931, un taux de 0 % doit être qualifié selon le motif fiscal réel, par exemple E pour une exonération ou une franchise en base, AE pour une autoliquidation, ou Z pour un taux zéro réglementé.
