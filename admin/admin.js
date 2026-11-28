(function () {
  'use strict';
  var cfg = window.SUPABASE_CONFIG || {};
  var base = String(cfg.url || '').replace(/\/+$/, '');
  var KEY = cfg.anonKey || '';
  var app = document.getElementById('app');
  var nav = document.getElementById('anav');
  var logoutBtn = document.getElementById('logout');
  var ORDER = ['A1', 'A2', 'B1', 'B2'];
  var session = null, chapters = [], days = 30, fails = 0, lockUntil = 0;
  var IDLE_MS = 30 * 60 * 1000, lastActive = Date.now();

  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function $(id) { return document.getElementById(id); }
  function msg(kind, text) { var m = $('msg'); if (m) m.innerHTML = text ? '<div class="msg ' + kind + '">' + esc(text) + '</div>' : ''; }

  /* ---------- session / API ---------- */
  /* The login lives in sessionStorage: it disappears when the tab is closed, and an
     older version's copy in localStorage is wiped. */
  function loadSession() {
    try { localStorage.removeItem('dg_admin'); } catch (e) {}
    try { session = JSON.parse(sessionStorage.getItem('dg_admin') || 'null'); } catch (e) { session = null; }
  }
  function saveSession(s) {
    session = s ? { access_token: s.access_token, refresh_token: s.refresh_token, expires_at: s.expires_at || (Math.floor(Date.now() / 1000) + (s.expires_in || 3600)), email: (s.user && s.user.email) || (session && session.email) || '' } : null;
    try { if (session) sessionStorage.setItem('dg_admin', JSON.stringify(session)); else sessionStorage.removeItem('dg_admin'); } catch (e) {}
  }
  function auth(path, body) {
    return fetch(base + '/auth/v1/' + path, { method: 'POST', headers: { apikey: KEY, 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
      .then(function (r) { return r.json().then(function (j) { if (!r.ok) throw new Error(j.error_description || j.msg || j.message || 'Login failed'); return j; }); });
  }
  function refresh() {
    if (!session || !session.refresh_token) return Promise.reject(new Error('No session'));
    return auth('token?grant_type=refresh_token', { refresh_token: session.refresh_token }).then(function (j) { saveSession(j); });
  }
  function request(method, path, body, extra, retried) {
    var h = { apikey: KEY, Authorization: 'Bearer ' + (session ? session.access_token : KEY), 'Content-Type': 'application/json' };
    if (extra) Object.keys(extra).forEach(function (k) { h[k] = extra[k]; });
    return fetch(base + '/rest/v1/' + path, { method: method, headers: h, body: body == null ? undefined : JSON.stringify(body) }).then(function (r) {
      if ((r.status === 401 || r.status === 403) && !retried && session) {
        return refresh().then(function () { return request(method, path, body, extra, true); });
      }
      return r.text().then(function (t) {
        var j = null; try { j = t ? JSON.parse(t) : null; } catch (e) {}
        if (!r.ok) throw new Error((j && (j.message || j.hint)) || ('Request failed (' + r.status + ')'));
        return j;
      });
    });
  }

  /* ---------- content helpers ---------- */
  function builtIn() {
    var rows = [];
    ORDER.forEach(function (l) {
      ((window.LEVELS[l] || {}).chapters || []).forEach(function (c, i) {
        rows.push({ id: c.id, level: l, position: i + 1, title: c.title, sub: c.sub || '', intro: c.intro || '', ex: c.ex || [], vocab: c.vocab || [], hw: c.hw || [], mcq: c.mcq || [], published: true });
      });
    });
    return rows;
  }
  function titleOf(id) {
    if (!id) return '(no chapter)';
    if (id.indexOf('level-') === 0) return id.slice(6) + ' level test';
    var c = chapters.filter(function (x) { return x.id === id; })[0];
    return c ? id + ' · ' + c.title : id;
  }
  function toLines(a) { return (a || []).join('\n'); }
  function hwToText(a) { return (a || []).map(function (q) { return q[0] + ' | ' + q[1] + ' | ' + q[2]; }).join('\n'); }
  function mcqToText(a) { return (a || []).map(function (m) { return m[0] + ' | ' + String(m[1]).split('|').join(' ; ') + ' | ' + (Number(m[2]) + 1) + ' | ' + (m[3] || ''); }).join('\n'); }
  function lines(t) { return String(t || '').split('\n').map(function (s) { return s.trim(); }).filter(Boolean); }

  function parsePairs(text, label) {
    return lines(text).map(function (l, i) {
      var p = l.split('|');
      if (p.length < 2 || !p[0].trim() || !p.slice(1).join('|').trim()) throw new Error(label + ' line ' + (i + 1) + ' needs: German | English');
      return p[0].trim() + '|' + p.slice(1).join('|').trim();
    });
  }
  function parseHw(text) {
    return lines(text).map(function (l, i) {
      var p = l.split('|').map(function (s) { return s.trim(); });
      if (p.length !== 3 || !p[0] || !p[1] || !p[2]) throw new Error('Homework line ' + (i + 1) + ' needs: sentence with ___ | answer | English');
      if (p[0].indexOf('___') < 0) throw new Error('Homework line ' + (i + 1) + ' needs ___ where the answer goes');
      return [p[0], p[1], p[2]];
    });
  }
  function parseMcq(text) {
    return lines(text).map(function (l, i) {
      var p = l.split('|').map(function (s) { return s.trim(); });
      if (p.length < 3) throw new Error('Test line ' + (i + 1) + ' needs: question | A ; B ; C ; D | correct number | English explanation');
      var opts = p[1].split(';').map(function (s) { return s.trim(); }).filter(Boolean);
      if (opts.length < 2 || opts.length > 6) throw new Error('Test line ' + (i + 1) + ' needs 2 to 6 options separated by ;');
      var n = parseInt(p[2], 10);
      if (!(n >= 1 && n <= opts.length)) throw new Error('Test line ' + (i + 1) + ': correct number must be 1 to ' + opts.length);
      return [p[0], opts.join('|'), n - 1, p.slice(3).join('|').trim()];
    });
  }

  /* ---------- views ---------- */
  function viewLogin(err) {
    nav.style.display = 'none'; logoutBtn.style.display = 'none';
    app.innerHTML = '<div class="login card" style="cursor:default"><h1>Admin login</h1><p class="sub">Sign in with the email and password you created in Supabase.</p><div id="msg">' + (err ? '<div class="msg err">' + esc(err) + '</div>' : '') + '</div>' +
      '<form id="lf" class="form"><label for="em">Email</label><input class="input" id="em" type="email" autocomplete="username" required><label for="pw">Password</label><input class="input" id="pw" type="password" autocomplete="current-password" required><div class="btns"><button class="btn go" type="submit">Log in</button></div></form></div>';
    $('lf').addEventListener('submit', function (e) {
      e.preventDefault();
      var wait = Math.ceil((lockUntil - Date.now()) / 1000);
      if (wait > 0) { msg('err', 'Too many failed attempts. Please wait ' + wait + ' seconds.'); return; }
      msg('ok', 'Signing in…');
      auth('token?grant_type=password', { email: $('em').value.trim(), password: $('pw').value })
        .then(function (j) { fails = 0; lastActive = Date.now(); saveSession(j); return start(); })
        .catch(function (er) {
          fails++;
          if (fails >= 5) { fails = 0; lockUntil = Date.now() + 60000; msg('err', 'Too many failed attempts. Please wait 60 seconds.'); }
          else msg('err', er.message);
        });
    });
  }
  function viewSetup() {
    nav.style.display = 'none'; logoutBtn.style.display = 'none';
    app.innerHTML = '<h1>Backend not connected</h1><p class="sub">Open <b>config.js</b> in your project and paste your Supabase URL and anon key, then redeploy. Steps are in SETUP.md.</p>';
  }
  function viewNotAdmin() {
    nav.style.display = 'none'; logoutBtn.style.display = '';
    app.innerHTML = '<h1>No admin access</h1><p class="sub">You are logged in as <b>' + esc(session.email) + '</b>, but this account is not in the admins table. Run the “insert into public.admins …” line from SETUP.md with this email, then log in again.</p>';
  }

  function chartHtml(rows) {
    if (!rows.length) return '<p class="sub">No data yet.</p>';
    var max = Math.max.apply(null, rows.map(function (r) { return r.visits; }).concat([1]));
    return '<div class="chart">' + rows.map(function (r) {
      var h = Math.round(r.visits / max * 100), hv = Math.round(Math.min(r.visitors, r.visits) / max * 100);
      return '<div class="col" title="' + esc(r.day) + ': ' + r.visits + ' visits, ' + r.visitors + ' visitors"><i style="height:' + h + '%"></i></div>';
    }).join('') + '</div><p class="legend">Visits per day · ' + esc(rows[0].day) + ' to ' + esc(rows[rows.length - 1].day) + '</p>';
  }
  function hbars(items, labelKey, valKey, labelFn) {
    if (!items.length) return '<p class="sub">No data yet.</p>';
    var max = Math.max.apply(null, items.map(function (x) { return x[valKey]; }).concat([1]));
    return items.map(function (x) {
      var lab = labelFn ? labelFn(x[labelKey]) : x[labelKey];
      return '<div class="hbar"><span class="lab" title="' + esc(lab) + '">' + esc(lab) + '</span><span class="tr"><span style="width:' + Math.round(x[valKey] / max * 100) + '%"></span></span><span class="val">' + x[valKey] + '</span></div>';
    }).join('');
  }
  function rangeBtns() {
    return '<div class="tabs">' + [7, 30, 90, 365].map(function (d) { return '<a href="#" data-days="' + d + '" class="' + (days === d ? 'on' : '') + '">' + (d === 365 ? '1 year' : 'Last ' + d + ' days') + '</a>'; }).join('') + '</div>';
  }

  function viewDash() {
    app.innerHTML = '<h1>Dashboard</h1>' + rangeBtns() + '<div id="msg"></div><div id="dash"><p class="sub">Loading…</p></div>';
    Promise.all([chapters.length ? chapters : loadChapters().catch(function () { return []; }), request('POST', 'rpc/admin_stats', { days: days })]).then(function (r) {
      var s = r[1];
      $('dash').innerHTML = '<div class="stats"><div class="stat"><b>' + s.visitors + '</b><span>Unique visitors</span></div><div class="stat"><b>' + s.visits + '</b><span>Visits</span></div><div class="stat"><b>' + s.chapter_views + '</b><span>Chapter views</span></div><div class="stat"><b>' + s.submissions + '</b><span>Homework / test submissions</span></div></div>' +
        '<h2>Visits per day</h2>' + chartHtml(s.by_day) +
        '<h2>Most opened chapters</h2>' + hbars(s.top_chapters, 'chapter_id', 'views', titleOf) +
        '<h2>Devices</h2>' + hbars(s.devices, 'device', 'visitors');
    }).catch(function (e) { $('dash').innerHTML = ''; msg('err', e.message); });
  }

  function viewResults() {
    app.innerHTML = '<h1>Student results</h1>' + rangeBtns() + '<p class="sub">Attempts and average score per chapter. Results are anonymous.</p><div id="msg"></div><div id="res"><p class="sub">Loading…</p></div>';
    Promise.all([chapters.length ? chapters : loadChapters().catch(function () { return []; }), request('POST', 'rpc/admin_stats', { days: days })]).then(function (r) {
      var s = r[1], by = {};
      s.scores.forEach(function (r) { var k = r.chapter_id || '(none)'; (by[k] = by[k] || {})[r.type] = r; });
      var keys = Object.keys(by).sort();
      if (!keys.length) { $('res').innerHTML = '<p class="sub">No submissions yet.</p>'; return; }
      function cell(r) { return r ? r.avg_score + '% <span class="meta">(' + r.attempts + ')</span>' : '–'; }
      $('res').innerHTML = '<table class="tbl"><tr><th>Chapter</th><th>Homework avg</th><th>Chapter test avg</th><th>Level test avg</th></tr>' + keys.map(function (k) {
        var o = by[k]; return '<tr><td>' + esc(titleOf(k)) + '</td><td>' + cell(o.homework) + '</td><td>' + cell(o.test) + '</td><td>' + cell(o.leveltest) + '</td></tr>';
      }).join('') + '</table><p class="meta">Numbers in brackets are attempts. A low average points to a chapter that needs a better explanation.</p>';
    }).catch(function (e) { $('res').innerHTML = ''; msg('err', e.message); });
  }

  function loadChapters() {
    return request('GET', 'chapters?select=*&order=level.asc,position.asc').then(function (rows) { chapters = rows || []; return chapters; });
  }

  function viewLessons() {
    app.innerHTML = '<h1>Lessons</h1><div id="msg"></div><div id="ll"><p class="sub">Loading…</p></div>';
    loadChapters().then(function (rows) {
      var h = '<div class="btns"><a class="btn go" href="#/edit/new">+ New chapter</a>' + (rows.length ? '' : '') + '<button class="btn sec" type="button" data-a="import">Import built-in lessons</button></div>';
      if (!rows.length) h += '<p class="sub">Your database has no lessons yet. Click “Import built-in lessons” to copy all 24 chapters so you can edit them. Until then the public site shows the built-in version.</p>';
      ORDER.forEach(function (l) {
        var list = rows.filter(function (r) { return r.level === l; });
        if (!list.length) return;
        h += '<h2>' + l + '</h2>' + list.map(function (r) {
          return '<a class="row" href="#/edit/' + esc(r.id) + '"><span class="num">' + r.position + '</span><span class="rt"><b>' + esc(r.title) + '</b><small>' + esc(r.id) + ' · ' + (r.vocab || []).length + ' words · ' + (r.hw || []).length + ' homework · ' + (r.mcq || []).length + ' test Q</small></span><span class="tag ' + (r.published ? 'on' : '') + '">' + (r.published ? 'Published' : 'Hidden') + '</span></a>';
        }).join('');
      });
      $('ll').innerHTML = h;
    }).catch(function (e) { $('ll').innerHTML = ''; msg('err', e.message); });
  }

  function viewEdit(id) {
    var isNew = id === 'new';
    app.innerHTML = '<p class="meta"><a href="#/lessons">← Lessons</a></p><h1>' + (isNew ? 'New chapter' : 'Edit chapter') + '</h1><div id="msg"></div><div id="ed"><p class="sub">Loading…</p></div>';
    (chapters.length || isNew ? Promise.resolve(chapters) : loadChapters()).then(function () {
      var c = isNew ? { id: '', level: 'A1', position: chapters.length + 1, title: '', sub: '', intro: '<p></p>', ex: [], vocab: [], hw: [], mcq: [], published: true } : chapters.filter(function (x) { return x.id === id; })[0];
      if (!c) { $('ed').innerHTML = ''; msg('err', 'Chapter not found'); return; }
      $('ed').innerHTML = '<form id="ef" class="form"><div class="three"><div><label for="f_title">Title</label><input class="input" id="f_title" value="' + esc(c.title) + '" required></div><div><label for="f_level">Level</label><select class="input" id="f_level" style="width:100%">' + ORDER.map(function (l) { return '<option' + (c.level === l ? ' selected' : '') + '>' + l + '</option>'; }).join('') + '</select></div><div><label for="f_pos">Order</label><input class="input" id="f_pos" type="number" min="1" value="' + esc(c.position) + '"></div></div>' +
        '<div class="two"><div><label for="f_id">Chapter id<small>Letters, numbers and dashes, e.g. a1-7. Cannot change later.</small></label><input class="input" id="f_id" value="' + esc(c.id) + '"' + (isNew ? '' : ' readonly') + ' required></div><div><label for="f_sub">Short subtitle</label><input class="input" id="f_sub" value="' + esc(c.sub) + '"></div></div>' +
        '<label for="f_intro">Explanation <small>HTML: &lt;p&gt;, &lt;ul&gt;, &lt;b&gt;, &lt;table class="tbl"&gt;…</small></label><textarea id="f_intro" rows="10">' + esc(c.intro) + '</textarea>' +
        '<label for="f_ex">Examples <small>One per line: German sentence | English translation</small></label><textarea id="f_ex" rows="6">' + esc(toLines(c.ex)) + '</textarea>' +
        '<label for="f_vocab">Vocabulary <small>One per line: der Tisch | table</small></label><textarea id="f_vocab" rows="8">' + esc(toLines(c.vocab)) + '</textarea>' +
        '<label for="f_hw">Homework <small>One per line: Ich ___ Ali. (heißen) | heiße | I am called Ali.   (separate several accepted answers with /)</small></label><textarea id="f_hw" rows="6">' + esc(hwToText(c.hw)) + '</textarea>' +
        '<label for="f_mcq">Test questions <small>One per line: Question | option A ; option B ; option C ; option D | number of correct option | English explanation</small></label><textarea id="f_mcq" rows="6">' + esc(mcqToText(c.mcq)) + '</textarea>' +
        '<label><input type="checkbox" id="f_pub"' + (c.published ? ' checked' : '') + '> Published (visible on the website)</label>' +
        '<div class="btns"><button class="btn go" type="submit">Save chapter</button><a class="btn sec" href="#/lessons">Cancel</a>' + (isNew ? '' : '<button class="btn danger" type="button" data-a="del" data-id="' + esc(c.id) + '">Delete</button>') + '</div></form>';
      $('ef').addEventListener('submit', function (e) { e.preventDefault(); saveChapter(isNew); });
    }).catch(function (e) { $('ed').innerHTML = ''; msg('err', e.message); });
  }

  function saveChapter(isNew) {
    var row;
    try {
      var id = $('f_id').value.trim().toLowerCase();
      if (!/^[a-z0-9][a-z0-9-]{0,38}$/.test(id)) throw new Error('Chapter id may only contain letters, numbers and dashes');
      if (isNew && chapters.some(function (c) { return c.id === id; })) throw new Error('A chapter with this id already exists');
      row = {
        id: id, level: $('f_level').value, position: parseInt($('f_pos').value, 10) || 1, title: $('f_title').value.trim(), sub: $('f_sub').value.trim(), intro: $('f_intro').value,
        ex: parsePairs($('f_ex').value, 'Example'), vocab: parsePairs($('f_vocab').value, 'Vocabulary'), hw: parseHw($('f_hw').value), mcq: parseMcq($('f_mcq').value),
        published: $('f_pub').checked, updated_at: new Date().toISOString()
      };
      if (!row.title) throw new Error('Title is required');
    } catch (e) { msg('err', e.message); window.scrollTo(0, 0); return; }
    msg('ok', 'Saving…');
    request('POST', 'chapters?on_conflict=id', row, { Prefer: 'resolution=merge-duplicates,return=minimal' })
      .then(function () { chapters = []; location.hash = '#/lessons'; })
      .catch(function (e) { msg('err', e.message); window.scrollTo(0, 0); });
  }

  function importBuiltIn() {
    if (!confirm('Copy the 24 built-in chapters into your database? Chapters with the same id will be overwritten.')) return;
    msg('ok', 'Importing…');
    request('POST', 'chapters?on_conflict=id', builtIn(), { Prefer: 'resolution=merge-duplicates,return=minimal' })
      .then(function () { chapters = []; viewLessons(); setTimeout(function () { msg('ok', 'Imported. The public site now uses your database.'); }, 400); })
      .catch(function (e) { msg('err', e.message); });
  }

  function viewAdmins() {
    app.innerHTML = '<h1>Admins &amp; data</h1><p class="sub">Everyone listed here can edit lessons, post announcements and see all statistics.</p><div id="msg"></div>' +
      '<h2>Admin accounts</h2><div id="al"><p class="sub">Loading…</p></div>' +
      '<form id="af" class="form card" style="cursor:default"><label for="a_e">Add an admin by email<small>First create the user in Supabase → Authentication → Users (tick “Auto Confirm User”), then enter the same email here.</small></label><input class="input" id="a_e" type="email" required><div class="btns"><button class="btn go" type="submit">Add admin</button></div></form>' +
      '<h2>Analytics data</h2><p class="sub">Delete old visit and result records to keep the free database small.</p>' +
      '<form id="pf" class="form"><label for="p_d">Delete data older than (days)</label><input class="input" id="p_d" type="number" min="1" max="3650" value="180" style="max-width:160px"><div class="btns"><button class="btn danger" type="submit">Delete old data</button></div></form>';
    request('POST', 'rpc/admin_list', {}).then(function (rows) {
      var me = String((session && session.email) || '').toLowerCase();
      $('al').innerHTML = rows.map(function (a) {
        var self = String(a.email || '').toLowerCase() === me;
        return '<div class="arow"><div class="rt"><b>' + esc(a.email) + '</b>' + (self ? ' <span class="tag on">You</span>' : '') + '<div class="meta">Account created ' + esc(String(a.created_at).slice(0, 10)) + '</div></div>' +
          (self ? '' : '<button class="btn danger small" type="button" data-a="rmadmin" data-id="' + esc(a.user_id) + '">Remove</button>') + '</div>';
      }).join('') || '<p class="sub">No admins found.</p>';
    }).catch(function (e) { $('al').innerHTML = ''; msg('err', e.message); });
    $('af').addEventListener('submit', function (e) {
      e.preventDefault();
      var em = $('a_e').value.trim();
      request('POST', 'rpc/admin_add', { p_email: em }).then(function () { viewAdmins(); setTimeout(function () { msg('ok', em + ' is now an admin.'); }, 400); }).catch(function (er) { msg('err', er.message); });
    });
    $('pf').addEventListener('submit', function (e) {
      e.preventDefault();
      var d = parseInt($('p_d').value, 10);
      if (!(d >= 1)) { msg('err', 'Enter a number of days.'); return; }
      if (!confirm('Permanently delete analytics records older than ' + d + ' days?')) return;
      request('POST', 'rpc/admin_purge_events', { p_days: d }).then(function (n) { msg('ok', 'Deleted ' + n + ' old records.'); }).catch(function (er) { msg('err', er.message); });
    });
  }

  function viewNews() {
    app.innerHTML = '<h1>Announcements</h1><p class="sub">The newest active announcement shows as a yellow banner on the website. Visitors can close it.</p><div id="msg"></div>' +
      '<form id="nf" class="form card" style="cursor:default"><label for="n_m">Message</label><input class="input" id="n_m" maxlength="500" placeholder="Join our WhatsApp group for updates!" required><div class="two"><div><label for="n_t">Link text (optional)</label><input class="input" id="n_t" placeholder="Join now"></div><div><label for="n_u">Link URL (optional)</label><input class="input" id="n_u" type="url" placeholder="https://chat.whatsapp.com/…"></div></div><div class="btns"><button class="btn go" type="submit">Publish announcement</button></div></form><h2>All announcements</h2><div id="nl"><p class="sub">Loading…</p></div>';
    $('nf').addEventListener('submit', function (e) {
      e.preventDefault();
      var u = $('n_u').value.trim();
      if (u && !/^https?:\/\//i.test(u)) { msg('err', 'Link must start with https://'); return; }
      request('POST', 'announcements', { message: $('n_m').value.trim(), link_text: $('n_t').value.trim() || null, link_url: u || null, active: true }, { Prefer: 'return=minimal' })
        .then(function () { viewNews(); }).catch(function (er) { msg('err', er.message); });
    });
    request('GET', 'announcements?select=*&order=id.desc').then(function (rows) {
      $('nl').innerHTML = rows.length ? rows.map(function (a) {
        return '<div class="arow"><div class="rt"><b>' + esc(a.message) + '</b><div class="meta">' + esc(a.link_url || 'no link') + ' · ' + esc(String(a.created_at).slice(0, 10)) + '</div></div><div class="btns" style="margin:0"><span class="tag ' + (a.active ? 'on' : '') + '">' + (a.active ? 'Active' : 'Off') + '</span><button class="btn sec small" type="button" data-a="toggle" data-id="' + a.id + '" data-v="' + (a.active ? '0' : '1') + '">' + (a.active ? 'Turn off' : 'Turn on') + '</button><button class="btn danger small" type="button" data-a="delnews" data-id="' + a.id + '">Delete</button></div></div>';
      }).join('') : '<p class="sub">No announcements yet.</p>';
    }).catch(function (e) { $('nl').innerHTML = ''; msg('err', e.message); });
  }

  /* ---------- events ---------- */
  document.addEventListener('click', function (e) {
    var d = e.target.closest('[data-days]');
    if (d) { e.preventDefault(); days = parseInt(d.getAttribute('data-days'), 10); route(); return; }
    var b = e.target.closest('[data-a]'); if (!b) return;
    var a = b.getAttribute('data-a'), id = b.getAttribute('data-id');
    if (a === 'import') importBuiltIn();
    else if (a === 'rmadmin') {
      if (!confirm('Remove this admin? They will immediately lose access to the admin panel.')) return;
      request('POST', 'rpc/admin_remove', { p_user: id }).then(viewAdmins).catch(function (er) { msg('err', er.message); });
    }
    else if (a === 'del') {
      if (!confirm('Delete this chapter permanently?')) return;
      request('DELETE', 'chapters?id=eq.' + encodeURIComponent(id), null, { Prefer: 'return=minimal' }).then(function () { chapters = []; location.hash = '#/lessons'; }).catch(function (er) { msg('err', er.message); });
    } else if (a === 'toggle') {
      request('PATCH', 'announcements?id=eq.' + encodeURIComponent(id), { active: b.getAttribute('data-v') === '1' }, { Prefer: 'return=minimal' }).then(viewNews).catch(function (er) { msg('err', er.message); });
    } else if (a === 'delnews') {
      if (!confirm('Delete this announcement?')) return;
      request('DELETE', 'announcements?id=eq.' + encodeURIComponent(id), null, { Prefer: 'return=minimal' }).then(viewNews).catch(function (er) { msg('err', er.message); });
    }
  });
  /* Log out: also revoke the login on the server, not just forget it in the browser. */
  function signOut(note) {
    var tok = session && session.access_token;
    if (tok) fetch(base + '/auth/v1/logout?scope=local', { method: 'POST', headers: { apikey: KEY, Authorization: 'Bearer ' + tok } }).catch(function () {});
    saveSession(null); chapters = []; viewLogin(note);
  }
  logoutBtn.addEventListener('click', function () { signOut(); });

  /* Automatic logout after 30 minutes without clicking or typing. */
  ['click', 'keydown', 'touchstart'].forEach(function (ev) { document.addEventListener(ev, function () { lastActive = Date.now(); }, true); });
  setInterval(function () { if (session && Date.now() - lastActive > IDLE_MS) signOut('You were logged out after 30 minutes of inactivity.'); }, 30000);

  /* ---------- router / start ---------- */
  function route() {
    var h = (location.hash || '#/').replace(/^#\/?/, '').split('/'), r = h[0] || 'dash';
    if (r === 'results') viewResults();
    else if (r === 'lessons') viewLessons();
    else if (r === 'edit') viewEdit(decodeURIComponent(h[1] || 'new'));
    else if (r === 'news') viewNews();
    else if (r === 'admins') viewAdmins();
    else viewDash();
    var key = r === 'edit' ? 'lessons' : r;
    Array.prototype.forEach.call(nav.querySelectorAll('a'), function (a) { a.classList.toggle('on', a.getAttribute('data-r') === key); });
  }
  window.addEventListener('hashchange', function () { if (session) route(); });

  function start() {
    request('GET', 'admins?select=user_id').then(function (rows) {
      if (!rows || !rows.length) { viewNotAdmin(); return; }
      nav.style.display = ''; logoutBtn.style.display = '';
      route();
    }).catch(function () { saveSession(null); viewLogin('Session expired. Please log in again.'); });
  }

  if (!base || !KEY) { viewSetup(); }
  else { loadSession(); if (session) start(); else viewLogin(); }
})();
