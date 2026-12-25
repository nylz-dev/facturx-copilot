---
title: "Annuaire de la facturation électronique : SIREN et adressage"
description: "Fonctionnement de l'annuaire central PPF : SIREN, SIRET, code routage, choix de la plateforme de réception et règles d'adressage pour vos factures."
category: Réglementation
date: 2027-01-19
updated: 2027-01-19
---

Depuis le 1er septembre 2026, vos fournisseurs ne vous adressent plus leurs factures électroniques à une adresse e-mail, mais à une adresse électronique d'entreprise inscrite dans l'annuaire central du portail public de facturation (PPF). C'est cet annuaire qui permet à la plateforme agréée (PA, ex-PDP) de l'émetteur de trouver la bonne plateforme de réception à partir du SIREN, du SIRET ou d'un code de routage.

## En bref

- L'annuaire central du PPF recense toutes les entreprises assujetties à la TVA établies en France ainsi que la ou les plateformes agréées chargées de recevoir leurs factures.
- Trois niveaux d'adressage (appelés « mailles ») sont prévus : le SIREN seul (entité juridique), le SIREN + SIRET (établissement), ou le SIREN + SIRET + code de routage (service ou centre de coût).
- Vous n'inscrivez pas vous-même votre entreprise directement dans l'annuaire : c'est votre plateforme agréée de réception qui effectue la mise à jour après mandat ou accord formel.
- Une entreprise peut choisir plusieurs plateformes de réception selon ses établissements ou ses services, et changer de plateforme à tout moment.
- Un SIREN absent ou un code de routage erroné provoque un rejet de la facture ou un délai de traitement lors de l'envoi.

## À quoi sert l'annuaire central du PPF

Le portail public de facturation ne sert plus de plateforme gratuite d'émission et de réception de factures, comme expliqué dans notre guide pour [choisir sa plateforme agréée](/blog/plateforme-agreee-pa-pdp-choisir). Son rôle opérationnel s'est concentré sur deux missions clés de l'infrastructure publique : concentrer les données fiscales pour la DGFiP et tenir à jour l'annuaire des destinataires.

Chaque plateforme agréée immatriculée (dont la vérification passe par la [liste officielle des plateformes agréées](/blog/liste-plateformes-agreees-pa-pdp)) consulte cet annuaire avant d'acheminer une facture. L'émetteur n'a donc plus besoin de connaître le nom du prestataire utilisé par son client : il lui suffit de fournir le bon identifiant d'adressage sur la facture électronique.

## Les trois mailles d'adressage : SIREN, SIRET et code routage

Selon la taille et l'organisation de l'entreprise destinataire, une ou plusieurs lignes d'adressage peuvent coexister dans l'annuaire.

| Maille d'adressage | Structure indicative | Exemple fictif | Usage typique |
|---|---|---|---|
| SIREN | 9 chiffres | `123456789` | TPE, micro-entreprise ou PME à point d'entrée comptable unique |
| SIREN + SIRET | 9 + 14 chiffres | `123456789_12345678900014` | Entreprise multi-sites, filiale ou établissement distinct recevant ses propres factures |
| SIREN + SIRET + suffixe / code routage | Identifiants + code alphanumérique | `123456789_12345678900014_COMPTA` | Grande entreprise, groupe ou service achats triant les factures par direction ou centre de coût |

