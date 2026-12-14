# Rapport d’audit

Projet : `laboperspectives-maquette` · 14/12/2026 20:09:29 · 16 min · 6 page(s) · audit standard

## Résumé

- Statut : **4 échec(s)**
- Passe : `20261214-195318-standard` · version ?v=1
- Échecs : **4**
- À regarder : **26**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), objet d’ouverture (5), intro vers l’objet (1), moment de l’accueil (1), mesures (66), balayage (5), films d’ouverture (10), films de transition (10), bords de l’écran (6), intro accélérable et passable (7), menu (1), clavier (6), liens et boutons (6), liens profonds (12), liens vers la page en cours (5), changements de hauteur (4), fluidité (10), défilement selon l’appareil (5), mouvement (10), effets du plan (14), souris immobile (1), vitesse (5), captures (1)

## Échecs

### texte coupé (1)

- **texte coupé** — `/` — div.moment-panneau:nth-of-type(1) > ol.moment-etapes > li.moment-etape:nth-of-type(1) > p « Un spécialiste se déplace et relève votre pièce. L » — coupé par section#methode > div.moment-collant « DU TRAIT AU LABORATOIRE Planche PL 01 / 04 L'ÉTUDE » _(320×568 normal)_

### premier écran : information clé hors de l’écran (2)

- **premier écran : information clé hors de l’écran** — `/contact` — div.co-tete-texte > dl.co-coord > div:nth-of-type(1) > dd « 58, rue Gambetta, 77450 Esbly » _(844×390 normal)_
- **premier écran : information clé hors de l’écran** — `/partenaires` — section#debut > div.pa-tete-texte > p.pa-info:nth-of-type(4) « Mobilier · aspirations · sièges » _(320×568 normal, 390×844 normal, 390×844 sansWebgl)_

### section sans effet au défilement (1)

- **section sans effet au défilement** — `/realisations` — section#contact.carte-appel.conteneur — aucun élément data-effet (bibliothèque : data-anime="lignes|mots|lettres|cascade|rideau", data-fx ; ou petite animation du projet marquée data-effet) _(1366×768 normal, 390×844 normal)_

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### section sans visuel (10)

- **section sans visuel** — `/` — section#fabricants « DES FABRICANTS SPÉCIALISÉS Labo Perspectives trava » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 844×390 normal, 320×568 normal, 390×844 sansJs, 1920×1080 normal, +5)_
- **section sans visuel** — `/` — section#missions « NOS MISSIONS Conception et aménagement de votre la » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 844×390 normal, 320×568 normal, 390×844 sansJs, 1920×1080 normal, +5)_
- **section sans visuel** — `/` — section#contact « PARLONS DE VOTRE LABORATOIRE Création ou rénovatio » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 844×390 normal, 320×568 normal, 390×844 sansJs, 1920×1080 normal, +5)_
- **section sans visuel** — `/contact` — section#etude « DEMANDE D'ÉTUDE Trois étapes : votre projet, votre » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 390×844 sansWebgl, +1)_
- **section sans visuel** — `/partenaires` — section#annees « LES FABRICANTS DANS LE TEMPS 1969 Dauphin 1973 Den » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/partenaires` — section#contact « UN LARGE CHOIX DE MODÈLES Mobilier, éclairage et a » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/realisations` — section#contact « VOTRE LABORATOIRE, LE PROCHAIN SUR CETTE PAGE ? Cr » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/realisations` — section#references « PARMI NOS RÉFÉRENCES » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 320×568 sansJs)_
- **section sans visuel** — `/savoir-faire` — section#missions « NOS MISSIONS 01 Conception et aménagement de votre » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/savoir-faire` — section#contact « UN PROJET DE LABORATOIRE ? Demander une étude 01 6 » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_

### texte de contenu sous 13 px (ordinateur) (6)

