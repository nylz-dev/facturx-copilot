---
title: "Conversion de factures par IA et RGPD : sécurité et stockage"
description: "Traitement en mémoire, sous-traitance Mistral AI en France, hébergement Vercel aux États-Unis avec CCT : vérifier le RGPD avant de convertir un PDF."
category: Factur-X
date: 2027-03-23
updated: 2027-03-23
---

Envoyer une facture PDF à un convertisseur fondé sur l'intelligence artificielle soulève une question légitime : où partent les coordonnées du vendeur et de l'acheteur, l'IBAN, les montants et les libellés de prestations ? Sur le plan juridique, une facture contenant le nom d'un entrepreneur individuel, d'un interlocuteur commercial ou un RIB personnel relève du RGPD (Règlement UE 2016/679). Avant d'utiliser un outil de conversion pour préparer le Factur-X (réception déjà obligatoire depuis le 1er septembre 2026, émission PME/TPE au 1er septembre 2027), il convient de vérifier trois critères concrets : la durée de conservation, la liste exacte des sous-traitants et le chiffrement des échanges.

## En bref

- Une facture peut contenir des données personnelles dès qu'elle mentionne une personne physique (artisan, micro-entrepreneur, client particulier, contact nominatif ou IBAN personnel), ce qui impose de vérifier la conformité RGPD du convertisseur.
- Sur FacturXPro, les PDF déposés sont traités en mémoire puis immédiatement supprimés après génération du fichier Factur-X : aucun fichier ni aucune donnée extraite ne sont stockés sur ses serveurs.
- Les deux sous-traitants déclarés dans la [politique RGPD de FacturXPro](/rgpd) sont Mistral AI (France) pour l'extraction IA et Vercel Inc. (États-Unis, encadré par les Clauses contractuelles types de l'UE) pour l'hébergement web.
- Les échanges entre le navigateur et les serveurs passent par HTTPS (TLS 1.3), sans cookie publicitaire ni traceur tiers.
- Le non-stockage côté convertisseur ne dispense jamais votre entreprise de son obligation légale de conserver les factures émises et reçues pendant 10 ans.

## Quelles données sensibles figurent dans une facture PDF ?

Même entre deux sociétés commerciales, une facture PDF rassemble des informations confidentielles sur le plan commercial (tarifs négociés, remises, références de chantiers) et parfois des données à caractère personnel au sens du RGPD : identité d'un dirigeant en nom propre, adresse postale d'un domicile utilisé comme siège, adresse e-mail nominative, numéro de téléphone ou IBAN d'un compte individuel.

Toute utilisation d'un service externe d'extraction ou d'OCR implique donc de comprendre la chaîne de traitement et de la distinguer des [données de facture transmises à l'administration](/blog/donnees-facture-transmises-administration), qui relèvent d'une obligation légale distincte gérée par votre plateforme agréée (PA).

## Architecture réelle de FacturXPro : ce qui est déclaré au RGPD

Un discours vague du type « données 100 % en France » est souvent inexact pour les applications web modernes. Voici la répartition réelle et vérifiable des responsabilités documentée sur la page [politique RGPD de FacturXPro](/rgpd) :

| Composant du traitement | Prestataire / mécanisme | Localisation | Stockage des factures |
|---|---|---|---|
| Responsable du traitement | Dany Groizard (`facturexpro.fr`, `contact@facturexpro.fr`) | France | Aucun stockage des PDF ni des champs extraits |
| Extraction IA des données (OCR et structuration) | Mistral AI | France | Transmission temporaire uniquement pour le traitement |
| Hébergement web et exécution applicative | Vercel Inc. | États-Unis (Clauses contractuelles types UE) | Traitement en mémoire, suppression immédiate après génération |
| Transport réseau | HTTPS avec TLS 1.3 | Entre navigateur et serveurs | Chiffrement en transit, pas de transfert en clair |
| Données de navigation | Journaux standards (IP, navigateur, pages) via Vercel | Anonymisées et agrégées | Sans cookie publicitaire ni traçage |

La base légale retenue pour le traitement des fichiers PDF déposés est l'exécution d'un service demandé par l'utilisateur (article 6.1.b du RGPD). Puisqu'aucun fichier n'est conservé après génération, FacturXPro limite de fait la surface d'exposition en cas d'incident sur une base d'archives, car cette base n'existe pas.

## Transferts hors UE, CCT et choix du fournisseur IA

Le recours à un modèle d'extraction exploité en France (Mistral AI) répond à une attente fréquente des cabinets comptables et PME françaises : le cœur sémantique de la facture (numéros, lignes, taux de TVA, IBAN) n'est pas envoyé à un modèle d'extraction basé hors d'Europe.

