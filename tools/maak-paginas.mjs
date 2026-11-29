// Maakt de dienstpagina's van Beyond Dreams en houdt het menu op alle pagina's gelijk.
// Gebruik: node tools/maak-paginas.mjs
// Pas teksten, prijzen en foto's aan in DIENSTEN hieronder en draai het script opnieuw.
// Foto's: 'fotos' wisselen bovenaan de pagina, 'voorbeelden' zijn de tegels onder Voorbeelden.
// Het pad begint in de map fotos/, bijvoorbeeld 'particulier/baby/mutsje-naam.jpg'.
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
      ['atelier/logo-persen.jpg', 1600, 1066, 'Het logo van Beyond Dreams wordt op een wit shirt geperst'],
      ['particulier/kleding/hoodie-naam.jpg', 1200, 1600, 'Een kind in een blauw joggingpak met de naam Nathaniël'],
      ['atelier/borduren-letter.jpg', 1066, 1600, 'De borduurmachine borduurt een letter op wit textiel'],
    ],
    voorbeelden: [
      ['particulier/kleding/hoodie-naam.jpg', 1200, 1600, 'Een kind in een blauw joggingpak met de naam Nathaniël'],
      ['particulier/kleding/shirt-2.jpg', 1200, 1600, 'Een wit kindershirt met een grote 2 in de vorm van een weg'],
      ['particulier/kleding/shirt-helden.jpg', 1600, 1200, 'Een zwart shirt met vier kleine superhelden'],
      ['particulier/kleding/shirt-4-web.jpg', 1200, 1600, 'Een zwart shirt met een rode 4 als spinnenweb'],
      ['particulier/kleding/shirt-feest.jpg', 1200, 1600, 'Een kind in een wit shirt met opdruk op zijn verjaardag'],
      ['particulier/kleding/shirt-rug.jpg', 738, 1600, 'Een kind in een shirt met een verjaardagsopdruk op de rug'],
      ['atelier/shirt-beyond-dreams.jpg', 900, 1600, 'Een wit shirt met de tekst Beyond Dreams'],
      ['particulier/kleding/hoodie-naam-2.jpg', 'Een kind in een blauw joggingpak met zijn naam op de borst'],
      ['particulier/kleding/shirt-4-feest.jpg', 'Een kind in een zwart shirt met een rode 4 op zijn verjaardag'],
      ['atelier/borduurmachine-garen.jpg', 'De borduurmachine met gekleurde klossen garen'],
      ['atelier/borduurmachine-raam.jpg', 'De naalden van de borduurmachine boven een ingespannen stuk stof'],
      ['atelier/borduurmachine-scherm.jpg', 'Een ontwerp wordt gekozen op het scherm van de borduurmachine'],
      ['atelier/borduurmachine-naalden.jpg', 'De naalden van de borduurmachine van dichtbij'],
      ['atelier/garenklossen.jpg', 'Klossen garen in alle kleuren op de borduurmachine'],
      ['atelier/garen.jpg', 'Klossen garen in geel, rood en groen'],
      ['atelier/meetlint-stof.jpg', 'Stof wordt opgemeten met een meetlint'],
      ['atelier/draad-knippen.jpg', 'Losse draadjes worden netjes weggeknipt'],
      ['atelier/borduren-letter.jpg', 'De borduurmachine borduurt een letter op wit textiel'],
      ['atelier/verpakt.jpg', 'Een geborduurd item netjes verpakt met een kaartje'],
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
      ['particulier/baby/mutsje-naam.jpg', 1200, 1600, 'Een wit babymutsje met de naam Rishma'],
      ['particulier/baby/satijn-naam.jpg', 1200, 1600, 'Een satijnen doek met de namen Genelia en Inaaya in roze garen'],
      ['particulier/baby/set-deken.jpg', 1200, 1600, 'Een babyset en een dekentje met de naam Yara Medina Rania'],
    ],
    voorbeelden: [
      ['particulier/baby/mutsje-naam.jpg', 1200, 1600, 'Een wit babymutsje met de naam Rishma'],
      ['particulier/baby/satijn-naam.jpg', 1200, 1600, 'Een satijnen doek met de namen Genelia en Inaaya in roze garen'],
      ['particulier/baby/set-deken.jpg', 1200, 1600, 'Een babyset en een dekentje met de naam Yara Medina Rania'],
      ['particulier/baby/romper-zusje.jpg', 900, 1600, 'Een romper met de tekst ik ben het kleine zusje van Ivan'],
      ['particulier/baby/olifant-initialen.jpg', 1180, 1411, 'Een gebreide knuffelolifant met initialen op de oren'],
      ['particulier/baby/geboorte-romper.jpg', 1600, 1274, 'Een romper met naam, geboortedatum, tijd en gewicht'],
      ['particulier/baby/slabbetje.jpg', 1200, 1600, 'Een blauw slabbetje met tekst en een beertje'],
      ['particulier/baby/romper-groen.jpg', 1600, 1200, 'Een groene romper met een naam in sierlijke letters'],
      ['particulier/baby/kraamcadeau-mand.jpg', 1200, 1600, 'Een kraamcadeau in een mand met gepersonaliseerde babykleding'],
      ['particulier/baby/luchtballon.jpg', 900, 1600, 'Een luchtballon van ballen met een beer en babycadeaus'],
      ['particulier/baby/trein-naam.jpg', 1086, 1448, 'Een houten treintje met de naam Elara en haar geboortegegevens'],
      ['particulier/baby/rompers-set.jpg', 'Een set rompers met namen en teksten'],
      ['particulier/baby/kledingrek.jpg', 'Een klein kledingrek met gepersonaliseerde babyspulletjes'],
      ['particulier/baby/romper-roze.jpg', 'Een roze romper met een naam in wit garen'],
      ['particulier/baby/romper-wekker.jpg', 'Een bruine romper met de tekst world’s most expensive alarm clock'],
      ['particulier/baby/romper-babygirl.jpg', 'Een witte romper met de tekst Kaka & Kaki’s babygirl'],
      ['particulier/baby/romper-vader.jpg', 'Een romper met de tekst ik lijk op mijn vader'],
      ['particulier/baby/slab-feyenoord.jpg', 'Een slabbetje met een Feyenoord-tekst en logo'],
      ['particulier/baby/bord-tekening.jpg', 'Een glazen bord met een lijntekening van een slapende baby'],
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
      ['atelier/mok-hittepistool.jpg', 1066, 1600, 'Een mok wordt in het atelier afgewerkt met een hittepistool'],
      ['particulier/overig/flesjes-logo.jpg', 1200, 1600, 'Kleine flesjes met een gepersonaliseerd etiket'],
      ['atelier/schilderen.jpg', 1280, 1600, 'Een kwast met witte verf op een gekleurd werkstuk'],
    ],
    voorbeelden: [
      ['atelier/mok-hittepistool.jpg', 1066, 1600, 'Een mok wordt in het atelier afgewerkt met een hittepistool'],
      ['particulier/overig/flesjes-logo.jpg', 1200, 1600, 'Kleine flesjes met een gepersonaliseerd etiket'],
      ['atelier/mok-meten.jpg', 1280, 1600, 'Een mok wordt opgemeten met een meetlint'],
      ['particulier/overig/flesjes-bloemen.jpg', 900, 1600, 'Gepersonaliseerde flesjes tussen bloemen'],
      ['atelier/borduurmachine-raam.jpg', 1066, 1600, 'De naalden van de borduurmachine boven een ingespannen stuk stof'],
      ['atelier/schilderen.jpg', 1280, 1600, 'Een kwast met witte verf op een gekleurd werkstuk'],
      ['atelier/penselen.jpg', 1280, 1600, 'Een hand in een handschoen met penselen'],
      ['particulier/overig/flesjes-twee.jpg', 'Twee flesjes met een gepersonaliseerd etiket'],
      ['particulier/overig/flesjes-roze.jpg', 'Een groepje flesjes met etiket op een roze ondergrond'],
      ['atelier/roller-verf.jpg', 'Een roller met verf op een blauw werkblad'],
      ['atelier/roller-handschoen.jpg', 'Een hand in een handschoen rolt verf uit'],
      ['atelier/kwast-wit.jpg', 'Een kwast in witte verf'],
      ['atelier/verfemmer.jpg', 'Verf druppelt van een kwast in een emmer'],
      ['atelier/spons-blauw.jpg', 'Een spons op een blauw verlicht werkstuk'],
      ['atelier/penselen-silhouet.jpg', 'Penselen voor een gezicht, in zwart-wit'],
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
      ['particulier/welkomstborden/hello-baby.jpg', 1200, 1312, 'Een doorzichtig welkomstbord voor een babyshower met gouden letters'],
      ['particulier/welkomstborden/goud-18-jaar.jpg', 1200, 1600, 'Een zwart-goud welkomstbord voor een 18e verjaardag'],
      ['particulier/welkomstborden/85-jaar-bloemen.jpg', 900, 1600, 'Een roze welkomstbord met bloemen voor een 85e verjaardag'],
    ],
    voorbeelden: [
      ['particulier/welkomstborden/hello-baby.jpg', 1200, 1312, 'Een doorzichtig welkomstbord voor een babyshower met gouden letters'],
      ['particulier/welkomstborden/bruiloft-lantaarns.jpg', 1200, 1600, 'Een welkomstbord voor een bruiloft met rozen en lantaarns'],
      ['particulier/welkomstborden/goud-18-jaar.jpg', 1200, 1600, 'Een zwart-goud welkomstbord voor een 18e verjaardag'],
      ['particulier/welkomstborden/70-jaar.jpg', 1200, 1600, 'Een welkomstbord voor een 70e verjaardag'],
      ['particulier/welkomstborden/ballonnen-2-jaar.jpg', 1200, 1600, 'Een welkomstbord met auto’s en rode ballonnen voor een 2e verjaardag'],
      ['particulier/welkomstborden/85-jaar-bloemen.jpg', 900, 1600, 'Een roze welkomstbord met bloemen voor een 85e verjaardag'],
      ['particulier/welkomstborden/big-reveal.jpg', 1180, 1441, 'Een welkomstbord voor een gender reveal met ballonnen'],
      ['particulier/welkomstborden/bruiloft-rozen.jpg', 1200, 1600, 'Een doorzichtig bruiloftsbord met rozen en de datum'],
      ['particulier/welkomstborden/main-event.jpg', 1600, 1200, 'Een welkomstbord met bokshandschoenen voor een 30e verjaardag'],
      ['particulier/welkomstborden/strik-verjaardag.jpg', 1200, 1600, 'Een welkomstbord met een roze strik voor een verjaardag'],
      ['werk/welkomstbord-bruiloft.jpg', 1500, 2000, 'Een groen welkomstbord voor een bruiloft op een ezel'],
      ['particulier/welkomstborden/eerste-verjaardag.jpg', 'Een welkomstbord voor een eerste verjaardag met feeën'],
      ['particulier/welkomstborden/babyshower-buiten.jpg', 'Een welkomstbord voor een babyshower buiten op het gras'],
      ['particulier/welkomstborden/lijst-kuzey.jpg', 'Een lijst met de naam Kuzey en sterren'],
      ['particulier/welkomstborden/welkom-mundan.jpg', 'Een welkomstbord met pauwenveren voor een Mundan'],
      ['particulier/welkomstborden/mundan-pauw.jpg', 'Een doorzichtig bord met pauwenveren'],
      ['particulier/welkomstborden/bloemen-paars.jpg', 'Een welkomstbord met paarse bloemen'],
      ['particulier/welkomstborden/olifantjes.jpg', 'Een welkomstbord met olifantjes'],
      ['particulier/welkomstborden/ganesha.jpg', 'Een kleurrijk welkomstbord op een houten ezel'],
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
      ['particulier/event-items/high-tea.jpg', 1086, 1448, 'Een gedekte tafel met gepersonaliseerde items voor een babyshower'],
      ['particulier/event-items/mokken.jpg', 1600, 1200, 'Twee mokken met de tekst de liefste Adjie'],
      ['particulier/event-items/kerstmutsen.jpg', 1200, 1600, 'Kerstmutsen met de namen Shanin en Jaya'],
    ],
    voorbeelden: [
      ['particulier/event-items/high-tea.jpg', 1086, 1448, 'Een gedekte tafel met gepersonaliseerde items voor een babyshower'],
      ['particulier/event-items/kerstmutsen.jpg', 1200, 1600, 'Kerstmutsen met de namen Shanin en Jaya'],
      ['particulier/event-items/mokken.jpg', 1600, 1200, 'Twee mokken met de tekst de liefste Adjie'],
      ['particulier/event-items/bruiloft-sjaals.jpg', 1179, 1168, 'Bruiloftssjaals met de namen Kiran en Kishan'],
      ['particulier/event-items/bedankjes-bloemen.jpg', 1200, 1600, 'Bedankjes voor gasten in een doos met witte bloemen'],
      ['particulier/event-items/tas-80s.jpg', 900, 1600, 'Een lila tas met de tekst 80’s Babe'],
      ['particulier/event-items/traktatie-nathaniel.jpg', 1600, 1200, 'Traktaties en een kist met de naam Nathaniel en 2 jaar'],
      ['particulier/event-items/bedankjes-rij.jpg', 'Een rij bedankjes voor gasten met witte bloemen'],
      ['particulier/event-items/kerstballen-foto.jpg', 'Kerstballen met een eigen foto'],
      ['particulier/event-items/telefoonhoesje.jpg', 'Een telefoonhoesje met een eigen foto'],
      ['particulier/event-items/onderzetters.jpg', 'Onderzetters met een eigen ontwerp'],
      ['particulier/event-items/hart-foto.jpg', 'Een hartvormig item met een eigen foto'],
      ['particulier/event-items/kist-voorkant.jpg', 'Een kist met traktaties en de naam Nathaniel'],
      ['atelier/mok-knippen.jpg', 'Een mok wordt in het atelier klaargemaakt'],
      ['atelier/mok-oven.jpg', 'Een mok gaat de oven in'],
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
  // ---------- zakelijk ----------
  // Zakelijke pagina's staan niet in het menu (dat is voor particulieren), maar worden gelinkt vanuit
  // het zakelijke aanbod op de homepagina. Ze openen in de zakelijke kleuren.
  {
    slug: 'bedrijfskleding', voor: 'zakelijk', groep: 'zakelijk', naam: 'Bedrijfskleding', icoon: 'i-logo-shirt',
    prijs: 'Op aanvraag', prijsKort: 'prijs op aanvraag',
    titel: 'Je logo op je teamkleding',
    lead: 'Je logo of bedrijfsnaam gedrukt of geborduurd op shirts, polo’s, hoodies en meer. Ook in kleine aantallen, volledig op aanvraag.',
    kort: 'Je logo of bedrijfsnaam gedrukt of geborduurd op shirts, polo’s, hoodies en meer.',
    fotos: [
      ['zakelijk/bedrijfskleding/team-the-clique.jpg', 1180, 1448, 'Een team in bijpassende bedrijfskleding met hun logo'],
      ['zakelijk/bedrijfskleding/hoodie-rug.jpg', 1180, 1466, 'Een hoodie met een groot logo op de rug'],
      ['zakelijk/bedrijfskleding/vitalityfit.jpg', 1200, 1600, 'Een donker shirt met het logo van een sportschool'],
      ['zakelijk/bedrijfskleding/team-groep.jpg', 1180, 1458, 'Een groep in bijpassende kleding met logo'],
      ['zakelijk/bedrijfskleding/goudfolie-logo.jpg', 1200, 1600, 'Een logo in goudfolie op een grijze hoodie'],
      ['zakelijk/bedrijfskleding/eli5.jpg', 1086, 1448, 'Een zwart shirt met een wit logo op borst en mouw'],
      ['zakelijk/bedrijfskleding/crew-shirts.jpg', 902, 1600, 'Donkerblauwe shirts met de tekst Ganesha Crew'],
    ],
    voorbeelden: [
      ['zakelijk/bedrijfskleding/team-the-clique.jpg', 1180, 1448, 'Een team in bijpassende bedrijfskleding met hun logo'],
      ['zakelijk/bedrijfskleding/hoodie-rug.jpg', 1180, 1466, 'Een hoodie met een groot logo op de rug'],
      ['zakelijk/bedrijfskleding/vitalityfit.jpg', 1200, 1600, 'Een donker shirt met het logo van een sportschool'],
      ['zakelijk/bedrijfskleding/team-groep.jpg', 1180, 1458, 'Een groep in bijpassende kleding met logo'],
      ['zakelijk/bedrijfskleding/goudfolie-logo.jpg', 1200, 1600, 'Een logo in goudfolie op een grijze hoodie'],
      ['zakelijk/bedrijfskleding/eli5.jpg', 1086, 1448, 'Een zwart shirt met een wit logo op borst en mouw'],
      ['zakelijk/bedrijfskleding/crew-shirts.jpg', 902, 1600, 'Donkerblauwe shirts met de tekst Ganesha Crew'],
      ['zakelijk/bedrijfskleding/the-clique-drie.jpg', 'Drie mensen in bijpassende kleding met logo'],
      ['zakelijk/bedrijfskleding/the-clique-duo.jpg', 'Twee mannen in zwarte shirts met logo'],
      ['atelier/logo-persen.jpg', 'Een logo wordt op een wit shirt geperst'],
      ['atelier/aan-de-transferpers.jpg', 'In het atelier aan de transferpers'],
      ['atelier/shirt-op-pers.jpg', 'Een shirt wordt op de pers gelegd'],
      ['atelier/transferpers.jpg', 'Een wit shirt onder de transferpers'],
      ['atelier/folie-wieden.jpg', 'Folie wordt nauwkeurig uitgewied'],
      ['atelier/folie-pellen.jpg', 'Een vel folie wordt van het snijvel gehaald'],
      ['atelier/logo-uitlijnen.jpg', 'Een logo wordt uitgelijnd op een shirt'],
      ['atelier/logo-shirt-handen.jpg', 'Een shirt met de tekst Beyond Dreams'],
      ['atelier/logo-shirt-zwartwit.jpg', 'Een shirt met logo, in zwart-wit'],
      ['atelier/shirt-beyond-dreams.jpg', 'Een wit shirt met de tekst Beyond Dreams'],
    ],
    studio: null,
    opties: {
      kop: 'Wat ik maak',
      intro: 'Voor je team, je personeel of je eigen merk. We kiezen samen de kleding, de techniek en de plek van je logo.',
      lijst: [
        ['i-print', 'Bedrijfskleding bedrukken', 'Je logo of bedrijfsnaam gedrukt op shirts, polo’s, hoodies en meer.'],
        ['i-logo-shirt', 'Bedrijfskleding borduren', 'Je logo of bedrijfsnaam geborduurd op borst, rug of mouw.'],
        ['i-team', 'Teamkleding', 'Bijpassende kleding voor je hele team, met of zonder namen.'],
        ['i-palette', 'In je huisstijl', 'Kleuren en logo afgestemd op je huisstijl, zodat alles bij elkaar past.'],
      ],
    },
    weten: [['Prijs', 'Op aanvraag'], ['Technieken', 'Bedrukken of borduren'], ['Plaatsing', 'Borst, rug of mouw'], ['Aantallen', 'Vanaf 1 stuk']],
    vragen: [
      ['Wat kost bedrijfskleding met logo?', 'Dat hangt af van de kleding, de techniek en het aantal. Je krijgt altijd eerst een offerte.'],
      ['Wat is beter: bedrukken of borduren?', 'Borduren oogt luxe en gaat lang mee, bedrukken is ideaal voor grote logo’s en veel kleur. Ik denk graag met je mee.'],
      ['Kan ik ook een klein aantal bestellen?', 'Ja, ook kleine aantallen zijn mogelijk. Laat weten hoeveel stuks je nodig hebt.'],
      ['Heb je nog geen logo?', 'Dan kan ik er een voor je ontwerpen. Bekijk ook het grafisch ontwerp in het zakelijke aanbod.'],
    ],
    woord: ['Logo', 'Op je teamkleding'],
  },
  {
    slug: 'grafisch-ontwerp', voor: 'zakelijk', groep: 'zakelijk', naam: 'Grafisch ontwerp', icoon: 'i-pen',
    prijs: 'Op aanvraag', prijsKort: 'prijs op aanvraag',
    titel: 'Een gezicht voor je bedrijf',
    lead: 'Logo’s, flyers, visitekaartjes, prijslijsten en meer, in een stijl die bij je bedrijf past. Klaar voor print, kleding en online.',
    kort: 'Logo’s, flyers, visitekaartjes, prijslijsten en meer, in je eigen huisstijl.',
    fotos: [
      ['atelier/ontwerp-tablet.jpg', 'Een ontwerp wordt getekend op een tablet'],
      ['zakelijk/grafisch/flyer-beautyhouse.jpg', 'Een flyer voor een beautysalon'],
      ['zakelijk/grafisch/flyer-reparatie.jpg', 'Een kleurrijke flyer voor een reparatiezaak'],
      ['zakelijk/grafisch/flyer-beauty.jpg', 'Een flyer voor een cosmeticasalon'],
    ],
    voorbeelden: [
      ['zakelijk/grafisch/logo-henna.jpg', 'Een logo voor een henna artist in goud', 'fit'],
      ['zakelijk/grafisch/visitekaartje-henna.jpg', 'De achterkant van een visitekaartje voor een henna artist', 'fit'],
      ['zakelijk/grafisch/flyer-beautyhouse.jpg', 'Een flyer voor een beautysalon'],
      ['zakelijk/grafisch/logo-essentials.jpg', 'Een logo met een gouden veer en sierlijke letters', 'fit'],
      ['zakelijk/grafisch/visitekaartje-taxi.jpg', 'Een zwart-geel visitekaartje voor een taxibedrijf', 'fit'],
      ['zakelijk/grafisch/visitekaartje-taxi-achter.jpg', 'De achterkant van het visitekaartje met QR-code', 'fit'],
      ['zakelijk/grafisch/flyer-reparatie.jpg', 'Een kleurrijke flyer voor een reparatiezaak'],
      ['zakelijk/grafisch/logo-kino.jpg', 'Een logo in sierlijke witte letters op zwart', 'fit'],
      ['zakelijk/grafisch/logo-nagels.jpg', 'Een logo voor een nagelsalon met glitters', 'fit'],
      ['zakelijk/grafisch/klantenkaart.jpg', 'Een klantenkaart voor een nagelsalon', 'fit'],
      ['zakelijk/grafisch/huisregels.jpg', 'Een poster met huisregels voor een salon'],
      ['zakelijk/grafisch/highlight-clientview.jpg', 'Een highlight-cover voor Instagram', 'fit'],
      ['zakelijk/grafisch/logo-beauty.jpg', 'Een logo met een getekend gezicht en kleurrijke lippen', 'fit'],
      ['zakelijk/grafisch/flyer-beauty.jpg', 'Een flyer voor een cosmeticasalon'],
      ['zakelijk/grafisch/logo-customs.jpg', 'Een logo in roze en blauw graffitistijl', 'fit'],
      ['zakelijk/grafisch/logo-pauw.jpg', 'Een rond logo met een pauwenveer', 'fit'],
      ['zakelijk/grafisch/prijslijst.jpg', 'Een prijslijst in goud en crème'],
      ['zakelijk/grafisch/logo-techvision.jpg', 'Een oranje logo voor een techbedrijf', 'fit'],
      ['zakelijk/grafisch/logo-audio.jpg', 'Een logo voor een audiobedrijf op zwart', 'fit'],
    ],
    studio: null,
    opties: {
      kop: 'Wat ik ontwerp',
      intro: 'Van een los visitekaartje tot een complete huisstijl. Alles in dezelfde stijl, zodat je bedrijf herkenbaar is.',
      lijst: [
        ['i-pen', 'Logo’s', 'Een logo dat past bij je bedrijf, klaar voor print, kleding en online.'],
        ['i-sheet', 'Flyers en brochures', 'Voor een actie, opening of event, of om je aanbod overzichtelijk te laten zien.'],
        ['i-card', 'Visitekaartjes en klantenkaarten', 'In de stijl van je logo en huisstijl.'],
        ['i-list', 'Prijslijsten en huisregels', 'Duidelijk en mooi, voor in je zaak, op papier of online.'],
        ['i-grid', 'Templates', 'Sjablonen voor social media of drukwerk die je zelf steeds opnieuw gebruikt.'],
        ['i-palette', 'Brandingpakketten', 'Logo, kleuren en drukwerk in één pakket, zodat alles bij elkaar past.'],
      ],
    },
    weten: [['Prijs', 'Op aanvraag'], ['Je krijgt', 'Bestanden klaar voor print en online'], ['Stijl', 'Afgestemd op je bedrijf'], ['Ook op', 'Kleding en event items']],
    vragen: [
      ['Wat kost een logo of flyer?', 'Dat hangt af van wat je nodig hebt. Je krijgt altijd eerst een offerte.'],
      ['Kan ik mijn logo ook op kleding laten zetten?', 'Ja. Je logo kan ik ook drukken of borduren op bedrijfskleding, of gebruiken op event items.'],
      ['Hoe begin ik?', 'Vertel kort wat je bedrijf doet en welke sfeer je zoekt. Voorbeelden die je mooi vindt helpen ook.'],
    ],
    woord: ['Logo', 'Jouw huisstijl'],
  },
  {
    slug: 'event-items-zakelijk', voor: 'zakelijk', groep: 'zakelijk', naam: 'Zakelijke event items', icoon: 'i-gift',
    prijs: 'Op aanvraag', prijsKort: 'prijs op aanvraag',
    titel: 'Je merk in handen van je gasten',
    lead: 'Relatiegeschenken, branding accessoires, goodiebags en welkomstborden in je eigen huisstijl. Voor openingen, jubilea, beurzen en bedrijfsfeesten.',
    kort: 'Relatiegeschenken, branding accessoires en goodiebags in je eigen huisstijl.',
    fotos: [
      ['zakelijk/event-items/cadeaudozen.jpg', 'Zwarte en witte cadeaudozen met het logo van een beautysalon'],
      ['zakelijk/event-items/spiegels-logo.jpg', 'Hartvormige handspiegels met het logo van een beautysalon'],
      ['atelier/mok-logo-shirt.jpg', 'Een mok met het logo van Beyond Dreams'],
    ],
    voorbeelden: [
      ['zakelijk/event-items/cadeaudozen.jpg', 'Zwarte en witte cadeaudozen met het logo van een beautysalon'],
      ['zakelijk/event-items/spiegels-logo.jpg', 'Hartvormige handspiegels met het logo van een beautysalon'],
      ['zakelijk/event-items/bedankkaartjes.jpg', 'Bedankkaartjes met het logo van een organisatie'],
      ['zakelijk/event-items/mok-logo.jpg', 'Een mok met het logo van een koffiezaak'],
      ['atelier/mok-logo-shirt.jpg', 'Een mok met het logo van Beyond Dreams'],
      ['atelier/mok-logo-zwartwit.jpg', 'Een mok met logo, in zwart-wit'],
      ['particulier/overig/flesjes-logo.jpg', 'Kleine flesjes met een eigen etiket'],
      ['atelier/mok-meetlint.jpg', 'Een witte mok met een meetlint en handschoenen'],
      ['atelier/mok-opmeten.jpg', 'Een mok wordt opgemeten voor het ontwerp'],
      ['atelier/mok-meten.jpg', 'Een mok wordt opgemeten met een meetlint'],
      ['atelier/mok-tape.jpg', 'Een ontwerp wordt op een mok vastgezet'],
      ['atelier/mok-hittepistool.jpg', 'Een mok wordt afgewerkt met een hittepistool'],
      ['atelier/mok-verwarmen.jpg', 'Een mok wordt verwarmd'],
      ['atelier/mok-afwerken.jpg', 'Een mok wordt na het persen afgewerkt'],
      ['atelier/verpakt.jpg', 'Een item netjes verpakt met een kaartje'],
    ],
    studio: null,
    opties: {
      kop: 'Wat ik maak',
      intro: 'Er kan veel, dus vraag gerust wat er mogelijk is. Alles in de stijl van je bedrijf of event.',
      lijst: [
        ['i-gift', 'Bedrijfs- en relatiegeschenken', 'Gepersonaliseerde cadeaus voor klanten, partners of je eigen team.'],
        ['i-mug', 'Branding accessoires', 'Mokken, spiegels, flesjes en andere items met je logo.'],
        ['i-easel', 'Welkomstborden voor bedrijfsevents', 'Een welkomstbord in je huisstijl voor openingen, jubilea, beurzen en bedrijfsfeesten.'],
        ['i-bag', 'Goodiebags en bedankjes', 'Goodiebags en bedankjes voor je gasten, in de stijl van je event.'],
      ],
    },
    weten: [['Prijs', 'Op aanvraag'], ['Aantallen', 'Klein of groot'], ['Stijl', 'In je eigen huisstijl'], ['Levering', 'Persoonlijk bezorgd en opgezet op locatie']],
    vragen: [
      ['Wat kost het?', 'Dat hangt af van het item en het aantal. Je krijgt altijd eerst een offerte.'],
      ['Kunnen de items in mijn huisstijl?', 'Ja. Ik gebruik je logo, kleuren en lettertype, zodat alles bij je merk past.'],
      ['Kun je ook alles op locatie neerzetten?', 'Ja, ik breng bedankjes en welkomstborden persoonlijk langs en zet ze op locatie voor je op.'],
    ],
    woord: ['Merk', 'Voor je gasten'],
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

// ---------- foto's ----------
// Een foto is ['pad', 'omschrijving'] of ['pad', 'omschrijving', 'fit'] (logo's: helemaal tonen op wit).
// De oude vorm ['pad', breedte, hoogte, 'omschrijving'] werkt ook. De maat wordt uit het bestand gelezen.
function maat(f) {
  const b = readFileSync(join(root, 'fotos', f));
  let i = 2;
  while (i < b.length) {
    if (b[i] !== 0xff) { i++; continue; }
    const m = b[i + 1];
    const len = b.readUInt16BE(i + 2);
    if (m >= 0xc0 && m <= 0xcf && m !== 0xc4 && m !== 0xc8 && m !== 0xcc) return [b.readUInt16BE(i + 7), b.readUInt16BE(i + 5)];
    i += 2 + len;
  }
  throw new Error(`geen maat gevonden: ${f}`);
}
function foto(e) {
  if (typeof e[1] === 'number') return { f: e[0], w: e[1], h: e[2], alt: e[3], fit: e[4] === 'fit' };
  const [w, h] = maat(e[0]);
  return { f: e[0], w, h, alt: e[1], fit: e[2] === 'fit' };
}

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
    // Dienstpagina: de modus (particulier of zakelijk) staat vast in data-mode hierboven.
    document.documentElement.classList.add('js');
  </script>`);
const footer = home.slice(...between(home, '<footer class="footer">', '</footer>'))
  .replace(/<ul>\n        <li>Pagina's<\/li>[\s\S]*?<\/ul>/, footerPaginas(false))
  .replace('<button class="link" type="button" data-set-mode="particulier">Particulier</button>', '<a class="link" href="index.html">Particulier</a>')
  .replace('<button class="link" type="button" data-set-mode="zakelijk">Zakelijk</button>', '<a class="link" href="index.html?voor=zakelijk">Zakelijk</a>');

// ---------- een dienstpagina ----------
function pagina(d) {
  const voor = d.voor || 'particulier';
  const zakelijk = voor === 'zakelijk';
  const anderen = DIENSTEN.filter((x) => x !== d && (x.voor || 'particulier') === voor);
  const studioItems = [['hoodie', 'Hoodie'], ['romper', 'Rompertje'], ['towel', 'Handdoek'], ['board', 'Welkomstbord']];
  // Eén rij van vier tegels; de overige foto's staan verborgen klaar voor de slider.
  const alleFotos = (d.voorbeelden || d.fotos).map(foto);
  const ZICHTBAAR = 3;
  const extra = alleFotos.length - ZICHTBAAR;
  const fotoTegels = alleFotos.map(({ f, w, h, alt, fit }, i) =>
    `        <figure class="tile tile--photo${fit ? ' tile--fit' : ''}"${i < ZICHTBAAR ? ` data-reveal style="--i:${i + (i ? 1 : 0)}"` : ' hidden'}><button type="button" aria-label="Bekijk groot: ${esc(alt.toLowerCase())}"><img src="fotos/${f}" width="${w}" height="${h}" alt="${esc(alt)}" loading="lazy"></button><figcaption>${esc(d.naam)}</figcaption>${i === ZICHTBAAR - 1 && extra > 0 ? `<span class="tile__more" aria-hidden="true">+${extra} foto’s</span>` : ''}</figure>`);
  fotoTegels.splice(1, 0, `        <div class="tile tile--a" data-reveal style="--i:1"><span class="tile__word">${esc(d.woord[0])}</span><span class="tile__cap">${esc(d.woord[1])}</span></div>`);

  return `<!doctype html>
${head(`${esc(d.naam)} · Beyond Dreams`, esc(d.lead))
  .replace('<!doctype html>\n', '')
  .replace('data-mode="particulier"', `data-mode="${voor}" data-page="dienst"`)}<body>
  <!-- Deze pagina is gemaakt met tools/maak-paginas.mjs. Pas de tekst daar aan en draai het script opnieuw. -->
  ${sprite}

  <a class="skip" href="#inhoud">Naar de inhoud</a>

  <div class="modebar">
    <div class="modebar__tabs" role="group" aria-label="Kies voor wie">
      <a class="modebar__tab" href="index.html"${zakelijk ? '' : ' aria-current="true"'}>Particulier</a>
      <a class="modebar__tab" href="index.html?voor=zakelijk"${zakelijk ? ' aria-current="true"' : ''}>Zakelijk</a>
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
${d.fotos.map(foto).map(({ f, w, h, alt }, i) => `      <img${i === 0 ? ' class="is-current"' : ''} src="fotos/${f}" width="${w}" height="${h}" alt="${esc(alt)}"${i === 0 ? ' fetchpriority="high"' : ' loading="lazy"'}>`).join('\n')}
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
        <p data-reveal style="--i:1">Een greep uit eerder werk. Klik op een foto en blader door ${alleFotos.length > ZICHTBAAR ? `alle ${alleFotos.length} foto’s` : 'de foto’s'}.</p>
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
          <input class="field" id="c-phone" name="telefoon" type="tel" placeholder="Telefoonnummer" autocomplete="tel">${zakelijk ? `
          <label class="sr-only" for="c-company">Bedrijfsnaam</label>
          <input class="field" id="c-company" name="bedrijf" type="text" placeholder="Bedrijfsnaam" autocomplete="organization">` : ''}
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