- **texte de contenu sous 13 px (ordinateur)** — `/404` — section#debut > div.introuvable-visuel:nth-of-type(2) > figure.media.introuvable-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/contact` — div.conteneur.co-etude-grille > aside.co-recap > figure.media.co-recap-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/partenaires` — section#debut > figure.media.pa-tete-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/savoir-faire` — section#debut > figure.media.sf-bandeau > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/savoir-faire` — section#societe > figure.media.sf-societe-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/savoir-faire` — section#maintenance > figure.media.sf-maintenance-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_

### premier écran : information clé hors de l’écran (4)

- **premier écran : information clé hors de l’écran** — `/contact` — div.co-tete-texte > dl.co-coord.fx-fini > div:nth-of-type(1) > dd « 58, rue Gambetta, 77450 Esbly » _(320×568 normal)_
- **premier écran : information clé hors de l’écran** — `/contact` — div.co-tete-texte > dl.co-coord > div:nth-of-type(1) > dd « 58, rue Gambetta, 77450 Esbly » _(320×568 sansJs)_
- **premier écran : information clé hors de l’écran** — `/partenaires` — section#debut > div.pa-tete-texte > p.pa-info:nth-of-type(4) « Mobilier · aspirations · sièges » _(320×568 sansJs)_
- **premier écran : information clé hors de l’écran** — `/savoir-faire` — section#debut > div.sf-tete-haut.conteneur > p.sf-chiffre > span.sf-chiffre-texte:nth-of-type(2) « d'expérience, principalement dans le dentaire » _(320×568 normal, 320×568 sansJs)_

### photo moyenne affichée en très grand (2)

