// Page contents. Coordinates are sheet units (600 x 600 per page).
// Each leaf: m = material (board | paper | film | tissue), w = width when the sheet is narrower than the page, f = front (right-hand page), b = back (left-hand page).
// Two languages. tx('English', '中文') is for text on a page; nm('English', '中文') for names and labels that are not on it (alt, aria-label, page names).
const tx = (en, zh) => `<l-en>${en}</l-en><l-zh lang="zh-Hant">${zh}</l-zh>`, nm = (en, zh) => en + '‖' + zh;
const at = (x, y, w, h, cls = '', html = '', style = '') =>
  `<div class="at ${cls}" style="--x:${x};--y:${y};--w:${w};--h:${h};${style}">${html}</div>`;
const pic = (x, y, w, h, src, alt) => at(x, y, w, h, '', `<img src="assets/${src}" alt="${alt}" style="width:100%;height:100%" draggable="false">`);
const crop = (x, y, w, h, src, alt, iw, ix, iy) => at(x, y, w, h, 'crop',
  `<img src="assets/${src}" alt="${alt}" draggable="false" style="width:calc(${iw}*var(--u));left:calc(${ix}*var(--u));top:calc(${iy}*var(--u))">`);

// drawing-sheet frame: open on the spine side for spread pages
function grid(side) {
  const l = side === 'R' ? 0 : 12, r = side === 'L' ? 600 : 588;
  const d = side === 'full' ? 'M12 12H588V588H12Z' : side === 'R' ? 'M0 12H588V588H0' : 'M600 12H12V588H600';
  return `<svg class="grid" viewBox="0 0 600 600" aria-hidden="true"><path d="${d}"/>${side === 'full' ? '' : `<path d="M${l} 546H${r}"/>`}</svg>`;
}
const NAV = [['index', tx('Index', '索引'), 'A-001'], ['project-01', tx('Project 01', '作品 01'), 'MONSTER'], ['project-02', tx('Project 02', '作品 02'), 'Kusama'], ['project-03', tx('Project 03', '作品 03'), 'Don Quixote']];
const tb = (project, title, sheet) => `<div class="tb"><div>
  <span>${project}</span><span>${title}</span><span>${sheet}</span></div>
  <div>${NAV.map(n => `<a href="#${n[0]}">${n[1]}</a>`).join('')}</div></div>`;
const sheet = (side, project, title, no, html, style = '', cls = '') =>
  ({ cls: side + ' ' + cls, no, style, html: grid(side) + html + tb(project, title, no) });
const note = (x, y, w, h, head, ...ps) => at(x, y, w, h, 'note', `<b>${head}</b>${ps.map(p => `<p>${p}</p>`).join('')}`);
const opener = (n, title, kind, facts, no) => sheet('L', title, tx('Opener', '章節頁'), no,
  at(30, 40, 540, 36, 'mid', title) + at(30, 80, 540, 20, 'lab', kind)
  + at(30, 128, 250, 120, '', `<dl>${facts.map(f => `<dt>${f[0]}</dt><dd>${f[1]}</dd>`).join('')}</dl>`)
  + at(14, 292, 580, 246, 'num', n), '--paper:#111;--ink:#fff;--mark:#fff');

const im = (s, alt = '') => `<img src="assets/${s}" alt="${alt}" draggable="false">`;
const film = (no, ...parts) => ({ m: 'film', f: { cls: 'film' + (no.startsWith('A-') ? ' mount' : ''), no, html: parts.map(p => p[0]).join('') }, b: { cls: 'film' + (no.startsWith('A-') ? ' mount' : ''), no, html: parts.map(p => p[1]).join('') } });

// clear sheets carrying a mounted slide; the picture on the back is what the slide looks like from behind
const slide = (k, x, y, w, h, spot = '') => { const back = 600 - x - w, img = (f, a) => `<img src="assets/p01-film${k}${f}.webp" alt="${a}" style="width:100%;height:100%" draggable="false">`;
  return [at(x, y, w, h, 'slide', img('', SLIDES[k]) + (spot && prop(...spot)), `--d:${k * .7}`),
    at(back, y, w, h, 'slide', img('-back', SLIDES[k].replace('‖', ', back‖') + '，背面') + (spot && prop(spot[0], w - spot[1] - spot[3], spot[2], spot[3], spot[4], -spot[5])), `--d:${k * .7}`)]; };
