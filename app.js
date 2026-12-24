{
/* Each stop: map = country name in the map data, elf/nav = the two clue levels,
   custom = how people celebrate, fact = one thing about the map. */
const STOPS = [
{name:'Iceland',do:'Thirteen Yule Lads visit, one each night',also:[],town:'Reykjavík',show:'plates',at:[-21.94,64.15],tz:'Atlantic/Reykjavik',icon:'🌋',elf:'I live on an island of ice and volcanoes, way up in the North Atlantic Ocean.',nav:'I live at 64°N, 22°W, in the most northern capital city of any independent country. Two tectonic plates are pulling apart across my island.',custom:'Thirteen cheeky Yule Lads visit, one each night before Christmas. Children leave a shoe on the windowsill for them.',fact:'Two giant pieces of Earth\'s crust are pulling apart here, so Iceland gets about 2 cm wider every year.'},
{name:'Finland',do:'Families warm up in a sauna on Christmas Eve',also:['Sweden','Norway'],town:'Rovaniemi',show:'lines',at:[25.73,66.50],tz:'Europe/Helsinki',icon:'🎅',elf:'My country is in northern Europe, between Sweden and Russia. Santa has an official hometown here!',nav:'I live at 26°E, just a few kilometres south of the Arctic Circle. My country has a long eastern border with Russia.',custom:'Rovaniemi is known as Santa\'s official hometown. Many families warm up in a sauna on Christmas Eve.',fact:'The Arctic Circle passes just north of town. Above it, there are summer days when the sun never sets.'},
{name:'Sweden',do:'A giant goat is built out of straw',also:['Norway','Finland'],town:'Gävle',at:[17.14,60.67],tz:'Europe/Stockholm',icon:'🐐',elf:'My long, thin country is in northern Europe, squeezed between Norway and Finland.',nav:'I live at 61°N, 17°E on the Gulf of Bothnia. Norway is to the west, and Finland is across the water to the east.',custom:'Gävle builds a giant goat out of straw every year. On December 13, St Lucia\'s Day, children wear white and carry candles.',fact:'Sweden is almost 1,600 km from top to bottom. That\'s a long way for one sleigh!'},
{name:'Norway',do:'Porridge is left out for a farm gnome',also:['Sweden','Finland'],town:'Oslo',at:[10.75,59.91],tz:'Europe/Oslo',icon:'🎄',elf:'My country is in northern Europe. The sea reaches deep between its mountains in long inlets called fjords.',nav:'My capital is at 60°N, 11°E. My coast has so many fjords and islands that its length depends on how closely you measure it.',custom:'Some families leave porridge for the nisse, a little gnome who looks after the farm animals. Oslo also gives London a giant Christmas tree every year.',fact:'The closer you zoom in on Norway\'s wiggly coast, the longer it gets. Map makers call this the coastline paradox.'},
{name:'Germany',do:'St Nicholas fills shoes on the night of December 5',also:['Poland','Ukraine'],town:'Berlin',at:[13.40,52.52],tz:'Europe/Berlin',icon:'👞',elf:'My country is in the middle of Europe, between France and Poland.',nav:'My capital is at 52.5°N, 13.4°E. I share land borders with nine countries and have coasts on both the North Sea and the Baltic.',custom:'Germany helped start the tradition of decorated Christmas trees. On the night of December 5, children put out shoes for St Nicholas to fill.',fact:'Germany touches nine other countries. Can you name them all?'},
{name:'Poland',do:'Dinner starts when the first star appears',also:['Ukraine'],town:'Warsaw',at:[21.01,52.23],tz:'Europe/Warsaw',icon:'⭐',elf:'My country is in Europe, between Germany and Ukraine. The Baltic Sea is to the north.',nav:'My capital is at 52°N, 21°E on the Vistula River, which flows north to the Baltic Sea.',custom:'On Christmas Eve, dinner starts when someone spots the first star. An empty place is often set for a surprise guest.',fact:'The Vistula River starts in Poland\'s southern mountains and flows north, all the way to the Baltic Sea.'},
{name:'Ukraine',do:'Trees are decorated with spider webs',also:[],town:'Kyiv',at:[30.52,50.45],tz:'Europe/Kiev',icon:'🕸️',elf:'My country is in eastern Europe, on the Black Sea. My flag is blue on top and yellow below.',nav:'My capital is at 50°N, 31°E on the Dnipro River. I am the largest country entirely inside Europe.',custom:'Trees are decorated with spider webs, from an old story about a kind spider. Christmas Eve supper traditionally has 12 dishes.',fact:'Ukraine is the largest country that sits completely inside Europe.'},
{name:'Italy',do:'A kind old lady brings treats on her broom',also:[],town:'Rome',at:[12.50,41.90],tz:'Europe/Rome',icon:'🧹',elf:'My country is in Europe and looks like a tall boot kicking a ball into the sea.',nav:'My capital is at 42°N, 12.5°E. Two tiny independent countries are completely surrounded by mine.',custom:'On the night of January 5, a kind old lady called La Befana flies in on her broom and fills children\'s stockings.',fact:'Two whole countries fit inside Italy: Vatican City and San Marino.'},
{name:'Spain',do:'The Three Kings bring the presents',also:['Mexico','Argentina','Venezuela','Peru'],town:'Madrid',show:'zones',at:[-3.70,40.42],tz:'Europe/Madrid',icon:'👑',elf:'My country is in the sunny south-west corner of Europe, right beside Portugal.',nav:'My capital is at 40°N, 4°W. I am west of Greenwich, yet my winter clocks run an hour ahead of London.',custom:'The Three Kings bring presents on the night of January 5. Children leave their shoes out for them.',fact:'Madrid is further west than London, but its clocks are an hour ahead. Time zones don\'t always follow the map!'},
{name:'Ireland',do:'A candle in the window welcomes travellers',also:[],town:'Dublin',at:[-6.26,53.35],tz:'Europe/Dublin',icon:'🕯️',elf:'I live on a very green island, just west of Great Britain.',nav:'My capital is at 53°N, 6°W, facing Great Britain across the Irish Sea. West of me it is open Atlantic.',custom:'Some families put a lit candle in the window on Christmas Eve to welcome travellers.',fact:'Sail straight west from Ireland and the next big land you reach is Canada.'},
{name:'United Kingdom',do:'Crackers go snap and everyone wears a paper crown',also:['Ireland','Australia','New Zealand','South Africa','Canada'],town:'London',show:'lines',at:[-0.13,51.51],tz:'Europe/London',icon:'🎡',elf:'I live in Europe, on the big island next to Ireland. My city has a famous clock tower with a bell called Big Ben.',nav:'The prime meridian, 0° longitude, runs through my city at 51.5°N.',custom:'People pull crackers that go snap! Inside is a paper crown to wear at dinner, plus a very silly joke.',fact:'The 0° line of longitude runs through Greenwich in London. East and west are measured from it.'},
{name:'Greece',do:'Boats are decorated for Christmas',also:[],town:'Athens',at:[23.73,37.98],tz:'Europe/Athens',icon:'⛵',elf:'My country is in south-east Europe and has thousands of islands in the warm Mediterranean Sea.',nav:'My capital is at 38°N, 24°E. The Ionian Sea is to my west and the Aegean, dotted with islands, is to my east.',custom:'Greece loves the sea, so decorated boats are a Christmas tradition alongside trees.',fact:'Greece is small, but all those islands give it one of the longest coastlines in Europe.'},
{name:'Ethiopia',do:'A game like hockey is played in January',also:['Egypt'],town:'Addis Ababa',xmas:[1,7],show:'plates',at:[38.75,9.03],tz:'Africa/Addis_Ababa',icon:'☕',elf:'My country is high in the mountains of East Africa. Coffee first grew wild here!',nav:'My landlocked country is in the Horn of Africa. My capital is at 9°N, 39°E, more than 2,300 m above sea level.',custom:'Christmas is called Genna and is on January 7. There\'s a game called genna too, a bit like hockey.',fact:'Ethiopia has no coast at all. The Great Rift Valley, a giant crack in Africa, runs right through it.'},
{name:'Egypt',do:'Coptic Christians celebrate on January 7',also:['Ethiopia'],town:'Cairo',xmas:[1,7],at:[31.24,30.04],tz:'Africa/Cairo',icon:'🐪',elf:'My country is in the north-east corner of Africa. It has pyramids and the long River Nile.',nav:'My capital is at 30°N, 31°E, just south of where a great north-flowing river fans out into its delta.',custom:'Most people here are Muslim and don\'t celebrate Christmas as a religious holiday. Coptic Christians celebrate it on January 7.',fact:'The Nile flows north, so on most maps it runs up the page. Rivers follow the slope of the land, not the map!'},
{name:'Ghana',do:'People say "Afishapa!" and share fufu',also:[],town:'Accra',show:'lines',at:[-0.19,5.60],tz:'Africa/Accra',icon:'🥁',elf:'My country is on the coast of West Africa, just above the Equator. My flag is red, gold and green with a black star.',nav:'My capital is at 5.6°N, almost on the prime meridian. Null Island, at 0°, 0°, is out in the ocean to my south.',custom:'One way to say Merry Christmas here is "Afishapa!" Families share stew, rice and soft, stretchy fufu.',fact:'South of Ghana is the spot where latitude and longitude are both 0. Map people call it Null Island, but it\'s only ocean.'},
{name:'Kenya',do:'Families share grilled meat called nyama choma',also:[],town:'Nairobi',show:'lines',at:[36.82,-1.29],tz:'Africa/Nairobi',icon:'🦁',elf:'My country is in East Africa, right on the Equator. Lions, elephants and giraffes live here.',nav:'My capital is at 1.3°S, 37°E. The Equator crosses my country, and the Indian Ocean is to the south-east.',custom:'Many people travel home to their family\'s village and share a big meal of grilled meat called nyama choma.',fact:'The Equator crosses Kenya, so days and nights are almost the same length all year.'},
{name:'South Africa',do:'Dinner is cooked outside on a braai',also:['Kenya','Australia','Argentina'],town:'Cape Town',at:[18.42,-33.92],tz:'Africa/Johannesburg',icon:'🐧',elf:'My country is at the very bottom of Africa. Christmas is in summer, and penguins live on our beaches!',nav:'I live at 34°S, 18°E, below a flat-topped mountain. Another whole country, Lesotho, is enclosed by mine.',custom:'It\'s summer, so some families cook Christmas dinner outside on a barbecue called a braai.',fact:'The whole country of Lesotho sits inside South Africa, like the hole in a doughnut.'},
{name:'Madagascar',do:'Fresh lychees are a special treat',also:['South Africa'],town:'Antananarivo',at:[47.51,-18.88],tz:'Indian/Antananarivo',icon:'🦎',elf:'I live on a giant island off the east coast of Africa. Lemurs live here too!',nav:'My capital is at 19°S, 47.5°E. My island is the fourth largest in the world, and the Mozambique Channel separates it from Africa.',custom:'It\'s warm at Christmas! Families share big meals of chicken or pork with rice, and fresh lychees are a special treat.',fact:'Madagascar is the fourth biggest island in the world. Wild lemurs live nowhere else.'},
{name:'India',do:'Mango and banana trees are decorated',also:[],town:'Mumbai',show:'zones',at:[72.88,19.08],tz:'Asia/Kolkata',icon:'🥭',elf:'My country is a big triangle in southern Asia, pointing into the Indian Ocean. Tigers live here.',nav:'My city is at 19°N, 73°E on the Arabian Sea. My whole country uses one time zone, UTC+5:30.',custom:'Some people decorate mango or banana trees. In Mumbai, star-shaped paper lanterns hang between the houses.',fact:'India uses one time zone for the whole country, and it\'s half an hour off from most of the world\'s clocks.'},
{name:'Philippines',do:'Star lanterns called parols shine from September',also:[],town:'Manila',at:[120.98,14.60],tz:'Asia/Manila',icon:'🌟',elf:'My country is made of more than 7,000 islands in south-east Asia.',nav:'My capital is at 14.6°N, 121°E. My islands lie between the South China Sea and the Philippine Sea.',custom:'Christmas starts in September here! Bright star lanterns called parols shine in the windows.',fact:'The Philippines has more than 7,000 islands. Nobody lives on lots of them.'},
{name:'Japan',do:'Fried chicken and strawberry cake are favourites',also:[],town:'Tokyo',show:'plates',at:[139.69,35.69],tz:'Asia/Tokyo',icon:'🍓',elf:'My country is a long chain of islands off the east coast of Asia. Mount Fuji is here.',nav:'My capital is at 35.7°N, 139.7°E on UTC+9. Several tectonic plates meet around my four main islands.',custom:'Christmas isn\'t a public holiday, but it\'s still fun. Fried chicken and strawberry cream cake are favourites.',fact:'Japan sits where several of Earth\'s plates meet, so it has lots of earthquakes. Most people live on four big islands.'},
{name:'South Korea',do:'Santa sometimes wears blue',also:[],town:'Seoul',at:[126.98,37.57],tz:'Asia/Seoul',icon:'🎂',elf:'My country is the bottom half of a piece of land that sticks out from Asia, near Japan.',nav:'My capital is at 37.6°N, 127°E, on a peninsula divided near the 38th parallel.',custom:'Santa is called Santa Harabeoji, or Santa Grandfather, and sometimes wears blue. Many people share a creamy Christmas cake.',fact:'A peninsula is land with water on three sides. South Korea shares one with North Korea.'},
{name:'Australia',do:'Crowds sing carols by candlelight in summer',also:['New Zealand','South Africa'],town:'Sydney',at:[151.21,-33.87],tz:'Australia/Sydney',icon:'🦘',elf:'My country is a whole continent! Kangaroos live here, and Christmas is in summer.',nav:'My harbour city is at 34°S, 151°E on the Tasman Sea. My country covers most of its own continent.',custom:'December is summer, so Christmas can mean sunshine and swimming. Crowds sing together at Carols by Candlelight.',fact:'The south half of Earth tilts towards the sun in December. That\'s why it\'s summer here at Christmas.'},
{name:'New Zealand',do:'A tree with bright red flowers is the Christmas tree',also:['Australia'],town:'Wellington',show:'plates',at:[174.78,-41.29],tz:'Pacific/Auckland',icon:'🥝',elf:'I live on islands south-east of Australia. Fuzzy kiwi birds live here.',nav:'My capital is at 41°S, 175°E, on the strait between my two main islands.',custom:'The pōhutukawa tree bursts into bright red flowers in December, so people call it the New Zealand Christmas tree.',fact:'Two of Earth\'s plates push together under New Zealand. That pushing built its tall Southern Alps.'},
{name:'Fiji',do:'Dinner is cooked in an oven dug in the ground',also:['New Zealand'],town:'Suva',show:'zones',at:[178.44,-18.14],tz:'Pacific/Fiji',icon:'🌴',elf:'I live on warm islands in the Pacific Ocean, north of New Zealand.',nav:'My capital is at 18°S, 178°E. The 180° meridian passes through my islands, so the date line bends around us.',custom:'Families cook Christmas food in a lovo, an oven dug into the ground and heated with hot stones.',fact:'The 180° line crosses Fiji. The date line bends around it so the whole country shares the same day.'},
{name:'Canada',do:'A big thank-you tree is sent to Boston',also:[],town:'Halifax',at:[-63.57,44.65],tz:'America/Halifax',icon:'🍁',elf:'My huge country is at the top of North America. My flag has a red maple leaf.',nav:'My Atlantic port is at 44.6°N, 63.6°W, almost halfway from the Equator to the North Pole. My country has the world\'s longest coastline.',custom:'Every year Nova Scotia sends Boston a big Christmas tree, to say thank you for help after an explosion in Halifax in 1917.',fact:'Canada has the longest coastline of any country in the world.'},
{name:'United States',do:'Thousands of letters to Santa arrive in one small town',also:['Canada','Finland'],map:'United States of America',town:'North Pole, Alaska',at:[-147.35,64.75],tz:'America/Anchorage',icon:'📬',elf:'My country is in North America. I live in its biggest state, up in the cold north-west beside Canada.',nav:'My town is called North Pole, but I live at 64.8°N, 147°W. That is about 2,800 km short of the real one.',custom:'This little town gets hundreds of thousands of letters to Santa, and its streets have names like Santa Claus Lane.',fact:'The town of North Pole is about 2,800 km from the real North Pole. Always check your coordinates!'},
{name:'Mexico',do:'There are nine nights of Las Posadas',also:['Venezuela','Peru'],town:'Mexico City',at:[-99.13,19.43],tz:'America/Mexico_City',icon:'🪅',elf:'My country is in North America, just south of the United States. Tacos come from here!',nav:'My capital is at 19°N, 99°W, more than 2,200 m up on an old lake bed.',custom:'Las Posadas lasts nine nights, December 16 to 24. Poinsettias grow wild in Mexico, where they\'re called nochebuena.',fact:'Mexico City was built on an old lake bed, and parts of it are slowly sinking.'},
{name:'Greenland',do:'Glowing orange stars fill the windows',also:['Sweden','Norway','Finland','Germany'],town:'Nuuk',at:[-51.74,64.18],tz:'America/Nuuk',icon:'🐻‍❄️',elf:'I live on the biggest island in the world. It is mostly covered in ice, and polar bears live here.',nav:'My capital is at 64°N, 52°W. On a Mercator map my island looks about as big as Africa, which is really 14 times larger.',custom:'Glowing orange stars shine in almost every window. In the far north, the sun doesn\'t rise at all in December.',fact:'Some flat maps make Greenland look as big as Africa. Africa is really about 14 times bigger!'},
{name:'Venezuela',do:'People roller skate to early morning church',also:[],town:'Caracas',at:[-66.90,10.48],tz:'America/Caracas',icon:'🛼',elf:'My country is at the top of South America. It has the tallest waterfall in the world.',nav:'My capital is at 10.5°N, 67°W, close to the Caribbean coast. Angel Falls is in the south-east of my country.',custom:'Caracas has a tradition of roller skating to early morning church services in the days before Christmas.',fact:'Angel Falls in Venezuela is the world\'s tallest waterfall, at 979 m.'},
{name:'Brazil',do:'A giant Christmas tree floats on a lagoon',also:[],town:'Rio de Janeiro',at:[-43.17,-22.91],tz:'America/Sao_Paulo',icon:'🦜',elf:'I live in the biggest country in South America. The Amazon rainforest is here.',nav:'My coastal city is at 23°S, 43°W, just north of the Tropic of Capricorn. My country borders all but two others in South America.',custom:'It\'s summer here at Christmas. Rio has a giant Christmas tree that floats on a lagoon and lights up at night.',fact:'Brazil touches every country in South America except Chile and Ecuador.'},
{name:'Peru',do:'A craft market called Santurantikuy fills the square',also:[],town:'Cusco',at:[-71.97,-13.53],tz:'America/Lima',icon:'🦙',elf:'My country is on the west side of South America. Llamas live in our high Andes mountains.',nav:'My city is at 13.5°S, 72°W and about 3,400 m up in the Andes. It was once the capital of the Inca Empire.',custom:'On December 24, Cusco\'s main square fills with a craft market called Santurantikuy. Hot chocolate and fruity panetón are treats all over Peru.',fact:'Cusco is about 3,400 m above sea level. The air is so thin that visitors can get out of breath on the stairs.'},
{name:'Argentina',do:'Glowing paper lanterns float up at midnight',also:['Brazil'],town:'Buenos Aires',at:[-58.38,-34.60],tz:'America/Argentina/Buenos_Aires',icon:'🎆',elf:'My country is in the south of South America, on the Atlantic side. Tango dancing comes from here.',nav:'My capital is at 34.6°S, 58°W, where a very wide river mouth opens into the South Atlantic. Uruguay is on the other side.',custom:'At midnight on Christmas Eve, fireworks pop and glowing paper lanterns called globos float into the sky.',fact:'Argentina stretches so far south that its tip is only about 1,000 km from Antarctica.'},
{name:'Chile',do:'Santa is called Viejito Pascuero',also:[],town:'Santiago',show:'plates',at:[-70.67,-33.45],tz:'America/Santiago',icon:'🍰',elf:'I live in a long, skinny country in South America, squeezed between mountains and the Pacific Ocean.',nav:'My capital is at 33°S, 71°W. My country runs through about 38 degrees of latitude but is rarely more than 250 km wide.',custom:'Santa is called Viejito Pascuero here. People eat a fruity Christmas cake called pan de pascua.',fact:'Chile is about 4,300 km long but very thin. An ocean plate slides under it, which lifts the Andes and causes earthquakes.'}
];

const $ = id => document.getElementById(id);
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const POLE = [0, 90], TRIP = 10, COLORS = ['#d42a3c', '#8a4fd0', '#17805a'];
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }
};
const shuffle = a => d3.shuffle(a.slice());
const km = (a, b) => d3.geoDistance(a, b) * 6371;
const num = n => Math.round(n).toLocaleString('en-US');
/* round big distances so they read naturally */
const about = n => num(n >= 1000 ? Math.round(n / 100) * 100 : Math.max(10, Math.round(n / 10) * 10));

