---
title: "Factur-X : définition, fonctionnement et profils (MINIMUM, BASIC, EN 16931…)"
description: "Qu'est-ce qu'une facture Factur-X ? Un PDF/A-3 avec un XML EN 16931 intégré. Fonctionnement, différences entre les profils et lequel choisir pour la réforme française."
category: Factur-X
date: 2026-10-08
updated: 2026-12-11
---

Factur-X est un format de facture électronique hybride : un document PDF lisible par un humain, dans lequel est intégré un fichier XML structuré que les machines savent lire. C'est l'un des trois formats acceptés par la réforme française de la facturation électronique, avec UBL et CII.

## Comment fonctionne une facture Factur-X ?

Une facture Factur-X superpose deux couches dans un seul fichier :

1. Une couche visuelle : un PDF au standard PDF/A-3, la norme d'archivage longue durée qui autorise l'intégration de fichiers joints.
2. Une couche de données : un fichier XML nommé `factur-x.xml`, rédigé en syntaxe CII (Cross Industry Invoice, UN/CEFACT) et conforme à la norme européenne EN 16931.

Votre client peut donc ouvrir la facture comme n'importe quel PDF, pendant que son logiciel comptable lit directement le XML : numéro de facture, SIREN, lignes, taux de TVA, montants, échéance, IBAN… Il n'a plus rien à ressaisir.

Factur-X a été créé conjointement par le FNFE-MPE (France) et le FeRD (Allemagne). Depuis la version 2.1 du format allemand ZUGFeRD, les deux sont techniquement identiques.

## Les 5 profils Factur-X

Un « profil » fixe le niveau de détail des données présentes dans le XML.

| Profil | Contenu du XML | Valable pour la réforme française |
|---|---|---|
| MINIMUM | En-tête et totaux, sans lignes | Non |
| BASIC WL | En-tête, totaux et TVA, sans lignes | Non |
| BASIC | En-tête, totaux, TVA et lignes de facture | Oui |
| EN 16931 (ex-COMFORT) | Toutes les données de la norme européenne | Oui |
| EXTENDED | EN 16931 + données complémentaires (secteurs spécifiques) | Oui |

Les profils MINIMUM et BASIC WL ne contiennent pas le détail des lignes, ce qui ne suffit pas pour une facture conforme à la réforme. Pour une PME, le profil BASIC couvre la grande majorité des factures simples. Dès que vos factures comportent des remises, des frais ou des informations complémentaires, passez plutôt au profil EN 16931.

## Factur-X, UBL ou CII : lequel choisir ?

Pour une PME, Factur-X est le plus simple à adopter : la facture reste un PDF que tout le monde sait lire, et le XML permet l'automatisation. UBL et CII sont des formats 100 % XML, sans représentation visuelle, qu'on rencontre plutôt dans les échanges entre logiciels et chez les grandes entreprises.

La comparaison complète est dans notre article [Factur-X, UBL ou CII](/blog/factur-x-ubl-cii-differences).

## Comment créer une facture Factur-X ?

Vous avez trois possibilités :

1. Votre logiciel de facturation l'exporte nativement (de plus en plus d'éditeurs le proposent).
2. Votre plateforme agréée convertit vos factures au moment de l'émission.
3. Un convertisseur en ligne comme FacturXPro transforme une facture PDF existante en Factur-X : l'IA extrait les données, génère le XML EN 16931 et l'intègre dans un PDF/A-3. La méthode est décrite dans [le guide pas à pas](/blog/convertir-facture-pdf-en-factur-x).

Pour savoir à quelle date ce format devient obligatoire pour vous, consultez [le calendrier de la réforme](/blog/calendrier-facturation-electronique-obligatoire).

## Questions fréquentes

### Comment savoir si un PDF est une facture Factur-X ?

Ouvrez-le dans un lecteur PDF qui affiche les pièces jointes, Adobe Acrobat Reader par exemple. Une facture Factur-X contient un fichier joint nommé factur-x.xml, et les propriétés du document indiquent la conformité PDF/A-3.

### Factur-X est-il obligatoire ?

Non, Factur-X n'est pas le seul format autorisé. La réforme impose un format structuré parmi Factur-X, UBL et CII. Pour les PME, Factur-X est souvent le plus pratique, puisqu'il reste lisible comme un PDF classique.

### Quelle est la différence entre Factur-X et ZUGFeRD ?

Depuis ZUGFeRD 2.1, les deux formats sont techniquement identiques et partagent la même spécification. Factur-X est le nom utilisé en France, ZUGFeRD celui utilisé en Allemagne.

### Quel profil Factur-X faut-il utiliser en 2026-2027 ?

Au minimum le profil BASIC, qui contient les lignes de facture. Le profil EN 16931 couvre l'intégralité de la norme européenne et convient à la plupart des cas plus complexes.