const SLIDES = { 1: nm('Twin sketch, negative', '雙子素描，負片'), 2: nm('Twin sketch, positive', '雙子素描，正片'), 3: nm('Audio cassette', '錄音帶'), 4: nm('Liqueur bonbon', '酒糖'), 5: nm('Name label URASAWA, N.', '姓名標籤 URASAWA, N.') };

// 3D objects. Every one opens in the same viewer: a sheet the size of one page, laid over the page it sits on.
// Add an object: one line here, plus prop('key', x, y, w, h, angle) on the page where it can be clicked.
const PROPS = {
  photo: { name: nm('Johan', '約翰'), no: 'A-102', open: nm('Open the photo of Johan in 3D', '開啟約翰照片的 3D 檢視') },
  cassette: { name: nm('Audio cassette', '錄音帶'), no: 'A-103.3', open: nm('Open the cassette in 3D', '開啟錄音帶的 3D 檢視') },
  jacket: { name: nm('Jacket', '書衣'), no: 'A-301', open: nm('Open the jacket wrapping a book in 3D', '開啟書衣包上書本的 3D 檢視'), jacket: true },
  candy: { name: nm('Liqueur bonbon', '酒糖'), no: 'A-103.4', open: nm('Open the bonbon in 3D', '開啟酒糖的 3D 檢視') },
};
// paper samples: material, name, what it is, sheet number. White on top, grey below.
const PAPERS = [['board', 'Varnished board', '油彩硬卡紙', 'A-208.1', '350–400 g/m²'], ['letterpress', 'Cotton paper', '棉漿紙', 'A-208.2', '300–600 g/m²'],
  ['glass', 'Frosted glass on paper', '磨砂玻璃與光滑紙', 'A-209.1', ''], ['washi', 'Trimmed washi', '裁邊和紙', 'A-209.2', '25–40 g/m²']];
for (const [m, en, zh, no] of PAPERS) for (const [t, te, tz] of [['white', 'white', '偏白'], ['grey', 'grey', '偏灰']])
  PROPS[m + '-' + t] = { name: nm(`${en}, ${te}`, `${zh}　${tz}`), no: no + (t === 'white' ? 'W' : 'G'), open: nm(`Open ${en}, ${te}, in 3D`, `開啟${zh}（${tz}）的 3D 檢視`), paper: [m, t] };

const prop = (key, x, y, w, h, a = 0, inner = '') => at(x, y, w, h, 'spot', `<button class="prop" data-prop="${key}" aria-label="${PROPS[key].open}">${inner}</button>`, `transform:rotate(${a}deg)`);

const spiral = 'M735.34 1190.55C329.22 1190.55 0 861.33 0 455.21C0 203.8 203.8 0 455.21 0C609.92 0 735.34 125.42 735.34 280.13C735.34 376.82 656.95 455.21 560.26 455.21C502.24 455.21 455.21 408.18 455.21 350.16C455.21 311.48 486.56 280.13 525.24 280.13';
const sq = (x, y, s) => `<rect x="${x}" y="${y}" width="${s}" height="${s}"/>`;
const golden = `<svg class="guide" viewBox="0 0 842 1190.55" width="100%" height="100%"><g stroke-opacity=".75">${sq(53.27, 0, 735.34)}${sq(53.27, 735.34, 455.2)}${sq(508.49, 910.42, 280.1)}${sq(613.53, 735.34, 175.1)}${sq(508.49, 735.34, 105)}${sq(508.49, 840.39, 70)}</g><path stroke-width="2" d="${spiral}" transform="matrix(1 0 0 -1 53.27 1190.55)"/></svg>`;
let nine = ''; for (let i = 1; i < 9; i++) nine += `M${432 + 48 * i} 0V648M432 ${72 * i}H864`;
const canon = `<svg class="guide" viewBox="432 0 432 648" width="100%" height="100%"><path stroke-opacity=".38" d="${nine}"/><path d="M432 648L864 0M432 0L864 648M432 324L864 0M576 216V0L432 108L576 216"/><rect x="480" y="72" width="288" height="432" stroke-width="2.2"/><circle cx="648" cy="288" r="216" stroke-opacity=".8"/></svg>`;
const mirror = s => `<div style="width:100%;height:100%;transform:scaleX(-1)">${s}</div>`;