L'hébergement web assuré par Vercel Inc. (société américaine) constitue en revanche un flux technique encadré juridiquement par les Clauses contractuelles types (CCT) de l'Union européenne. Pour une structure très sensible (marché public de défense, santé ou données soumises au secret professionnel strict), il faut faire valider cette chaîne de sous-traitance par son DPO ou son responsable sécurité avant toute automatisation, notamment en cas d'utilisation de l'[API de conversion PDF vers Factur-X](/blog/api-conversion-pdf-factur-x-integrer-erp).

## Ne pas confondre non-stockage du convertisseur et archivage légal

Une confusion fréquente revient chez les dirigeants qui testent un outil en ligne pour la première fois : si l'outil supprime le fichier juste après la conversion, où se trouve la preuve fiscale ?

La réponse est nette : vous devez télécharger le fichier Factur-X généré (PDF/A-3 + XML) et l'archiver immédiatement dans votre propre système ou via votre plateforme agréée. Le code de commerce et le droit fiscal imposent une durée de conservation stricte (10 ans en comptabilité commerciale), décrite dans notre article sur [l'archivage légal des factures électroniques pendant 10 ans](/blog/archivage-legal-facture-electronique-10-ans).

De même, si vous convertissez des pièces papier numérisées, assurez-vous que l'appareil photo ou le scanner utilisé au bureau ne laisse pas traîner des copies non protégées sur un cloud personnel grand public. La méthode de capture propre est présentée dans le guide [convertir une facture PDF scannée par OCR vers Factur-X](/blog/pdf-scanne-ocr-vers-factur-x-bonnes-pratiques).

## Grille de vérification RGPD avant de choisir un outil de conversion

Avant de confier vos factures fournisseurs ou clients à n'importe quel convertisseur PDF, cochez ces six vérifications concrètes :

1. La politique de confidentialité nomme-t-elle précisément le responsable du traitement et une adresse de contact dédiée ?
2. La liste des sous-traitants (hébergeur, moteur OCR/IA, paiement) et leurs pays sont-ils affichés clairement ?
3. Si un sous-traitant est établi hors UE, l'outil précise-t-il le mécanisme d'encadrement retenu (Clauses contractuelles types UE, décision d'adéquation) ?
4. Les documents déposés sont-ils conservés pour « améliorer le modèle IA » ou supprimés immédiatement après le rendu ?
5. Les droits prévus par le RGPD (accès art. 15, rectification art. 16, effacement art. 17, portabilité art. 20, opposition art. 21) et le recours auprès de la CNIL sont-ils indiqués ?
6. Le chiffrement TLS est-il actif sur l'ensemble du parcours (interface web et API), avec une politique claire sur les cookies ?

Si vous souhaitez tester le rendu sur une facture fictive ou anonymisée avant d'engager vos documents réels, [FacturXPro](/#upload) propose une offre Découverte à 3 conversions gratuites par mois sans inscription (profil BASIC).

## Questions fréquentes

### Mes factures sont-elles utilisées pour entraîner un modèle d'IA sur FacturXPro ?

La politique RGPD publiée par FacturXPro indique que le fichier PDF est transmis temporairement pour extraction et génération du Factur-X, traité en mémoire puis supprimé immédiatement. Aucun fichier PDF ni aucune donnée extraite ne sont stockés sur les serveurs de FacturXPro.

### FacturXPro est-il hébergé uniquement en France ?

Non, et il est utile de le préciser clairement : le moteur d'extraction IA (Mistral AI) est localisé en France, tandis que l'hébergement web est assuré par Vercel Inc. (États-Unis), dans le cadre des Clauses contractuelles types (CCT) de l'Union européenne.

### Un cabinet comptable peut-il utiliser un convertisseur IA pour les factures de ses clients ?

Oui, à condition de vérifier l'adéquation de la chaîne de sous-traitance avec ses propres obligations déontologiques et son registre des traitements RGPD. Le cabinet reste tenu de contrôler l'exactitude des montants extraits et d'archiver les justificatifs finaux dans son logiciel de production ou sa plateforme agréée.

### Comment exercer ses droits RGPD ou contacter le responsable de FacturXPro ?

Les demandes d'accès, de rectification, d'effacement, de portabilité ou d'opposition s'adressent à `contact@facturexpro.fr` (responsable du traitement : Dany Groizard). En cas de désaccord persistant, vous pouvez introduire une réclamation auprès de la CNIL sur `www.cnil.fr`.