- **photo moyenne affichée en très grand** — `/realisations` — button.labo-ouvrir > figure.media.labo-media > picture > img « Laboratoire Grall : établis le long des fenêtres,  » — grall-1 (3/5, 47 % de l'écran) : une image notée 4 ou 5 à cette taille _(1366×768 normal)_
- **photo moyenne affichée en très grand** — `/realisations` — button.labo-ouvrir > figure.media.labo-media > picture > img « Laboratoire Iclinic : salle de travail en U, mobil » — iclinic-1 (3/5, 47 % de l'écran) : une image notée 4 ou 5 à cette taille _(1366×768 normal)_

### titres : deux styles mêlés dans presque chaque titre (1)

- **titres : deux styles mêlés dans presque chaque titre** — `/realisations` — 5 titre(s) sur 8 mêlent romain et italique ou portent un mot d'une autre couleur (« Laboratoire LG Caraïbes », « Laboratoire Beaupère », « Laboratoire Grall », « Laboratoire Iclinic »…) : l'ouverture et deux titres au plus, sauf si l'utilisateur a choisi ce traitement aux directions ("titresMeles": "partout" dans _audit/config.json) _(1366×768 normal)_

### retour avant : changement brusque (1)

- **retour avant : changement brusque** — `/savoir-faire` — à 75 ms (différence 22 %) (films/retour-avant-1366.png) _(1366×768 retour avant)_

### effet qui ne bouge pas au défilement (1)

- **effet qui ne bouge pas au défilement** — `/contact` — div.etapes-indic — etapes-formulaire : il ne bouge ni au défilement ni tout seul à cette taille (effet au survol, au clic, ou réservé à l'ordinateur ?) ; il ne compte pas comme effet de section _(1366×768 normal, 390×844 normal)_

## Non lancé

- **Safari (WebKit)** : WebKit ne peut pas s’installer ici : vérification à faire dans Safari sur le Mac (liste dans le rapport)

### À vérifier dans Safari sur le Mac (WebKit indisponible ici)

- Ouverture de chaque page : rien qui clignote, intro complète au premier chargement et au rechargement.
- Changement de page : le voile couvre l’écran, pas de page blanche ; retour arrière sans intro ni voile resté.
- Défilement : fluide (natif), en-tête qui se cache et revient sans clignoter, sections épinglées entières.
- Menu sur iPhone (mode Responsive de Safari) : ouverture, fermeture, page bloquée derrière.
- Polices, images, mention « Illustration générée », formulaires et barre fixe du bas.

## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 7 étape(s) notée(s), 53 min de travail pour 85 min de budget, 9 min d’attente de l’utilisateur.
- Journal : « analyse, bibliothèque et questions » 27 min pour 15 prévues.
- Journal : « aperçu de l'accueil en films (attente de la réponse notée à part) » 9 min pour 5 prévues.
- Audit standard : étapes lourdes sur /, /contact, /partenaires, /realisations, /savoir-faire.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2766 ms depuis le premier octet
- Ouverture /contact (1366×768) : 2472 ms depuis le premier octet
- Ouverture /partenaires (1366×768) : 2473 ms depuis le premier octet
- Ouverture /realisations (1366×768) : 2457 ms depuis le premier octet
- Ouverture /savoir-faire (1366×768) : 2470 ms depuis le premier octet
- Ouverture / (390×844) : 2757 ms depuis le premier octet
- film de l'ouverture / 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /contact (390×844) : 2467 ms depuis le premier octet
- Ouverture /partenaires (390×844) : 2453 ms depuis le premier octet
- Ouverture /realisations (390×844) : 2453 ms depuis le premier octet
- film de l'ouverture /realisations 390×844 : réussi à la tentative 3 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /savoir-faire (390×844) : 2456 ms depuis le premier octet
- bords de l’écran /partenaires 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Bords de l’écran : 521 images d’intro, 3 de voile et 136 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Changements de hauteur /realisations : aucun effet ScrollTrigger, rien à recalculer.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /partenaires : aucune section épinglée ou plein écran.
- Tient dans l'écran /realisations : aucune section épinglée ou plein écran.
- Tient dans l'écran /savoir-faire : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 0 % d'images lentes sur 391, tâche la plus longue 0 ms
- Fluidité /contact 1366×768 (molette) : 0 % d'images lentes sur 126, tâche la plus longue 0 ms
- Fluidité /partenaires 1366×768 (molette) : 0 % d'images lentes sur 228, tâche la plus longue 0 ms
- Fluidité /realisations 1366×768 (molette) : 0 % d'images lentes sur 386, tâche la plus longue 0 ms
- Fluidité /savoir-faire 1366×768 (molette) : 0 % d'images lentes sur 234, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1419, tâche la plus longue 0 ms
- Fluidité /contact 390×844 (doigt) : 0 % d'images lentes sur 1363, tâche la plus longue 0 ms
- Fluidité /partenaires 390×844 (doigt) : 0 % d'images lentes sur 1341, tâche la plus longue 0 ms
- Fluidité /realisations 390×844 (doigt) : 0 % d'images lentes sur 1342, tâche la plus longue 0 ms
- Fluidité /savoir-faire 390×844 (doigt) : 0 % d'images lentes sur 1338, tâche la plus longue 0 ms
- mouvement / 1366×768 : 6 section(s) sur 6 bougent au défilement
- mouvement /contact 1366×768 : 2 section(s) sur 2 bougent au défilement
- mouvement /partenaires 1366×768 : 7 section(s) sur 7 bougent au défilement
- mouvement /realisations 1366×768 : 7 section(s) sur 8 bougent au défilement
- mouvement /savoir-faire 1366×768 : 6 section(s) sur 6 bougent au défilement
- mouvement / 390×844 : 6 section(s) sur 6 bougent au défilement
- mouvement /contact 390×844 : 2 section(s) sur 2 bougent au défilement
- mouvement /partenaires 390×844 : 7 section(s) sur 7 bougent au défilement
- mouvement /realisations 390×844 : 7 section(s) sur 8 bougent au défilement
- mouvement /savoir-faire 390×844 : 6 section(s) sur 6 bougent au défilement
- Vitesse / : 0.53 s de calcul au chargement (téléphone ralenti).
- Vitesse /contact : 0.24 s de calcul au chargement (téléphone ralenti).
- Vitesse /partenaires : 0.27 s de calcul au chargement (téléphone ralenti).
- Vitesse /realisations : 0.25 s de calcul au chargement (téléphone ralenti).
- Vitesse /savoir-faire : 0.29 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --pages=/,/contact,/partenaires,/realisations --seulement=fichiers,mesures,mouvement
```