let game = null, busy = false;

/* ---------- sleigh ---------- */
const SLEIGH = `<g fill="none" stroke-linecap="round" stroke-linejoin="round">
<path d="M46 34Q66 26 84 33" stroke="#ffd166" stroke-width="1.6"/>
<path d="M4 53H44Q53 53 52 45" stroke="#ffd166" stroke-width="3"/><path d="M14 45v8M36 45v8" stroke="#ffd166" stroke-width="2.4"/>
<path d="M5 23Q3 45 17 45H37Q49 45 50 31Q41 38 34 31Q18 35 14 23Z" fill="#d42a3c"/>
<path d="M12 41Q28 46 44 40" stroke="#a81a2b" stroke-width="3"/>
<path d="M9 25Q5 9 17 10Q27 11 23 29Z" fill="#8b5a2b"/>
<path d="M24 32Q24 18 32 18Q41 19 40 33Z" fill="#e8394b"/><circle cx="33" cy="14" r="6" fill="#ffd9bd"/>
<path d="M28 16Q33 28 39 16Q34 19 28 16Z" fill="#fff"/><path d="M27 11Q30 1 41 7L39 11Z" fill="#e8394b"/><path d="M27 11.500H39" stroke="#fff" stroke-width="3"/><circle cx="42" cy="7" r="2.400" fill="#fff"/>
<path d="M82 40L77 51M87 40L90 51M99 39L96 50M102 38L110 47" stroke="#7a4a22" stroke-width="3"/>
<path d="M80 34Q80 28 90 29L100 28L105 18Q108 13 113 16L118 20Q118 24 111 24L106 37Q104 42 92 41Q80 42 80 34Z" fill="#a4682f"/>
<path d="M107 15Q101 10 103 3M104 9L98 6M110 14Q109 8 114 3M111 8L117 8" stroke="#f0d3a4" stroke-width="2"/>
<circle cx="118" cy="20" r="2.600" fill="#ff3b4e"/><circle cx="111" cy="18.500" r="1" fill="#1b2a55"/></g>`;
const sleighImg = new Image();
sleighImg.src = 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="240" height="120" viewBox="0 0 120 60">${SLEIGH}</svg>`);

/* ---------- sound ---------- */
let audio, soundOn = store.get('santa-sound', true);
const showSound = () => { $('sound').textContent = soundOn ? 'Sound on' : 'Sound off'; $('sound').setAttribute('aria-pressed', soundOn); };
showSound();
$('sound').onclick = () => { soundOn = !soundOn; store.set('santa-sound', soundOn); showSound(); if (soundOn) chime([76, 83]); else window.speechSynthesis?.cancel(); };
for (const [b, d] of [['openLayers', 'layersBox'], ['openBook', 'book']]) $(b).onclick = () => { $(d).showModal(); drawFlat(); };
document.querySelectorAll('dialog').forEach(d => d.addEventListener('click', e => { if (e.target === d || e.target.closest('[data-close]')) d.close(); }));
function chime(notes, gap = .12) {
  if (!soundOn) return;
  try {
    audio ??= new AudioContext(); audio.resume();
    notes.forEach((n, i) => [1, 2.76].forEach((h, j) => {
      const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime + i * gap;
      o.frequency.value = 440 * 2 ** ((n - 69) / 12) * h;
      g.gain.setValueAtTime(j ? .025 : .1, t); g.gain.exponentialRampToValueAtTime(.0001, t + .8);
      o.connect(g).connect(audio.destination); o.start(t); o.stop(t + .85);
    }));
  } catch {}
}

/* ---------- globe ---------- */
const gc = $('globe'), gx = gc.getContext('2d');
const proj = d3.geoOrthographic().clipAngle(90).precision(.4).rotate([30, -35]);
const path = d3.geoPath(proj, gx);
const grid = d3.geoGraticule().step([15, 15])();
const ring = lat => ({ type: 'LineString', coordinates: d3.range(-180, 181, 3).map(l => [l, lat]) });
const LINES = [['Equator', 0], ['Tropic of Cancer', 23.44], ['Tropic of Capricorn', -23.44], ['Arctic Circle', 66.56]].map(([name, lat]) => ({ name, lat, geo: ring(lat) }));
let size = 0, zoom = 1, countries = [], borders = null, rough = null, dirty = true;
/* what is showing on the globe right now */
let view = { picks: [], pin: null, answer: null, sleigh: null, trail: [] };

const centre = () => { const r = proj.rotate(); return [-r[0], -r[1]]; };
const facing = p => d3.geoDistance(p, centre()) < 1.5;
function sizeGlobe() {
  size = gc.clientWidth; if (!size) return;
  const d = Math.min(devicePixelRatio || 1, 2);
  gc.width = gc.height = size * d; gx.setTransform(d, 0, 0, d, 0, 0);
  draw(true); dirty = true; /* resizing clears the canvas, so repaint before the next frame */
}
function shape(o, fill, stroke, w = 1) {
  gx.beginPath(); path(o);
  if (fill) { gx.fillStyle = fill; gx.fill(); }
  if (stroke) { gx.strokeStyle = stroke; gx.lineWidth = w; gx.stroke(); }
}
function label(text, x, y, font = '700 15px Grandstander, sans-serif', fill = '#1b2a55', halo = '#fff') {
  gx.font = font; gx.textAlign = 'center'; gx.lineJoin = 'round';
  gx.strokeStyle = halo; gx.lineWidth = 4; gx.strokeText(text, x, y); gx.fillStyle = fill; gx.fillText(text, x, y);
}
function pin(p, color, letter) {
  if (!facing(p)) return;
  const [x, y] = proj(p);
  gx.fillStyle = 'rgb(15 44 120 / .35)'; gx.beginPath(); gx.ellipse(x + 3, y + 1, 8, 3, 0, 0, 7); gx.fill();
  gx.fillStyle = color; gx.strokeStyle = '#fff'; gx.lineWidth = 2.5;
  gx.beginPath(); gx.moveTo(x, y); gx.bezierCurveTo(x - 6, y - 12, x - 15, y - 16, x - 15, y - 27); gx.arc(x, y - 27, 15, Math.PI, 0); gx.bezierCurveTo(x + 15, y - 16, x + 6, y - 12, x, y); gx.closePath(); gx.fill(); gx.stroke();
  gx.fillStyle = '#fff'; gx.textAlign = 'center';
  if (letter) { gx.font = '700 17px Grandstander, sans-serif'; gx.fillText(letter, x, y - 21); }
  else { gx.beginPath(); gx.arc(x, y - 27, 5, 0, 7); gx.fill(); }
}
/* quick = simpler shapes while the globe is moving, full detail once it rests */
function draw(quick) {
  const R = size / 2 - 8, c = size / 2;
  proj.translate([c, c]).scale(R * zoom);
  gx.clearRect(0, 0, size, size);
  gx.save(); gx.beginPath(); gx.arc(c, c, R, 0, 7);
  gx.fillStyle = '#2b6fd6'; gx.fill(); gx.clip();
  const sea = gx.createRadialGradient(c - R * .35, c - R * .4, R * .1, c, c, R * 1.05);
  sea.addColorStop(0, '#4c93f0'); sea.addColorStop(1, '#173f9e'); gx.fillStyle = sea; gx.fillRect(0, 0, size, size);
  shape(grid, null, 'rgb(255 255 255 / .16)');
  const map = quick && rough || { countries, borders }, outline = s => quick && s.rough || s.geo;
  for (const f of map.countries) shape(f, '#eaf2ff');
  if (map.borders) shape(map.borders, null, '#9fb9e8', .9);
  for (const l of LINES) {
    gx.setLineDash([5, 5]); shape(l.geo, null, l.lat ? 'rgb(35 86 200 / .5)' : 'rgb(212 42 60 / .75)', l.lat ? 1 : 1.6); gx.setLineDash([]);
  }
  view.picks.forEach(p => p.stop.geo && shape(outline(p.stop), p.color, '#fff', 1.5));
  if (view.answer?.geo) shape(outline(view.answer), '#ffd166', '#c98a00', 1.6);
  /* land and sea get shaded together so the globe looks round */
  const sh = gx.createRadialGradient(c - R * .3, c - R * .35, R * .5, c, c, R);
  sh.addColorStop(0, 'rgb(15 44 120 / 0)'); sh.addColorStop(1, 'rgb(15 44 120 / .42)'); gx.fillStyle = sh; gx.fillRect(0, 0, size, size);
  const mid = centre()[0] - 34;
  for (const l of LINES) { const p = [mid, l.lat]; if (facing(p)) { const [x, y] = proj(p); if ((!l.lat || size > 330) && Math.hypot(Math.abs(x - c) + l.name.length * 3.4, y - c) < R - 4) label(l.name, x, y - 5, '700 12px Nunito, sans-serif', l.lat ? '#2356c8' : '#b01c2e'); } }
  for (const [a, b] of view.legs || []) arcOf(a, b, 14).slice(1, -1).forEach((p, i) => { if (facing(p)) { const [x, y] = proj(p); gx.fillStyle = BULBS[i % 5]; gx.beginPath(); gx.arc(x, y, 4, 0, 7); gx.fill(); } });
  if (view.trail.length > 1) { gx.setLineDash([2, 7]); gx.lineCap = 'round'; shape({ type: 'LineString', coordinates: view.trail }, null, '#d42a3c', 3.4); gx.setLineDash([]); gx.lineCap = 'butt'; }
  if (view.pin && view.answer) { gx.setLineDash([7, 5]); shape({ type: 'LineString', coordinates: [view.pin, view.answer.at] }, null, '#8a4fd0', 3); gx.setLineDash([]); }
  if (view.answer) {
    if (facing(view.answer.at)) { const [x, y] = proj(view.answer.at); gx.fillStyle = '#d42a3c'; gx.strokeStyle = '#fff'; gx.lineWidth = 2; gx.beginPath(); gx.arc(x, y, 6, 0, 7); gx.fill(); gx.stroke(); label(view.answer.town, x, y + 24, '700 17px Grandstander, sans-serif'); }
  }
  gx.restore();
  gx.strokeStyle = 'rgb(255 255 255 / .85)'; gx.lineWidth = 5; gx.beginPath(); gx.arc(c, c, R + 1, 0, 7); gx.stroke();
  view.picks.forEach(p => pin(p.stop.at, p.color, p.letter));
  if (view.pin) pin(view.pin, '#8a4fd0');
  if (view.sleigh && facing(view.sleigh.at)) {
    const [x, y] = proj(view.sleigh.at), w = Math.max(74, size * .17);
    gx.save(); gx.translate(x, y - w * .3); if (view.sleigh.left) gx.scale(-1, 1);
    if (sleighImg.complete) gx.drawImage(sleighImg, -w / 2, -w / 4, w, w / 2); gx.restore();
  }
}
let rest = 0;
requestAnimationFrame(function loop(t) {
  if (live) { if (dirty) { dirty = false; syncScene(); } }
  else if (size && dirty) { dirty = false; draw(true); rest = t + 150; }
  else if (size && rest && t > rest) { rest = 0; draw(false); }
  requestAnimationFrame(loop);
});
new ResizeObserver(sizeGlobe).observe(gc);
sleighImg.onload = () => dirty = true;
document.fonts?.ready.then(() => dirty = true);

/* run fn(0..1) over ms; only one globe animation at a time */
let run = 0;
function animate(ms, fn, done) {
  const id = ++run; drive = true;
  if (calm) { fn(1); dirty = drive = true; done?.(); return; }
  const t0 = performance.now();
  requestAnimationFrame(function f() {
    if (id !== run) return;
    const t = Math.min(1, (performance.now() - t0) / ms); fn(d3.easeCubicInOut(t)); dirty = drive = true;
    if (t < 1) requestAnimationFrame(f); else done?.();
  });
}
function turnTo(p, z = 1, ms = 1100, done) {
  readScene(); const go = d3.geoInterpolate(centre(), p), z0 = zoom, t0 = tilt;
  animate(ms, t => { const q = go(t); proj.rotate([-q[0], -q[1]]); zoom = z0 * (z / z0) ** t; tilt = t0 * (1 - t); }, done);
}
function flyTo(from, stop, done) {
  readScene(); const go = d3.geoInterpolate(from, stop.at), c0 = centre(), z0 = zoom, t0 = tilt;
  const far = km(from, stop.at), peak = Math.min(9e5, far * 120), arc = t => [...go(t), 4e4 + Math.sin(Math.PI * t) * peak], join = d3.geoInterpolate(c0, from);
  view.trail = [];
  turnToThen();
  function turnToThen() {
    animate(d3.geoDistance(c0, from) > .15 ? 700 : 1, t => { const q = join(t); proj.rotate([-q[0], -q[1]]); zoom = z0 * (1 / z0) ** t; tilt = t0 * (1 - t); view.sleigh = { at: from, h: 4e4 }; }, () =>
      animate(1200 + far / 9, t => {
        const p = go(t), ahead = go(Math.min(1, t + .02));
        proj.rotate([-p[0], -p[1]]);
        const dl = ((ahead[0] - p[0] + 540) % 360) - 180;
        view.sleigh = { at: p, h: arc(t)[2], left: Math.abs(dl) < 1e-6 ? view.sleigh?.left : dl < 0 };
        view.trail = d3.range(0, 41).map(i => arc(t * i / 40));
      }, done));
  }
}

const drags = new Map(); let moved = 0, pinch = 0;
const local = e => { const b = gc.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; };
function spot(xy) {
  const c = size / 2; if (Math.hypot(xy[0] - c, xy[1] - c) > size / 2 - 8) return null;
  const p = proj.invert(xy); return p && p.every(Number.isFinite) ? p : null;
}
const coords = p => `${Math.abs(p[1]).toFixed(1)}°${p[1] < 0 ? 'S' : 'N'}, ${Math.abs(p[0]).toFixed(1)}°${p[0] < 0 ? 'W' : 'E'}`;
function spin(dx, dy) {
  const k = 57.3 / (size / 2 * zoom), r = proj.rotate();
  proj.rotate([r[0] + dx * k, Math.max(-90, Math.min(90, r[1] - dy * k))]); dirty = true;
}
const setZoom = z => { zoom = Math.max(1, Math.min(6, z)); dirty = true; };
gc.addEventListener('pointerdown', e => { if (busy) return; run++; gc.setPointerCapture(e.pointerId); drags.set(e.pointerId, local(e)); if (drags.size === 1) moved = 0; pinch = 0; });
gc.addEventListener('pointermove', e => {
  const at = local(e), was = drags.get(e.pointerId);
  if (was && !busy) {
    drags.set(e.pointerId, at);
    if (drags.size === 1) { moved += Math.hypot(at[0] - was[0], at[1] - was[1]); if (moved > 6) spin(at[0] - was[0], at[1] - was[1]); }
    else { moved = 99; const [a, b] = [...drags.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pinch) setZoom(zoom * d / pinch); pinch = d; }
  }
  if (game?.asking && game.level === 'nav' && !view.pin) { const p = spot(at); $('readout').textContent = p ? coords(p) : ' '; }
});
const lift = e => { const had = drags.delete(e.pointerId); pinch = 0; if (had && e.type === 'pointerup' && moved <= 6) tap(local(e)); };
gc.addEventListener('pointerup', lift); gc.addEventListener('pointercancel', lift);
gc.addEventListener('wheel', e => { e.preventDefault(); if (!busy) { run++; setZoom(zoom * Math.exp(-e.deltaY / 500)); } }, { passive: false });
const step = k => { if (busy) return; if (live) { readScene(); turnTo(centre(), Math.max(1, zoom * k), 350); } else { run++; setZoom(zoom * k); } };
$('zin').onclick = () => step(1.6);
$('zout').onclick = () => step(1 / 1.6);
gc.addEventListener('keydown', e => {
  if (busy) return;
  const k = { ArrowLeft: [30, 0], ArrowRight: [-30, 0], ArrowUp: [0, 30], ArrowDown: [0, -30] }[e.key];
  if (k) { run++; spin(...k); if (game?.level === 'nav') $('readout').textContent = 'Centre: ' + coords(centre()); }
  else if (e.key === '+' || e.key === '=') setZoom(zoom * 1.3);
  else if (e.key === '-') setZoom(zoom / 1.3);
  else if (e.key === 'Enter' || e.key === ' ') tap([size / 2, size / 2]);
  else return;
  e.preventDefault();
});
function tap(xy) {
  if (busy) return;
  const p = spot(xy); if (!p) return;
  const hit = game?.level === 'elf' && view.picks.find(k => { const q = proj(k.stop.at); return facing(k.stop.at) && Math.hypot(q[0] - xy[0], q[1] - 20 - xy[1]) < 26; });
  if (hit) choose(hit); else tapAt(p);
}
function tapAt(p) {
  if (document.body.dataset.at === 'explore') return lookAt(p);
  if (busy || !game?.asking) return;
  if (game.level === 'elf') {
    const hit = view.picks.find(k => k.stop.geo && d3.geoContains(k.stop.geo, p));
    if (hit) choose(hit);
  } else {
    view.pin = p; dirty = true; $('readout').textContent = 'Your pin: ' + coords(p);
    const b = $('deliver'); if (b) b.disabled = false;
  }
}


/* ---------- Christmas touches ---------- */
const BULBS = ['#ff4d5e', '#ffd166', '#3ddc84', '#5cc8ff', '#ff9f43'];
/* A flight path that lifts off the globe; the same shape is used for the sleigh and the lights. */
function arcOf(a, b, steps) {
  const go = d3.geoInterpolate(a, b), top = Math.min(9e5, km(a, b) * 120);
  return d3.range(steps + 1).map(i => [...go(i / steps), 4e4 + Math.sin(Math.PI * i / steps) * top]);
}
const CONTINENTS = { Africa: 'Ethiopia,Egypt,Ghana,Kenya,South Africa,Madagascar', Asia: 'India,Philippines,Japan,South Korea', Oceania: 'Australia,New Zealand,Fiji', 'North America': 'Canada,United States,Mexico,Greenland', 'South America': 'Venezuela,Brazil,Peru,Argentina,Chile' };
const continent = s => Object.keys(CONTINENTS).find(c => CONTINENTS[c].split(',').includes(s.name)) || 'Europe';
const clock = s => new Date().toLocaleString('en-US', { timeZone: s.tz, weekday: 'long', hour: 'numeric', minute: '2-digit' });
/* How long until Christmas Day in that place's own time zone */
function christmasIn(s) {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: s.tz, year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' }).formatToParts(new Date()).map(x => [x.type, +x.value]));
  const now = Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute), [m, d] = s.xmas || [12, 25];
  let day = Date.UTC(p.year, m - 1, d); if (now >= day + 864e5) day = Date.UTC(p.year + 1, m - 1, d);
  if (now >= day) return "It's Christmas Day there right now!";
  const h = Math.ceil((day - now) / 36e5), n = h < 48 ? h : Math.ceil(h / 24), unit = h < 48 ? 'hour' : 'day';
  return `Christmas Day starts there in ${n} ${unit}${n === 1 ? '' : 's'}.`;
}
function moreClues(s, elf) {
  const lat = s.at[1], season = Math.abs(lat) < 23.44 ? 'I live in the tropics, around the middle of the globe.' : lat > 0 ? "It's winter here at Christmas, so I'm in the top half of the globe." : "It's summer here at Christmas, so I'm in the bottom half of the globe.";
  return [...(elf ? [] : [`My continent is ${continent(s)}.`]), `${season} My clock says ${clock(s)}.`, `My country's name starts with ${s.name[0]}.`];
}

