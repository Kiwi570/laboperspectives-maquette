/* Réalisations : numéro en très grand (« 5 ») et mosaïque des cinq laboratoires, puis une section par laboratoire,
   visionneuse avec un lien propre à chaque photo (#grall-2), logos des références, carte d'appel. */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: 'realisations', fichier: 'realisations', imagePartage: 'beaupere-1-960.webp' };

export const labos = [
  { cle: 'lg-caraibes', nom: 'LG Caraïbes', photos: ['lg-caraibes-1', 'lg-caraibes-2', 'lg-caraibes-3'] },
  { cle: 'beaupere', nom: 'Beaupère', photos: ['beaupere-1', 'beaupere-2', 'beaupere-3'] },
  { cle: 'grall', nom: 'Grall', trio: true, photos: ['grall-1', 'grall-2', 'grall-3'] },
  { cle: 'iclinic', nom: 'Iclinic', trio: true, photos: ['iclinic-1', 'iclinic-2', 'iclinic-3'] },
  { cle: 'denil', nom: 'Denil', photos: ['denil-1', 'denil-3', 'denil-2'] },
];

export default (c) => {
  const T = (k) => c.t(`realisations.${k}`);
  const imgs = c.donnees.images || {};
  const alt = (n) => (imgs[n] && imgs[n].alt) || '';
  return html`
<section class="re-tete" id="debut">
  <div class="re-tete-texte">
    <p class="surtitre" data-anime>${T('tete.surtitre')}</p>
    <h1 class="re-titre"><span class="re-chiffre" data-anime>${T('tete.chiffre')}</span><span class="re-titre-mots" data-anime="lignes">${T('tete.titre')}</span></h1>
    <p data-anime data-info-cle>${T('tete.texte')}</p>
    <p data-anime>${c.lien('contact', { ancre: 'etude', classe: 'bouton', texte: T('tete.action'), attrs: 'data-action-principale' })}</p>
  </div>
  <ul class="mosaique" data-effet="mosaique" data-iris-centre>
    ${labos.map((l, i) => html`<li class="mosaique-${i}"><a href="#${l.cle}" data-sans-transition>${c.media({ nom: l.photos[0], alt: `Laboratoire ${l.nom}`, priorite: i < 2, classe: 'mosaique-media', sizes: '(max-width: 760px) 50vw, 28vw' })}<span>${l.nom}</span></a></li>`)}
  </ul>
</section>

${labos.map((l, i) => html`
<section class="labo${i % 2 ? ' labo--inverse' : ''}${l.trio ? ' labo--trio' : ''}" id="${l.cle}">
  <div class="conteneur labo-grille">
    <header class="labo-tete">
      <p class="labo-num">${String(i + 1).padStart(2, '0')} / 05</p>
      <p class="labo-sur">Laboratoire</p>
      <h2 data-anime="lignes">${l.nom}</h2>
      <p class="labo-credit">${T('credit')} · ${l.photos.length} ${T('photos')}</p>
    </header>
    <ul class="labo-photos">
      ${l.photos.map((p, k) => html`<li class="labo-photo labo-photo--${k}" id="${l.cle}-${k + 1}">
        <button type="button" class="labo-ouvrir" data-visionneuse="${l.cle}-${k + 1}" aria-label="${T('ouvrir')} : ${alt(p)}">
          ${c.media({ nom: p, alt: alt(p), classe: 'labo-media', sizes: k === 0 ? '(max-width: 760px) 100vw, 60vw' : '(max-width: 760px) 50vw, 30vw', attrs: 'data-anime="rideau"' })}
        </button>
      </li>`)}
    </ul>
  </div>
</section>`)}

<section class="re-refs fond-blanc" id="references">
  <div class="conteneur re-refs-grille">
    <h2 data-anime="lignes">Parmi nos références</h2>
    <ul class="re-logos" data-anime="cascade">
      <li>${c.media({ nom: 'ref-denil', alt: 'Dental lab Denil', classe: 're-logo', sizes: '200px' })}</li>
      <li>${c.media({ nom: 'ref-foch', alt: 'Fondation Foch', classe: 're-logo', sizes: '200px' })}</li>
      <li>${c.media({ nom: 'ref-paris-descartes', alt: 'Université Paris Descartes, faculté de chirurgie dentaire', classe: 're-logo', sizes: '200px' })}</li>
    </ul>
  </div>
</section>

<section class="carte-appel conteneur" id="contact">
  <div class="carte-appel-boite">
    <h2 data-anime="lignes">${T('appel.titre')}</h2>
    <p>${T('appel.texte')}</p>
    <p>${c.lien('contact', { ancre: 'etude', params: 'projet=creation', classe: 'bouton', texte: T('appel.action') })}</p>
  </div>
</section>

<div class="visionneuse" data-visionneuse-fenetre data-recouvrement role="dialog" aria-modal="true" aria-label="${c.s('realisations.visionneuse')}" hidden>
  <figure class="visionneuse-cadre" data-visionneuse-cadre><figcaption data-visionneuse-legende></figcaption></figure>
  <button type="button" class="visionneuse-btn visionneuse-prec" data-visionneuse-prec aria-label="${c.s('realisations.precedente')}">←</button>
  <button type="button" class="visionneuse-btn visionneuse-suiv" data-visionneuse-suiv aria-label="${c.s('realisations.suivante')}">→</button>
  <button type="button" class="visionneuse-fermer" data-visionneuse-fermer>${c.t('commun.fermer')}</button>
</div>
`;
};
