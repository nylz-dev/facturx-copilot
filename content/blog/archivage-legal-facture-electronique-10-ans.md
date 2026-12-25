---
title: "Archivage légal des factures électroniques : règle 10 ans"
description: "Durée légale de conservation des factures (Code de commerce, LPF), piste d'audit fiable, format PDF/A-3 et rôle distinct de la conversion et de l'archivage."
category: Réglementation
date: 2027-02-05
updated: 2027-02-05
---

Une facture électronique reçue ou émise ne se conserve pas dans un dossier partagé ni dans une boîte e-mail. Le Code de commerce (article L123-22) impose une conservation de 10 ans à compter de la clôture de l'exercice, et le Livre des procédures fiscales (LPF, article L. 102 B) impose de garantir l'authenticité, l'intégrité et la lisibilité du fichier sur toute la durée de conservation, ainsi que la piste d'audit fiable (PAF) pour les flux qui le requièrent.

## En bref

- L'article L123-22 du Code de commerce fixe à 10 ans après la clôture de l'exercice la durée de conservation des factures clients et fournisseurs en tant que pièces justificatives comptables.
- Le délai fiscal de l'article L. 102 B du LPF était historiquement de 6 ans (distinct des 10 ans comptables) ; la loi n° 2026-534 du 25 juin 2026 l'a porté à 10 ans pour les documents dont le délai n'expirait pas au 31 décembre 2026.
- Une facture électronique doit être conservée dans son format d'origine reçu ou émis (Factur-X PDF/A-3 + XML, UBL ou CII), sans réimpression ni compression ultérieure.
- Un outil de conversion comme FacturXPro ne stocke pas vos fichiers et n'assure pas d'archivage légal à valeur probante : consultez notre [politique RGPD](/rgpd).
- La réception par plateforme agréée (PA) ne garantit pas automatiquement un archivage probant sur 10 ans : vérifiez les clauses contractuelles de conservation et de réversibilité.

## Code de commerce et LPF : pourquoi le délai de 10 ans s'impose

Beaucoup d'entrepreneurs citent encore un délai fiscal de 6 ans différent du délai comptable de 10 ans. Cette distinction a longtemps existé entre deux textes :

- L'article L123-22 du Code de commerce exige de conserver les livres, registres et pièces justificatives comptables pendant 10 ans à compter de la clôture de l'exercice.
- L'article L. 102 B du LPF fixait jusqu'à récemment un délai fiscal de 6 ans à compter de la dernière opération ou de l'établissement de la pièce.

En pratique, il était déjà recommandé d'archiver 10 ans pour couvrir l'obligation la plus longue. L'article 36 de la loi n° 2026-534 du 25 juin 2026 a aligné le texte fiscal en portant le délai de droit commun de l'article L. 102 B à 10 ans pour les documents et pièces dont le délai n'avait pas expiré au 31 décembre 2026 (les pièces déjà échues fin 2026 restent sous l'ancien régime). Pour un contrôle précis de vos exercices anciens, vérifiez le texte en vigueur sur Légifrance ou avec votre expert-comptable.