/* ---------- Esri 3D globe ----------
   Public ArcGIS Living Atlas and Esri-hosted layers, so no key or account is needed.
   The simple drawn globe is only used if this one can't load. */
const ESRI = 'https://services.arcgisonline.com/arcgis/rest/services/', HOSTED = 'https://services.arcgis.com/P3ePLMYs2RVChkJx/arcgis/rest/services/';
const PLATES = 'https://services.arcgis.com/jIL9msH9OI208GCb/arcgis/rest/services/Tectonic_Plates_and_Boundaries/FeatureServer/';
const LOOKS = {
  satellite: { name: 'Satellite', url: ESRI + 'World_Imagery/MapServer', from: 'Esri, Vantor, Earthstar Geographics, and the GIS User Community' },
  sea: { name: 'Sea floor', url: ESRI + 'Ocean/World_Ocean_Base/MapServer', from: 'Esri, GEBCO, NOAA, National Geographic, Garmin and others' },
  lights: { name: 'City lights', url: 'https://tiles.arcgis.com/tiles/P3ePLMYs2RVChkJx/arcgis/rest/services/Earth_at_Night_2016/MapServer', from: 'NASA Earth at Night 2016' },
  simple: { name: 'Backup' }   /* never offered, only used when Esri can't load */
};
/* The Living Atlas climate map has 30 classes; these are its five main groups. */
const CLIMATES = [
  { name: 'Tropical', upTo: 3, color: '#1f9e58', about: 'hot all year, often rainy.' }, { name: 'Dry', upTo: 7, color: '#f2b134', about: 'deserts and dry grassland.' },
  { name: 'Mild', upTo: 16, color: '#8fd14f', about: 'not too hot, not too cold.' }, { name: 'Snowy winter', upTo: 28, color: '#7d6be0', about: 'warm or cool summers and freezing winters.' }, { name: 'Polar or high mountain', upTo: 30, color: '#d8ecff', about: 'cool or cold all year.' }];
