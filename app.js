'use strict';

const books = window.CATALOG;
const lessons = window.LESSONS;
const bookById = new Map(books.map(book => [book.id, book]));
const lessonById = new Map(lessons.map(lesson => [lesson.id, lesson]));
const total = books.reduce((count, book) => count + book.pages.length, 0);
const main = document.querySelector('#main');
const query = document.querySelector('#query');
const dialog = document.querySelector('#zoom');
const zoomImage = document.querySelector('#zoom-image');
const state = { category: '全部', angle: 0, tile: 0, side: '', scale: 0, limit: 45, lastRoute: '', search: null };

function readStore(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
  catch { return fallback; }
}

function saveStore(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); }
  catch { /* Private browser mode can disable local storage. */ }
}

const saved = new Set(readStore('hair-atlas-saved', []));
let recent = readStore('hair-atlas-recent', null);

function esc(value) {
  return String(value ?? '').replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[char]);
}

function src(book, page) {
  return 'assets/' + book.id + '/' + String(page.n ?? page).padStart(3, '0') + '.webp';
}

function pagePath(book, page) {
  return '#page/' + book.id + '/' + (page.n ?? page);
}

function lessonPath(lesson, page) {
  return '#lesson/' + lesson.id + (page ? '/' + page : '');
}

function reference(book, page) {
  return book.file + ' · ' + (page.p ? '原书第 ' + page.p + ' 页 · ' : '') + '源 PDF 第 ' + page.s + ' 页';
}

function crumbs(entries) {
  return '<div class="crumb">' + entries.map(([label, href]) =>
    href ? '<a href="' + href + '">' + esc(label) + '</a>' : '<span>' + esc(label) + '</span>'
  ).join('<span aria-hidden="true">/</span>') + '</div>';
}

function picture(url, alt, loading = 'lazy') {
  return '<img src="' + esc(url) + '" alt="' + esc(alt) + '" loading="' + loading + '" decoding="async">';
}

function interactiveImage(url, caption, slide = false) {
  return '<div class="media' + (slide ? ' slide' : '') + '"><button type="button" data-image="' + esc(url) +
    '" data-caption="' + esc(caption) + '" aria-label="放大查看' + esc(caption) + '">' +
    picture(url, caption, 'eager') + '</button><span class="media-hint">点击放大</span></div>';
}

function spreadTabs(page) {
  if (!page.wide) return '';
  return '<div class="tabs" aria-label="扫描跨页">' +
    [['','整张跨页'],['right','右半页'],['left','左半页']].map(([side,label]) =>
      '<button type="button" data-side="' + side + '" aria-pressed="' + (side === state.side) + '">' + label + '</button>'
    ).join('') + '</div>';
}

function scanImage(book, page, title) {
  const file = src(book,page);
  return interactiveImage(state.side ? file.replace('.webp','-' + state.side + '.webp') : file,title,true) + spreadTabs(page);
}

function favorite(url) {
  return '<button type="button" class="btn outline" data-save="' + esc(url) + '" aria-pressed="' +
    saved.has(url) + '">' + (saved.has(url) ? '已收藏' : '收藏') + '</button>';
}

function miniStrip(items, active, skill) {
  return '<div class="thumb-row" aria-label="' + (skill === 'angle' ? '照片角度' : '照片步骤') + '">' +
    items.map((item, index) => '<button type="button" data-' + skill + '="' + index + '" aria-pressed="' +
      (active === index) + '">' + picture(item.img, '') + '<span>' + esc(item.label) + '</span></button>').join('') +
    '</div>';
}

function lessonCard(lesson) {
  return '<a class="card" href="' + lessonPath(lesson) + '"><div class="card-picture">' +
    picture(lesson.gallery[0].img, lesson.name) + '</div><div class="card-copy"><span class="card-label">' +
    esc(lesson.tag) + '</span><h3>' + esc(lesson.name) + '</h3><p>' + esc(lesson.desc) + '</p></div></a>';
}

