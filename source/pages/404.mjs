/* Page 404 : « Cette pièce n'est pas sur le plan ». */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: '404', fichier: '404', langues: ['fr'], partage: false };

export default (c) => html`
<section class="introuvable" id="debut">
  <div class="introuvable-texte">
    <p class="surtitre">Erreur 404</p>
    <h1 data-anime="lignes">${c.t('introuvable.titre')}</h1>
    <p data-anime data-info-cle>${c.t('introuvable.texte')}</p>
    <p data-anime>${c.lien('accueil', { classe: 'bouton', texte: c.t('introuvable.retour'), attrs: 'data-action-principale' })}</p>
  </div>
  <div class="introuvable-visuel">
    ${c.media({ nom: 'grok/404-calque', alt: c.s('introuvable.alt'), priorite: true, classe: 'introuvable-media', sizes: '(max-width: 760px) 100vw, 50vw', attrs: 'data-iris-centre' })}
    <svg class="plan-404" viewBox="0 0 200 120" aria-hidden="true" data-effet="plan-404"><rect x="10" y="10" width="180" height="100"/><path d="M10 60h90v50M100 10v30"/><rect class="piece-manquante" x="110" y="50" width="70" height="50"/></svg>
  </div>
</section>
`;