const ZONE_COLORS = ['#e4572e', '#f3a712', '#a8c686', '#669bbc', '#7d5ba6', '#ef8fb0', '#29bf9c', '#c7a27c'];
const OVERS = {
  borders: { name: 'Country borders', about: 'Lines between countries', on: true },
  lines: { name: 'Equator and special lines', about: 'Tropics, polar circles, 0° and 180°', ask: 'Show lines' },
  climate: { name: 'Climate zones', about: 'Where it is hot, dry, snowy or frozen', key: CLIMATES.map(c => [c.color, c.name]) },
  zones: { name: 'Time zones', about: 'Each colored strip shares a clock', ask: 'Time zones' },
  plates: { name: 'Tectonic plates', about: "Edges of Earth's giant puzzle pieces", ask: 'Show plates' },
  quakes: { name: "This week's earthquakes", about: 'Live from USGS, magnitude 4 and up' },
  sun: { name: 'Real sunlight', about: 'Day and night right now (not with City lights)' }
};
let base = store.get('santa-base', 'satellite'); if (!LOOKS[base]?.url) base = 'satellite';
let FAR = 1.34e7;   /* camera height, in metres, that fits the globe in the open part of the screen */
let scene = null, live = false, drive = false, tilt = 0, sv, kit, layers, shown = {}, pad = { top: 0, right: 0, bottom: 0, left: 0 };
const svg = (w, h, body) => 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${w * 3}" height="${h * 3}" viewBox="0 0 ${w} ${h}">${body}</svg>`);
const pinArt = (color, letter) => svg(34, 46, `<path d="M17 44C13 34 2 28 2 17a15 15 0 0 1 30 0c0 11-11 17-15 27z" fill="${color}" stroke="#fff" stroke-width="2.500"/>` +
  (letter ? `<text x="17" y="23.500" font-family="Trebuchet MS,Arial,sans-serif" font-weight="700" font-size="18" text-anchor="middle" fill="#fff">${letter}</text>` : '<circle cx="17" cy="17" r="5" fill="#fff"/>'));
