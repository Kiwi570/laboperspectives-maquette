/* Dessin isométrique du laboratoire, pour le moment de l'accueil (« Du trait au laboratoire »).
   Coordonnées en unités de plan (x le long du mur du fond, y le long du mur de gauche, z en hauteur), projetées une fois ici :
   le SVG ne porte que des points absolus, aucun attribut transform (GSAP n'anime que des groupes sans transform).
   Couches : pl-trace (PL 01, traits qui se dessinent), pl-murs (remplissage), pl-meuble-* (meubles qui se posent),
   pl-lumiere (lampes), pl-conduit (aspiration), pl-repere-* (repères numérotés). */
const C = 34.64, S = 20, Z = 40;
const P = (x, y, z = 0) => [+((x - y) * C).toFixed(1), +((x + y) * S - z * Z).toFixed(1)];
const pts = (...l) => l.map((p) => P(...p).join(',')).join(' ');
const ligne = (a, b, cls = '') => { const [x1, y1] = P(...a), [x2, y2] = P(...b); return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"${cls ? ` class="${cls}"` : ''} pathLength="1"/>`; };

const L = 12, W = 8, H = 4.6;

/* Boîte : trois faces visibles (dessus, face avant gauche y = y1, face avant droite x = x1). */
function boite(x0, x1, y0, y1, z0, z1, cls = 'pl-boite', tiroirs = 0) {
  const dessus = `<polygon class="${cls}-dessus" points="${pts([x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1])}"/>`;
  const gauche = `<polygon class="${cls}-face" points="${pts([x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1])}"/>`;
  const droite = `<polygon class="${cls}-cote" points="${pts([x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1])}"/>`;
  let lignes = '';
  for (let i = 1; i <= tiroirs; i++) {
    const z = z1 - (z1 - z0) * (i / (tiroirs + 1)) * 0.9;
    lignes += ligne([x0 + 0.15, y1, z], [x0 + (x1 - x0) * 0.42, y1, z], 'pl-tiroir');
  }
  return dessus + gauche + droite + lignes;
}

function siege(x, y) {
  const [cx, cy] = P(x, y, 1.15), [bx, by] = P(x, y, 0.05), [sx, sy] = P(x, y - 0.5, 1.9);
  return `<line class="pl-pied" x1="${cx}" y1="${cy}" x2="${bx}" y2="${by}"/>`
    + `<ellipse class="pl-base" cx="${bx}" cy="${by}" rx="20" ry="11"/>`
    + `<path class="pl-dossier" d="M${(sx - 16).toFixed(1)} ${(sy + 4).toFixed(1)} q16 -14 32 0 l0 20 q-16 -10 -32 0 z"/>`
    + `<ellipse class="pl-assise" cx="${cx}" cy="${cy}" rx="24" ry="13"/>`;
}

export function dessinLabo({ titre = '' } = {}) {
  const etablis = [1.8, 4.4, 7.0, 9.6];
  /* PL 01 : contour de la pièce, trame du sol, fenêtre, porte, cotes. */
  let trame = '';
  for (let i = 1; i < L; i++) trame += ligne([i, 0, 0], [i, W, 0], 'pl-trame');
  for (let j = 1; j < W; j++) trame += ligne([0, j, 0], [L, j, 0], 'pl-trame');
  const contour = [
    ligne([0, 0, 0], [L, 0, 0]), ligne([L, 0, 0], [L, W, 0]), ligne([L, W, 0], [0, W, 0]), ligne([0, W, 0], [0, 0, 0]),
    ligne([0, 0, 0], [0, 0, H]), ligne([L, 0, 0], [L, 0, H]), ligne([0, W, 0], [0, W, H]),
    ligne([0, 0, H], [L, 0, H]), ligne([0, 0, H], [0, W, H]),
    ligne([3, 0, 2.5], [9, 0, 2.5]), ligne([9, 0, 2.5], [9, 0, 4]), ligne([9, 0, 4], [3, 0, 4]), ligne([3, 0, 4], [3, 0, 2.5]),
    ligne([0, 5.6, 0], [0, 5.6, 3.1]), ligne([0, 5.6, 3.1], [0, 7.2, 3.1]), ligne([0, 7.2, 3.1], [0, 7.2, 0]),
  ].join('');
  const cotes = [
    ligne([0, W + 1.3, 0], [L, W + 1.3, 0], 'pl-cote'), ligne([0, W + 0.9, 0], [0, W + 1.7, 0], 'pl-cote'), ligne([L, W + 0.9, 0], [L, W + 1.7, 0], 'pl-cote'),
    ligne([L + 1.3, 0, 0], [L + 1.3, W, 0], 'pl-cote'), ligne([L + 0.9, 0, 0], [L + 1.7, 0, 0], 'pl-cote'), ligne([L + 0.9, W, 0], [L + 1.7, W, 0], 'pl-cote'),
  ].join('');

  const murs = `<polygon class="pl-mur-fond" points="${pts([0, 0, 0], [L, 0, 0], [L, 0, H], [0, 0, H])}"/>`
    + `<polygon class="pl-mur-gauche" points="${pts([0, 0, 0], [0, W, 0], [0, W, H], [0, 0, H])}"/>`
    + `<polygon class="pl-sol" points="${pts([0, 0, 0], [L, 0, 0], [L, W, 0], [0, W, 0])}"/>`
    + `<polygon class="pl-vitre" points="${pts([3, 0, 2.5], [9, 0, 2.5], [9, 0, 4], [3, 0, 4])}"/>`;

  /* PL 02 : meubles, dans l'ordre de profondeur. */
  const aspiration = `<g class="pl-meuble" data-pl="aspiration">${boite(0.2, 1.4, 0.2, 1.4, 0, 2.2, 'pl-unite')}</g>`;
  const comptoir = `<g class="pl-meuble" data-pl="comptoir">${boite(0, 1.3, 2.0, 5.2, 0, 1.8, 'pl-boite', 2)}</g>`;
  const bancs = etablis.map((x) => `<g class="pl-meuble" data-pl="etabli">${boite(x, x + 2.2, 0, 1.5, 0, 1.8, 'pl-boite', 3)}`
    + `<polygon class="pl-plateau" points="${pts([x, 0, 1.8], [x + 2.2, 0, 1.8], [x + 2.2, 1.5, 1.8], [x, 1.5, 1.8])}"/></g>`).join('');
  const conduitPts = [[0.8, 0.3, 2.2], [0.8, 0.3, 4.15], [11.6, 0.3, 4.15]].map((p) => P(...p).join(',')).join(' ');
  const descentes = etablis.map((x) => ligne([x + 1.9, 0.3, 4.15], [x + 1.9, 0.3, 1.8], 'pl-descente')).join('');
  const conduit = `<g class="pl-conduit"><polyline class="pl-tuyau" points="${conduitPts}" pathLength="1"/>${descentes}`
    + `<polyline class="pl-flux" points="${conduitPts}"/></g>`;
  const lampes = etablis.map((x) => {
    const a = P(x + 0.25, 0.75, 3.3), b = P(x + 1.95, 0.75, 3.3), c = P(x + 1.95, 1.5, 1.82), d = P(x + 0.25, 1.5, 1.82);
    return `<polygon class="pl-halo" points="${[a, b, c, d].map((p) => p.join(',')).join(' ')}"/>`
      + `<line class="pl-lampe" x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}"/>`
      + ligne([x + 1.1, 0, 3.3], [x + 1.1, 0.75, 3.3], 'pl-bras');
  }).join('');
  const sieges = etablis.map((x) => `<g class="pl-meuble pl-siege" data-pl="siege">${siege(x + 1.1, 2.55)}</g>`).join('');

  const repere = (n, p) => { const [x, y] = P(...p); return `<g class="pl-repere" data-repere><circle cx="${x}" cy="${y}" r="17"/><text x="${x}" y="${y}">${n}</text></g>`; };
  const reperes = repere(1, [5.5, 0.75, 1.8]) + repere(2, [6.2, 0.3, 4.15]) + repere(3, [9.1, 0.75, 3.3]) + repere(4, [3.6, 2.55, 1.15]);

  return `<svg class="pl-dessin" viewBox="-360 -240 860 700" role="img" aria-label="${titre}" preserveAspectRatio="xMidYMid meet">
<g class="pl-murs">${murs}</g>
<g class="pl-trace">${trame}${contour}</g>
<g class="pl-cotes">${cotes}</g>
${aspiration}${conduit}${comptoir}${bancs}<g class="pl-lumiere">${lampes}</g>${sieges}
<g class="pl-reperes">${reperes}</g>
</svg>`;
}
