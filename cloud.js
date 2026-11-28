(function () {
  'use strict';
  var cfg = window.SUPABASE_CONFIG || {};
  var base = String(cfg.url || '').replace(/\/+$/, '');
  var enabled = !!(base && cfg.anonKey);
  var headers = { apikey: cfg.anonKey || '', Authorization: 'Bearer ' + (cfg.anonKey || '') };

  function get(path) {
    return fetch(base + '/rest/v1/' + path, { headers: headers }).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.json();
    });
  }

  function sessionId() {
    var id = null;
    try { id = localStorage.getItem('dg_sid'); } catch (e) {}
    if (!id) {
      id = 's' + Math.random().toString(36).slice(2, 12) + Date.now().toString(36);
      try { localStorage.setItem('dg_sid', id); } catch (e) {}
    }
    return id;
  }

  function track(type, chapterId, level, score) {
    if (!enabled) return;
    try {
      var body = {
        session_id: sessionId(),
        type: type,
        chapter_id: chapterId || null,
        level: level || null,
        score: typeof score === 'number' && isFinite(score) ? Math.max(0, Math.min(100, Math.round(score))) : null,
        device: window.innerWidth < 768 ? 'mobile' : 'desktop'
      };
      fetch(base + '/rest/v1/events', {
        method: 'POST',
        keepalive: true,
        headers: { apikey: headers.apikey, Authorization: headers.Authorization, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
        body: JSON.stringify(body)
      }).catch(function () {});
    } catch (e) {}
  }

  window.Cloud = {
    enabled: enabled,
    content: function () { return get('chapters?select=*&published=eq.true&order=level.asc,position.asc'); },
    announcement: function () { return get('announcements?select=*&active=eq.true&order=id.desc&limit=1'); },
    track: track
  };
})();