const sleighArt = [svg(120, 60, SLEIGH), svg(120, 60, `<g transform="matrix(-1 0 0 1 120 0)">${SLEIGH}</g>`)];

/* Work out which part of the screen the card leaves open, and centre the globe there. */
function fit() {
  const W = innerWidth, H = innerHeight, b = panel.getBoundingClientRect(), side = b.left > W * .3;
  pad = side ? { top: 40, right: W - b.left, bottom: 20, left: 0 } : { top: 48, right: 0, bottom: Math.max(0, H - b.top), left: 0 };
  document.body.style.setProperty('--foot', side ? '0px' : pad.bottom + 'px');
  const w = W - pad.left - pad.right, h = H - pad.top - pad.bottom, d = Math.max(120, Math.min(w, h) - 14);
  Object.assign(gc.style, { width: d + 'px', height: d + 'px', left: pad.left + (w - d) / 2 + 'px', top: pad.top + (h - d) / 2 + 'px' });
  const f = Math.hypot(w, h) / 2 / Math.tan(27.5 * Math.PI / 180), r = Math.min(w * .47, h * .5);
  FAR = 6371e3 * (1 / Math.sin(Math.atan(r / f)) - 1);
  if (sv) sv.padding = pad;
}
addEventListener('resize', () => { fit(); if (live && !occupied()) drive = dirty = true; });
const occupied = () => busy || document.body.dataset.at === 'close';