const PW = 365, PX = 205, MW = 344, ML = 256, T = 30, H = 516; // poster and magazine placement
const mag = (side, n, alt, no, title, ...nt) => sheet(side, 'Kusama', title, no,
  pic(side === 'R' ? 0 : ML, T, MW, H, `p02-${n}.jpg`, alt)
  + (nt.length ? note(side === 'R' ? 366 : 36, 44, 196, 400, ...nt) : ''));

// two materials per page on the same ground as A-103; the still image shows until the live sample is ready
const samples = (no, side, list, extra = '') => ({ cls: side, no, html: pic(0, 0, 600, 600, 'p01-ground.webp', '') + list.map(([m, en, zh, , gsm], i) => ['white', 'grey'].map((t, j) =>
  at(30 + 300 * i, 300 * j - 9, 240, 300, 'cell', `<button class="prop" data-prop="${m}-${t}" aria-label="${PROPS[m + '-' + t].open}"><img src="paper-study/posters/${m}-${t}.webp" alt="" loading="lazy" draggable="false"></button>`)).join('')
  + at(61 + 300 * i, 268, 232, 20, 'lab', tx(en, zh) + (gsm && '&emsp;' + gsm))).join('') + extra });

// Flowers: the text sheet is thin translucent paper. --fr / --fl (set by book.js) say how much of the page below it covers, so only that part looks soft.
const PT = MW / 432, pt = (left, x, y, w, h, html, cls = '') => at(left + x * PT, T + y * PT, w * PT, h * PT, cls, html);
const soft = side => at(side === 'R' ? 0 : ML, T, MW, H, 'soft ' + side, im(`p02-soft-${side}.webp`));
const tissue = { m: 'tissue', w: MW / 600,
  f: { cls: 'film tissue', no: 'A-207.1', html: at(0, T, MW, H, 'veil') + pt(0, 48, 71, 117.1, 162, im('p02-portrait.webp', nm('Yayoi Kusama holding dahlias, 1939', '1939 年抱著大理花的草間彌生'))) + pt(0, 0, 0, 432, 648, im('p02-text.webp', nm('Text of Flowers', 'Flowers 內文'))) },
  b: { cls: 'film tissue', no: 'A-207.1', html: at(ML, T, MW, H, 'veil') + pt(ML, 432 - 165.1, 71, 117.1, 162, '', 'blank') + pt(ML, 0, 0, 432, 648, im('p02-text.webp', nm('Text of Flowers, reversed as seen from the back of the thin sheet', 'Flowers 內文，從薄紙背面看是反的')), 'through') } };