Les exemples ci-dessus sont fictifs et illustrent le principe de découpage décrit dans la spécification externe de la DGFiP (la syntaxe exacte des séparateurs et les champs XML correspondants sont normés par l'administration). Une entité peut même inscrire une adresse par défaut au niveau SIREN (filet de sécurité) tout en déclarant des adresses plus fines au niveau SIRET ou code de routage pour ses agences.

## Comment se fait l'inscription et le changement de plateforme

La création et la mise à jour d'une ligne d'adressage suivent un protocole encadré :

1. Vous choisissez une ou plusieurs plateformes agréées pour la réception et signez un accord formel (obligatoire depuis le 1er septembre 2026 pour recevoir vos factures, voir le guide pour [recevoir et refuser une facture électronique](/blog/recevoir-refuser-facture-electronique)).
2. Votre plateforme déclare votre adresse de réception dans l'annuaire du PPF, en précisant la maille retenue et la date de début de validité.
3. Si vous décidez plus tard de changer de plateforme, la nouvelle plateforme met à jour l'annuaire avec sa propre date de prise d'effet, ce qui clôture automatiquement l'ancienne affectation active pour ce périmètre.

Veillez à ne pas confondre la maille d'émission et la maille de réception. Une entreprise peut recevoir ses factures via la plateforme A sur son SIREN principal, émettre via la plateforme B, et confier son e-reporting à une troisième solution. En revanche, une même adresse active exacte ne peut pas pointer vers deux plateformes concurrentes sur la même période.

## Cas particulier du secteur public et des entités multi-sites

Les administrations, collectivités et établissements publics utilisent Chorus Pro comme plateforme unique de réception, comme rappelé dans l'article sur [Chorus Pro et la réforme](/blog/facturer-entite-publique-chorus-pro). Dans les faits, beaucoup d'acheteurs publics imposent depuis 2017 un code service (proche d'un code de routage) et un numéro d'engagement juridique pour orienter la facture vers le bon ordonnateur.

Dans le secteur privé, la même logique se généralise chez les grands comptes déjà actifs en émission et réception depuis septembre 2026. Si vous facturez une chaîne de magasins ou un groupe industriel, vérifiez avant le 1er septembre 2027 si votre client attend un adressage au niveau SIREN du siège ou au niveau SIRET de l'établissement livré, voire un code de routage spécifique.

## Checklist de vérification de votre fichier clients et de votre fiche

Pour éviter les blocages techniques le jour du passage à l'émission, planifiez trois vérifications courtes :

- Vérifier votre fiche : demandez à votre PA un export confirmant vos lignes actives dans l'annuaire (SIREN, SIRET, dates de validité).
- Contrôler votre base clients : vérifiez les SIREN et SIRET sur la base Sirene de l'INSEE (déménagements, fermetures).
- Enregistrer les codes de routage des grands comptes séparément de l'adresse de livraison.
- Ajouter les [nouvelles mentions obligatoires](/blog/nouvelles-mentions-obligatoires-factures) dans vos modèles de facture.

Si vous partez d'un PDF, [FacturXPro](/#upload) extrait le SIREN et le SIRET (Mistral AI en France, sans stockage) pour générer un Factur-X conforme : 3 conversions gratuites/mois sans inscription (BASIC), ou 100 à 19 €/mois en Pro (EN 16931 et correction manuelle des champs). FacturXPro n'est pas une PA et ne met pas l'annuaire à jour.

## Erreurs courantes avec l'annuaire et le routage

Inverser SIREN et SIRET dans les balises acheteur entraîne un rejet : un numéro à 14 chiffres dans le champ SIREN échoue au contrôle.

Maintenir actif un ancien SIRET fermé provoque aussi un rejet dans le [cycle de vie de la facture électronique](/blog/cycle-de-vie-facture-electronique-statuts). Enfin, l'annuaire du PPF ne sert qu'au routage des factures et reste distinct de l'immatriculation INSEE ou des bénéficiaires effectifs.

## Questions fréquentes

### Comment savoir si mon entreprise figure bien dans l'annuaire de facturation électronique ?

Demandez confirmation à la plateforme agréée avec laquelle vous avez signé votre contrat de réception. Comme c'est elle qui inscrit et met à jour votre ligne dans l'annuaire du PPF, elle peut vous transmettre les identifiants déclarés (SIREN, SIRET éventuels et dates de validité).

### Que se passe-t-il si une facture est envoyée à un SIREN absent de l'annuaire ?

La plateforme agréée d'émission ne trouve pas de plateforme de réception pour acheminer le document. Selon la spécification externe de la DGFiP, la facture est rejetée techniquement ou mise en attente d'identification selon le statut du destinataire (entreprise étrangère hors périmètre, non-assujettie ou défaut d'inscription).

### Peut-on avoir une adresse de réception par établissement pour une PME multi-sites ?

Oui. L'annuaire autorise l'enregistrement au niveau SIRET (14 chiffres), et même l'ajout d'un suffixe ou code de routage pour orienter les flux vers un service précis. Pour une petite PME avec un seul service comptable, la maille SIREN reste toutefois la plus simple à gérer.

### Un changement de plateforme agréée entraîne-t-il une coupure de réception des factures ?

En principe non, lorsque le changement est coordonné entre l'ancienne et la nouvelle plateforme. Les dates de validité inscrites dans l'annuaire permettent d'assurer la bascule sans laisser de période sans plateforme active ni créer deux routages concurrents sur la même adresse.