const point = (p, z = 0) => ({ type: 'point', longitude: p[0], latitude: p[1], z });
const line = pts => ({ type: 'polyline', hasZ: true, paths: [pts.map(p => [p[0], p[1], p[2] || 0])], spatialReference: { wkid: 4326 } });
const graphic = (geometry, symbol, attributes) => new kit.Graphic({ geometry, symbol, attributes });
const textAt = (p, text, color = '#fff', halo = '#17233f', yoffset = '0px', size = 12) => graphic(point(p), { type: 'text', text, color, haloColor: halo, haloSize: '1.5px', yoffset, font: { family: 'Arial', size, weight: 'bold' } });
/* Country outline from the Living Atlas, kept after the first request */
const outlines = new Map();
function outlineOf(s) {
  if (!outlines.has(s)) outlines.set(s, layers.borders.queryFeatures({ where: `COUNTRY = '${s.name}'`, returnGeometry: true, maxAllowableOffset: .03, outSpatialReference: { wkid: 4326 } }).then(r => r.features[0]?.geometry).catch(() => { outlines.delete(s); }));
  return outlines.get(s);
}
function paint(list) {
  const turn = shown.paint = {}; layers.ground.removeAll();
  for (const [s, fill, edge] of list) outlineOf(s).then(g => { if (g && shown.paint === turn) layers.ground.add(graphic(g, { type: 'simple-fill', color: fill, outline: { color: edge, width: 1.8 } })); });
}
function syncScene() {
  if (drive) {
    drive = false; const [x, y] = centre();
    sv.camera = new kit.Camera({ position: { longitude: x, latitude: Math.max(-87, Math.min(87, y)), z: FAR / zoom }, heading: 0, tilt });
  }
  const { picks, pin: guess, answer, sleigh, trail } = view, rgb = c => { const q = d3.rgb(c); return [q.r, q.g, q.b, .55]; };
  if (shown.picks !== picks || shown.answer !== answer) paint(answer ? [[answer, [255, 209, 102, .35], [255, 209, 102]]] : picks.map(k => [k.stop, rgb(k.color), [255, 255, 255]]));
  if (shown.picks !== picks || shown.answer !== answer || shown.guess !== guess) {
    layers.pins.removeAll();
    const mark = (p, color, letter) => layers.pins.add(graphic(point(p), { type: 'picture-marker', url: pinArt(color, letter), width: '30px', height: '41px', yoffset: '19px' }, { letter: letter || '' }));
    picks.forEach(k => mark(k.stop.at, k.color, k.letter));
    if (guess) mark(guess, '#8a4fd0');
    if (answer) {
      layers.pins.add(graphic(point(answer.at), { type: 'simple-marker', color: '#cf2638', size: '11px', outline: { color: '#fff', width: 2 } }));
      layers.pins.add(textAt(answer.at, answer.town, '#fff', '#17233f', '-20px', 14));
      if (guess) { const go = d3.geoInterpolate(guess, answer.at); layers.sky.remove(shown.miss); layers.sky.add(shown.miss = graphic(line(d3.range(0, 1.01, .025).map(t => [...go(t), 3e4])), { type: 'simple-line', color: '#d3b4ff', width: 3, style: 'short-dash' })); }
    } else { layers.sky.remove(shown.miss); shown.miss = null; }
  }
  if (shown.trail !== trail) { layers.sky.remove(shown.path); shown.path = trail.length > 1 ? graphic(line(trail), { type: 'simple-line', color: smart && !game ? '#5fe0a8' : '#ff5a6c', width: 3 }) : null; if (shown.path) layers.sky.add(shown.path); }
  if (shown.legs !== view.legs) {
    /* each finished flight becomes a string of lights; only new ones are added */
    const legs = view.legs || [], old = shown.legs || [], grew = old.length && old.every((l, i) => l === legs[i]);
    if (!grew) layers.lights.removeAll();
    legs.slice(grew ? old.length : 0).forEach(([a, b]) => {
      const n = Math.max(4, Math.min(20, Math.round(km(a, b) / 550)));
      layers.lights.add(graphic(line(arcOf(a, b, 40)), { type: 'simple-line', color: '#1f7a4d', width: 2 }));
      layers.lights.addMany(arcOf(a, b, n).slice(1, -1).map((p, i) => graphic(point(p, p[2]), { type: 'simple-marker', size: '11px', color: BULBS[i % 5], outline: { color: [255, 255, 255, .85], width: 1 } })));
    });
    shown.legs = view.legs;
  }
  if (shown.stars !== view.stars) {
    layers.stars.removeAll();
    layers.stars.addMany((view.stars || []).map((s, i) => graphic(point(s.at), { type: 'simple-marker', size: '11px', color: BULBS[i % 5], outline: { color: '#fff', width: 1.2 } })));
    shown.stars = view.stars;
  }
  if (shown.sleigh !== sleigh) {
    if (!sleigh) { layers.sky.remove(shown.ride); shown.ride = null; }
    else {
      const art = sleighArt[sleigh.left ? 1 : 0], at = point(sleigh.at, sleigh.h || 0);
      if (!shown.ride || shown.art !== art) { layers.sky.remove(shown.ride); shown.ride = graphic(at, { type: 'picture-marker', url: art, width: '58px', height: '29px', yoffset: '16px' }); shown.art = art; layers.sky.add(shown.ride); }
      else shown.ride.geometry = at;
    }
  }
  Object.assign(shown, { picks, answer, guess, trail, sleigh });
}
/* read where the person left the camera, so the next animation starts from there */
function readScene() {
  if (!live) return;
  const c = sv.camera, p = c.position; tilt = c.tilt; zoom = FAR / Math.max(500, p.z); proj.rotate([-p.longitude, -p.latitude]);
}
const loadScript = src => new Promise((ok, no) => document.head.append(el('script', { type: 'module', src, onload: ok, onerror: no })));
let stage = 0;
const lit = () => { $('bulbs')?.children[stage++]?.classList.add('on'); };
async function buildScene() {
    scene = document.createElement('arcgis-scene');
    await loadScript('https://js.arcgis.com/5.2/'); lit();
    const names = ['Map', 'Basemap', 'Graphic', 'Camera', 'layers/TileLayer', 'layers/FeatureLayer', 'layers/GraphicsLayer', 'layers/ImageryTileLayer', 'layers/ElevationLayer', 'core/reactiveUtils'];
    const mods = await $arcgis.import(names.map(n => `@arcgis/core/${n}.js`));
    lit(); kit = Object.fromEntries(names.map((n, i) => [n.split('/').pop(), mods[i]]));
    const over = (mode, visible = true) => new kit.GraphicsLayer({ elevationInfo: { mode }, visible });
    const drape = (url, renderer, more) => new kit.FeatureLayer({ url, popupEnabled: false, elevationInfo: { mode: 'on-the-ground' }, renderer, visible: false, ...more });
    const edge = (color, width) => ({ type: 'simple', symbol: { type: 'simple-fill', color: [0, 0, 0, 0], outline: { color, width } } });
    let low = .5;
    layers = {
      climate: new kit.ImageryTileLayer({ url: 'https://tiledimageservices.arcgis.com/P3ePLMYs2RVChkJx/arcgis/rest/services/Koppen_Geiger_Climate_Classification/ImageServer', visible: false, opacity: .72, popupEnabled: false,
        renderer: { type: 'class-breaks', field: 'Value', classBreakInfos: CLIMATES.map(c => { const b = { minValue: low, maxValue: c.upTo + .5, symbol: { type: 'simple-fill', color: c.color } }; low = c.upTo + .5; return b; }) } }),
      zones: drape(HOSTED + 'World_Time_Zones/FeatureServer/0', { type: 'unique-value', field: 'Colormap', defaultSymbol: { type: 'simple-fill', color: [255, 255, 255, .3], outline: { color: '#fff', width: .7 } }, uniqueValueInfos: ZONE_COLORS.map((c, i) => ({ value: i + 1, symbol: { type: 'simple-fill', color: [...Object.values(d3.rgb(c)).slice(0, 3), .5], outline: { color: [255, 255, 255, .8], width: .7 } } })) }),
      borders: drape(HOSTED + 'World_Countries_(Generalized)/FeatureServer/0', edge([255, 255, 255, .65], .8), { visible: true }),
      plates: drape(PLATES + '0', { type: 'simple', symbol: { type: 'simple-line', color: '#ff9f1c', width: 2.4 } }),
      ground: over('on-the-ground'), lines: over('on-the-ground', false), names: over('relative-to-ground', false),
      quakes: new kit.FeatureLayer({ url: 'https://services9.arcgis.com/RHVPKKiFTONKtxq3/arcgis/rest/services/USGS_Seismic_Data_v1/FeatureServer/0', popupEnabled: false, visible: false, outFields: ['mag', 'place', 'eventTime'], definitionExpression: 'mag >= 4 AND hoursOld <= 168', elevationInfo: { mode: 'relative-to-ground' },
        renderer: { type: 'simple', symbol: { type: 'simple-marker', color: [255, 66, 66, .75], outline: { color: '#fff', width: 1 } }, visualVariables: [{ type: 'size', field: 'mag', stops: [{ value: 4, size: 7 }, { value: 5.5, size: 15 }, { value: 7, size: 34 }] }] } }),
      lights: over('absolute-height'), stars: over('relative-to-ground'), pins: over('relative-to-ground'), sky: over('absolute-height')
    };
    for (const l of LINES.concat({ name: 'Antarctic Circle', lat: -66.56 })) { layers.lines.add(graphic(line(l.geo?.coordinates || ring(l.lat).coordinates), { type: 'simple-line', color: l.lat ? '#ffe08a' : '#ff5a6c', width: l.lat ? 1.6 : 2.6 })); for (const x of [-140, -30, 60, 150]) layers.names.add(textAt([x, l.lat], l.name, '#fff', '#17233f', '9px', 10)); }
    for (const [x, name] of [[0, '0° prime meridian'], [180, '180° line']]) { layers.lines.add(graphic(line(d3.range(-88, 89, 4).map(y => [x, y])), { type: 'simple-line', color: '#8fd3ff', width: 2.2 })); for (const y of [-35, 12, 50]) layers.names.add(textAt([x, y], name, '#fff', '#17233f', '9px', 10)); }
    fit(); const [x, y] = centre();
    Object.assign(scene, {
      map: new kit.Map({ basemap: basemap(), layers: Object.values(layers) }), popupDisabled: true, hideAttribution: true, padding: pad,
      qualityProfile: innerWidth < 760 ? 'low' : 'medium',
      environment: { background: { type: 'color', color: '#0b1530' }, starsEnabled: true, atmosphereEnabled: true, lighting: { type: 'virtual' } },
      camera: new kit.Camera({ position: { longitude: x, latitude: y, z: FAR / zoom }, heading: 0, tilt: 0 })
    });
    $('scene').append(scene); $('scene').hidden = false; lit();
    await scene.viewOnReady(); lit(); sv = scene.view; sv.padding = pad;
    sv.constraints.altitude = { min: 300, max: 4e7 };
    sv.on('click', sceneTap);
    sv.on(['drag', 'mouse-wheel', 'double-click'], () => { if (!busy) run++; });
    sv.on('key-down', e => { if (e.key === 'Enter' && sv.center) tapAt([sv.center.longitude, sv.center.latitude]); });
    sv.on('pointer-move', e => { if (e.pointerType === 'mouse' && game?.asking && game.level === 'nav' && !view.pin) { const p = sv.toMap(e); $('readout').textContent = p ? coords([p.longitude, p.latitude]) : ''; } });
    /* phones can drop the 3D view when switching apps: try to bring it back before giving up */
    let rescues = 0;
    kit.reactiveUtils.watch(() => sv.fatalError, bad => { if (!bad) return; if (rescues++ < 2) sv.tryFatalErrorRecovery(); else useBackup(); });
    /* wait for the first imagery so the globe appears complete, but not forever */
    await Promise.race([kit.reactiveUtils.whenOnce(() => !sv.updating), new Promise(ok => setTimeout(ok, 5000))]); lit();
}
async function startScene() {
  try {
    await Promise.race([buildScene(), new Promise((_, no) => setTimeout(() => no(Error('took too long')), 30000))]);
    useScene(true); for (const k in OVERS) setOver(k, OVERS[k].on);
    $('scene').classList.add('ready'); home();
  } catch (e) { console.warn('Using the backup globe:', e); await useBackup(); home(); }
}
async function useBackup() {
  $('openLayers').hidden = true;
  if (!countries.length) await loadMap('110m').then(m => useMap(m, 'geo')).catch(() => {});
  if (sv) setBase('simple', true); else { base = 'simple'; $('scene').remove(); gc.hidden = false; }
  dirty = true; credits();
}
const basemap = () => new kit.Basemap({ baseLayers: [new kit.TileLayer({ url: (LOOKS[base].url ? LOOKS[base] : LOOKS.satellite).url })] });
async function sceneTap(e) {
  if (busy) return;
  const hit = await sv.hitTest(e, { include: [layers.pins, layers.quakes] }), found = f => hit.results.find(r => r.graphic && f(r.graphic))?.graphic;
  const p = e.mapPoint && [e.mapPoint.longitude, e.mapPoint.latitude];
  if (document.body.dataset.at === 'explore') { const q = found(g => g.layer === layers.quakes); return p && lookAt(p, q?.attributes); }
  const letter = found(g => g.attributes?.letter)?.attributes.letter, k = letter && view.picks.find(o => o.letter === letter);
  if (k && game?.asking) choose(k); else if (p) tapAt(p);
}
/* What do the layers say about this spot? Any answer that fails is simply left out. */
let heights;
async function reading(p) {
  const at = point(p), ask = (l, field) => l.queryFeatures({ geometry: at, outFields: [field], returnGeometry: false }).then(r => r.features[0]?.attributes[field]);
  heights ??= new kit.ElevationLayer({ url: 'https://elevation3d.arcgis.com/arcgis/rest/services/WorldElevation3D/TopoBathy3D/ImageServer' });
  layers.plateNames ??= new kit.FeatureLayer({ url: PLATES + '1' });
  const wait = q => Promise.race([q, new Promise((_, no) => setTimeout(no, 6000))]).catch(() => undefined);
  const [country, zone, plate, height, climate] = await Promise.all([ask(layers.borders, 'COUNTRY'), ask(layers.zones, 'ZONE'), ask(layers.plateNames, 'PlateName'),
    heights.queryElevation(new kit.Graphic({ geometry: at }).geometry, { demResolution: 150 }).then(r => Math.round(r.geometry.z / 10) * 10),
    layers.climate.load().then(() => layers.climate.identify(new kit.Graphic({ geometry: at }).geometry)).then(r => CLIMATES.find(c => r.value?.[0] > 0 && r.value[0] <= c.upTo))].map(wait));
  return { country, zone: zone ?? undefined, plate, height: Number.isFinite(height) ? height : undefined, climate };
}
function useScene(on) {
  if (!on) readScene();
  live = on; $('scene').hidden = !on; gc.hidden = on;
  if (on) { layers.pins.removeAll(); layers.sky.removeAll(); layers.lights.removeAll(); layers.stars.removeAll(); shown = {}; drive = true; } else zoom = Math.max(1, Math.min(6, zoom));
  dirty = true; credits();
}
function setBase(k, quiet) {
  base = k; if (!quiet) store.set('santa-base', k);
  $('bases').querySelectorAll('input').forEach(i => i.checked = i.value === k);
  if (sv) { if (k !== 'simple') { sv.map.basemap = basemap(); setOver('sun', OVERS.sun.on); } if ((k !== 'simple') !== live) useScene(k !== 'simple'); }
  $('overs').hidden = k === 'simple'; credits();
}
function setOver(k, on) {
  OVERS[k].on = !!on; const box = $('over-' + k); if (box) box.checked = !!on;
  if (!sv) return;
  if (k === 'sun') sv.environment.lighting = on && base !== 'lights' ? { type: 'sun', date: new Date(), directShadowsEnabled: false } : { type: 'virtual' };
  else { layers[k].visible = !!on; if (k === 'lines') layers.names.visible = !!on; }
  credits();
}
/* overlays opened from a postcard are put away again for the next letter */
let guest = [];
const clearOvers = () => { guest.forEach(k => setOver(k, false)); guest = []; };
function credits() {
  const o = OVERS, more = [o.borders.on && 'Borders: Esri, Garmin, CIA World Factbook', o.climate.on && 'Climate: Beck et al., Esri', o.zones.on && 'Time zones: Esri', o.plates.on && 'Plates: Peter Bird, Hugo Ahlenius/Nordpil', o.quakes.on && 'Earthquakes: USGS'].filter(Boolean);
  $('credits').textContent = live ? ['Powered by Esri', LOOKS[base].from, ...more].join(' | ') : 'Map: Natural Earth';
}
$('credits').onclick = () => $('credits').classList.toggle('open');
$('bases').innerHTML = Object.entries(LOOKS).filter(([, l]) => l.url).map(([k, l]) => `<label><input type="radio" name="base" id="base-${k}" value="${k}"${k === base ? ' checked' : ''}>${l.name}</label>`).join('');
$('bases').onchange = e => setBase(e.target.value);
$('overs').insertAdjacentHTML('beforeend', Object.entries(OVERS).map(([k, o]) => `<label class="over"><input type="checkbox" id="over-${k}" value="${k}"${o.on ? ' checked' : ''}><span><b>${o.name}</b>${o.about}</span></label>` + (o.key ? `<div class="key">${o.key.map(([c, n]) => `<span><i style="background:${c}"></i>${n}</span>`).join('')}</div>` : '')).join(''));
$('overs').onchange = e => setOver(e.target.value, e.target.checked);
/* fly down to the real town, with terrain */
let kept = 'satellite';
async function closeUp(on) {
  const s = view.answer, b = $('close');
  document.body.dataset.at = on ? 'close' : 'card'; if (b) b.textContent = on ? 'Globe' : 'Up close';
  for (const l of [layers.ground, layers.sky, layers.lights, layers.borders]) l.visible = !on && (l !== layers.borders || OVERS.borders.on);
  fit();
  if (on) {
    run++; clearOvers(); kept = base; if (base !== 'satellite') { base = 'satellite'; sv.map.basemap = basemap(); credits(); }
    sv.map.ground = 'world-elevation'; $('readout').textContent = 'Drag to look around';
    try { await sv.goTo({ target: new kit.Graphic({ geometry: point(s.at) }), scale: 45000, tilt: 60, heading: 0 }, { duration: 5000, maxDuration: 6000, animate: !calm }); } catch {}
  } else { if (kept !== base) setBase(kept, true); $('readout').textContent = coords(s.at); turnTo(s.at, 1.7); }
}

