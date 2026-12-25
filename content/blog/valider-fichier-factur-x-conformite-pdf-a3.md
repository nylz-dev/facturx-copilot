---
title: "Valider un fichier Factur-X : contrôler PDF/A-3 et XML"
description: "Comment vérifier qu'une facture Factur-X est conforme : contrôle PDF/A-3, pièce jointe factur-x.xml, schéma CII, règles EN 16931 et erreurs fréquentes."
category: Tutoriel
date: 2027-01-05
updated: 2027-01-05
---

Un fichier PDF qui s'ouvre normalement à l'écran peut très bien être invalide en tant que facture Factur-X. Pour vérifier sa conformité avant de le transmettre à une plateforme agréée (PA), il faut contrôler quatre niveaux distincts : le conteneur PDF/A-3, la syntaxe XML CII, les règles métier de la norme EN 16931 et la cohérence exacte entre le texte affiché et les données embarquées.

## En bref

- Une facture Factur-X valide repose sur un fichier PDF/A-3 contenant une pièce jointe nommée `factur-x.xml` et des métadonnées XMP qui déclarent le bon profil.
- La validation technique comporte deux contrôles automatisés distincts : le schéma XML (XSD) et les règles métier de la norme EN 16931 (Schematron).
- Aucun validateur automatique ne détecte seul une divergence entre le montant imprimé sur l'image PDF et le montant inscrit dans le XML : une relecture humaine ou un rapprochement applicatif reste nécessaire.
- Modifier, compresser ou réimprimer un PDF Factur-X après génération casse la structure PDF/A-3 et la liaison avec le XML.
- Un test complet avant le 1er septembre 2027 évite les rejets techniques lors du dépôt sur votre plateforme agréée.

## Les quatre niveaux de contrôle d'un fichier Factur-X

Beaucoup vérifient seulement le trombone des pièces jointes dans leur lecteur PDF. Cela confirme qu'un XML existe, sans valider son acceptation par une PA ou Chorus Pro.

| Niveau de contrôle | Ce qui est vérifié | Ce que ce niveau ne voit pas |
|---|---|---|
| Conteneur PDF/A-3 et métadonnées XMP | Standard PDF/A-3 (B, A ou U), nom `factur-x.xml`, relation d'association, identifiant du profil déclaré | Erreurs de syntaxe XML, taux de TVA faux, incohérence métier |
| Syntaxe XML et schéma XSD | Balises CII présentes dans le bon ordre, types de données (dates, nombres, codes), encodage UTF-8 | Écarts arithmétiques entre lignes et totaux, SIREN invalide |
| Règles métier Schematron (EN 16931) | Cohérence des sommes HT/TVA/TTC, codes UNTDID, présence des champs obligatoires du profil choisi | Divergence entre le texte visible du PDF et la valeur du XML |
| Cohérence visuelle et métier | Concordance entre PDF et XML, libellés exacts, mentions légales françaises hors schéma strict | Défaut binaire interne du PDF/A-3 |

Les spécifications de la réforme exigent une conformité sur l'ensemble de ces niveaux, notamment pour le choix entre les profils décrit dans notre guide [BASIC, EN 16931 et EXTENDED](/blog/factur-x-minimum-basic-en16931-quel-profil).

## Procédure étape par étape pour tester une facture

Avant de déposer un lot de factures sur votre plateforme agréée, appliquez cette séquence sur un échantillon représentatif (facture simple, facture multi-taux de TVA, facture avec remise, avoir).

1. Ouvrez le PDF dans un lecteur gérant les pièces jointes (ex. Adobe Acrobat Reader) et vérifiez la présence exacte de `factur-x.xml`.
2. Vérifiez dans les propriétés que la norme PDF/A-3 est indiquée et que les métadonnées XMP déclarent le bon profil Factur-X.
3. Contrôlez le fichier dans un validateur PDF/A et Factur-X (outils basés sur veraPDF, XSD et Schematron officiels du FNFE-MPE ou du FeRD).
4. Traitez d'abord les erreurs bloquantes du rapport, puis vérifiez les avertissements.
5. Comparez à l'écran les champs clés entre le PDF et le XML : numéro, dates, SIREN, TVA, totaux et IBAN.

