# Plans · Labo Perspectives · direction A « Le trait »

## Plan du site (v1)
| Page | Ouverture | Sections |
|---|---|---|
| Accueil `/` | Scindée : titre en capitales à gauche, vraie photo d'un labo réalisé à droite, une ligne de cote se trace sur son bord | Moment « Du trait au laboratoire » (remplace le bloc Méthode) · Réalisations (5 laboratoires, 1 grande + 4) · Fabricants (4, avec ce qu'ils apportent) · Missions et maintenance (bande bleu de plan) · Grand appel (étude, téléphones, adresse) |
| Savoir-faire `/savoir-faire` | Grand titre puis bandeau (rendu 3D du site si net, sinon geste au tire-ligne), « 40 ans » en très grand | La société (40 ans, spécialiste qui se déplace, suivi de chantier) · Méthode en 4 temps (frise qui se trace, rendus 3D) · Missions (5) · Contrats de maintenance (fond sombre poussière) · bande courte |
| Réalisations `/realisations` | Numéro en très grand : « 5 laboratoires », mosaïque des photos | Une section par laboratoire (3 à 4 photos, « Réalisé par Italia Dental » en petit), visionneuse avec lien propre à chaque photo · carte d'appel |
| Partenaires `/partenaires` | Plein cadre : échantillons de matériaux | Dental Art (depuis 1973) · Rossi Caws (Italie, plus de 20 pays) · Zubler (aspirations centralisées) · Dauphin (sièges, depuis 1969) · rappel « mobilier, éclairage, aspirations à prix avantageux » |
| Contact `/contact` | Scindée : coordonnées et carte d'Esbly dessinée en code | Demande d'étude en 3 étapes (projet, laboratoire, coordonnées) avec récapitulatif en direct, simulée |
| 404 | Rouleau de calque sur établi vide | « Cette pièce n'est pas sur le plan » |

Pied de page : sommaire, coordonnées, « Mentions légales · à compléter », « Politique de confidentialité · à compléter ».

## Plan d'animation
**Intro (2 s)** : 0,3 s une ligne de cote rouge se trace au centre avec ses deux traits d'extrémité · 0,8 s « LABO PERSPECTIVES » s'inscrit au-dessus, « 40 ans » dessous · 1,4 s le cadre de la feuille se dessine · 1,8 s la feuille s'ouvre sur l'objet de la page (la photo d'ouverture) · 2,2 s le titre arrive en lignes.
**Voile de transition** : feuille de calque qui couvre puis s'ouvre sur l'objet de la page d'arrivée, nom de la page dessus.

**Accueil**
- Ouverture : titre en lignes, photo en rideau, `cote-ouverture` (la cote se trace le long de la photo) ; boucle du premier écran `trait-de-construction` (pointillés de sélection qui avancent autour de la photo, comme dans un logiciel de plan).
- Moment `du-trait-au-labo` (`data-moment`) : scène collante, 4 planches, cartouche PL 01 → 04. PL 01 la pièce vide se trace avec ses cotes · PL 02 elle s'élève en 3D et se meuble (établis, aspiration, éclairage, sièges ; étiquettes des fabricants) · PL 03 elle se met à plat, cotée, la feuille du devis glisse · PL 04 la vraie photo d'un labo réalisé remplace le dessin.
- Réalisations : cartes en rideau et parallaxe ; `cotes-realisations` (une cote mesure chaque carte à son arrivée).
- Fabricants : pictogrammes qui se tracent ; `siege-pivote` (le siège Dauphin pivote) ; `flux-aspiration` (l'air file dans le conduit Zubler).
- Missions et maintenance : cascade ; `coches-maintenance` (les deux points du contrat se cochent).
- Grand appel : `trait-appel` (un trait de crayon souligne le titre).

**Savoir-faire** : `compteur-40` · `frise-methode` (la frise des 4 temps se trace) · cascade des missions · `coches-maintenance`.
**Réalisations** : `mosaique` (les photos se posent comme des planches) · rideau sur chaque galerie.
**Partenaires** : `frise-annees` (1969 → 1973 → aujourd'hui) · noms en très grand qui glissent au défilement.
**Contact** : `onde-esbly` (une onde part du point d'Esbly) · étapes du formulaire en hauteur animée.
**404** : `plan-404` (la pièce manquante clignote en pointillés).

## Images
- Vraies photos du site : laboratoires réalisés (ouverture de l'accueil, moment PL 04, réalisations), rendus 3D (méthode), visuels des fabricants (petits, en vignettes).
- Grok (document `laboperspectives-images-grok.docx`) : ouvertures Contact et Partenaires, fond Maintenance, geste du prothésiste, tracé au calque, 404. Jamais un laboratoire généré : les laboratoires viennent des vraies photos.