/* ---------- the trip ---------- */
const panel = $('panel');
new ResizeObserver(fit).observe(panel);
const got = new Set(store.get('santa-stamps', []));
const el = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids); return n; };
function show(...kids) {
  window.speechSynthesis?.cancel(); panel.replaceChildren(...kids);
  const h = panel.querySelector('h2'); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); }
  panel.scrollTop = 0; fit();
}
function reader(text) {
  if (!('speechSynthesis' in window)) return '';
  return el('button', { className: 'listen', type: 'button', textContent: 'Read aloud', onclick() {
    speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text); u.lang = 'en-US'; u.rate = .92; speechSynthesis.speak(u);
  } });
}
const WINDS = ['north', 'north-east', 'east', 'south-east', 'south', 'south-west', 'west', 'north-west'];
/* direction as it looks on an ordinary map, so hints never send kids over the pole */
function mapWind(a, b) {
  const dl = ((b[0] - a[0] + 540) % 360) - 180, x = dl * Math.cos((a[1] + b[1]) / 2 * Math.PI / 180);
  return WINDS[Math.round(((Math.atan2(x, b[1] - a[1]) * 180 / Math.PI + 360) % 360) / 45) % 8];
}
function wind(a, b) {
  const r = Math.PI / 180, dl = (b[0] - a[0]) * r, p = a[1] * r, q = b[1] * r;
  const d = Math.atan2(Math.sin(dl) * Math.cos(q), Math.cos(p) * Math.sin(q) - Math.sin(p) * Math.cos(q) * Math.cos(dl)) / r;
  return WINDS[Math.round(((d + 360) % 360) / 45) % 8];
}

function home() {
  if (document.body.dataset.at === 'close') closeUp(false);
  document.body.dataset.at = 'home'; game = null; clearOvers(); view = { picks: [], pin: null, answer: null, sleigh: { at: [-15, 62], h: 4e4 }, trail: [], legs: [], stars: STOPS.filter(s => got.has(s.town)) }; dirty = true;
  $('readout').textContent = '';
  const lv = (go, name, text) => el('button', { className: 'level', type: 'button', onclick: go }, el('b', { textContent: name }), text);
  const who = el('select', { id: 'helpers' }, ...[1, 2, 3, 4].map(n => el('option', { value: n, textContent: n === 1 ? 'Just me' : `${n} taking turns` })));
  who.value = store.get('santa-helpers', 1);
  who.onchange = () => store.set('santa-helpers', +who.value);
  show(
    el('h2', { textContent: 'Ten letters lost their addresses' }),
    el('p', { textContent: got.size ? `You've lit up ${got.size} of ${STOPS.length} places. Keep going!` : 'Find each place and light up the globe.' }),
    el('div', { className: 'levels' },
      lv(() => start('elf'), 'Little Elf', 'Pick from three places'),
      lv(() => start('nav'), 'Navigator', 'Drop your own pin')),
    el('div', { className: 'field' }, el('label', { htmlFor: 'helpers', textContent: "Who's playing?" }), who),
    el('button', { className: 'plain wide', type: 'button', textContent: 'Just explore the globe', onclick: explore }));
}

/* ---------- explore: tap anywhere ---------- */
function explore() {
  document.body.dataset.at = 'explore'; game = null; view = { picks: [], pin: null, answer: null, sleigh: null, trail: [] }; dirty = true;
  $('readout').textContent = '';
  show(el('div', { className: 'bar' }, el('h2', { textContent: 'Explore the map' }), el('button', { className: 'listen', type: 'button', textContent: 'Back', onclick: home })),
    el('p', { textContent: live ? 'Tap any spot, on land or at sea. Add layers to see earthquakes, climate and more.' : 'Tap any country to see its name.' }));
}
async function lookAt(p, quake) {
  const turn = view.pin = p; dirty = true; $('readout').textContent = coords(p);
  const head = el('h2', { textContent: 'Looking…' }), list = el('ul', { className: 'facts' });
  show(el('div', { className: 'bar' }, head, el('button', { className: 'listen', type: 'button', textContent: 'Back', onclick: home })), list);
  const add = (h, t) => list.append(el('li', {}, el('b', { textContent: h }), t));
  if (quake) add('Earthquake', `Magnitude ${(+quake.mag).toFixed(1)}, ${quake.place || 'place not named'}, ${new Date(quake.eventTime).toLocaleString('en-US', { weekday: 'long', hour: 'numeric', minute: '2-digit' })} your time.`);
  const r = live ? await reading(p) : { country: countries.find(c => d3.geoContains(c, p))?.properties.name };
  if (view.pin !== turn) return;
  head.textContent = r.country || 'Out at sea';
  if (r.height !== undefined) add(r.height < 0 ? 'Depth' : 'Height', r.height < 0 ? `The sea floor is about ${num(-r.height)} m down.` : `About ${num(r.height)} m above the sea.`);
  if (r.climate && r.country) add('Climate', `${r.climate.name}: ${r.climate.about}`);
  if (r.zone !== undefined) add('Time zone', `UTC${r.zone < 0 ? '−' : '+'}${Math.floor(Math.abs(r.zone))}${r.zone % 1 ? ':' + String(Math.round(Math.abs(r.zone) % 1 * 60)).padStart(2, '0') : ''}. The standard clock here says ${new Date(Date.now() + r.zone * 36e5).toLocaleString('en-US', { timeZone: 'UTC', weekday: 'long', hour: 'numeric', minute: '2-digit' })}.`);
  if (r.plate) add('Tectonic plate', `You're on the ${r.plate} plate.`);
  if (!list.children.length) add('Hmm', 'No more details for this spot right now.');
  fit();
}
function start(level) {
  const fresh = shuffle(STOPS.filter(s => !got.has(s.town))), seen = shuffle(STOPS.filter(s => got.has(s.town)));
  game = { level, stops: shuffle([...fresh, ...seen].slice(0, TRIP)), i: 0, miss: [], knew: 0, legs: [], helpers: +($('helpers')?.value ?? store.get('santa-helpers', 1)) };
  chime([72, 76, 79, 84]); ask();
}
function ask() {
  if (document.body.dataset.at === 'close') closeUp(false);
  clearOvers();
  const s = game.stops[game.i], elf = game.level === 'elf';
  Object.assign(game, { asking: true, tries: 0 }); document.body.dataset.at = game.level;
  view.pin = view.answer = view.sleigh = null; view.picks = []; view.trail = []; view.legs = game.legs; view.stars = null;
  const clue = elf ? s.elf : s.nav;
  const turn = game.helpers > 1 ? `. Player ${game.i % game.helpers + 1}, your turn!` : '';
  const kids = [
    el('div', { className: 'bar' }, el('p', { className: 'step', textContent: `Letter ${game.i + 1} of ${game.stops.length}${turn}` })),
    elf ? el('div', { className: 'stamp-corner', textContent: s.icon, ariaHidden: 'true' }) : '',
    el('h2', { textContent: 'Dear Santa,' }), el('p', { className: 'clue', textContent: clue }),
    el('p', { className: 'extra', id: 'extra' }), el('p', { className: 'note', id: 'note' })
  ];
  const clues = moreClues(s, elf), more = el('button', { className: 'listen', type: 'button', textContent: 'Clue', ariaLabel: 'Another clue', onclick() { $('extra').append(el('span', { textContent: clues.shift() })); if (!clues.length) this.disabled = true; } });
  const listen = text => kids[0].append(el('div', { className: 'pair' }, more, reader(text)));
  if (elf) {
    /* wrong answers come from nearby enough that all three fit on one side of the globe */
    const near = shuffle(STOPS.filter(o => o !== s && d3.geoDistance(o.at, s.at) > .2 && d3.geoDistance(o.at, s.at) < 1.1));
    const others = []; for (const o of near) if (others.length < 2 && others.every(p => d3.geoDistance(p.at, o.at) > .2)) others.push(o);
    view.picks = shuffle([s, ...others]).map((stop, i) => ({ stop, color: COLORS[i], letter: 'ABC'[i] }));
    const box = el('div', { className: 'choices' }, ...view.picks.map(k => {
      const chip = el('i', { textContent: k.letter }); chip.style.background = k.color;
      return k.button = el('button', { className: 'choice', type: 'button', onclick: () => choose(k) }, chip, k.stop.name);
    }));
    kids.push(box); listen(`Dear Santa. ${clue} Can you find me? Is it ${view.picks.map(k => k.stop.name).join(', or ')}?`);
    const mid = d3.geoCentroid({ type: 'MultiPoint', coordinates: view.picks.map(k => k.stop.at) });
    turnTo(mid, Math.max(1, Math.min(2, .62 / Math.sin(Math.min(1.5, d3.max(view.picks, k => d3.geoDistance(mid, k.stop.at)))))));
    $('readout').textContent = '';
  } else {
    kids.push(el('div', { className: 'row' }, el('button', { className: 'go', id: 'deliver', type: 'button', disabled: true, textContent: 'Deliver to my pin', onclick: deliver })));
    listen(`Dear Santa. ${clue}`);
    $('readout').textContent = 'Tap to drop a pin';
  }
  dirty = true; show(...kids);
}
function choose(k) {
  if (busy || !game.asking) return;
  const s = game.stops[game.i]; game.tries++;
  if (k.stop === s) return arrive(game.tries === 1 ? 'You found it!' : 'You got there!');
  k.button.disabled = true; view.picks = view.picks.filter(p => p !== k); dirty = true; chime([67, 64]);
  $('note').textContent = `Good try! That's ${k.stop.name}. Look further ${mapWind(k.stop.at, s.at)}.`;
}
function deliver() {
  if (busy || !view.pin) return;
  const s = game.stops[game.i], d = km(view.pin, s.at), inside = s.geo && d3.geoContains(s.geo, view.pin);
  if (!game.tries++) game.miss.push(d);
  if (inside || d < 300) return arrive('Special delivery!', d);
  if (game.tries < 2) {
    chime([67, 64]);
    $('note').textContent = `Not quite. Santa's compass says to go about ${about(d)} km ${wind(view.pin, s.at)}. Have another go!`;
    view.pin = null; dirty = true; $('deliver').disabled = true; $('readout').textContent = 'Tap to drop a new pin';
  } else arrive('That was a tricky one!', d);
}
function arrive(cheer, off) {
  const s = game.stops[game.i], from = game.i ? game.stops[game.i - 1].at : POLE;
  busy = true; document.body.classList.add('busy'); game.asking = false; view.picks = [];
  panel.querySelectorAll('button').forEach(b => b.disabled = true);
  $('readout').textContent = 'Up, up and away!'; chime([79, 84, 79, 84, 88], .1);
  flyTo(from, s, () => {
    game.legs = [...game.legs, [from, s.at]]; view.legs = game.legs; view.trail = [];
    busy = false; document.body.classList.remove('busy'); document.body.dataset.at = 'card'; view.answer = s; view.sleigh = live ? null : { ...view.sleigh, at: s.at }; dirty = true;
    got.add(s.town); store.set('santa-stamps', [...got]); passport();
    chime([72, 76, 79, 84, 88, 91], .09); tradition(cheer, off); turnTo(s.at, 1.7, 900);
  });
}
/* After landing: which of these happens here at Christmas? */
function tradition(cheer, off) {
  const s = game.stops[game.i], pool = shuffle(STOPS.filter(o => o !== s && !s.also.includes(o.name) && !o.also.includes(s.name)));
  const options = shuffle([s, pool[0], pool[1]]), note = el('p', { className: 'note' });
  let tries = 0;
  const pick = (o, b) => {
    tries++;
    if (o !== s) { b.disabled = true; note.textContent = `Good guess! That one is from ${o.name}.`; chime([67, 64]); return; }
    if (tries === 1) game.knew++;
    chime([72, 76, 79, 84]); postcard(tries === 1 ? "That's right!" : 'You got it!');
  };
  const question = 'What happens here at Christmas?';
  $('readout').textContent = off === undefined ? '' : `Your pin was ${about(off)} km away`;
  show(
    el('div', { className: 'bar' }, el('p', { className: 'step', textContent: `${cheer} ${s.town}, ${s.name}` }), reader(`${cheer} This is ${s.town}, ${s.name}. ${question} ${options.map(o => o.do).join('. Or, ')}.`)),
    el('h2', { textContent: question }), note,
    el('div', { className: 'customs' }, ...options.map(o => el('button', { className: 'custom', type: 'button', textContent: o.do, onclick() { pick(o, this); } }))));
}
function postcard(cheer) {
  const s = game.stops[game.i], last = game.i === game.stops.length - 1;
  const flown = km(game.i ? game.stops[game.i - 1].at : POLE, s.at);
  $('readout').textContent = coords(s.at);
  const ground = el('li'); if (live) reading(s.at).then(r => { if (r.climate) ground.append(el('b', { textContent: 'What the map says' }), `${r.climate.name} climate${r.height > 0 ? `, about ${num(r.height)} m above the sea` : ''}.`); });
  const li = (h, t) => el('li', {}, el('b', { textContent: h }), t);
  show(
    el('div', { className: 'bar' }, el('p', { className: 'step', textContent: cheer }), reader(`${cheer} This is ${s.town}, ${s.name}. ${s.custom} ${s.fact}`)),
    el('div', { className: 'stamp-corner', textContent: s.icon, ariaHidden: 'true' }),
    el('h2', { textContent: `${s.town}, ${s.name}` }),
    el('ul', { className: 'facts' }, li('At Christmas', s.custom), li('Map fact', s.fact),
      li('Right now', `It's ${clock(s)} there. ${christmasIn(s)}`), li('The flight', `The sleigh flew ${about(flown)} km to get here.`), ground),
    el('div', { className: 'row' },
      el('button', { className: 'go', type: 'button', textContent: last ? 'See my whole trip' : 'Next letter', onclick: last ? finish : () => { game.i++; ask(); } }),
      live && s.show ? el('button', { className: 'plain off', type: 'button', ariaPressed: 'false', textContent: OVERS[s.show].ask, onclick() { const on = this.ariaPressed !== 'true'; this.ariaPressed = on; setOver(s.show, on); if (on) guest.push(s.show); if (on) turnTo(s.at, 1.5, 900); } }) : '',
      live ? el('button', { className: 'plain', id: 'close', type: 'button', textContent: 'Up close', onclick: () => closeUp(document.body.dataset.at !== 'close') }) : ''));
}