// Don Quixote: ten glass slides, one letter each, 1 next to the ground and 10 in front. Positions come from the figure's own units (feet at y = 0).
// [picture, letter, name, words, label x, label y, anchor, picture box, place of its tab in DON QVIXOTE]
const LETTERS = [
  ['hind', 'N', 'the hind legs', ['what stays on the ground'], -47, 44, 'start', [145.88, 334.88, 48, 123.38], 2],
  ['front', 'X', 'the forelegs', ['a step not yet taken'], 122, 58, 'start', [323.63, 334.88, 52.13, 123.38], 6],
  ['body', 'D', 'the horse', ['a ribcage, mostly air'], 0, 82, 'middle', [144, 283.13, 212.63, 72.38], 0],
  ['tail', 'E', 'the tail', ['everything that', 'trails behind'], -150, 122, 'end', [94.88, 296.63, 65.63, 55.5], 9],
  ['neck', 'Q', 'the neck', ['Rocinante,', 'looking ahead'], 230, 176, 'start', [353.63, 253.13, 134.25, 42], 3],
  ['torso', 'I', 'the rider', ['thin, near fifty,', 'upright'], 53, 203, 'start', [224.25, 175.88, 44.25, 128.25], 5],
  ['shield', 'O', 'the shield', ['his great-', 'grandparents\''], -64, 212, 'end', [193.5, 211.88, 56.63, 69.38], 1],
  ['head', 'O', 'the head', ['dried out by reading'], -20, 282, 'end', [238.5, 142.88, 32.63, 35.63], 7],
  ['helm', 'V', 'the helmet', ['pasteboard, tested once'], 53, 312, 'start', [236.63, 115.13, 40.88, 35.63], 4],
  ['lance', 'T', 'the lance', ['aimed at giants'], 150, 254, 'start', [237.75, 201.75, 268.5, 28.88], 8],
];
const letter = ([part, ch, name, words, lx, ly, anchor, [x, y, w, h], tab], k) => {
  const X = lx + 235, Y = 426 - ly, no = 'A-303.' + (k + 1), key = left => at(left, 24 + tab * 55.2, 26, 50, 'tab', `<button aria-label="${ch}: ${name}">${ch}</button>`);
  const face = html => ({ cls: 'film mount letter', no, html });
  return { m: 'film', stay: true,
    f: face(at(x, y, w, h, 'ink', im(`dq-${part}.webp`)) + `<svg class="ink words" viewBox="0 0 560 560" text-anchor="${anchor}"><text x="${X}" y="${Y}">${name}</text>${words.map((t, i) => `<text class="t" x="${X}" y="${Y + 10 * (i + 1)}">${t}</text>`).join('')}</svg>` + key(574)),
    b: face(at(600 - x - w, y, w, h, 'ink', mirror(im(`dq-${part}.webp`))) + key(0)) };
};

// Index: the page itself, and the soft copy that shows through the frosted sheet while it lies on top
const index = pic(0, 0, 600, 600, 'index-ground.webp', '') + grid('R')
  + at(28, 36, 300, 80, 'big', tx('Index', '索引'), 'font-size:calc(84*var(--u))')
  + at(28, 299.5, 542, 236, 'rows', [['project-01', 'index-01.webp', 'MONSTER', tx('Poster', '海報'), 'A-100'], ['project-02', 'index-02.webp', 'Yayoi Kusama', tx('Magazine', '雜誌編排'), 'A-200'], ['project-03', 'index-03.webp', 'Don Quixote', tx('Book cover', '書衣'), 'A-300'], ['about', '', tx('About', '關於'), tx('Contact', '聯絡'), 'Z-001']]
    .map(r => `<a href="#${r[0]}">${r[1] ? im(r[1]) : '<em></em>'}<span><strong>${r[2]}</strong><span class="lab">${r[3]}</span></span><span class="lab">${r[4]}</span></a>`).join(''))
  + tb(tx('Portfolio', '作品集'), tx('Index', '索引'), 'A-001');