Depuis un PDF natif ou scanné, [FacturXPro](/#upload) génère un PDF/A-3 conforme selon les étapes pour [convertir une facture PDF en Factur-X](/blog/convertir-facture-pdf-en-factur-x). L'offre Découverte (3 conversions/mois gratuites, sans inscription) suffit pour tester ; l'offre Pro (19 €/mois, 100 conversions) permet de corriger les champs extraits par Mistral AI (France) et d'exporter le XML, sans stockage des fichiers.

## Pourquoi un écart d'arrondi de 0,01 € bloque la validation

Les règles Schematron de la norme EN 16931 vérifient l'arithmétique au centime près. C'est l'une des causes de rejet les plus fréquentes sur les factures issues de tableurs.

Prenons un exemple illustratif. Une facture comporte deux lignes identiques à `100,02 € HT` soumises à une TVA de `20 %`.
- TVA calculée puis arrondie par ligne : `100,02 × 0,20 = 20,004`, arrondi à `20,00 €` par ligne, soit `40,00 €` de TVA au total.
- TVA calculée sur la base taxable globale : `(100,02 + 100,02) × 0,20 = 200,04 × 0,20 = 40,008`, arrondi à `40,01 €`.

L'écart de `0,01 €` entre le total de TVA par ligne (`40,00 €`) et la TVA globale sur la base HT (`40,01 €`) déclenche un rejet Schematron si le XML mélange les deux méthodes. Sur vos tableurs, alignez la règle d'arrondi sur la norme EN 16931 : arrondir chaque montant net HT de ligne à deux décimales, puis calculer la TVA par taux sur le total HT ventilé.

## Cinq erreurs techniques qui cassent un fichier Factur-X

Plusieurs manipulations banales détruisent la conformité d'un fichier pourtant valide au départ :

- Réenregistrer le PDF avec une fonction « Imprimer en PDF » ou « Réduire la taille du fichier » : l'imprimante virtuelle supprime la pièce jointe `factur-x.xml` et détruit les métadonnées PDF/A-3.
- Fusionner deux PDF (par exemple la facture et les conditions générales de vente) avec un utilitaire classique : le fichier obtenu perd souvent la conformité PDF/A-3 ou écrase le XMP. Mieux vaut annexer les CGV avant la conversion en Factur-X.
- Laisser un profil `BASIC WL` ou `MINIMUM` en sortie d'un ancien connecteur : la structure PDF/A-3 est valide, mais la facture est non conforme pour l'e-invoicing français qui exige le détail des lignes.
- Oublier une des [nouvelles mentions obligatoires](/blog/nouvelles-mentions-obligatoires-factures) ou utiliser un code pays, devise ou taux de TVA hors nomenclature ISO/UNTDID (par exemple écrire `EURO` au lieu de `EUR`).
- Confondre syntaxe et format : un XML UBL valide embarqué dans un PDF ne donne pas un fichier Factur-X, car celui-ci repose exclusivement sur la syntaxe CII (voir les [différences entre Factur-X, UBL et CII](/blog/factur-x-ubl-cii-differences)).

## Checklist rapide avant dépôt sur une plateforme agréée

- [ ] La pièce jointe s'appelle exactement `factur-x.xml`.
- [ ] Le conteneur est reconnu comme PDF/A-3 avec métadonnées XMP renseignées.
- [ ] Le profil déclaré correspond au contenu XML (au minimum BASIC).
- [ ] Le contrôle XSD et Schematron EN 16931 ne retourne aucune erreur bloquante.
- [ ] Les SIREN vendeur et acheteur, les dates, les taux de TVA et les totaux correspondent à l'identique entre le PDF et le XML.
- [ ] Aucune modification ni compression n'a été appliquée au PDF après sa génération.

## Questions fréquentes

### Comment vérifier rapidement si une facture PDF contient bien un XML Factur-X ?

Ouvrez le fichier dans un lecteur PDF prenant en charge les pièces jointes, comme Adobe Acrobat Reader, et affichez le panneau des fichiers joints. Une facture Factur-X embarque un fichier nommé factur-x.xml et indique la norme PDF/A-3 dans les propriétés du document.

### Un validateur XML assure-t-il la conformité juridique de la facture ?

Non. Un validateur contrôle la structure PDF/A-3, le schéma XML et les règles arithmétiques ou sémantiques EN 16931. Il ne peut pas vérifier que la désignation correspond à la prestation réelle ni que l'image PDF affiche les mêmes montants que le fichier XML.

### Pourquoi mon logiciel rejette-t-il un Factur-X que j'ai compressé pour l'envoyer par e-mail ?

La compression ou la réimpression en PDF réécrit la structure interne du fichier. Cette opération supprime fréquemment les métadonnées XMP obligatoires ou détache la pièce jointe factur-x.xml, ce qui invalide le fichier auprès des plateformes agréées.

### Peut-on corriger manuellement un fichier factur-x.xml avec un éditeur de texte ?

C'est techniquement possible pour un développeur, mais déconseillé en usage courant. Une balise modifiée à la main peut créer un écart avec le PDF affiché ou briser une règle de calcul EN 16931 ; il vaut mieux corriger la donnée source et régénérer le PDF/A-3 complet.
