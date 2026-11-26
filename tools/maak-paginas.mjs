// Maakt de dienstpagina's van Beyond Dreams en houdt het menu op alle pagina's gelijk.
// Gebruik: node tools/maak-paginas.mjs
// Pas teksten, prijzen en foto's aan in DIENSTEN hieronder en draai het script opnieuw.
// Het pictogram-sprite en de studio worden uit index.html gehaald, zodat alles gelijk blijft.

import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const root = join(import.meta.dirname, '..');
const read = (f) => readFileSync(join(root, f), 'utf8');
const write = (f, s) => writeFileSync(join(root, f), s);

// ---------- de diensten (particulier) ----------
const DIENSTEN = [
  {
    slug: 'kleding-en-textiel', groep: 'borduurwerk', naam: 'Kleding & textiel', icoon: 'i-shirt',
    prijs: 'Vanaf € 15', prijsKort: 'vanaf € 15',
    titel: 'Jouw naam op kleding',
    lead: 'Borduurwerk op hoodies, t-shirts en handdoeken. Namen, initialen of eenvoudige ontwerpen, netjes geborduurd in Zoetermeer.',
    kort: 'Borduurwerk op hoodies, t-shirts en handdoeken. Namen, initialen of eenvoudige ontwerpen.',
    fotos: [
      ['borduren-machine-handen.jpg', 1440, 2560, 'Handen die een stuk stof in de borduurmachine leggen'],
      ['borduren-logo-close-up.jpg', 1707, 2560, 'Close-up van de borduurmachine aan het werk'],
      ['afwerking-detail.jpg', 1707, 2560, 'Detail van de afwerking van een borduurwerk'],
    ],
    studio: 'hoodie',
    opties: {
      kop: 'Wat ik borduur',
      intro: 'Je kiest het item, de tekst en de kleur garen. Ik denk mee over de letter, de grootte en de mooiste plek.',
      lijst: [
        ['i-shirt', 'Hoodies en sweaters', 'Een naam op de borst, initialen op de mouw of een tekst op de rug.'],
        ['i-shirt', "T-shirts", 'Subtiel op de borst of groter op de rug, in de kleur garen die jij kiest.'],
        ['i-towel', 'Handdoeken en badjassen', 'Een naam of initialen op de rand, als cadeau of voor jezelf.'],
        ['i-hanger', 'Je eigen kleding', 'Je levert je eigen kledingstuk aan en ik borduur erop. Iets anders afspreken kan in overleg.'],
      ],
    },
    weten: [['Prijs', 'Vanaf € 15'], ['Je kiest', 'Item, tekst, letter en garen'], ['Plaatsing', 'Borst, mouw, rug of kraag'], ['Aanleveren', 'Je eigen kleding, tenzij anders afgesproken']],
    vragen: [
      ['Moet ik mijn eigen kleding aanleveren?', 'Ja, je levert altijd je eigen kleding aan, tenzij we iets anders afspreken. Lever je item schoon aan, dan kijken we samen naar de beste plek en grootte.'],
      ['Hoeveel tekst past erop?', 'Een naam, initialen of een korte tekst. Bij langere teksten denk ik mee over de grootte en de plaatsing, zodat het goed leesbaar blijft.'],
      ['Hoe was ik geborduurde kleding?', 'Was het binnenstebuiten op een lage temperatuur en strijk niet direct over het borduurwerk. Zo blijft het garen mooi.'],
      ['Hoe lang duurt het?', 'Dat hangt af van het item en de drukte. Bij je offerte hoor je wanneer het klaar is.'],
    ],
    woord: ['Namen', 'Op kleding en textiel'],
  },
  {
    slug: 'babykleding', groep: 'borduurwerk', naam: 'Babykleding', icoon: 'i-romper',
    prijs: 'Vanaf € 20', prijsKort: 'vanaf € 20',
    titel: 'Klein, zacht en persoonlijk',
    lead: 'Gepersonaliseerd borduurwerk voor babykleding. Subtiel, persoonlijk en op maat gemaakt, als kraamcadeau of voor je eigen kleintje.',
    kort: 'Gepersonaliseerd borduurwerk voor babykleding. Subtiel, persoonlijk en op maat gemaakt.',
    fotos: [
      ['meetlint.jpg', 1707, 2560, 'Een meetlint op zacht wit textiel'],
      ['borduurmachine.jpg', 1707, 2560, 'De borduurmachine in het atelier'],
      ['kist-nathaniel.jpg', 1600, 1200, 'Een houten kist met de naam Nathaniel en 2 jaar'],
    ],
    studio: 'romper',
    opties: {
      kop: 'Wat ik borduur',
      intro: 'Een naam, een geboortedatum of initialen, in zachte kleuren of juist opvallend.',
      lijst: [
        ['i-romper', 'Rompertjes', 'Met de naam of initialen op de borst.'],
        ['i-towel', 'Dekentjes en doekjes', 'Een naam in de hoek van een dekentje, hydrofiele doek of knuffeldoek.'],
        ['i-gift', 'Kraamcadeaus', 'Een persoonlijk cadeau voor een nieuwe baby, klaar om te geven.'],
        ['i-hanger', 'Je eigen babykleding', 'Je levert je eigen babykleding aan en ik borduur de naam erop. Iets anders afspreken kan in overleg.'],
      ],
    },
    weten: [['Prijs', 'Vanaf € 20'], ['Je kiest', 'Item, naam, letter en garen'], ['Populair', 'Naam met geboortedatum'], ['Aanleveren', 'Je eigen babykleding, tenzij anders afgesproken']],
    vragen: [
      ['Kan ik ook de geboortedatum laten borduren?', 'Ja. Een naam met datum is een mooi en populair kraamcadeau. Laat weten wat je wilt, dan maak ik een voorstel.'],
      ['Moet ik zelf babykleding aanleveren?', 'Ja, je levert altijd je eigen babykleding aan, tenzij we iets anders afspreken. Lever het schoon aan, dan kijk ik naar de stof en de beste plek.'],
      ['Is het geschikt als kraamcadeau?', 'Zeker. Vertel bij je aanvraag dat het een cadeau is, dan stemmen we de kleuren en de afwerking daarop af.'],
      ['Hoe was ik het?', 'Was het binnenstebuiten op een lage temperatuur en strijk niet direct over het borduurwerk.'],
    ],
    woord: ['Baby', 'Vanaf € 20'],
  },
  {
    slug: 'op-aanvraag', groep: 'borduurwerk', naam: 'Op aanvraag', icoon: 'i-needle',
    prijs: 'Op aanvraag', prijsKort: 'prijs op aanvraag',
    titel: 'Jouw idee, op maat',
    lead: 'Ook andere textielsoorten zijn mogelijk. Lever je eigen item aan voor borduurwerk op maat, dan kijken we samen wat er kan.',
    kort: 'Ook andere textielsoorten zijn mogelijk. Lever je eigen item aan voor borduurwerk op maat.',
    fotos: [
      ['borduurmachine.jpg', 1707, 2560, 'De borduurmachine in het atelier'],
      ['penselen-hand.jpg', 1920, 2400, 'Een hand in een handschoen met penselen'],
      ['afwerking-detail.jpg', 1707, 2560, 'Detail van de afwerking van een borduurwerk'],
    ],
    studio: null,
    opties: {
      kop: 'Wat er kan',
      intro: 'Bijna alles van stof kan geborduurd worden. Twijfel je? Stuur een foto, dan denk ik mee.',
      lijst: [
        ['i-needle', 'Eigen ontwerp', 'Een tekening, logo of speciaal lettertype, vertaald naar borduurwerk.'],
        ['i-bag', 'Tassen en accessoires', 'Een naam of initialen op een tas, etui of pet.'],
        ['i-hanger', 'Eigen textiel aanleveren', 'Kussens, theedoeken, schorten: lever het aan en ik borduur erop.'],
        ['i-gift', 'Speciale momenten', 'Iets voor een jubileum, afscheid of herinnering? Vertel me het verhaal.'],
      ],
    },
    weten: [['Prijs', 'Op aanvraag'], ['Hoe', 'Stuur je idee met een foto'], ['Offerte', 'Je hoort vooraf de prijs'], ['Aanleveren', 'Je eigen item, tenzij anders afgesproken']],
    vragen: [
      ['Wat kost borduurwerk op aanvraag?', 'Dat hangt af van het item, de grootte en het ontwerp. Je krijgt altijd eerst een offerte, pas daarna ga ik aan de slag.'],
      ['Kan ik een eigen ontwerp laten borduren?', 'Ja. Stuur je ontwerp of tekening mee, dan kijk ik hoe het er als borduurwerk het mooist uitziet.'],
      ['Welke stoffen kunnen er?', 'De meeste stoffen kunnen. Stuur een foto van je item mee, dan laat ik weten wat er mogelijk is.'],
    ],
    woord: ['Op maat', 'Jouw idee'],
  },
  {
    slug: 'welkomstborden', groep: 'events', naam: 'Welkomstborden', icoon: 'i-easel',
    prijs: 'Vanaf € 55', prijsKort: 'vanaf € 55',
    titel: 'Welkom, in jouw stijl',
    lead: 'Gepersonaliseerde welkomstborden voor bruiloften, verjaardagen en andere gelegenheden. Volledig afgestemd op jouw stijl.',
    kort: 'Gepersonaliseerde welkomstborden voor bruiloften, verjaardagen en andere gelegenheden. Volledig afgestemd op jouw stijl.',
    fotos: [
      ['welkomstbord-bruiloft.jpg', 1500, 2000, 'Een groen welkomstbord voor een bruiloft op een ezel'],
      ['welkomstbord-raam.jpg', 1242, 2208, 'Een welkomstbord met bloemen bij een raam'],
      ['penselen-hand-2.jpg', 1920, 2400, 'Een hand in een handschoen met penselen'],
    ],
    studio: 'board',
    opties: {
      kop: 'Voor elk feest',
      intro: 'Elk bord ontwerp ik samen met jou: de tekst, de kleuren en de sfeer van je feest.',
      lijst: [
        ['i-easel', 'Bruiloften', 'Een welkomstbord met jullie namen en de datum, als eerste groet aan je gasten.'],
        ['i-easel', 'Verjaardagen', 'Voor een kinderfeest, een mijlpaal of een verrassingsfeest.'],
        ['i-gift', 'Babyshowers en geboortes', 'Een zacht en vrolijk bord voor de komst van een kleintje.'],
        ['i-needle', 'Andere momenten', 'Een jubileum, een opening of een afscheid: vertel me je idee.'],
      ],
    },
    weten: [['Prijs', 'Vanaf € 55'], ['Je kiest', 'Tekst, kleuren en stijl'], ['Ontwerp', 'Samen afgestemd'], ['Voor', 'Bruiloft, verjaardag en meer'], ['Levering', 'Persoonlijk bezorgd en opgezet op locatie']],
    vragen: [
      ['Hoe ver van tevoren moet ik bestellen?', 'Hoe eerder hoe beter, zeker voor een bruiloft. Neem contact op met je datum, dan laat ik weten wat er mogelijk is.'],
      ['Kan ik zelf de tekst en kleuren kiezen?', 'Ja, het bord wordt volledig afgestemd op jouw stijl. Stuur gerust voorbeelden of je uitnodiging mee.'],
      ['Wat staat er op een welkomstbord?', 'Meestal een welkomsttekst met namen en datum. Ook een illustratie of het thema van je feest kan terugkomen.'],
    ],
    woord: ['Ja!', 'Bruiloften'],
  },
  {
    slug: 'event-items', groep: 'events', naam: 'Event items', icoon: 'i-gift',
    prijs: 'Op aanvraag', prijsKort: 'prijs op aanvraag',
    titel: 'Herinneringen voor je gasten',
    lead: 'Gepersonaliseerde items voor gasten of als blijvende herinnering, voor events, life events en andere bijzondere momenten.',
    kort: 'Gepersonaliseerde items voor gasten of als blijvende herinnering, voor events, life events en andere bijzondere momenten.',
    fotos: [
      ['kist-nathaniel.jpg', 1600, 1200, 'Een houten kist met de naam Nathaniel en 2 jaar'],
      ['welkomstbord-raam.jpg', 1242, 2208, 'Een welkomstbord met bloemen bij een raam'],
      ['welkomstbord-bruiloft.jpg', 1500, 2000, 'Een groen welkomstbord voor een bruiloft op een ezel'],
    ],
    studio: null,
    opties: {
      kop: 'Wat ik maak',
      intro: 'Van een cadeau met naam tot items voor al je gasten, in de stijl van je event.',
      lijst: [
        ['i-gift', 'Cadeaus met naam', 'Een persoonlijk cadeau, zoals een kist of doos met naam en leeftijd.'],
        ['i-team', 'Items voor gasten', 'Bedankjes en aandenkens die je gasten mee naar huis nemen.'],
        ['i-easel', 'Bij je welkomstbord', 'Items in dezelfde stijl als je welkomstbord, zodat alles klopt.'],
        ['i-needle', 'Life events', 'Een geboorte, een eerste verjaardag of een afscheid: iets om te bewaren.'],
      ],
    },
    weten: [['Prijs', 'Op aanvraag'], ['Je kiest', 'Item, tekst en stijl'], ['Aantallen', 'Eén stuk of voor alle gasten'], ['Stijl', 'Afgestemd op je event'], ['Levering', 'Persoonlijk bezorgd en opgezet op locatie']],
    vragen: [
      ['Kan ik items voor al mijn gasten bestellen?', 'Ja, dat kan. Laat weten hoeveel gasten je verwacht, dan maak ik een voorstel.'],
      ['Kunnen de items passen bij mijn welkomstbord?', 'Zeker. Ik stem de kleuren en de letter af, zodat alles één geheel wordt.'],
      ['Wat kost het?', 'Dat hangt af van het item en het aantal. Je krijgt altijd eerst een offerte.'],
    ],
    woord: ['Gasten', 'Voor je event'],
  },
];