function explore() {
  const featured = ['bob1', 'cut2', 'perm6'].map(id => lessonById.get(id));
  const picks = lessons.filter(lesson => state.category === '全部' || bookById.get(lesson.id).kind === state.category);
  return '<section class="hero"><div class="hero-copy"><h1>剪裁与烫发图解</h1>' +
    '<p>按发型和技法找案例，切换照片角度，边看示范边读中文。收录 ' + books.length + ' 册教材、' +
    total.toLocaleString('zh-CN') + ' 个扫描页。</p>' +
    '<a class="btn lime" href="' + lessonPath(featured[0]) + '">看水平波波头</a></div>' +
    '<div class="hero-figures">' + featured.map(lesson => '<a href="' + lessonPath(lesson) +
      '">' + picture(lesson.gallery[0].img, lesson.name, 'eager') +
      '<span>' + esc(lesson.tag) + '</span></a>').join('') + '</div></section>' +
    '<section><div class="section-head"><div><h2>按发型看图解</h2>' +
    (recent ? '<a class="meta" href="' + esc(recent.url) + '">继续阅读 · ' + esc(recent.label) + '</a>' : '') +
    '</div><div class="tabs" aria-label="筛选发型">' + ['全部','剪裁','烫发'].map(kind =>
       '<button type="button" data-kind="' + kind + '" aria-pressed="' + (state.category === kind) + '">' +
       kind + '</button>').join('') + '</div></div><div class="grid">' +
    picks.map(lessonCard).join('') + '</div></section>';
}

function collection() {
  return '<div class="section-head"><div><h1>分册</h1><p class="meta">' +
    books.length + ' 册 · ' + total + ' 个扫描页</p></div></div><div class="grid">' +
    books.map(book => '<a class="card" href="#book/' + book.id + '"><div class="card-picture book" style="--hue:' +
    esc(book.color) + '">' + picture(src(book, book.cover), book.file + '封面') +
    '</div><div class="card-copy"><span class="card-label">' + esc(book.file) + '</span><h3>' +
    esc(book.name) + '</h3><p>' + book.pages.length + ' 个扫描页 · ' + book.kind + '</p></div></a>').join('') + '</div>';
}

function bookView(book) {
  const marks = book.sections.filter(([n]) => n > 1);
  const sectionLinks = marks.map(([n, label]) => '<a href="' + pagePath(book,n) + '">' + esc(label) + '</a>').join('');
  const tiles = book.pages.map(page => '<a class="page-tile" href="' + pagePath(book,page) + '">' +
    picture(src(book,page),'') + '<strong>' + esc(page.t) + '</strong><div class="meta">' +
    (page.p ? '原书 ' + page.p + ' · ' : '') + '源 PDF ' + page.s + '</div></a>').join('');
  const file = '../../' + encodeURIComponent(book.file + '·简体中文对照版.pdf');
  return crumbs([['分册','#collection'],[book.file]]) +
    '<div class="page-heading"><div><h1>' + esc(book.name) + '</h1><p>' + esc(book.file) + ' · ' +
    book.pages.length + ' 个扫描页</p></div><a class="btn outline" href="' + lessonPath(lessonById.get(book.id)) + '">看图解</a></div>' +
    '<div class="book-layout"><aside class="book-menu pane"><h2>章节</h2>' + sectionLinks +
    (location.protocol === 'file:' ? '<a href="' + file + '" target="_blank" rel="noopener">打开对照 PDF</a>' : '') +
    '</aside><section class="page-grid" aria-label="全部扫描页">' + tiles + '</section></div>';
}

function pageHeading(label, sub, current) {
  return '<div class="page-heading"><div><h1>' + esc(label) + '</h1><p>' + esc(sub) +
    '</p></div>' + favorite(current) + '</div>';
}

function paragraphs(lines) {
  const joined = [];
  for (const raw of lines) {
    const line = raw.trim();
    if (!line) continue;
    const previous = joined.at(-1);
    if (previous?.length > 27 && /[\u3400-\u9fff！？，]/.test(line[0]) &&
        !/[。！？”》）.)]$/.test(previous) && !/^(原图|第\s*\d\s*章)/.test(line)) {
      joined[joined.length - 1] += line;
    } else {
      joined.push(line);
    }
  }
  return joined.map(line => {
    const numbered = line.match(/^(\d{1,3})[.、]\s*(.+)$/);
    if (numbered) return '<div class="numbered"><span>' + numbered[1] + '</span><span>' + esc(numbered[2]) + '</span></div>';
    return '<p>' + esc(line) + '</p>';
  }).join('');
}