const LEAVES = [
  { m: 'board', f: { cls: 'cover', no: nm('Cover', '封面'), html:
      `<div class="board"></div>${grid('full')}<div class="win"></div>`
      + at(30, 34, 9, 9, 'sq') + at(48, 31, 230, 40, 'lab', tx('Digital Publishing &amp; Design', '數位出版與設計'))
      + `<button id="title" class="at rise" style="--x:26;--y:424;--w:366;--h:148" aria-expanded="false" aria-controls="jack">${tx('Selected<br>Works', '作品<br>選集')}</button>`
      + at(392, 512, 178, 58, 'lab meta rise', '2026<br>YOUNING TSO<br>' + tx('Taipei, Taiwan', '台灣台北'))
      + `<div class="jack" id="jack"><div>${NAV.map(n => `<a href="#${n[0]}"><span class="lab">${n[2]}</span>${n[1]}</a>`).join('')}</div></div>` },
    b: { cls: 'dark hole', no: nm('Inside cover', '封面內側'), html: `<div class="board"></div><div class="win"></div>` } },

  // one clear sheet with a frosted finish between the cover and the index
  { m: 'film', frost: true, f: { cls: 'film matte', no: nm('Frosted sheet', '磨砂頁'), html: at(0, 0, 600, 600, 'frosted') }, b: { cls: 'film matte', no: nm('Frosted sheet', '磨砂頁'), html: at(0, 0, 600, 600, 'frosted') } },

  { m: 'paper', f: { cls: 'R', no: 'A-001', style: '--hair:rgb(18 18 18/.26)', html: index + `<div class="haze" aria-hidden="true" inert><div>${index}</div></div>` },
    b: opener('01', 'MONSTER', tx('Poster', '海報'), [[tx('Format', '格式'), '842 × 1191 pt'], [tx('Ratio', '比例'), tx('Golden, 1:1.618', '黃金比例 1:1.618')]], 'A-100') },

  film(nm('Golden ratio', '黃金比例'), [at(PX, T, PW, H, '', golden), at(600 - PX - PW, T, PW, H, '', mirror(golden))]),

  { m: 'paper', f: sheet('R', 'MONSTER', tx('Poster', '海報'), 'A-101',
      pic(PX, T, PW, H, 'p01-poster.jpg', nm('Poster for a MONSTER original art exhibition', 'MONSTER 原畫展海報')) + note(30, 44, 158, 380, tx('Golden ratio', '黃金比例'), tx('Six successive golden rectangles divide the layout. The main axis falls at x&nbsp;=&nbsp;508.5.', '版面由六個連續的黃金矩形切出，主軸落在 x = 508.5。'))),
    b: sheet('L', 'MONSTER', tx('Johan', '約翰'), 'A-102', pic(199, T, 401, H, 'p01-johan.webp', nm('Johan, his face covered by torn paper that reads jmenuješ?', '臉被撕紙遮住的約翰，紙上寫著 jmenuješ?'))
      + prop('photo', 199, T, 401, H, 0, '<img class="boil" src="assets/p01-johan-boil.gif" alt="" loading="lazy" draggable="false">')) },

  // A-103: five clear sheets over the ground, 5 in front and 1 next to the ground
  film('A-103.5', slide(5, 287.5, 405.56, 253.33, 113.06)),
  film('A-103.4', slide(4, 281.94, 301.67, 248.06, 141.39, ['candy', 21, 20, 116, 78, -12])),
  film('A-103.3', slide(3, 50.28, 306.39, 251.67, 205.56, ['cassette', 59, 20, 170, 109, 1.2])),
  film('A-103.2', slide(2, 283.06, 108.89, 288.61, 247.78)),
  film('A-103.1', slide(1, 22.5, 84.17, 290, 228.33)),

  { m: 'paper', f: { cls: 'R', no: 'A-103', html: pic(0, 0, 600, 600, 'p01-ground.webp', '') },
    b: opener('02', 'Yayoi Kusama', tx('Magazine', '雜誌編排'), [[tx('Format', '格式'), '432 × 648 pt'], [tx('Pages', '頁數'), tx('7', '7 頁')], [tx('Type area', '版心'), 'Van de Graaf, 9 × 9']], 'A-200') },

  { m: 'paper', f: mag('R', 1, nm('Opening page of the Kusama feature', 'Kusama 專題開場頁'), 'A-201', tx('Opener', '開場頁')),
    b: mag('L', 2, nm('Infinity Nets, left page', 'Infinity Nets 左頁'), 'A-202', 'Infinity Nets') },

  film('Van de Graaf', [at(0, T, MW, H, '', canon), at(ML, T, MW, H, '', mirror(canon))]),

  { m: 'paper', f: mag('R', 3, nm('Infinity Nets, right page', 'Infinity Nets 右頁'), 'A-203', 'Infinity Nets', tx('Van de Graaf canon', 'Van de Graaf 版心'), tx('The type area is 288 wide and 432 high, 2:3 like the page.', '版心寬 288、高 432，與頁面同為 2:3。'), tx('The circle is as wide as the page and as tall as the type area.', '內圓直徑等於頁寬，也等於版心高度。')),
    b: mag('L', 4, nm('Fashion, left page', 'Fashion 左頁'), 'A-204', 'Fashion') },
  { m: 'paper', f: mag('R', 5, nm('Fashion, right page', 'Fashion 右頁'), 'A-205', 'Fashion'),
    b: sheet('L', 'Kusama', 'Flowers', 'A-206', pic(ML, T, MW, H, 'p02-6.jpg', nm('Flowers, left page', 'Flowers 左頁')) + soft('L')) },

  tissue,

  { m: 'paper', f: sheet('R', 'Kusama', 'Flowers', 'A-207', pic(0, T, MW, H, 'p02-flower.webp', nm('Flowers, right page', 'Flowers 右頁')) + soft('R')),
    b: samples('A-208', 'L', PAPERS.slice(0, 2)) },
  { m: 'paper', f: samples('A-209', 'R', PAPERS.slice(2), at(61, 573, 478, 20, 'lab credit',
      tx('Dahlia photo: ', '大理花照片：') + '<a href="https://www.flickr.com/photos/vultilion/6056698931/" target="_blank" rel="noopener">vultilion</a>' + tx(', ', '，') + '<a href="https://creativecommons.org/licenses/by/2.0/" target="_blank" rel="noopener">CC BY 2.0</a>' + tx(', cropped, in black and white', '，已裁切並轉黑白'))),
    b: opener('03', 'Don Quixote', tx('Book cover', '書衣'), [[tx('Format', '格式'), '210 × 297 mm'], [tx('Spine', '書背'), '42 mm'], [tx('Viewing angle', '設計視角'), '35°']], 'A-300') },

  { m: 'paper', f: sheet('R', 'Don Quixote', tx('Jacket', '書衣'), 'A-301',
      prop('jacket', 6, 46, 588, 466, 0, `<img class="still" src="assets/dq-jacket.webp" alt="${nm('The jacket laid flat', '攤平的書衣')}" draggable="false">`)),
    b: sheet('L', 'Don Quixote', tx('Title', '標題字'), 'A-302',
      at(12, 12, 588, 534, 'live3d', `<button class="act" data-act="word" aria-label="${nm('Wake the letters into a knight', '喚醒字母，組成騎士')}"><img src="assets/dq-word.webp" alt="${nm('The letters DON QVIXOTE lying flat', '平躺的字母 DON QVIXOTE')}" draggable="false"></button>`).replace('class="', 'id="word" class="')) },
  { m: 'paper', f: sheet('R', 'Don Quixote', tx('Live tilt', '視角'), 'D-301',
      at(0, 30, 570, 312, 'table', im('p01-ground.webp') + '<div></div>', 'overflow:hidden')
      + at(30, 356, 250, 30, 'ctl line', `<input id="tilt" type="range" min="25" max="90" value="35" aria-label="${nm('Viewing angle', '視線角度')}"><output id="tiltv" for="tilt">35°</output>`)
      + at(300, 352, 270, 180, '', '<pre class="ruled">tilt.oninput = () => {\n  const a = <b id="tiltc">35</b>;\n  cover.style.transform =\n    `rotateX(${<b>90 - a</b>}deg)`;\n};</pre>')),
    b: { cls: 'L', no: 'A-303', html: pic(0, 0, 600, 600, 'p01-ground.webp', '') + '<button class="at txt" id="restack" style="--x:42;--y:556;--w:150;--h:28" hidden>' + tx('Restack all', '全部疊回') + '</button>' } },

  // A-303: ten letter slides. Once they are all turned, the afterimage they leave runs across both pages (#ghost)
  ...LETTERS.map(letter).reverse(),

  { m: 'paper', f: { cls: 'R', no: 'A-303', html: pic(0, 0, 600, 600, 'p01-ground.webp', '')
      + at(0, 0, 600, 600, 'echo', `<button class="act" data-act="ghost" aria-label="${nm('Wake the afterimage', '喚醒殘影')}"><img src="assets/dq-afterimage.webp" alt="${nm('Afterimage left by the knight', '騎士留下的殘影')}" draggable="false"></button>`)
      + '<button class="at txt right" id="turnall" style="--x:408;--y:556;--w:150;--h:28"></button>' },
    b: sheet('L', 'Don Quixote', tx('Scenes/Iterations', '場景／版本'), 'D-302',
      [['noon', 'noon', '正午'], ['sunset', 'sunset', '夕陽'], ['fire', 'burning sky', '火燒天空'], ['empty', 'the empty plain', '空無一人的平原']].map((v, i) =>
        pic(42 + (i % 2) * 264, 30 + (i / 2 | 0) * 222, 252, 210, `dq-photo-${v[0]}.webp`, nm('La Mancha made of paper, ' + v[1], '紙做的拉曼查，' + v[2]))).join('')
      + [['v5', '1.5'], ['v6', '1.6'], ['v7', '1.7'], ['v8', '1.8'], ['v9', '1.9'], ['wrap', '1.10']].map((v, i) =>
        at(42 + i * 87.2, 476, 80, 51.8, 'edge', im(`p03-${v[0]}.jpg`, nm('Jacket, version ' + v[1], '書衣第 ' + v[1] + ' 版')))).join('')) },
  { m: 'paper', f: sheet('R', tx('Portfolio', '作品集'), tx('About', '關於'), 'Z-001',
      at(28, 36, 420, 80, 'big', tx('About', '關於'), 'font-size:calc(84*var(--u))') + at(28, 300, 262, 200, 'note', '<b>YOUNING TSO</b><p>' + tx('Currently working.', '目前有在工作。') + '</p>')
      + at(296, 302, 276, 200, '', `<dl><dt>${tx('Location', '地點')}</dt><dd>${tx('Taipei, Taiwan', '台灣台北')}</dd><dt>${tx('Email', '信箱')}</dt><dd><a href="mailto:ox3ph4m@icloud.com">ox3ph4m@icloud.com</a></dd></dl>`)),
    b: sheet('L', tx('Portfolio', '作品集'), tx('Physics', '物理模擬'), 'Z-002',
      at(30, 38, 400, 40, 'mid', tx('Paper feel', '紙的手感')) + at(30, 92, 540, 150, 'plot', im('p01-ground.webp') + '<canvas id="plot" style="width:100%;height:100%"></canvas>')
     
      + [['stiff', tx('Stiffness', '紙張剛性'), .5, 0, 1], ['grav', tx('Gravity', '重力'), 1, .2, 2.4], ['drag', tx('Air resistance', '空氣阻力'), .5, 0, 1], ['speed', tx('Turning speed', '翻頁速度'), 1, .3, 2]].map((c, i) =>
        at(30 + (i % 2) * 282, 288 + (i / 2 | 0) * 84, 256, 60, 'ctl', `<label for="${c[0]}">${c[1]}</label><output id="${c[0]}v">${c[2]}</output><input id="${c[0]}" type="range" min="${c[3]}" max="${c[4]}" step=".05" value="${c[2]}">`)).join('')
      + `<button class="at btn" id="try" style="--x:30;--y:474;--w:256;--h:44">${tx('Turn a page like this', '用這個手感翻頁')}</button><button class="at btn" id="reset" style="--x:312;--y:474;--w:256;--h:44">${tx('Reset', '恢復預設')}</button>`) },
  { m: 'board', f: { cls: 'dark', no: nm('Inside back', '封底內側'), html: '<div class="board"></div>' },
    b: { cls: 'solo full', no: nm('Back cover', '封底'), html: grid('full') + at(28, 424, 500, 148, 'big', tx('Thank<br>you.', '謝謝。'), 'font-size:calc(84*var(--u))') + at(30, 34, 9, 9, 'sq') + at(48, 31, 300, 40, 'lab', 'YOUNING TSO<br>ox3ph4m@icloud.com') } },
];
// named places: leaves turned, and which side to look at in single-page mode
const on = no => { const i = LEAVES.findIndex(l => l.f.no === no); return i < 0 ? [LEAVES.findIndex(l => l.b.no === no) + 1, 'L'] : [i, 'R']; };
const PLACES = { cover: [0, 'R'], index: on('A-001'), 'project-01': on('A-100'), 'project-02': on('A-200'), 'project-03': on('A-300'), about: on('Z-001'), end: [LEAVES.length, 'L'] };
