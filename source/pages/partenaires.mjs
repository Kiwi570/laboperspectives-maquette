/* Partenaires : ouverture plein cadre (échantillons de matériaux), frise des années, un fabricant par section avec ses vraies
   images quand le site en a, rappel « un large choix de modèles ». */
import { html, brut } from '../../outils/gabarit.mjs';

export const page = { cle: 'partenaires', fichier: 'partenaires', imagePartage: 'rossi-ilot-640.webp' };

export default (c) => {
  const T = (k) => c.t(`partenaires.${k}`);
  const fab = c.donnees.fabricants;
  const imgs = c.donnees.images || {};
  const alt = (n) => (imgs[n] && imgs[n].alt) || '';
  return html`
<section class="pa-tete fond-nuit" id="debut">
  ${c.media({ nom: 'grok/partenaires-ouverture', alt: c.s('partenaires.tete.alt'), cadrage: '68% 50%', priorite: true, classe: 'pa-tete-media', sizes: '100vw', attrs: 'data-iris-centre' })}
  <div class="pa-tete-texte">
    <p class="surtitre" data-anime>${T('tete.surtitre')}</p>
    <h1 data-anime="lignes">${T('tete.titre')}</h1>
    <p class="pa-info" data-anime data-info-cle>${T('tete.info')}</p>
    <p class="masque-ecran-bas" data-anime>${T('tete.texte')}</p>
    <p data-anime>${c.lien('contact', { ancre: 'etude', classe: 'bouton', texte: T('tete.action'), attrs: 'data-action-principale' })}</p>
  </div>
</section>

<section class="pa-frise conteneur" id="annees">
  <h2 class="visuellement-cache">Les fabricants dans le temps</h2>
  <div class="annees" data-effet="frise-annees">
    <span class="annees-ligne" aria-hidden="true"></span>
    <ol>
      <li><b>1969</b><span>Dauphin</span></li>
      <li><b>1973</b><span>Dental Art</span></li>
      <li><b>${T('aujourdhui')}</b><span>Labo Perspectives</span></li>
    </ol>
  </div>
</section>

${fab.map((f, i) => html`
<section class="pa-fab${i % 2 ? ' pa-fab--inverse' : ''}" id="${f.cle}">
  <div class="conteneur pa-fab-grille">
    <div class="pa-fab-texte">
      <p class="fabricant-role">${f.role}</p>
      <h2 class="pa-nom" data-anime="lignes">${f.nom}</h2>
      <p data-anime>${f.long}</p>
    </div>
    <div class="pa-fab-visuel">
      ${f.images.length ? html`<div class="pa-images">${f.images.map((n) => c.media({ nom: n, alt: alt(n), classe: 'pa-image', sizes: '(max-width: 760px) 100vw, 26vw', attrs: 'data-anime="rideau"' }))}</div>`
        : html`<span class="fabricant-picto pa-picto" aria-hidden="true"${f.effet ? brut(` data-effet="${f.effet}"`) : ''}>${brut(f.picto)}</span>`}
    </div>
  </div>
</section>`)}

<section class="bande-appel fond-nuit" id="contact">
  <div class="conteneur bande-appel-grille">
    <div>
      <h2 data-anime="lignes">${T('rappel.titre')}</h2>
      <p data-anime>${T('rappel.texte')}</p>
    </div>
    <p data-anime>${c.lien('contact', { ancre: 'etude', classe: 'bouton', texte: T('rappel.action') })}</p>
  </div>
</section>
`;
};