function transcript(book, page, tile) {
  const base = '<div class="read-head"><h2>中文说明</h2><span class="meta">源 PDF 第 ' + page.s + ' 页</span></div>';
  if (tile) {
    const caption = tile.caption ?? page.text.find(line => line.trim().startsWith(tile.label + '.'));
    if (caption) return '<section class="pane read-text">' + base + paragraphs([caption]) +
      '<details><summary>本页完整说明</summary>' + paragraphs(page.text) + '</details></section>';
  }
  let body;
  if (page.columns?.every(col => col.length)) {
    body = (state.side !== 'left' ? '<h3>原图右页</h3>' + paragraphs(page.columns[0]) : '') +
      (state.side !== 'right' ? '<h3>原图左页</h3>' + paragraphs(page.columns[1]) : '');
  } else {
    body = paragraphs(page.text);
  }
  return '<section class="pane read-text">' + base + (body || '<p class="meta">此页以原书图片为主。</p>') + '</section>';
}

function stepIndex(lesson, current) {
  const book = bookById.get(lesson.id);
  const titles = new Map(lesson.steps);
  const [start, end] = lesson.range;
  return '<section class="pane"><h2>操作图解</h2><div class="step-list">' +
    lesson.steps.map(([n,title]) => '<a ' + (n === current ? 'aria-current="step" ' : '') +
      'href="' + lessonPath(lesson,n) + '">' + esc(title) + '</a>').join('') +
    '</div><details style="margin-top:12px"><summary>查看本案例全部扫描页</summary><div class="step-list">' +
    book.pages.slice(start - 1, end).map(page => '<a href="' + lessonPath(lesson,page.n) + '">' +
      (page.p ? '原书 ' + page.p : '扫描 ' + page.s) + ' · ' +
      esc(titles.get(page.n) ?? page.t) + '</a>').join('') + '</div></details></section>';
}

function renderLesson(lesson, num, demo) {
  const book = bookById.get(lesson.id);
  const page = book.pages[num - 1];
  const current = lessonPath(lesson, page?.n);
  const trail = crumbs([['图解','#explore'],[book.file,'#book/' + book.id],[lesson.name]]);
  const hasDemo = lesson.id==='bob1' && window.Bob3D;
  if (demo && hasDemo) {
    return crumbs([['图解','#explore'],[lesson.name,lessonPath(lesson)],['3D 动画']]) +
      pageHeading('水平波波头 · 3D 动画','从定点、连线、拉出发片，到剪齐和检查底线。',demoPath(lesson)) +
      window.Bob3D.markup();
  }
  if (!page) {
    const angle = lesson.gallery[state.angle];
    return trail + pageHeading(lesson.name,lesson.desc,current) +
      (hasDemo ? '<div class="bob-entry"><a class="btn" href="' + demoPath(lesson) +
        '">打开 3D 动画</a><span>转动头模，对照原书点位和剪裁步骤。</span></div>' : '') +
      '<div class="workbench"><section class="media-pane" aria-label="多角度成品照片">' +
      interactiveImage(angle.img,lesson.name + ' · ' + angle.label) +
      miniStrip(lesson.gallery,state.angle,'angle') +
      '<div class="tools"><a class="btn outline" href="' + pagePath(book,lesson.result) + '">成品原书图</a>' +
      '<button type="button" data-shift="-1">上一个角度</button><button type="button" data-shift="1">下一个角度</button></div>' +
      '</section><div class="details"><section class="pane"><h2>多角度成品</h2><p class="meta">' +
      esc(reference(book, book.pages[lesson.result - 1])) + '</p></section>' +
      stepIndex(lesson) + '</div></div>';
  }
  const zoomable = lesson.tiles[String(page.n)];
  const tile = state.tile > 0 ? zoomable?.[state.tile - 1] : undefined;
  const title = new Map(lesson.steps).get(page.n) ?? page.t;
  return trail + pageHeading(title,reference(book,page),current) + '<div class="workbench"><section class="media-pane">' +
    (tile ? interactiveImage(tile.img,'照片 ' + tile.label) : scanImage(book,page,title)) +
    (zoomable ? miniStrip([{img:src(book,page),label:'整页'}, ...zoomable],state.tile,'tile') : '') +
    '<div class="tools"><a class="btn outline" href="' + lessonPath(lesson) +
    '">看成品角度</a><a class="btn outline" href="' + pagePath(book,page) + '">原书上下页</a></div></section><div class="details">' +
    transcript(book,page,tile) + stepIndex(lesson,page.n) + '</div></div>';
}

function demoPath(lesson) {
  return lessonPath(lesson) + '/3d';
}