| Catégorie de document | Fondement légal | Durée à retenir | Point de départ |
|---|---|---|---|
| Factures clients et fournisseurs (format d'origine) | Art. L123-22 Code de commerce et art. L. 102 B LPF | 10 ans | Clôture de l'exercice (ou établissement de la pièce) |
| Avoirs et factures rectificatives liés | Art. L123-22 Code de commerce et art. L. 102 B LPF | 10 ans (liés à la facture d'origine) | Clôture de l'exercice |
| Documentation de piste d'audit fiable (PAF) | Art. L. 102 B LPF et art. 289 VII CGI | Alignée sur les pièces justificatives (10 ans pour les nouveaux exercices) | Établissement ou dernière opération |
| Statuts du cycle de vie et preuves de dépôt PA | Traçabilité fiscale et commerciale | Recommandé 10 ans | Date d'émission ou de réception |
| Bons de commande, contrats, bons de livraison | Pièces de rattachement comptable / PAF | 10 ans (selon prescription applicable) | Exécution ou clôture |

Le lien étroit entre factures d'origine et corrections est détaillé dans notre guide sur l'[avoir et la facture rectificative électronique](/blog/facture-avoir-rectificative-electronique).

## Piste d'audit fiable : quelle place avec la réforme

La réforme en cours (réception et émission GE/ETI depuis le 1er septembre 2026 ; émission PME/TPE au 1er septembre 2027) ne supprime pas d'un coup la piste d'audit fiable (PAF). Celle-ci documente les contrôles reliant commande, livraison ou prestation, facture et paiement pour prouver l'authenticité, l'intégrité et la lisibilité des pièces. Elle reste exigée pour les factures sans EDI fiscal ni signature qualifiée, notamment les PDF reçus hors réseau jusqu'en septembre 2027 et les factures étrangères.

## Format d'archivage : PDF/A-3 et intégrité

Imprimer une facture électronique pour la classer sur papier retire son statut d'original. Sur 10 ans, vous devez garder le fichier binaire exact (`factur-x.xml` dans le PDF/A-3, ou UBL/CII natif), l'historique des statuts du [cycle de vie](/blog/cycle-de-vie-facture-electronique-statuts) et une protection contre l'altération (coffre-fort NF Z42-013 ou système d'archivage horodaté).

Ouvrir un Factur-X puis cliquer sur « Enregistrer sous PDF » ou le compresser détache le XML et invalide la pièce, comme montré dans notre guide pour [valider un fichier Factur-X](/blog/valider-fichier-factur-x-conformite-pdf-a3).

## Ce que fait FacturXPro et checklist avant septembre 2027

FacturXPro est uniquement un convertisseur en ligne (PDF natif ou scanné vers Factur-X PDF/A-3 + XML EN 16931). Il ne fait pas d'archivage légal à valeur probante, n'est pas une PA et ne stocke aucun fichier : le traitement se fait en mémoire via Mistral AI en France (hébergement web Vercel Inc. aux États-Unis sous clauses contractuelles types UE, voir la [politique RGPD](/rgpd)).

1. Vérifiez si votre contrat PA inclut 10 ans d'archivage probant ([choisir sa plateforme agréée](/blog/plateforme-agreee-pa-pdp-choisir)).
2. Exigez une clause de réversibilité pour récupérer fichiers d'origine et journaux en cas de changement de PA.
3. Sauvegardez vos originaux non recompressés (coffre-fort NF Z42-013 recommandé selon le volume), avec les données liées aux [données transmises à l'administration](/blog/donnees-facture-transmises-administration).
4. Documentez votre PAF pour les factures encore reçues en PDF (fournisseurs étrangers ou TPE avant septembre 2027).

## Exemple illustratif : durée réelle de conservation d'une facture de mars 2027

Prenons un exemple illustratif. Une PME dont l'exercice comptable clôt le 31 décembre émet une facture électronique le 15 mars 2027. Le délai de 10 ans prévu à l'article L123-22 du Code de commerce démarre à la clôture de l'exercice, soit le 31 décembre 2027. La pièce doit donc être conservée de manière lisible et intègre jusqu'au 31 décembre 2037 au minimum (soit près de 10 ans et 9 mois après la date d'émission). Un simple abonnement cloud personnel ou un ordinateur portable non sauvegardé couvre rarement une durée aussi longue sans migration.

## Questions fréquentes

### Peut-on imprimer une facture Factur-X pour l'archiver uniquement sur papier ?

Non. Une facture électronique émise ou reçue au format structuré (Factur-X, UBL ou CII) doit être conservée sous forme électronique dans son format d'origine pendant 10 ans. L'impression papier ne conserve ni la pièce jointe factur-x.xml ni la preuve technique d'intégrité.

### La durée de conservation fiscale est-elle encore de 6 ans ou de 10 ans ?

Le délai de conservation de droit commun de l'article L. 102 B du LPF était historiquement de 6 ans, mais la loi n° 2026-534 du 25 juin 2026 l'a porté à 10 ans pour les documents dont le délai n'expirait pas au 31 décembre 2026. Ce délai s'aligne ainsi sur la règle de 10 ans déjà prévue par l'article L123-22 du Code de commerce.

### Ma plateforme agréée conserve-t-elle obligatoirement mes factures pendant 10 ans ?

Pas automatiquement sans vérifier le contrat. Certaines offres de PA incluent un archivage à valeur probante de 10 ans, tandis que d'autres proposent uniquement un espace d'échange temporaire ou facturent le coffre-fort numérique en option. Il faut contrôler la durée et les conditions de réversibilité avant de souscrire.

### FacturXPro conserve-t-il une copie de mes factures en cas de contrôle fiscal ?

Non. FacturXPro traite les fichiers en mémoire sans aucun stockage et n'est ni une plateforme agréée ni un système d'archivage électronique. Vous devez sauvegarder et archiver vous-même les fichiers Factur-X téléchargés.