/* ---------- end of the trip ---------- */
const flat = $('flat'), fx = flat.getContext('2d');
let route = [], best = [], smart = false;
const length = r => d3.sum(d3.pairs([POLE, ...r.map(s => s.at), POLE]), ([a, b]) => km(a, b));
function shorten(stops) {
  let r = [], left = stops.slice(), at = POLE;
  while (left.length) { const n = d3.least(left, s => km(at, s.at)); r.push(n); left.splice(left.indexOf(n), 1); at = n.at; }
  if (length(stops) < length(r)) r = stops.slice();
  for (let better = true; better;) {
    better = false;
    for (let i = 0; i < r.length - 1; i++) for (let j = i + 1; j < r.length; j++) {
      const t = [...r.slice(0, i), ...r.slice(i, j + 1).reverse(), ...r.slice(j + 1)];
      if (length(t) < length(r) - 1) { r = t; better = true; }
    }
  }
  return r;
}
function drawFlat() {
  if (!route.length || !flat.clientWidth) return;
  const W = flat.clientWidth, H = W / 2, d = Math.max(2, 1800 / W), f = Math.max(12, W / 75);
  flat.width = W * d; flat.height = H * d; fx.setTransform(d, 0, 0, d, 0, 0);
  const p = d3.geoNaturalEarth1().fitExtent([[10, 10], [W - 10, H - 10]], { type: 'Sphere' }), g = d3.geoPath(p, fx), r = smart ? best : route;
  fx.fillStyle = '#1d4fbd'; fx.fillRect(0, 0, W, H);
  const put = (o, fill, stroke, w = 1) => { fx.beginPath(); g(o); if (fill) { fx.fillStyle = fill; fx.fill(); } if (stroke) { fx.strokeStyle = stroke; fx.lineWidth = w; fx.stroke(); } };
  put({ type: 'Sphere' }, '#3b7fe0'); put(grid, null, 'rgb(255 255 255 / .15)');
  countries.forEach(c => put(c, '#eaf2ff')); put(borders, null, '#9fb9e8', .7);
  r.forEach(s => s.geo && put(s.geo, '#ffd166', '#c98a00'));
  fx.setLineDash([2, 5]); fx.lineCap = 'round';
  put({ type: 'LineString', coordinates: [POLE, ...r.map(s => s.at), POLE] }, null, smart ? '#17805a' : '#d42a3c', Math.max(2, W / 420)); fx.setLineDash([]);
  r.forEach((s, i) => {
    const [x, y] = p(s.at); fx.fillStyle = smart ? '#17805a' : '#d42a3c'; fx.strokeStyle = '#fff'; fx.lineWidth = 1.5;
    fx.beginPath(); fx.arc(x, y, f * .72, 0, 7); fx.fill(); fx.stroke();
    fx.fillStyle = '#fff'; fx.font = `800 ${f * .85}px Nunito, sans-serif`; fx.textAlign = 'center'; fx.textBaseline = 'middle'; fx.fillText(i + 1, x, y + .5);
  });
}
new ResizeObserver(drawFlat).observe(flat);
function drawRoute() {
  const r = smart ? best : route, legs = d3.pairs([POLE, ...r.map(s => s.at), POLE]);
  view = { picks: r.map((stop, i) => ({ stop, color: smart ? '#14704f' : '#cf2638', letter: String(i + 1) })), pin: null, answer: null, sleigh: null,
    trail: [], legs };
  dirty = true;
}
function finish() {
  route = game.stops; best = shorten(route); smart = false; $('trip').hidden = false; clearOvers();
  const a = length(route), b = length(best), sum = (v, t) => el('div', {}, el('b', { textContent: v }), t);
  $('tripText').textContent = `North Pole, ${route.map(s => s.town).join(', ')}, and home again.`;
  const { miss, knew } = game, n = game.stops.length; document.body.dataset.at = 'end'; $('readout').textContent = ''; game = null;
  const swap = el('button', { className: 'plain', type: 'button', ariaPressed: 'false', textContent: 'Shorter route', onclick() { smart = !smart; this.ariaPressed = smart; drawRoute(); } });
  show(el('h2', { textContent: 'Every letter found its home. Merry Christmas!' }),
    el('div', { className: 'sums' }, sum(`${about(a)} km`, 'flown on this trip'), sum(`${about(b)} km`, 'in a smarter order'), sum(`${knew} of ${n}`, 'traditions guessed first try'),
      miss.length ? sum(`${about(d3.median(miss))} km`, 'typical first-pin miss') : sum(`${(a / 40075).toFixed(1)} times`, 'around the Earth')),
    el('div', { className: 'row' }, el('button', { className: 'go', type: 'button', textContent: 'New trip', onclick: home }), a - b > 100 ? swap : '',
      el('button', { className: 'plain', type: 'button', textContent: 'Trip map', onclick: () => $('openBook').click() })));
  drawRoute(); turnTo([route[0].at[0], 25], 1, 1200); chime([72, 76, 79, 84, 79, 84, 88, 91, 96], .11);
}
$('print').onclick = () => print();
$('save').onclick = () => flat.toBlob(b => { const u = URL.createObjectURL(b); el('a', { href: u, download: 'santa-trip.png' }).click(); setTimeout(() => URL.revokeObjectURL(u), 5000); });

function passport() {
  const n = STOPS.filter(s => got.has(s.town)).length;
  $('passText').textContent = n === STOPS.length ? `All ${n} stamps! Santa says you can navigate any time.` : n ? `${n} of ${STOPS.length} stamps so far. They stay here for your next trip.` : `There are ${STOPS.length} stamps to collect, one for every place you find.`;
  $('stamps').replaceChildren(...STOPS.map((s, i) => {
    if (!got.has(s.town)) return el('li', { ariaLabel: 'Not found yet' }, el('span', { textContent: '?' }));
    const li = el('li', { className: 'got' }, el('span', { textContent: s.icon, ariaHidden: 'true' }), s.town);
    li.style.setProperty('--c', ['#c22334', '#1f4fb8', '#14704f', '#7a41bd'][i % 4]); li.style.setProperty('--r', (i * 7 % 5 - 2) + 'deg'); return li;
  }));
}

passport();
/* Country shapes for checking answers and drawing the flat trip map (Natural Earth). */
const ATLAS = { '110m': 'sha384-yOCJ+8ShBm8UDqtAVtAvxTDDf4gXo5edxl/YG0FmVC5OTmqVLl7utuVGBDEeZWHf', '50m': 'sha384-Aw4s9pX1PTPntIYkZ/qV9IYiF5Gv8eTl6Dd/TT56zfO1Wwd+owFwYUuuXNUMrWkc' };
async function loadMap(scale) {
  const r = await fetch(`https://cdn.jsdelivr.net/npm/world-atlas@2.0.2/countries-${scale}.json`, { integrity: ATLAS[scale] });
  if (!r.ok) throw Error(r.status);
  const w = await r.json(), all = w.objects.countries, find = n => all.geometries.find(g => g.properties.name === n);
  /* Natural Earth draws Crimea with Russia; the UN recognises it as part of Ukraine. */
  const ru = find('Russia'), ua = find('Ukraine');
  const at = ru.arcs.findIndex(arcs => d3.geoContains(topojson.feature(w, { type: 'Polygon', arcs }), [34.2, 45.3]));
  if (at >= 0) { ua.arcs = [...(ua.type === 'Polygon' ? [ua.arcs] : ua.arcs), ...ru.arcs.splice(at, 1)]; ua.type = 'MultiPolygon'; }
  return { countries: topojson.feature(w, all).features, borders: topojson.mesh(w, all, (a, b) => a !== b) };
}
const useMap = (m, key) => { ({ countries, borders } = m); for (const s of STOPS) s[key] = m.countries.find(c => c.properties.name === (s.map || s.name)); };
loadMap('50m').then(m => { useMap(m, 'geo'); dirty = true; drawFlat(); }).catch(e => console.warn('Country shapes did not load:', e));
fit(); startScene();
}