function reader(book, page) {
  const previous = book.pages[page.n - 2];
  const next = book.pages[page.n];
  const nav = '<div class="pager">' +
    (previous ? '<a class="btn outline" href="' + pagePath(book,previous) + '">上一页</a>' : '<span></span>') +
    '<a class="btn outline" href="#book/' + book.id + '">本册目录</a>' +
    (next ? '<a class="btn outline" href="' + pagePath(book,next) + '">下一页</a>' : '<span></span>') +
    '</div>';
  return crumbs([['分册','#collection'],[book.file,'#book/' + book.id],[page.p ? '原书第 ' + page.p + ' 页' : '扫描页']]) +
    pageHeading(page.t,reference(book,page),pagePath(book,page)) + '<div class="workbench"><section class="media-pane">' +
    scanImage(book,page,page.t) + nav + '</section><div class="details">' + transcript(book,page) + '</div></div>';
}

function searchView(term) {
  const clean = term.toLowerCase().split(/\s+/).filter(Boolean);
  if (!clean.length) return '<div class="pane"><h1>搜索</h1><p>试试“齐长”“偏拉”或“烫发杠”。</p></div>';
  if (state.search?.term !== term) {
    const results = [];
    for (const book of books) {
      for (const page of book.pages) {
        const heading = (book.file + ' ' + book.name + ' ' + page.t).toLowerCase();
        const copy = page.text.join('');
        const target = heading + copy.toLowerCase();
        if (!clean.every(token => target.includes(token))) continue;
        const pos = Math.max(0, copy.toLowerCase().indexOf(clean[0]) - 18);
        const snippet = copy.slice(pos,pos + 145);
        results.push({book,page,snippet,rank:clean.filter(token => heading.includes(token)).length});
      }
    }
    results.sort((a,b) => b.rank - a.rank);
    state.search = {term,results};
  }
  const hits = state.search.results;
  const rows = hits.slice(0,state.limit).map(({book,page,snippet}) => '<a class="result" href="' +
      pagePath(book,page) + '"><strong>' + esc(page.t) + '</strong><span class="meta">' +
      esc(reference(book,page)) + '</span><p>' + esc(snippet) + '</p></a>').join('');
  return '<div class="section-head"><div><h1>搜索结果</h1><p class="meta">“' + esc(term) + '” · ' +
    hits.length + ' 个扫描页</p></div></div><section class="pane">' +
    (rows || '<p>没有找到相关页。可以试一个较短的关键词。</p>') +
    (hits.length > state.limit ? '<button class="btn outline" type="button" data-more style="margin-top:14px">显示更多</button>' : '') +
    '</section>';
}

function savedView() {
  const rows = [];
  for (const url of saved) {
    const [view,id,n] = url.slice(1).split('/');
    const book = bookById.get(id);
    const page = book?.pages[Number(n) - 1];
    if (!book || (view === 'page' && !page)) continue;
    const title = page?.t ?? lessonById.get(id).name;
    rows.push('<li><a href="' + esc(url) + '">' + esc(title) + '</a><div class="meta">' +
      esc(page ? reference(book,page) : book.file) + '</div></li>');
  }
  return '<div class="section-head"><h1>收藏</h1></div><section class="pane">' +
    (rows.length ? '<ul class="saved-list">' + rows.join('') + '</ul>' : '<p>在图解或扫描页上点“收藏”，下次可以从这里打开。</p>') +
    '</section>';
}

function currentRoute() {
  const raw = location.hash.slice(1);
  const [view,id,num] = raw.split('/');
  if (view === 'search') {
    try { return {view,term:decodeURIComponent(raw.slice(7))}; }
    catch { return {view,term:''}; }
  }
  return {view:view || 'explore',id,num:Number(num),demo:num==='3d'};
}

