/* Accueil · direction A « Le trait ». Ordre de recherche du visiteur : ce que fait Labo Perspectives, la méthode (le moment),
   les preuves (réalisations), les marques, les missions et la maintenance, le contact. */
import { html, brut } from '../../outils/gabarit.mjs';
import { dessinLabo } from '../gabarits/dessin.mjs';

export const page = { cle: 'accueil', fichier: 'index', imagePartage: 'labo-ouverture-1280.webp' };

const references = [
  { nom: 'LG Caraïbes', img: 'lg-caraibes-1', ancre: 'lg-caraibes' },
  { nom: 'Beaupère', img: 'beaupere-1', ancre: 'beaupere' },
  { nom: 'Grall', img: 'grall-1', ancre: 'grall' },
  { nom: 'Iclinic', img: 'iclinic-1', ancre: 'iclinic' },
  { nom: 'Denil', img: 'denil-1', ancre: 'denil' },
];

export default (c) => {
  const T = (k) => c.t(`accueil.${k}`);
  const S = (k) => c.s(`accueil.${k}`);
  const fab = c.donnees.fabricants;
  return html`
<section class="hero ecran" id="debut">
  <div class="hero-texte">
    <p class="surtitre hero-sur" data-anime="gsap">${T('hero.surtitre')}</p>
    <h1 class="hero-titre" data-anime="gsap"><span class="hero-ligne">${T('hero.titre1')}</span> <span class="hero-ligne">${T('hero.titre2')}</span> <span class="hero-ligne hero-ligne--rouge">${T('hero.titre3')}</span></h1>
    <p class="hero-intro masque-ecran-bas" data-anime="gsap">${T('hero.texte')}</p>
    <p class="hero-actions" data-anime="gsap">
      ${c.lien('contact', { ancre: 'etude', classe: 'bouton', texte: T('hero.action'), attrs: 'data-action-principale data-survol="magnetique"' })}
      ${c.lien('realisations', { classe: 'bouton bouton--contour masque-ecran-tres-bas', texte: T('hero.action2') })}
    </p>
    <p class="hero-info" data-anime="gsap"><span data-info-cle>${T('hero.info')}</span><span class="hero-lieu">${T('hero.lieu')}</span></p>
  </div>
  <div class="hero-visuel" data-effet="trait-de-construction">
    ${c.media({ nom: 'labo-ouverture', alt: S('hero.alt'), cadrage: '55% 60%', priorite: true, classe: 'hero-media', sizes: '(max-width: 760px) 100vw, 56vw', attrs: 'data-iris-centre' })}
    <svg class="hero-fourmis" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><rect x="0.5" y="0.5" width="99" height="99" vector-effect="non-scaling-stroke"/></svg>
    <div class="cote hero-cote" aria-hidden="true" data-effet="cote-ouverture"><span class="cote-trait"></span><span class="cote-texte">${T('hero.cote')}</span></div>
  </div>
</section>

<section class="moment" id="methode" data-moment data-scene data-masque-barre data-effet="du-trait-au-labo" aria-labelledby="moment-titre">
  <div class="moment-collant" data-collant data-entete-cache>
    <div class="moment-panneau">
      <p class="surtitre">${T('moment.surtitre')}</p>
      <h2 id="moment-titre" class="moment-titre">${T('moment.titre')}</h2>
      <p class="moment-consigne masque-ecran-bas">${T('moment.consigne')}</p>
      <div class="cartouche">
        <p class="cartouche-ligne"><span>Labo Perspectives</span><span>${T('moment.projet')}</span></p>
        <p class="cartouche-planche"><span>${T('moment.planche')}</span> <span class="cartouche-num" aria-live="polite"><span class="pl-n">PL 01</span> / 04</span></p>
        <span class="cartouche-barre" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
      </div>
      <ol class="moment-etapes">
        ${[1, 2, 3, 4].map((n) => html`<li class="moment-etape" data-n="${n}">
          <h3>${T(`moment.e${n}titre`)}</h3>
          <p>${T(`moment.e${n}texte`)}</p>
          ${n === 2 ? html`<ul class="moment-legende">${[1, 2, 3, 4].map((k) => html`<li><b>${k}</b>${T(`moment.l${k}`)}</li>`)}</ul>` : ''}
        </li>`)}
      </ol>
      ${c.lien('contact', { ancre: 'etude', params: 'projet=creation', classe: 'bouton moment-action', texte: T('moment.action') })}
    </div>
    <div class="moment-scene">
      <div class="moment-dessin" data-visuel>${brut(dessinLabo({ titre: S('moment.dessinAlt') }))}</div>
      <div class="moment-feuilles" aria-hidden="true">
        <div class="feuille feuille-plan">
          <p class="feuille-titre"><span>PL 03</span><span>Plan 2D</span></p>
          ${c.media({ nom: 'plan-2d', alt: '', classe: 'feuille-media', sizes: '(max-width: 760px) 70vw, 420px' })}
        </div>
        <div class="feuille feuille-devis">
          <p class="feuille-titre"><span>${T('moment.devis')}</span><span class="tampon">${T('moment.devisTampon')}</span></p>
          <ul>${S('moment.devisLignes').split('|').map((l) => html`<li><span>${l}</span><i></i></li>`)}</ul>
        </div>
      </div>
      ${c.media({ nom: 'labo-pose', alt: S('moment.photoAlt'), cadrage: '50% 55%', classe: 'moment-photo', sizes: '(max-width: 760px) 100vw, 64vw', legende: html`${T('moment.photoLegende')} · Laboratoire Denil` })}
    </div>
  </div>
</section>

<section class="refs" id="references">
  <div class="refs-tete conteneur">
    <h2 data-anime="lignes">${T('realisations.titre')}</h2>
    <p data-anime>${T('realisations.texte')}</p>
  </div>
  <div class="cote refs-cote conteneur" aria-hidden="true" data-effet="cotes-realisations"><span class="cote-trait"></span><span class="cote-texte">5 laboratoires</span></div>
  <ul class="refs-grille conteneur" data-anime="cascade">
    ${references.map((r, i) => html`<li class="ref ref--${i}">
      <a href="${c.url('realisations', r.ancre)}" data-libelle="${c.libelle('realisations')}" class="ref-lien">
        ${c.media({ nom: r.img, alt: '', classe: 'ref-media', sizes: i === 0 ? '(max-width: 760px) 100vw, 50vw' : '(max-width: 760px) 50vw, 25vw' })}
        <span class="ref-nom"><span class="ref-labo">Laboratoire</span> ${r.nom}</span>
      </a>
    </li>`)}
  </ul>
  <div class="refs-pied conteneur">
    <p class="refs-credit">${T('realisations.credit')}</p>
    ${c.lien('realisations', { classe: 'lien-fleche', texte: T('realisations.lien') })}
  </div>
</section>

<section class="fabricants" id="fabricants">
  <div class="conteneur fabricants-grille">
    <div class="fabricants-tete">
      <h2 data-anime="lignes">${T('fabricants.titre')}</h2>
      <p data-anime>${T('fabricants.texte')}</p>
      ${c.lien('partenaires', { classe: 'lien-fleche', texte: T('fabricants.lien') })}
    </div>
    <ul class="fabricants-liste">
      ${fab.map((f) => html`<li class="fabricant">
        <span class="fabricant-picto" aria-hidden="true"${f.effet ? brut(` data-effet="${f.effet}"`) : ''}>${brut(f.picto)}</span>
        <p class="fabricant-role">${f.role}</p>
        <h3>${f.nom}</h3>
        <p>${f.court}</p>
      </li>`)}
    </ul>
  </div>
</section>

<section class="missions fond-nuit" id="missions">
  <div class="conteneur missions-grille">
    <div>
      <h2 data-anime="lignes">${T('missions.titre')}</h2>
      <ol class="missions-liste" data-anime="cascade">
        ${[1, 2, 3, 4, 5].map((n) => html`<li>${c.t(`savoir.missions.m${n}`)}</li>`)}
      </ol>
      ${c.lien('savoir-faire', { classe: 'lien-fleche', texte: T('missions.lien') })}
    </div>
    <div class="maintenance-carte" data-effet="coches-maintenance">
      <h3>${T('missions.maintenanceTitre')}</h3>
      <p>${T('missions.maintenanceTexte')}</p>
      <ul class="coches">
        <li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12.5l5 5L20 6" pathLength="1"/></svg>${c.t('savoir.maintenance.c1')}</li>
        <li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12.5l5 5L20 6" pathLength="1"/></svg>${c.t('savoir.maintenance.c2')}</li>
      </ul>
      ${c.lien('contact', { ancre: 'etude', params: 'projet=maintenance', classe: 'bouton', texte: c.t('savoir.maintenance.action') })}
    </div>
  </div>
</section>

<section class="appel" id="contact">
  <div class="conteneur appel-grille">
    <div>
      <h2 class="appel-titre" data-anime="lignes">${T('appel.titre')}</h2>
      <span class="trait-crayon" data-effet="trait-appel" aria-hidden="true"></span>
      <p data-anime>${T('appel.texte')}</p>
      <p class="appel-actions" data-anime>
        ${c.lien('contact', { ancre: 'etude', classe: 'bouton', texte: T('appel.action') })}
        <a class="bouton bouton--contour" href="tel:${c.site.contact.telephoneLien}">${c.site.contact.telephone}</a>
      </p>
    </div>
    <dl class="appel-coord" data-anime="cascade">
      <div><dt>${c.t('contact.telephone')}</dt><dd><a href="tel:${c.site.contact.telephoneLien}">${c.site.contact.telephone}</a></dd></div>
      <div><dt>${c.t('contact.portable')}</dt><dd><a href="tel:${c.site.contact.portableLien}">${c.site.contact.portable}</a></dd></div>
      <div><dt>${c.t('contact.email')}</dt><dd><a href="mailto:${c.site.contact.email}">${c.site.contact.email}</a></dd></div>
      <div><dt>${c.t('contact.adresse')}</dt><dd>${c.site.contact.adresse}</dd></div>
    </dl>
  </div>
</section>
`;
};