const GROEPEN = [
  ['borduurwerk', 'Borduurwerk'],
  ['events', 'Events &amp; Cadeaus'],
];

// ---------- hulpjes ----------
const esc = (s) => String(s).replace(/&(?!amp;)/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const icon = (id) => `<svg viewBox="0 0 24 24" aria-hidden="true"><use href="#${id}"/></svg>`;
const between = (s, start, end) => {
  const a = s.indexOf(start);
  const b = s.indexOf(end, a);
  if (a < 0 || b < 0) throw new Error(`niet gevonden: ${start}`);
  return [a, b + end.length];
};

// ---------- het menu, voor elke pagina gelijk ----------
function navLinks(huidig, opHome) {
  const pre = opHome ? '' : 'index.html';
  const groepen = GROEPEN.map(([id, label]) => {
    const items = DIENSTEN.filter((d) => d.groep === id).map((d) =>
      `          <a href="${d.slug}.html"${d.slug === huidig ? ' aria-current="page"' : ''}><span class="nav__drop-icon">${icon(d.icoon)}</span>${esc(d.naam)}</a>`).join('\n');
    const actief = DIENSTEN.some((d) => d.groep === id && d.slug === huidig) ? ' data-current' : '';
    return `      <div class="nav__group">
        <button class="link nav__toggle" type="button" aria-expanded="false" aria-controls="drop-${id}"${actief}>${label}</button>
        <div class="nav__drop" id="drop-${id}">
${items}
        </div>
      </div>`;
  }).join('\n');
  return `<div class="nav__links" id="nav-links">
${groepen}
      <a class="link" href="${pre}#werk">Werk</a>
      <a class="link" href="${pre}#over">Over mij</a>
      <a class="link" href="${pre}#reviews">Reviews</a>
    </div>`;
}

function footerPaginas(opHome) {
  const pre = opHome ? '' : 'index.html';
  return `<ul>
        <li>Pagina's</li>
        <li><a class="link" href="${opHome ? '#top' : 'index.html'}">Home</a></li>
${DIENSTEN.map((d) => `        <li><a class="link" href="${d.slug}.html">${esc(d.naam)}</a></li>`).join('\n')}
        <li><a class="link" href="${pre}#reviews">Reviews</a></li>
        <li><a class="link" href="${pre}#contact">Contact</a></li>
      </ul>`;
}

// ---------- index.html bijwerken ----------
let home = read('index.html');

// extra pictogrammen in het sprite
const extraIcons = {
  'i-towel': '<symbol id="i-towel" viewBox="0 0 24 24"><rect x="4" y="3" width="16" height="18" rx="1.5"/><path d="M4 7h16M4 16h16"/></symbol>',
  'i-bag': '<symbol id="i-bag" viewBox="0 0 24 24"><path d="M5 8h14l-1 13H6Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></symbol>',
  'i-truck': '<symbol id="i-truck" viewBox="0 0 24 24"><path d="M2.5 6h11v10h-11ZM13.5 9.5h4l3 3.5v3h-7"/><circle cx="6.5" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/></symbol>',
  'i-pen': '<symbol id="i-pen" viewBox="0 0 24 24"><path d="M12 3 6 12l6 9 6-9Z"/><circle cx="12" cy="12" r="1.6"/><path d="M12 3v7.4"/></symbol>',
  'i-sheet': '<symbol id="i-sheet" viewBox="0 0 24 24"><path d="M6 3h8l4 4v14H6Z"/><path d="M14 3v4h4M9 12h6M9 15.5h6M9 19h3.5"/></symbol>',
  'i-book': '<symbol id="i-book" viewBox="0 0 24 24"><path d="M3 5.5q4.5-1.5 9 1 4.5-2.5 9-1V19q-4.5-1.5-9 1-4.5-2.5-9-1Z"/><path d="M12 6.5V20"/></symbol>',
  'i-card': '<symbol id="i-card" viewBox="0 0 24 24"><rect x="2.5" y="6" width="19" height="12" rx="1.5"/><path d="M6 10.5h6M6 13.5h4"/><circle cx="17" cy="12" r="1.8"/></symbol>',
  'i-list': '<symbol id="i-list" viewBox="0 0 24 24"><rect x="4.5" y="3" width="15" height="18" rx="1.5"/><path d="M8 8h5M8 12h5M8 16h5M15.5 8h1M15.5 12h1M15.5 16h1"/></symbol>',
  'i-grid': '<symbol id="i-grid" viewBox="0 0 24 24"><rect x="3.5" y="3.5" width="7" height="7" rx="1"/><rect x="13.5" y="3.5" width="7" height="7" rx="1"/><rect x="3.5" y="13.5" width="7" height="7" rx="1"/><rect x="13.5" y="13.5" width="7" height="7" rx="1"/></symbol>',
  'i-palette': '<symbol id="i-palette" viewBox="0 0 24 24"><path d="M12 3a9 9 0 0 0 0 18c1.4 0 1.8-1 1.2-2.1-.7-1.2.1-2.4 1.5-2.4H17a4 4 0 0 0 4-4C21 7 17 3 12 3Z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10.5" cy="7" r="1"/><circle cx="15" cy="7.5" r="1"/></symbol>',
  'i-mug': '<symbol id="i-mug" viewBox="0 0 24 24"><path d="M4 7h12v10a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3Z"/><path d="M16 10h1.5a2.5 2.5 0 0 1 0 5H16M8 3.5v1.5M12 3.5v1.5"/></symbol>',
  'i-print': '<symbol id="i-print" viewBox="0 0 24 24"><path d="M7 8V3h10v5"/><rect x="3" y="8" width="18" height="8" rx="1.5"/><path d="M7 13h10v8H7Z"/><path d="M17.5 11h.5"/></symbol>',
};
for (const [id, sym] of Object.entries(extraIcons)) {
  if (!home.includes(`id="${id}"`)) home = home.replace('  </svg>\n\n  <a class="skip"', `    ${sym}\n  </svg>\n\n  <a class="skip"`);
}

{ const [a, b] = between(home, '<div class="nav__links" id="nav-links">', '\n    </div>'); home = home.slice(0, a) + navLinks(null, true) + home.slice(b); }
{ const [a, b] = between(home, "<ul>\n        <li>Pagina's</li>", '</ul>'); home = home.slice(0, a) + footerPaginas(true) + home.slice(b); }

// het aanbod op de homepagina linkt door naar de dienstpagina's
for (const d of DIENSTEN) {
  const naam = esc(d.naam);
  const oud = `<p class="menu__row"><span>${naam}</span>`;
  if (home.includes(oud)) {
    home = home.replace(oud, `<p class="menu__row"><a class="menu__link" href="${d.slug}.html">${naam}<span class="arrow" aria-hidden="true">→</span></a>`);
  }
}
write('index.html', home);

// ---------- gedeelde stukken uit index.html ----------
const sprite = home.slice(...between(home, '<svg width="0" height="0"', '</svg>'));
const studioControls = home.slice(...between(home, '<form class="studio__controls"', '</form>'));
const studioCta = home.slice(...between(home, '<a class="button studio__cta"', '</a>'));
const studioStage = home.slice(...between(home, '<div class="studio__stage"', '</p>\n      </div>'));
const head = (titel, beschrijving) => home.slice(0, home.indexOf('<body>'))
  .replace(/<title>[^<]*<\/title>/, `<title>${titel}</title>`)
  .replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${beschrijving}">`)
  .replace(/<script>[\s\S]*?<\/script>/, `<script>
    // Dienstpagina's zijn voor particulieren; de zakelijke versie volgt later.
    document.documentElement.classList.add('js');
  </script>`);
const footer = home.slice(...between(home, '<footer class="footer">', '</footer>'))
  .replace(/<ul>\n        <li>Pagina's<\/li>[\s\S]*?<\/ul>/, footerPaginas(false))
  .replace('<button class="link" type="button" data-set-mode="particulier">Particulier</button>', '<a class="link" href="index.html">Particulier</a>')
  .replace('<button class="link" type="button" data-set-mode="zakelijk">Zakelijk</button>', '<a class="link" href="index.html?voor=zakelijk">Zakelijk</a>');

// ---------- een dienstpagina ----------
function pagina(d) {
  const anderen = DIENSTEN.filter((x) => x !== d);
  const studioItems = [['hoodie', 'Hoodie'], ['romper', 'Rompertje'], ['towel', 'Handdoek'], ['board', 'Welkomstbord']];
  const fotoTegels = d.fotos.map(([f, w, h, alt], i) =>
    `        <figure class="tile tile--photo" data-reveal style="--i:${i}"><button type="button" aria-label="Bekijk groot: ${esc(alt.toLowerCase())}"><img src="fotos/werk/${f}" width="${w}" height="${h}" alt="${esc(alt)}" loading="lazy"></button><figcaption>${esc(d.naam)}</figcaption></figure>`);
  fotoTegels.splice(1, 0, `        <div class="tile tile--a" data-reveal style="--i:1"><span class="tile__word">${esc(d.woord[0])}</span><span class="tile__cap">${esc(d.woord[1])}</span></div>`);

  return `<!doctype html>
${head(`${esc(d.naam)} · Beyond Dreams`, esc(d.lead))
  .replace('<!doctype html>\n', '')
  .replace('data-mode="particulier"', 'data-mode="particulier" data-page="dienst"')}<body>
  <!-- Deze pagina is gemaakt met tools/maak-paginas.mjs. Pas de tekst daar aan en draai het script opnieuw. -->
  ${sprite}

  <a class="skip" href="#inhoud">Naar de inhoud</a>

  <div class="modebar">
    <div class="modebar__tabs" role="group" aria-label="Kies voor wie">
      <a class="modebar__tab" href="index.html" aria-current="true">Particulier</a>
      <a class="modebar__tab" href="index.html?voor=zakelijk">Zakelijk</a>
    </div>
  </div>

  <nav class="nav" aria-label="Hoofdmenu">
    <a class="nav__logo" href="index.html" aria-label="Beyond Dreams, naar de homepagina">
      <img src="fotos/logo/Logo_Nieuw-zwart-zonder-achtergrond.png" width="1920" height="1920" alt="Beyond Dreams, personalize every moment">
    </a>
    <button class="nav__menu" type="button" aria-expanded="false" aria-controls="nav-links">Menu</button>
    ${navLinks(d.slug, false)}
    <div class="nav__end">
      <a class="link" href="#contact">Contact</a>
      <a class="button" href="#contact"><span class="moon-dot" aria-hidden="true"></span>Offerte</a>
    </div>
  </nav>

  <header class="hero" id="top">
    <div class="hero__card">
      <span class="hero__moon" aria-hidden="true"></span>
      <div class="hero__text">
        <h1 data-rise style="--i:0">${esc(d.titel)}</h1>
        <p class="hero__lead" data-rise style="--i:1">${esc(d.lead)}</p>
        <div class="hero__actions" data-rise style="--i:2">
          <a class="button" href="#contact"><span class="moon-dot" aria-hidden="true"></span>Offerte aanvragen</a>
          <a class="link" href="#voorbeelden">Bekijk voorbeelden</a>
        </div>
      </div>
      <p class="hero__facts" data-rise style="--i:3">
        <strong>${esc(d.prijs)}</strong>
        <span>${esc(d.naam)} · Zoetermeer</span>
      </p>
    </div>
    <figure class="hero__photos" aria-label="${esc(d.naam)} uit het atelier">
${d.fotos.map(([f, w, h, alt], i) => `      <img${i === 0 ? ' class="is-current"' : ''} src="fotos/werk/${f}" width="${w}" height="${h}" alt="${esc(alt)}"${i === 0 ? ' fetchpriority="high"' : ' loading="lazy"'}>`).join('\n')}
    </figure>
  </header>

  <main id="inhoud">

    <section class="offer wrap" aria-labelledby="opties-title">
      <div class="offer__intro">
        <h2 class="head" id="opties-title" data-reveal>${esc(d.opties.kop)}</h2>
        <p data-reveal style="--i:1">${esc(d.opties.intro)}</p>
      </div>
      <ul class="menu" style="margin-top:64px">
${d.opties.lijst.map(([ic, naam, tekst], i) => `        <li data-reveal style="--i:${i % 2}"><span class="menu__icon">${icon(ic)}</span><div><p class="menu__row"><span>${esc(naam)}</span></p><p>${esc(tekst)}</p></div></li>`).join('\n')}
      </ul>
    </section>
${d.studio ? `
    <section class="studio wrap" id="studio" aria-labelledby="studio-title">
      <div class="studio__list">
        <h2 id="studio-title" data-reveal>Probeer het uit</h2>
        <div class="studio__items" data-show="particulier" data-reveal style="--i:1">
${studioItems.map(([id, label]) => `          <button type="button" data-item="${id}" aria-pressed="${id === d.studio}">${label}</button>`).join('\n')}
        </div>

        ${studioControls}
        ${studioCta}
      </div>

      ${studioStage}
    </section>
` : ''}
    <section class="info wrap" aria-labelledby="weten-title">
      <h2 class="head" id="weten-title" data-reveal>Goed om te weten</h2>
      <dl data-reveal style="--i:1">
${d.weten.map(([k, v]) => `        <div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('\n')}
      </dl>
    </section>

    <section class="examples" id="voorbeelden" aria-labelledby="voorbeelden-title">
      <div class="work__head wrap">
        <h2 class="head" id="voorbeelden-title" data-reveal>Voorbeelden</h2>
        <p data-reveal style="--i:1">Een greep uit eerder werk. Klik op een foto om hem groot te bekijken.</p>
      </div>
      <div class="tiles">
${fotoTegels.join('\n')}
      </div>
      <dialog class="lightbox" id="lightbox" aria-label="Foto groot bekijken">
        <button class="button button--light lightbox__close" type="button" data-close>Sluiten</button>
        <img src="" alt="">
        <p></p>
      </dialog>
    </section>

    <section class="faq wrap" aria-labelledby="vragen-title">
      <h2 class="head" id="vragen-title" data-reveal>Veelgestelde vragen</h2>
      <div class="faq__list">
${d.vragen.map(([v, a], i) => `        <details data-reveal style="--i:${i}"${i === 0 ? ' open' : ''}><summary>${esc(v)}</summary><p>${esc(a)}</p></details>`).join('\n')}
      </div>
    </section>

    <section class="others wrap" aria-labelledby="meer-title">
      <h2 class="head" id="meer-title" data-reveal>Meer diensten</h2>
      <ul>
${anderen.map((x, i) => `        <li data-reveal style="--i:${i % 2}"><a href="${x.slug}.html"><span class="others__icon">${icon(x.icoon)}</span><span class="others__name">${esc(x.naam)}</span><span class="others__price">${esc(x.prijsKort)}</span></a></li>`).join('\n')}
      </ul>
    </section>

    <section class="contact" id="contact" aria-labelledby="contact-title">
      <div class="coupon" data-reveal>
        <div class="coupon__left">
          <h2 id="contact-title">Vertel me je idee</h2>
          <p>Je aanvraag voor ${esc(d.naam.toLowerCase())}: vertel wat je zoekt en voor welke gelegenheid. Je hoort snel van me. Liever direct mailen? <a class="link" href="mailto:info@beyond-dreams.nl">info@beyond-dreams.nl</a></p>
        </div>
        <form id="contact-form" action="mailto:info@beyond-dreams.nl" method="post" enctype="text/plain" data-service="${esc(d.naam)}">
          <label class="sr-only" for="c-name">Naam</label>
          <input class="field" id="c-name" name="naam" type="text" placeholder="Naam" autocomplete="name" required>
          <label class="sr-only" for="c-mail">E-mail</label>
          <input class="field" id="c-mail" name="email" type="email" placeholder="E-mail" autocomplete="email" required>
          <label class="sr-only" for="c-phone">Telefoonnummer</label>
          <input class="field" id="c-phone" name="telefoon" type="tel" placeholder="Telefoonnummer" autocomplete="tel">
          <label class="sr-only" for="c-idea">Je idee</label>
          <textarea class="field" id="c-idea" name="idee" placeholder="Vertel kort wat je idee is en voor welke gelegenheid het bedoeld is"></textarea>
          <button class="coupon__submit" type="submit">Verstuur aanvraag</button>
          <p class="coupon__note" id="c-note" aria-live="polite"></p>
        </form>
      </div>
    </section>
  </main>

  ${footer}

  <script src="js/main.js"></script>
</body>
</html>
`;
}

for (const d of DIENSTEN) write(`${d.slug}.html`, pagina(d));
console.log(`Klaar: ${DIENSTEN.map((d) => d.slug + '.html').join(', ')}`);