function render({keepPosition = false} = {}) {
  const {view,id,num,term,demo} = currentRoute();
  const route = location.hash || '#explore';
  const changed = state.lastRoute !== route;
  if (changed) {
    state.angle = 0;
    state.tile = 0;
    state.side = '';
    state.limit = 45;
    state.lastRoute = route;
  }
  const book = bookById.get(id);
  const lesson = lessonById.get(id);
  const page = book?.pages[num - 1];
  const views = {
    explore, collection, saved:savedView,
    search:() => searchView(term),
    book:() => book ? bookView(book) : explore(),
    lesson:() => lesson ? renderLesson(lesson,num,demo) : explore(),
    page:() => page ? reader(book,page) : explore()
  };
  main.innerHTML = (views[view] ?? explore)();
  window.Bob3D?.mount(main.querySelector('.bob-lab'));
  if (changed && !keepPosition) window.scrollTo({top:0,behavior:'instant'});
  query.value = view === 'search' ? term : '';
  for (const item of document.querySelectorAll('[data-nav]')) {
    const active = item.dataset.nav === ({book:'collection',page:'collection',lesson:'explore'}[view] || view);
    if (active) item.setAttribute('aria-current','page');
    else item.removeAttribute('aria-current');
  }
  if (changed && (view === 'page' && page || view === 'lesson' && lesson)) {
    recent = {url:route,label:page?.t ?? lesson.name};
    saveStore('hair-atlas-recent',recent);
  }
  document.title = (main.querySelector('h1')?.textContent ?? '发型图解馆') + ' · 发型图解馆';
}

function replaceMedia(control, index) {
  if (control === 'angle') state.angle = index;
  else state.tile = index;
  render({keepPosition:true});
  main.querySelector('[data-' + control + '="' + index + '"]')?.focus({preventScroll:true});
}

function fitZoom() {
  state.scale = 0;
  zoomImage.classList.add('fit');
  zoomImage.style.width = '';
}

function showZoom(url, text) {
  fitZoom();
  zoomImage.src = url;
  zoomImage.alt = text;
  document.querySelector('#zoom-title').textContent = text;
  dialog.showModal();
}

main.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;
  const data = button.dataset;
  if (data.kind) {
    state.category = data.kind;
    render({keepPosition:true});
    main.querySelector('[data-kind="' + data.kind + '"]')?.focus({preventScroll:true});
  } else if (data.angle !== undefined) replaceMedia('angle',Number(data.angle));
  else if (data.tile !== undefined) replaceMedia('tile',Number(data.tile));
  else if (data.side !== undefined) {
    state.side = data.side;
    render({keepPosition:true});
    main.querySelector('[data-side="' + data.side + '"]')?.focus({preventScroll:true});
  }
  else if (data.shift) {
    const count = lessonById.get(currentRoute().id).gallery.length;
    replaceMedia('angle', (state.angle + Number(data.shift) + count) % count);
  } else if (data.image) showZoom(data.image,data.caption);
  else if (data.save) {
    if (saved.has(data.save)) saved.delete(data.save);
    else saved.add(data.save);
    saveStore('hair-atlas-saved',[...saved]);
    button.setAttribute('aria-pressed',String(saved.has(data.save)));
    button.textContent = saved.has(data.save) ? '已收藏' : '收藏';
  } else if (data.more !== undefined) {
    state.limit += 45;
    render({keepPosition:true});
  }
});

document.querySelector('#lookup').addEventListener('submit',event => {
  event.preventDefault();
  const term = query.value.trim();
  if (term) location.hash = 'search/' + encodeURIComponent(term);
});

document.querySelector('.skip').addEventListener('click',event => {
  event.preventDefault();
  main.focus();
});

dialog.addEventListener('click',event => {
  const action = event.target.closest('button')?.dataset.zoom;
  if (action === 'close' || event.target === dialog) dialog.close();
  else if (action === 'reset') fitZoom();
  else if (action === 'more' || action === 'less') {
    const current = state.scale || zoomImage.getBoundingClientRect().width;
    state.scale = Math.max(220,Math.min(4000, current * (action === 'more' ? 1.3 : .77)));
    zoomImage.classList.remove('fit');
    zoomImage.style.width = state.scale + 'px';
  }
});

window.addEventListener('hashchange',() => render());
document.addEventListener('keydown',event => {
  if (dialog.open || event.altKey || event.ctrlKey || event.metaKey || event.target.closest('input,button,textarea,select')) return;
  if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
  const {view,id,num,demo} = currentRoute();
  const step = event.key === 'ArrowLeft' ? -1 : 1;
  if (view === 'lesson' && !num && !demo && lessonById.has(id)) {
    const count = lessonById.get(id).gallery.length;
    event.preventDefault();
    replaceMedia('angle',(state.angle + step + count) % count);
  }
  if (view === 'page' && bookById.get(id)?.pages[num + step - 1]) {
    event.preventDefault();
    location.hash = pagePath(bookById.get(id),num + step);
  }
});
render();
