/* Contact : ouverture scindée (coordonnées et carte d'Esbly dessinée en code, une onde part du point), demande d'étude en
   trois étapes avec récapitulatif en direct (simulée), photo du bureau d'études. */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: 'contact', fichier: 'contact', imagePartage: 'grok/contact-ouverture-1280.webp' };

const radio = (nom, valeur, libelle, coche = false) => html`<label class="choix"><input type="radio" name="${nom}" value="${valeur}"${coche ? ' checked' : ''}><span>${libelle}</span></label>`;
const case_ = (nom, valeur, libelle) => html`<label class="choix"><input type="checkbox" name="${nom}" value="${valeur}"><span>${libelle}</span></label>`;

export default (c) => {
  const T = (k) => c.t(`contact.${k}`);
  const k = c.site.contact;
  return html`
<section class="co-tete" id="debut">
  <div class="co-tete-texte">
    <p class="surtitre" data-anime>${T('tete.surtitre')}</p>
    <h1 data-anime="lignes">${T('tete.titre')}</h1>
    <p class="co-adresse" data-anime data-info-cle>${k.adresse}</p>
    <p class="masque-ecran-bas" data-anime>${T('tete.texte')}</p>
    <p class="co-actions" data-anime><a class="bouton" href="tel:${k.telephoneLien}" data-action-principale>${T('tete.action')}</a> <a class="bouton bouton--contour" href="#etude" data-sans-transition>${T('form.titre')}</a></p>
    <dl class="co-coord" data-anime="cascade">
      <div><dt>${T('portable')}</dt><dd><a href="tel:${k.portableLien}">${k.portable}</a></dd></div>
      <div><dt>${T('email')}</dt><dd><a href="mailto:${k.email}">${k.email}</a></dd></div>
    </dl>
  </div>
  <figure class="co-carte" data-iris-centre data-visuel>
    <svg viewBox="0 0 600 460" role="img" aria-label="${c.s('contact.tete.carteAlt')}" data-effet="onde-esbly">
      <rect class="carte-fond" x="0" y="0" width="600" height="460"/>
      <g class="carte-trame">${Array.from({ length: 11 }, (_, i) => html`<line x1="${i * 60}" y1="0" x2="${i * 60}" y2="460"/>`)}${Array.from({ length: 8 }, (_, i) => html`<line x1="0" y1="${i * 60}" x2="600" y2="${i * 60}"/>`)}</g>
      <path class="carte-seine" d="M-10 330 C 60 300 90 360 150 320 S 210 250 175 215 S 205 150 260 168"/>
      <path class="carte-marne" d="M190 222 C 250 205 300 245 350 228 S 420 180 470 205 S 540 250 610 236"/>
      <path class="carte-route" d="M200 232 L 455 210" pathLength="1"/>
      <g class="carte-onde"><circle class="onde onde-1" cx="455" cy="210" r="14"/><circle class="onde onde-2" cx="455" cy="210" r="14"/></g>
      <circle class="carte-point-paris" cx="200" cy="232" r="8"/>
      <circle class="carte-point" cx="455" cy="210" r="11"/>
      <text class="carte-nom" x="200" y="268" text-anchor="middle">${c.s('contact.tete.carteParis')}</text>
      <text class="carte-nom carte-nom--esbly" x="455" y="178" text-anchor="middle">${c.s('contact.tete.carteEsbly')}</text>
    </svg>
    <figcaption>${k.adresse}</figcaption>
  </figure>
</section>

<section class="co-etude fond-blanc" id="etude">
  <div class="conteneur co-etude-grille">
    <div class="co-form-boite">
      <h2 data-anime="lignes">${T('form.titre')}</h2>
      <p class="co-deroule" data-anime>${T('form.deroule')}</p>
      <div class="etapes-indic" aria-hidden="true"><span class="actif">1</span><span>2</span><span>3</span></div>
      <div class="co-form-cadre">
      <form data-formulaire data-etapes class="co-form" action="#" novalidate>
        <fieldset class="etape" data-etape="1">
          <legend>${T('form.etape')} 1 ${T('form.sur')} 3 · ${T('form.e1')}</legend>
          <p class="champ-titre">${T('form.projet')}</p>
          <div class="choix-ligne">${radio('projet', 'creation', c.s('contact.form.pCreation'), true)}${radio('projet', 'renovation', c.s('contact.form.pRenovation'))}${radio('projet', 'maintenance', c.s('contact.form.pMaintenance'))}${radio('projet', 'autre', c.s('contact.form.pAutre'))}</div>
          <p class="champ-titre">${T('form.type')}</p>
          <div class="choix-ligne">${radio('type', 'dentaire', c.s('contact.form.tDentaire'), true)}${radio('type', 'audio', c.s('contact.form.tAudio'))}${radio('type', 'biologie', c.s('contact.form.tBiologie'))}${radio('type', 'industriel', c.s('contact.form.tIndustriel'))}</div>
          <p class="etape-nav"><button type="button" class="bouton" data-suivant>${T('form.suivant')}</button></p>
        </fieldset>
        <fieldset class="etape" data-etape="2">
          <legend>${T('form.etape')} 2 ${T('form.sur')} 3 · ${T('form.e2')}</legend>
          <div class="champ"><label for="postes">${T('form.postes')}</label><input id="postes" name="postes" type="number" min="1" max="60" inputmode="numeric" value="4"></div>
          <p class="champ-titre">${T('form.besoins')}</p>
          <div class="choix-ligne">${case_('besoins', 'mobilier', c.s('contact.form.bMobilier'))}${case_('besoins', 'aspiration', c.s('contact.form.bAspiration'))}${case_('besoins', 'eclairage', c.s('contact.form.bEclairage'))}${case_('besoins', 'sieges', c.s('contact.form.bSieges'))}</div>
          <div class="champ"><label for="ville">${T('form.ville')}</label><input id="ville" name="ville" type="text" autocomplete="address-level2"></div>
          <p class="etape-nav"><button type="button" class="bouton bouton--contour" data-precedent>${T('form.precedent')}</button><button type="button" class="bouton" data-suivant>${T('form.suivant')}</button></p>
        </fieldset>
        <fieldset class="etape" data-etape="3">
          <legend>${T('form.etape')} 3 ${T('form.sur')} 3 · ${T('form.e3')}</legend>
          <div class="champ"><label for="nom">${T('form.nom')}</label><input id="nom" name="nom" type="text" autocomplete="name" required></div>
          <div class="champ"><label for="societe">${T('form.societe')}</label><input id="societe" name="societe" type="text" autocomplete="organization"></div>
          <div class="champ"><label for="tel">${T('form.tel')}</label><input id="tel" name="tel" type="tel" autocomplete="tel" required></div>
          <div class="champ"><label for="email">${T('form.emailChamp')}</label><input id="email" name="email" type="email" autocomplete="email" required></div>
          <div class="champ"><label for="message">${T('form.message')}</label><textarea id="message" name="message" rows="4"></textarea></div>
          <p class="co-donnees">${T('form.donnees')}</p>
          <p class="etape-nav"><button type="button" class="bouton bouton--contour" data-precedent>${T('form.precedent')}</button><button type="submit" class="bouton">${T('form.envoyer')}</button></p>
          <p class="co-message" data-message-envoi data-texte="${c.s('contact.form.simule')}" tabindex="-1" role="status" hidden></p>
        </fieldset>
      </form>
      </div>
    </div>
    <aside class="co-recap" aria-label="${c.s('contact.form.recap')}">
      <div class="co-recap-boite">
        <p class="co-recap-titre">${T('form.recap')}</p>
        <dl data-recap>
          <div><dt>${T('form.projet')}</dt><dd data-recap-champ="projet">${T('form.pCreation')}</dd></div>
          <div><dt>${T('form.type')}</dt><dd data-recap-champ="type">${T('form.tDentaire')}</dd></div>
          <div><dt>${T('form.postes')}</dt><dd data-recap-champ="postes">4</dd></div>
          <div><dt>${T('form.besoins')}</dt><dd data-recap-champ="besoins">${T('form.recapVide')}</dd></div>
          <div><dt>${T('form.ville')}</dt><dd data-recap-champ="ville">${T('form.recapVide')}</dd></div>
        </dl>
      </div>
      ${c.media({ nom: 'grok/contact-ouverture', alt: 'Table à dessin avec un calque vierge, un réglet et un crayon rouge', cadrage: '75% 50%', classe: 'co-recap-media', sizes: '(max-width: 900px) 100vw, 34vw', attrs: 'data-fx="parallaxe"' })}
    </aside>
  </div>
</section>
`;
};
