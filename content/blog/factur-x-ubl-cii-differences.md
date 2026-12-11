---
title: "Factur-X, UBL ou CII : quelles différences et quel format choisir ?"
description: "Les trois formats de facture électronique acceptés en France comparés : structure, lisibilité, usage, compatibilité. Lequel choisir pour une PME, une TPE ou un indépendant."
category: Factur-X
date: 2026-10-22
updated: 2026-12-11
---

La réforme française de la facturation électronique accepte trois formats dits « socle » : Factur-X, UBL et CII. Tous trois respectent la norme européenne EN 16931, et ce qui les distingue tient surtout à la forme du fichier.

## Comparatif rapide

| | Factur-X | UBL | CII |
|---|---|---|---|
| Nature | Hybride : PDF/A-3 + XML | 100 % XML | 100 % XML |
| Lisible par un humain sans logiciel | Oui (c'est un PDF) | Non | Non |
| Lisible par un logiciel | Oui (XML CII intégré) | Oui | Oui |
| Origine | France / Allemagne (FNFE-MPE, FeRD) | OASIS (international) | UN/CEFACT (international) |
| Usage typique | PME, TPE, indépendants | Grandes entreprises, secteur public, réseau Peppol | Grandes entreprises, industrie |

## Factur-X : le choix pragmatique des PME

Une facture Factur-X est un PDF classique qui contient un fichier XML. Si votre client n'est pas encore équipé, il voit une facture normale ; s'il l'est, son logiciel l'intègre automatiquement en comptabilité. Quand on a l'habitude du PDF, c'est la transition la plus douce. Pour aller plus loin, voyez [la définition détaillée et les profils](/blog/factur-x-definition-profils).

## UBL : le standard international

UBL (Universal Business Language) est très répandu à l'international et sur le réseau Peppol, utilisé pour les marchés publics dans de nombreux pays européens. C'est un fichier XML pur, sans visuel, qu'on ne peut pas afficher sans logiciel.

## CII : la syntaxe derrière Factur-X

CII (Cross Industry Invoice) est la syntaxe XML définie par l'UN/CEFACT. Le fichier XML intégré dans une facture Factur-X est justement un CII. Utilisé seul, c'est un format d'échange entre machines, comme UBL.

## Comment choisir ?

Le bon format dépend surtout de la façon dont vous facturez aujourd'hui :

- Vous partez d'un PDF (Word, Excel, Canva, logiciel ancien) : prenez Factur-X, que vous pouvez obtenir en [convertissant vos PDF](/blog/convertir-facture-pdf-en-factur-x).
- Votre logiciel de facturation exporte déjà nativement un format : utilisez celui-là, la plateforme agréée s'occupe de la transmission.
- Vous travaillez avec des acheteurs publics ou à l'international : vérifiez si UBL via Peppol est attendu.

Quel que soit votre choix, c'est la [plateforme agréée](/blog/plateforme-agreee-pa-pdp-choisir) qui transmet la facture au destinataire. Selon ses services, elle peut aussi convertir d'un format à l'autre.

## Questions fréquentes

### Quels sont les formats de facture électronique acceptés en France ?

Les trois formats socle sont Factur-X, UBL et CII. Certaines plateformes agréées acceptent d'autres formats, mais toutes doivent prendre en charge ces trois-là.

### Factur-X est-il meilleur que UBL ?

Aucun n'est meilleur dans l'absolu. Factur-X a l'avantage d'être lisible comme un PDF, ce qui facilite la transition pour les PME. UBL est plus répandu à l'international et sur Peppol.

### Peut-on envoyer une facture UBL à un client qui n'a pas de logiciel ?

Pas directement, car un fichier UBL ne se lit pas sans outil. Mais dans le cadre de la réforme, chaque entreprise reçoit ses factures via sa plateforme agréée, qui propose une visualisation.
