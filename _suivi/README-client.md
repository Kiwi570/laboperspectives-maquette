# Labo Perspectives · maquette v1

Maquette du nouveau site de Labo Perspectives (www.laboperspectives.fr), direction « Le trait » : calque bleuté, encre bleue du logo, rouge de cote.
Adresse de la maquette : https://laboperspectives-maquette.vercel.app

## Pages
- **Accueil** : ouverture, le moment « Du trait au laboratoire » (la méthode en quatre planches, au défilement), références, fabricants, missions et maintenance, contact.
- **Savoir-faire** : la société, la méthode en quatre temps avec les vrais rendus et plans, les missions, les contrats de maintenance.
- **Réalisations** : les cinq laboratoires et leurs photos (visionneuse, un lien par photo), les références.
- **Partenaires** : Dental Art, Rossi Caws, Zubler, Dauphin.
- **Contact** : coordonnées, carte, demande d'étude en trois étapes (simulée).
- **404**.

Pages du site actuel regroupées : Société et Services (dans Savoir-faire), Contrats de maintenance (Savoir-faire et accueil), les quatre pages partenaires (Partenaires), les cinq pages de réalisations (Réalisations). Pages non reprises : aucune.

## À fournir par Labo Perspectives (à compléter)
- **Mentions légales** : raison sociale, forme juridique, capital, SIRET, RCS, adresse du siège, directeur de la publication.
- **Politique de confidentialité** (RGPD) : usage des données du formulaire, durée de conservation, contact.
- **Hébergeur** : Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis (adresse publiée par Vercel dans ses conditions, vérifiée le 14 décembre 2026).
- **Assurances** et qualifications éventuelles, si vous souhaitez les afficher.
- **Crédits** : les six illustrations générées (ouvertures Contact et Partenaires, fond Maintenance, geste du prothésiste, tracé au calque, 404) portent la mention « Illustration générée » ; la garder sur le site final.

## Informations absentes du site actuel (retirées ou remplacées, à fournir si vous le souhaitez)
- **Réalisations** : lieu, année, nombre de postes et ce qui a été installé pour chaque laboratoire (page Réalisations). Les photos sont reprises telles quelles.
- **« Réalisé par Italia Dental »** : gardé en petit sous chaque réalisation. Que signifie cette mention (ancien nom, fabricant, partenaire) ? À confirmer.
- **Contrats de maintenance** : contenu de chaque formule, fréquence des visites, prix (accueil et Savoir-faire).
- **Prix et budget** : aucun prix n'est affiché ; la maquette parle d'« estimation du budget » lors de l'étude.
- **Équipe** : nom et photo de l'interlocuteur qui se déplace (Savoir-faire), si vous voulez le présenter.
- **Horaires** d'ouverture et zone d'intervention (Contact) : non affichés.
- **Photos** : des photos plus récentes ou plus grandes des laboratoires réalisés amélioreraient les grandes images ; les rendus 3D et plans du site actuel sont petits (500 à 800 px).
- **Partenaires** : des photos de produits Zubler et Dauphin (aujourd'hui dessinés en pictogrammes).
- **Logo** : une version vectorielle (SVG ou PDF) du logo, sans reflet.

## À savoir
- Le site actuel est entièrement en `noindex` : il n'apparaît pas dans Google. À corriger, quel que soit le site retenu.
- Le formulaire de demande d'étude est simulé : rien n'est envoyé.

## À la mise en ligne définitive
- Retirer : le `noindex` (balise robots dans `source/gabarits/commun.mjs` et en-tête X-Robots-Tag dans `vercel.json`), le formulaire simulé (à brancher sur un vrai envoi), les mentions « à compléter » du pied de page une fois les textes fournis.
- Garder : la mention « Illustration générée » sur les images créées par IA.

## Technique
Site statique (HTML, CSS, JavaScript), pages générées par `node outils/generer.mjs` à partir de `donnees/`. Audit : `node _audit/audit.mjs`. Suivi du projet dans `_suivi/`.
