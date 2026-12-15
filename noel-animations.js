/* Les Branchy's - effets de Noël, uniquement sur l'accueil et pendant le thème Noël.
   Le fichier reste inactif quand style-classique-2026.css remplace style.css. */
(function () {
  'use strict';
  if (!document.querySelector('.branchys-left-column')) return;
  if (getComputedStyle(document.body).getPropertyValue('--branchys-noel-effects').trim() !== '1') return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const layer = document.createElement('div');
  layer.className = 'branchys-noel-overlay';
  layer.setAttribute('aria-hidden', 'true');
  const fragment = document.createDocumentFragment();

  // Répartition stable des particules pour éviter de modifier la page à chaque visite.
  let seed = 20261215;
  function random() {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  function between(min, max) { return min + random() * (max - min); }
  function add(className, variables, text) {
    const node = document.createElement('span');
    node.className = className;
    if (text) node.textContent = text;
    Object.entries(variables).forEach(([name, value]) => node.style.setProperty(name, value));
    fragment.appendChild(node);
  }

  const mobile = window.matchMedia('(max-width: 700px)').matches;
  for (let i = 0; i < (mobile ? 38 : 75); i++) {
    add('branchys-noel-flake', {
      '--x': between(0, 100).toFixed(2) + 'vw',
      '--size': between(4, 9).toFixed(1) + 'px',
      '--drift': between(-18, 18).toFixed(1) + 'vw',
      '--duration': between(7, 18).toFixed(1) + 's',
      '--delay': (-between(0, 20)).toFixed(1) + 's',
      '--alpha': between(.65, .98).toFixed(2)
    });
  }
  for (let i = 0; i < (mobile ? 14 : 34); i++) {
    add('branchys-noel-glitter', {
      '--x': between(3, 97).toFixed(2) + 'vw',
      '--y': between(6, 95).toFixed(2) + 'vh',
      '--size': between(16, 32).toFixed(1) + 'px',
      '--duration': between(1.2, 2.8).toFixed(1) + 's',
      '--delay': (-between(0, 5)).toFixed(1) + 's',
      '--tone': i % 3 === 0 ? '#ffe4a3' : i % 3 === 1 ? '#c1eaff' : '#f8e9ff'
    }, '✦');
  }
  for (let i = 0; i < (mobile ? 4 : 7); i++) {
    add('branchys-noel-meteor', {
      '--x': between(0, 65).toFixed(1) + 'vw',
      '--y': between(8, 75).toFixed(1) + 'vh',
      '--len': between(110, 220).toFixed(0) + 'px',
      '--duration': between(7, 14).toFixed(1) + 's',
      '--delay': (-between(0, 16)).toFixed(1) + 's'
    });
  }

  // Guirlandes lumineuses sur les bords, visibles même en bas de l'accueil.
  ['left', 'right'].forEach(side => {
    const garland = document.createElement('div');
    garland.className = 'branchys-noel-garland branchys-noel-garland--' + side;
    const colors = ['#ffe08c', '#9be8ff', '#ff92c0', '#b5ffa6'];
    const count = mobile ? 11 : 16;
    for (let i = 0; i < count; i++) {
      const bulb = document.createElement('span');
      bulb.className = 'branchys-noel-bulb';
      bulb.style.setProperty('--top', ((i + .5) * 100 / count).toFixed(2) + '%');
      bulb.style.setProperty('--tone', colors[(i + (side === 'right' ? 2 : 0)) % colors.length]);
      bulb.style.setProperty('--delay', (-i * .27).toFixed(2) + 's');
      garland.appendChild(bulb);
    }
    fragment.appendChild(garland);
  });

  layer.appendChild(fragment);
  document.body.appendChild(layer);
})();
