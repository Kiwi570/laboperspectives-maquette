/* Savoir-faire : grand titre puis bandeau, « 40 » en très grand. Société, méthode en 4 temps (frise qui se trace, vrais rendus
   et plans du client), missions, contrats de maintenance (fond nuit, poussière dans la lumière), bande courte. */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: 'savoir-faire', fichier: 'savoir-faire', imagePartage: 'rendu-3d-1168.webp' };

export default (c) => {
  const T = (k) => c.t(`savoir.${k}`);
  const S = (k) => c.s(`savoir.${k}`);
  const docs = [
    { nom: 'rendu-3d', alt: S('methode.renduAlt'), leg: 'Plan 3D avec rendu' },
    { nom: 'rendu-poste', alt: c.s('accueil.moment.dessinAlt'), leg: 'Rendu d\'un poste double' },
    { nom: 'plan-2d', alt: 'Plan 2D d\'un laboratoire avec ses meubles', leg: 'Plan 2D remis avec le devis' },
    { nom: 'elevation-poste', alt: 'Plan d\'élévation d\'un poste double', leg: 'Élévation d\'un poste' },
  ];
  return html`
<section class="sf-tete" id="debut">
  <div class="sf-tete-haut conteneur">
    <div>
      <p class="surtitre" data-anime>${T('tete.surtitre')}</p>
      <h1 class="sf-titre" data-anime="lignes">${T('tete.titre')}</h1>
      <p class="sf-intro masque-ecran-bas" data-anime>${T('tete.texte')}</p>
      <p data-anime>${c.lien('contact', { ancre: 'etude', classe: 'bouton', texte: T('tete.action'), attrs: 'data-action-principale' })}</p>
    </div>
    <p class="sf-chiffre" data-effet="compteur-40"><span class="sf-nombre"><span data-compteur="40">40</span><small>${T('tete.chiffreUnite')}</small></span><span class="sf-chiffre-texte" data-info-cle>${T('tete.chiffreTexte')}</span></p>
  </div>
  ${c.media({ nom: 'grok/trace-calque', alt: S('tete.alt'), priorite: true, cadrage: '62% 55%', classe: 'sf-bandeau', sizes: '100vw', attrs: 'data-iris-centre data-fx="parallaxe" data-fx-force="8"' })}
</section>

<section class="sf-societe conteneur" id="societe">
  <div>
    <h2 data-anime="lignes">${T('societe.titre')}</h2>
    <p data-anime>${T('societe.p1')}</p>
    <p data-anime>${T('societe.p2')}</p>
  </div>
  ${c.media({ nom: 'grok/geste-ceramique', alt: S('societe.alt'), classe: 'sf-societe-media', sizes: '(max-width: 760px) 100vw, 40vw', attrs: 'data-anime="rideau"' })}
</section>

<section class="sf-methode fond-blanc" id="methode">
  <div class="conteneur">
    <h2 data-anime="lignes">${T('methode.titre')}</h2>
    <p class="sf-methode-texte" data-anime>${T('methode.texte')}</p>
    <div class="frise" data-effet="frise-methode">
      <span class="frise-ligne" aria-hidden="true"></span>
      <ol class="frise-liste">${[1, 2, 3, 4].map((n) => html`<li class="frise-etape"><span class="frise-num">PL 0${n}</span><h3>${T(`methode.e${n}`)}</h3><p>${T(`methode.e${n}t`)}</p></li>`)}</ol>
    </div>
    <h3 class="sf-docs-titre" data-anime>${T('methode.rendusTitre')}</h3>
    <ul class="sf-docs" data-anime="cascade">
      ${docs.map((d) => html`<li>${c.media({ nom: d.nom, alt: d.alt, classe: 'sf-doc', sizes: '(max-width: 760px) 50vw, 25vw' })}<p>${d.leg}</p></li>`)}
    </ul>
  </div>
</section>

<section class="sf-missions conteneur" id="missions">
  <h2 data-anime="lignes">${T('missions.titre')}</h2>
  <ol class="sf-missions-liste" data-anime="cascade">
    ${[1, 2, 3, 4, 5].map((n) => html`<li><span class="sf-m-num">0${n}</span><p>${T(`missions.m${n}`)}</p></li>`)}
  </ol>
</section>

<section class="sf-maintenance fond-nuit" id="maintenance">
  ${c.media({ nom: 'grok/poussiere-lumiere', alt: S('maintenance.alt'), cadrage: '70% 50%', classe: 'sf-maintenance-media', sizes: '100vw', attrs: 'data-fx="parallaxe"' })}
  <div class="conteneur sf-maintenance-contenu">
    <div class="sf-maintenance-texte">
      <h2 data-anime="lignes">${T('maintenance.titre')}</h2>
      <p data-anime>${T('maintenance.texte')}</p>
      <div class="maintenance-carte" data-effet="coches-maintenance">
        <h3>${T('maintenance.comprend')}</h3>
        <ul class="coches">
          <li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12.5l5 5L20 6" pathLength="1"/></svg>${T('maintenance.c1')}</li>
          <li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12.5l5 5L20 6" pathLength="1"/></svg>${T('maintenance.c2')}</li>
        </ul>
        ${c.lien('contact', { ancre: 'etude', params: 'projet=maintenance', classe: 'bouton', texte: T('maintenance.action') })}
      </div>
    </div>
  </div>
</section>

<section class="bande-appel" id="contact">
  <div class="conteneur bande-appel-grille">
    <h2 data-anime="lignes">${T('appel.titre')}</h2>
    <p data-anime>${c.lien('contact', { ancre: 'etude', classe: 'bouton', texte: T('appel.action') })} <a class="bouton bouton--contour" href="tel:${c.site.contact.telephoneLien}">${c.site.contact.telephone}</a></p>
  </div>
</section>
`;
};
