(function () {
  'use strict';
  var LV = window.LEVELS, EX = window.EXTRAS, ORDER = ['A1', 'A2', 'B1', 'B2'];
  var app = document.getElementById('app');
  var progress = load();
  var fc = { words: [], i: 0, flip: false };
  var testState = null;

  function load() {
    var p = {};
    try { p = JSON.parse(localStorage.getItem('dg_progress') || '{}'); } catch (e) { p = {}; }
    p.hw = p.hw || {}; p.test = p.test || {}; p.known = p.known || {};
    return p;
  }
  function save() { try { localStorage.setItem('dg_progress', JSON.stringify(progress)); } catch (e) {} }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function norm(s) {
    return String(s).toLowerCase().trim().replace(/[.!?,;]+$/, '').replace(/\s+/g, ' ')
      .replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss');
  }
  function shuffle(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function pair(s) { var i = s.indexOf('|'); return [s.slice(0, i), s.slice(i + 1)]; }

  /* Lesson explanations are HTML written in the admin panel. Before showing them we
     keep only a small allow-list of harmless tags and attributes, so a mistake or a
     hacked admin account can never inject scripts into students' browsers. */
  var OK_TAGS = { P: 1, B: 1, I: 1, U: 1, STRONG: 1, EM: 1, UL: 1, OL: 1, LI: 1, BR: 1, H3: 1, H4: 1, SPAN: 1, SMALL: 1, CODE: 1, HR: 1, TABLE: 1, THEAD: 1, TBODY: 1, TR: 1, TH: 1, TD: 1, A: 1 };
  function clean(html) {
    var doc = new DOMParser().parseFromString('<body>' + String(html == null ? '' : html), 'text/html');
    (function walk(node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (c) {
        if (c.nodeType === 3) return;
        if (c.nodeType !== 1 || !OK_TAGS[c.tagName]) { node.removeChild(c); return; }
        Array.prototype.slice.call(c.attributes).forEach(function (a) {
          var n = a.name.toLowerCase(), v = a.value;
          var keep = (n === 'class' && c.tagName === 'TABLE' && v === 'tbl') ||
            ((n === 'colspan' || n === 'rowspan') && /^\d{1,2}$/.test(v)) ||
            (n === 'href' && c.tagName === 'A' && /^https?:\/\//i.test(v));
          if (!keep) c.removeAttribute(a.name);
        });
        if (c.tagName === 'A') { c.setAttribute('target', '_blank'); c.setAttribute('rel', 'noopener noreferrer'); }
        walk(c);
      });
    })(doc.body);
    return doc.body.innerHTML;
  }
  function chapters(l) { return LV[l].chapters; }
  function allChapters() {
    var r = [];
    ORDER.forEach(function (l) { chapters(l).forEach(function (c) { c.level = l; r.push(c); }); });
    return r;
  }
  function findChapter(id) { return allChapters().filter(function (c) { return c.id === id; })[0]; }
  function levelVocab(l) {
    var w = [];
    chapters(l).forEach(function (c) { c.vocab.forEach(function (v) { var p = pair(v); w.push([p[0], p[1], c.id]); }); });
    return w;
  }
  function speak(t) {
    try {
      if (!window.speechSynthesis) return;
      var u = new SpeechSynthesisUtterance(t); u.lang = 'de-DE'; u.rate = 0.85;
      window.speechSynthesis.cancel(); window.speechSynthesis.speak(u);
    } catch (e) {}
  }
  function sayBtn(t) { return '<button class="say" type="button" data-act="say" data-text="' + esc(t) + '" aria-label="Listen">🔊</button>'; }

  /* ---------- question builders ---------- */
  function mcqQs(c) {
    return c.mcq.map(function (m) { return { q: m[0], opts: m[1].split('|'), ans: m[2], en: m[3] || '' }; });
  }
  function vocabQs(words, n) {
    if (words.length < 4) return [];
    return shuffle(words).slice(0, n).map(function (w) {
      var wrong = shuffle(words.filter(function (x) { return x[1] !== w[1]; })).slice(0, 3).map(function (x) { return x[1]; });
      var opts = shuffle([w[1]].concat(wrong));
      return { q: 'What does “' + w[0] + '” mean?', opts: opts, ans: opts.indexOf(w[1]), en: w[0] + ' = ' + w[1] };
    });
  }

  /* ---------- views ---------- */
  function levelStats(l) {
    var cs = chapters(l), done = 0, vocab = 0;
    cs.forEach(function (c) { if (progress.hw[c.id] != null) done++; vocab += c.vocab.length; });
    return { total: cs.length, done: done, vocab: vocab };
  }

  /* WhatsApp community link (set in config.js; only https links are used) */
  var WA = String((window.SITE_CONFIG && window.SITE_CONFIG.whatsapp) || '');
  if (!/^https:\/\//i.test(WA)) WA = '';
  function waBtn(label) { return WA ? '<a class="btn wa" href="' + esc(WA) + '" target="_blank" rel="noopener noreferrer">💬 ' + esc(label) + '</a>' : ''; }
  function waCard() {
    return WA ? '<div class="join"><img src="/assets/logo-mark.png" alt="German Aspirations PK" width="84" height="64"><div class="jt"><h3>Join our community: Deutschland Aspirants PK</h3><p>Ask questions, get Germany study updates and practise with other German learners in our WhatsApp group.</p></div>' + waBtn('Join WhatsApp group') + '</div>' : '';
  }

  function viewHome() {
    var cards = ORDER.map(function (l) {
      var L = LV[l], s = levelStats(l), pct = Math.round(s.done / s.total * 100);
      return '<a class="card lvl-' + l + '" href="#/level/' + l + '"><span class="badge">' + l + '</span><h3>' + esc(L.title) + '</h3><p class="meta" style="margin:0 0 6px">' + esc(L.desc) + '</p><div class="meta">' + s.total + ' chapters · ' + s.vocab + ' words</div><div class="bar"><span style="width:' + pct + '%"></span></div><div class="meta">' + pct + '% homework done</div></a>';
    }).join('');
    var cont = progress.last ? '<a class="btn go" href="' + esc(progress.last) + '">Continue where you left off</a>' : '<a class="btn go" href="#/level/A1">Start with A1</a>';
    return '<section class="hero"><img class="herologo" src="/assets/logo.png" alt="German Aspirations PK" width="230" height="170"><h1>Learn German from A1 to B2</h1><p class="sub">Grammar chapter by chapter, vocabulary with English meanings, flashcards, homework and tests.</p><div class="btns" style="justify-content:center">' + cont + '<a class="btn sec" href="#/extras">Verb table &amp; letters</a>' + waBtn('Join our WhatsApp group') + '</div></section>' +
      '<div class="grid">' + cards + '</div>' +
      '<h2>How each chapter works</h2><div class="grid">' +
      '<div class="card"><h3>1. Learn</h3><p class="meta">Short grammar explanation with tables and examples, each with an English translation.</p></div>' +
      '<div class="card"><h3>2. Vocabulary</h3><p class="meta">New words with English meanings, flashcards and a 🔊 button for pronunciation.</p></div>' +
      '<div class="card"><h3>3. Homework</h3><p class="meta">Fill-in exercises that check your answers instantly, with the English meaning on every line.</p></div>' +
      '<div class="card"><h3>4. Test</h3><p class="meta">Chapter quiz, plus a mixed level test with 20 questions.</p></div></div>' +
      waCard() +
      '<p class="note">The vocabulary lists are original, topic-based lists written for each chapter. For the official exam word lists, download the free Wortlisten from the Goethe-Institut website (goethe.de).</p>';
  }

  function viewLevel(l) {
    var L = LV[l]; if (!L) return viewHome();
    var rows = chapters(l).map(function (c, i) {
      var hw = progress.hw[c.id], t = progress.test[c.id];
      var sc = (hw != null ? 'HW ' + hw + '%' : 'HW –') + '<br>' + (t != null ? 'Test ' + t + '%' : 'Test –');
      return '<a class="row" href="#/chapter/' + c.id + '/learn"><span class="num">' + (i + 1) + '</span><span class="rt"><b>' + esc(c.title) + '</b><small>' + esc(c.sub) + '</small></span><span class="scores">' + sc + '</span></a>';
    }).join('');
    var lt = progress.test['level-' + l];
    return '<h1>' + l + ' · ' + esc(L.title) + '</h1><p class="sub">' + esc(L.desc) + '</p>' +
      '<div class="btns"><a class="btn go" href="#/leveltest/' + l + '">Level test' + (lt != null ? ' (best ' + lt + '%)' : '') + '</a><a class="btn sec" href="#/cards/' + l + '">All ' + l + ' flashcards</a></div>' + rows;
  }

  function tabsHtml(id, tab) {
    return '<div class="tabs">' + [['learn', 'Learn'], ['vocab', 'Vocabulary'], ['homework', 'Homework'], ['test', 'Test']].map(function (t) {
      return '<a href="#/chapter/' + id + '/' + t[0] + '" class="' + (tab === t[0] ? 'on' : '') + '">' + t[1] + '</a>';
    }).join('') + '</div>';
  }

  function viewChapter(id, tab) {
    var c = findChapter(id); if (!c) return viewHome();
    tab = tab || 'learn';
    progress.last = '#/chapter/' + id + '/' + tab; save();
    trackView(id, c.level);
    var list = chapters(c.level), idx = list.indexOf(c);
    var h = '<p class="meta"><a href="#/level/' + c.level + '">← ' + c.level + '</a></p><h1>' + esc(c.title) + '</h1><p class="sub">' + esc(c.sub) + '</p>' + tabsHtml(id, tab);
    if (tab === 'learn') {
      h += clean(c.intro) + '<h2>Examples</h2>' + c.ex.map(function (e) {
        var p = pair(e);
        return '<div class="ex">' + sayBtn(p[0]) + '<div><div class="de">' + esc(p[0]) + '</div><div class="en">' + esc(p[1]) + '</div></div></div>';
      }).join('');
    } else if (tab === 'vocab') {
      var words = c.vocab.map(pair);
      fc = { words: words, i: 0, flip: false };
      h += '<h2>Flashcards</h2><div id="fcbox" class="fcbox">' + fcHtml() + '</div><h2>Word list</h2><table class="tbl"><tr><th></th><th>German</th><th>English</th></tr>' +
        words.map(function (w) { return '<tr><td>' + sayBtn(w[0]) + '</td><td><b>' + esc(w[0]) + '</b></td><td>' + esc(w[1]) + '</td></tr>'; }).join('') + '</table>';
    } else if (tab === 'homework') {
      h += '<p class="sub">Type the missing word. The English meaning is shown under every line.</p><div id="hw">' + c.hw.map(function (q, i) {
        var inp = '<input type="text" data-i="' + i + '" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Answer ' + (i + 1) + '">';
        var parts = q[0].split('___');
        var line = parts.length > 1 ? esc(parts[0]) + inp + esc(parts.slice(1).join('___')) : esc(q[0]) + ' ' + inp;
        return '<div class="q" id="hq' + i + '"><div class="qn">' + (i + 1) + '</div><div class="qb"><div>' + line + '</div><div class="en">' + esc(q[2]) + '</div><div class="fb"></div></div></div>';
      }).join('') + '</div><div class="btns"><button class="btn go" type="button" data-act="check-hw" data-id="' + id + '">Check answers</button><button class="btn sec" type="button" data-act="reset-hw" data-id="' + id + '">Try again</button></div><div id="hwres"></div>';
    } else if (tab === 'test') {
      var qs = mcqQs(c).concat(vocabQs(c.vocab.map(pair), 4));
      testState = { key: id, qs: qs };
      h += testHtml(qs);
    }
    var prev = idx > 0 ? '<a class="btn sec" href="#/chapter/' + list[idx - 1].id + '/learn">← ' + esc(list[idx - 1].title) + '</a>' : '<span></span>';
    var next = idx < list.length - 1 ? '<a class="btn" href="#/chapter/' + list[idx + 1].id + '/learn">' + esc(list[idx + 1].title) + ' →</a>' : '<a class="btn go" href="#/leveltest/' + c.level + '">Take the ' + c.level + ' level test →</a>';
    return h + '<div class="nav2">' + prev + next + '</div>';
  }

  function testHtml(qs) {
    return '<div id="test">' + qs.map(function (q, i) {
      return '<div class="q" id="tq' + i + '"><div class="qn">' + (i + 1) + '</div><div class="qb"><div><b>' + esc(q.q) + '</b></div>' + q.opts.map(function (o, j) {
        return '<label class="opt"><input type="radio" name="q' + i + '" value="' + j + '">' + esc(o) + '</label>';
      }).join('') + '<div class="fb"></div></div></div>';
    }).join('') + '</div><div class="btns"><button class="btn go" type="button" data-act="submit-test">Submit test</button></div><div id="testres"></div>';
  }

  function viewLevelTest(l) {
    if (!LV[l]) return viewHome();
    var pool = [];
    chapters(l).forEach(function (c) { pool = pool.concat(mcqQs(c)); });
    var qs = shuffle(pool.concat(vocabQs(levelVocab(l), 12))).slice(0, 20);
    testState = { key: 'level-' + l, qs: qs };
    return '<p class="meta"><a href="#/level/' + l + '">← ' + l + '</a></p><h1>' + l + ' Level Test</h1><p class="sub">20 mixed questions from all ' + l + ' chapters. Pass mark: 60%.</p>' + testHtml(qs);
  }

  function viewCards(l) {
    if (!LV[l]) return viewHome();
    fc = { words: shuffle(levelVocab(l)), i: 0, flip: false };
    return '<p class="meta"><a href="#/level/' + l + '">← ' + l + '</a></p><h1>' + l + ' Flashcards</h1><p class="sub">All ' + fc.words.length + ' words, shuffled. Tap the card to flip it.</p><div id="fcbox" class="fcbox">' + fcHtml() + '</div>';
  }

  function fcHtml() {
    if (!fc.words.length) return '';
    var w = fc.words[fc.i], known = progress.known[w[0]];
    return '<div class="meta">' + (fc.i + 1) + ' / ' + fc.words.length + '</div>' +
      '<div class="fcard' + (fc.flip ? ' flip' : '') + (known ? ' known' : '') + '" data-act="fc-flip">' + esc(fc.flip ? w[1] : w[0]) + '<small>' + (fc.flip ? 'English · tap to flip back' : 'German · tap to see English') + '</small></div>' +
      '<div class="btns" style="justify-content:center"><button class="btn sec" type="button" data-act="fc-prev">◀</button>' + '<button class="btn sec" type="button" data-act="say" data-text="' + esc(w[0]) + '">🔊</button>' +
      '<button class="btn sec" type="button" data-act="fc-known">' + (known ? '✓ Known' : 'Mark known') + '</button><button class="btn sec" type="button" data-act="fc-next">▶</button><button class="btn sec" type="button" data-act="fc-shuffle">Shuffle</button></div>';
  }
  function fcRender() { var b = document.getElementById('fcbox'); if (b) b.innerHTML = fcHtml(); }

  function vocabRows(level, q) {
    var rows = [], qq = norm(q || '');
    ORDER.forEach(function (l) {
      if (level && level !== l) return;
      levelVocab(l).forEach(function (w) {
        if (!qq || norm(w[0]).indexOf(qq) > -1 || norm(w[1]).indexOf(qq) > -1) rows.push('<tr><td>' + l + '</td><td><b>' + esc(w[0]) + '</b></td><td>' + esc(w[1]) + '</td><td><a href="#/chapter/' + w[2] + '/vocab">chapter</a></td></tr>');
      });
    });
    return rows.length ? rows.join('') : '<tr><td colspan="4">No words found.</td></tr>';
  }
  function viewVocab() {
    return '<h1>Vocabulary</h1><p class="sub">Search all words in German or English.</p><input class="input" id="vq" type="search" placeholder="Search a word…" autocomplete="off"><select class="input" id="vl"><option value="">All levels</option>' + ORDER.map(function (l) { return '<option>' + l + '</option>'; }).join('') + '</select><table class="tbl"><tr><th>Level</th><th>German</th><th>English</th><th></th></tr><tbody id="vbody">' + vocabRows('', '') + '</tbody></table>';
  }

  function viewExtras() {
    var verbs = '<table class="tbl"><tr><th>Infinitive</th><th>er / sie / es</th><th>Präteritum</th><th>Perfekt</th><th>English</th></tr><tbody id="vtb">' + EX.verbs.map(function (v) {
      var p = v.split('|'); return '<tr><td><b>' + esc(p[0]) + '</b></td><td>' + esc(p[1]) + '</td><td>' + esc(p[2]) + '</td><td>' + esc(p[3]) + '</td><td>' + esc(p[4]) + '</td></tr>';
    }).join('') + '</tbody></table>';
    var preps = '<table class="tbl"><tr><th>Case</th><th>Prepositions</th><th>English</th></tr>' + EX.preps.map(function (p) { return '<tr><td><b>' + esc(p[0]) + '</b></td><td>' + esc(p[1]) + '</td><td>' + esc(p[2]) + '</td></tr>'; }).join('') + '</table>';
    var letters = EX.letters.map(function (L) {
      return '<details><summary>' + esc(L.title) + '</summary>' + L.lines.map(function (e) { var p = pair(e); return '<div class="ex">' + sayBtn(p[0]) + '<div><div class="de">' + esc(p[0]) + '</div><div class="en">' + esc(p[1]) + '</div></div></div>'; }).join('') + '</details>';
    }).join('');
    var exam = EX.exam.map(function (e) { return '<p><b>' + esc(e[0]) + ':</b> ' + esc(e[1]) + '</p>'; }).join('');
    return '<h1>Extras</h1><p class="sub">Verb table, prepositions, writing templates and exam tips.</p>' +
      '<details open><summary>Irregular verbs (' + EX.verbs.length + ')</summary><input class="input" id="verbq" type="search" placeholder="Filter verbs…" autocomplete="off">' + verbs + '</details>' +
      '<details><summary>Prepositions and cases</summary>' + preps + '</details>' +
      '<h2>Letters, essays &amp; speaking</h2>' + letters + '<h2>Exam tips</h2>' + exam;
  }

  /* ---------- actions ---------- */
  function checkHw(id) {
    var c = findChapter(id), ok = 0;
    c.hw.forEach(function (q, i) {
      var inp = document.querySelector('#hw input[data-i="' + i + '"]'), box = document.getElementById('hq' + i);
      var val = norm(inp.value), accepted = q[1].split('/').map(norm);
      var good = accepted.indexOf(val) > -1;
      if (good) ok++;
      box.classList.remove('ok', 'bad'); box.classList.add(good ? 'ok' : 'bad');
      box.querySelector('.fb').innerHTML = good ? '✓ Correct' : '✗ Answer: <b>' + esc(q[1].split('/')[0]) + '</b>';
    });
    var pct = Math.round(ok / c.hw.length * 100);
    progress.hw[id] = Math.max(progress.hw[id] || 0, pct); save();
    if (window.Cloud) window.Cloud.track('homework', id, c.level, pct);
    document.getElementById('hwres').innerHTML = '<div class="res">Score: ' + ok + ' / ' + c.hw.length + ' (' + pct + '%) ' + (pct >= 80 ? '🎉 Great job!' : pct >= 50 ? 'Good, review the wrong ones and try again.' : 'Re-read the Learn tab and try again.') + '</div>';
  }
  function resetHw() {
    document.querySelectorAll('#hw input').forEach(function (i) { i.value = ''; });
    document.querySelectorAll('#hw .q').forEach(function (b) { b.classList.remove('ok', 'bad'); b.querySelector('.fb').innerHTML = ''; });
    document.getElementById('hwres').innerHTML = '';
  }
  function submitTest() {
    var qs = testState.qs, score = 0;
    qs.forEach(function (q, i) {
      var sel = document.querySelector('input[name="q' + i + '"]:checked'), box = document.getElementById('tq' + i);
      var good = sel && +sel.value === q.ans;
      if (good) score++;
      box.classList.remove('ok', 'bad'); box.classList.add(good ? 'ok' : 'bad');
      box.querySelector('.fb').innerHTML = (good ? '✓ Correct. ' : '✗ Answer: <b>' + esc(q.opts[q.ans]) + '</b>. ') + (q.en ? '<span class="en">' + esc(q.en) + '</span>' : '');
    });
    var pct = qs.length ? Math.round(score / qs.length * 100) : 0;
    progress.test[testState.key] = Math.max(progress.test[testState.key] || 0, pct); save();
    if (window.Cloud) {
      var isLevel = testState.key.indexOf('level-') === 0;
      var tl = isLevel ? testState.key.slice(6) : (findChapter(testState.key) || {}).level;
      window.Cloud.track(isLevel ? 'leveltest' : 'test', testState.key, tl, pct);
    }
    var el = document.getElementById('testres');
    el.innerHTML = '<div class="res">Score: ' + score + ' / ' + qs.length + ' (' + pct + '%) · ' + (pct >= 60 ? '✅ Passed' : '❌ Not yet passed, review and try again') + '</div>';
    el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-act]'); if (!t) return;
    var a = t.getAttribute('data-act');
    if (a === 'say') speak(t.getAttribute('data-text'));
    else if (a === 'check-hw') checkHw(t.getAttribute('data-id'));
    else if (a === 'reset-hw') resetHw();
    else if (a === 'submit-test') submitTest();
    else if (a === 'close-banner') {
      try { localStorage.setItem('dg_ann_' + t.getAttribute('data-id'), '1'); } catch (err) {}
      document.getElementById('banner').innerHTML = '';
    }
    else if (a === 'fc-flip') { fc.flip = !fc.flip; fcRender(); }
    else if (a === 'fc-next') { fc.i = (fc.i + 1) % fc.words.length; fc.flip = false; fcRender(); }
    else if (a === 'fc-prev') { fc.i = (fc.i - 1 + fc.words.length) % fc.words.length; fc.flip = false; fcRender(); }
    else if (a === 'fc-shuffle') { fc.words = shuffle(fc.words); fc.i = 0; fc.flip = false; fcRender(); }
    else if (a === 'fc-known') { var w = fc.words[fc.i][0]; if (progress.known[w]) delete progress.known[w]; else progress.known[w] = 1; save(); fcRender(); }
  });
  document.addEventListener('input', function (e) {
    var id = e.target.id;
    if (id === 'vq' || id === 'vl') document.getElementById('vbody').innerHTML = vocabRows(document.getElementById('vl').value, document.getElementById('vq').value);
    else if (id === 'verbq') {
      var q = norm(e.target.value);
      document.querySelectorAll('#vtb tr').forEach(function (r) { r.style.display = !q || norm(r.textContent).indexOf(q) > -1 ? '' : 'none'; });
    }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' && e.target.matches && e.target.matches('#hw input')) {
      var all = Array.prototype.slice.call(document.querySelectorAll('#hw input')), i = all.indexOf(e.target);
      if (i < all.length - 1) all[i + 1].focus(); else document.querySelector('[data-act="check-hw"]').click();
    }
  });

  /* ---------- router ---------- */
  function render() {
    var h = (location.hash || '#/').replace(/^#\/?/, '').split('/');
    var r = h[0] || 'home', html;
    if (r === 'level') html = viewLevel(h[1]);
    else if (r === 'chapter') html = viewChapter(h[1], h[2]);
    else if (r === 'leveltest') html = viewLevelTest(h[1]);
    else if (r === 'cards') html = viewCards(h[1]);
    else if (r === 'vocab') html = viewVocab();
    else if (r === 'extras') html = viewExtras();
    else html = viewHome();
    app.innerHTML = html;
    window.scrollTo(0, 0);
    var key = r === 'level' || r === 'cards' || r === 'leveltest' ? h[1] : r === 'chapter' ? (findChapter(h[1]) || {}).level : r;
    if (r === 'home' || !key) key = 'home';
    document.querySelectorAll('#nav a').forEach(function (a) { a.classList.toggle('on', a.getAttribute('data-r') === key); });
  }
  window.addEventListener('hashchange', render);

  /* ---------- theme ---------- */
  var themeBtn = document.getElementById('theme');
  function setTheme(t) { document.documentElement.setAttribute('data-theme', t); themeBtn.textContent = t === 'dark' ? '☀️' : '🌙'; try { localStorage.setItem('dg_theme', t); } catch (e) {} }
  var saved = null; try { saved = localStorage.getItem('dg_theme'); } catch (e) {}
  setTheme(saved || (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));
  themeBtn.addEventListener('click', function () { setTheme(document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark'); });

  /* ---------- backend: lessons, banner, analytics ---------- */
  var viewed = {};
  function trackView(id, level) {
    if (!window.Cloud || viewed[id]) return;
    viewed[id] = 1;
    window.Cloud.track('chapter_view', id, level);
  }
  function applyContent(rows) {
    var by = {};
    rows.forEach(function (r) {
      (by[r.level] = by[r.level] || []).push({
        id: r.id, title: r.title, sub: r.sub || '', intro: r.intro || '',
        ex: r.ex || [], vocab: r.vocab || [], hw: r.hw || [], mcq: r.mcq || []
      });
    });
    ORDER.forEach(function (l) { if (by[l] && by[l].length) LV[l].chapters = by[l]; });
  }
  function showBanner(rows) {
    var a = rows && rows[0], b = document.getElementById('banner');
    if (!a || !b) return;
    try { if (localStorage.getItem('dg_ann_' + a.id)) return; } catch (e) {}
    var link = a.link_url && /^https?:\/\//i.test(a.link_url) ? ' <a href="' + esc(a.link_url) + '" target="_blank" rel="noopener">' + esc(a.link_text || 'Open') + '</a>' : '';
    b.innerHTML = '<div class="banner"><span>' + esc(a.message) + link + '</span><button type="button" data-act="close-banner" data-id="' + a.id + '" aria-label="Close">×</button></div>';
  }
  function boot() {
    var C = window.Cloud;
    if (!C || !C.enabled) { render(); return; }
    var done = false;
    function go() { if (!done) { done = true; render(); } }
    var timer = setTimeout(go, 2500);
    C.content().then(function (rows) { if (rows && rows.length) applyContent(rows); }).catch(function () {}).then(function () { clearTimeout(timer); go(); });
    C.announcement().then(showBanner).catch(function () {});
    try { if (!sessionStorage.getItem('dg_visit')) { sessionStorage.setItem('dg_visit', '1'); C.track('visit'); } } catch (e) { C.track('visit'); }
  }
  var fw = document.getElementById('footwa');
  if (fw && WA) fw.innerHTML = '<a href="' + esc(WA) + '" target="_blank" rel="noopener noreferrer">💬 Join our WhatsApp group</a> · ';
  boot();
})();
