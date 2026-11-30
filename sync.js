/* Progress sync to the family's OWN Google Sheet ("family kit", see FAMILY_SETUP.md) + a parent dashboard on a parent's phone. */
'use strict';

// Optional build-time default (secrets.js, never in git). Normally empty: each family pastes their own
// web app URL and secret in Grown-ups → Progress sync.
const FAMILY_SYNC_URL = (window.LG_SECRETS || {}).syncUrl || '';
const FAMILY_SYNC_KEY = (window.LG_SECRETS || {}).syncKey || '';
Object.assign(DEFAULT_SETTINGS, {syncUrl: FAMILY_SYNC_URL, syncKey: FAMILY_SYNC_KEY, deviceName: '', deviceRole: 'child'});
for (const k of ['syncUrl', 'syncKey', 'deviceName', 'deviceRole']) if (!S[k]) S[k] = DEFAULT_SETTINGS[k];
P.syncedT = P.syncedT || 0;
let syncStatus = '';

function defaultDeviceName() {
  const st = Bridge.state(); return st.ios ? (/iPhone/.test(navigator.userAgent) ? 'iPhone' : 'iPad') : (Bridge.native ? 'Android tablet' : 'Browser');
}
// Every read and write goes to the family's Sheet as a POST with the SECRET in the body, never in the web address
// (addresses end up in server logs and browser history). Needs the v0.3.2 Sheet script.
function syncPost(body) {
  return fetch(S.syncUrl, {method: 'POST', headers: {'Content-Type': 'text/plain;charset=utf-8'}, body: JSON.stringify(Object.assign({key: S.syncKey}, body))})
    .then(r => r.json());
}
function syncReady() { return /^https:\/\/script\.google(usercontent)?\.com\//.test(S.syncUrl || '') && (S.syncKey || '').length >= 6; }

function sessionSummary(s) {
  const by = {};
  (s.skills || []).forEach(r => { const lab = (SKILLS[r.skill] || {label: r.skill}).label.split(' (')[0]; by[lab] = by[lab] || [0, 0]; by[lab][1]++; if (r.first) by[lab][0]++; });
  return Object.entries(by).map(([k, v]) => `${k} ${v[0]}/${v[1]}`).join(', ');
}

function trySync() {
  if (S.deviceRole !== 'child' || !syncReady()) return Promise.resolve(false);
  const me = S.deviceName || defaultDeviceName();
  const fresh = P.sessions.filter(s => s.t > P.syncedT && (!s.dev || s.dev === me));   // sessions copied from her other device are reported by that device
  const events = fresh.map(s => ({t: s.t, type: s.challenge ? 'challenge' : 'daily', challenge: s.challenge ? ((typeof CHALLENGES !== 'undefined' && CHALLENGES.find(c => c.id === s.challenge)) || {name: s.challenge}).name : '',
    level: s.level || '', ok: s.ok, n: s.n, mins: s.mins || 0, pass: s.challenge ? !!s.pass : undefined, skills: sessionSummary(s)}));
  const extra = (P.events || []).filter(e => e.t > P.syncedT).map(e => e.type === 'book'
    ? {t: e.t, type: 'book', challenge: e.title || 'A book', level: '', ok: 0, n: 0, mins: e.earned || 0, skills: `Read a book for ${e.mins} min` + (e.author ? ` · by ${e.author}` : "")}
    : e.type === 'bedtime' ? {t: e.t, type: 'bedtime', challenge: e.title || 'Bedtime story', level: '', ok: 0, n: 0, mins: 0, skills: `Bedtime story (${e.mins} min) · ${e.streak || 1} nights in a row`}
    : {t: e.t, type: 'mood', challenge: e.mood, level: '', ok: 0, n: 0, mins: 0, skills: ''});
  events.push(...extra); events.sort((a, b) => a.t - b.t);
  const skills = {};
  Object.keys(SKILLS).forEach(id => { const x = P.skills[id]; if (x && x.seen) skills[id] = [x.seen, x.correct, x.box, x.lvl || 0]; });
  const body = {key: S.syncKey, device: S.deviceName || defaultDeviceName(), child: S.childName, events,
    trophies: typeof trophyCount === 'function' ? trophyCount() : 0, stars: P.stars,
    treatsWaiting: typeof treatsWaiting === 'function' ? treatsWaiting() : 0, treatText: S.treatText || '', skills, playToday: minutesToday(),
    mascot: typeof mascotStage === 'function' ? mascotStage().s.name : '', days: typeof learningDays === 'function' ? learningDays() : 0,
    moodToday: ((P.moods || []).filter(m => m.date === todayKey()).slice(-1)[0] || {}).mood || '', readWeek: typeof bookWeek === 'function' ? bookWeek().mins : 0};
  if (typeof progressExtras === 'function') try { Object.assign(body, progressExtras()); } catch (e) {}
  if (typeof bedtimeExtras === 'function') try { Object.assign(body, bedtimeExtras()); } catch (e) {}
  if (typeof libraryExtras === 'function') try { Object.assign(body, libraryExtras()); } catch (e) {}   // sight words, story books, level changes
  return fetch(S.syncUrl, {method: 'POST', mode: 'no-cors', headers: {'Content-Type': 'text/plain;charset=utf-8'}, body: JSON.stringify(body)})
    .then(() => { if (events.length) P.syncedT = Math.max(...events.map(s => s.t)); P.lastSync = Date.now(); saveAll(); syncStatus = 'ok'; return true; })
    .catch(() => { syncStatus = 'offline'; return false; });   // try again next time (e.g. after a car ride with no signal)
}

// send after every daily session or challenge
const _finishSession = finishSession; finishSession = function () { const r = _finishSession.apply(this, arguments); setTimeout(trySync, 500); return r; };
const _finishChallenge = finishChallenge; finishChallenge = function () { const r = _finishChallenge.apply(this, arguments); setTimeout(trySync, 500); return r; };
setInterval(trySync, 10 * 60 * 1000);

// ---------- parent's phone: dashboard ----------
const _renderHome = renderHome;
renderHome = function () { if (S.deviceRole === 'parent' && S.pin) return renderParentView(); return _renderHome.apply(this, arguments); };

function ago(t) { const m = Math.round((Date.now() - t) / 60000); if (m < 2) return 'just now'; if (m < 60) return m + ' min ago'; const h = Math.round(m / 60); if (h < 24) return h + ' h ago'; return Math.round(h / 24) + ' days ago'; }

function renderParentView() {
  show('pview');
  if (!syncReady()) { $('#pvBody').innerHTML = `<div class="card"><h3>Connect your Google Sheet first</h3><p>Hold ⚙ → enter your PIN → <b>📡 Progress sync</b>, then paste the web app URL and secret (the same ones as on your child's tablet). Step-by-step help: FAMILY_SETUP.md.</p></div>`; return; }
  $('#pvBody').innerHTML = '<p class="muted" style="text-align:center">Loading progress…</p>';
  syncPost({action: 'dash'}).then(d => {
      if (!d.ok) throw new Error(d.error || 'error');
      const rows = (d.rows || []).map(r => ({t: +new Date(r[0]) || 0, device: r[1], child: r[2], type: r[3], ch: r[4], level: r[5], ok: +r[6], n: +r[7], mins: +r[8], pass: r[9], skills: r[12]}));
      const snaps = (d.snaps || []).sort((a, b) => b.t - a.t);
      const allRows = rows; const learnRows = rows.filter(r => r.type === 'daily' || r.type === 'challenge');
      // device cards
      const cards = snaps.map(s => {
        const sk = Object.entries(s.skills || {}).filter(([, v]) => v[0] >= 3).map(([id, v]) => ({id, acc: v[1] / v[0], box: v[2]}));
        const weak = sk.filter(x => x.acc < 0.8).sort((a, b) => a.acc - b.acc).slice(0, 4).map(x => `${(SKILLS[x.id] || {label: x.id}).label.split(' (')[0]} (${Math.round(100 * x.acc)}%)`);
        const strong = sk.filter(x => x.box >= 4).slice(0, 4).map(x => (SKILLS[x.id] || {label: x.id}).label.split(' (')[0]);
        return `<div class="card"><h3>${esc(s.device)} <span class="muted" style="font-size:14px">· updated ${ago(s.t)}</span></h3>
          <div class="pvstats"><div><b>${+s.trophies || 0}</b><span>🏆 trophies</span></div><div><b>${+s.stars || 0}</b><span>⭐ stars</span></div><div><b>${+s.playToday || 0}</b><span>min play today</span></div><div><b>${+s.treatsWaiting || 0}</b><span>🎁 treats waiting</span></div></div>
          ${s.mascot ? `<p>🦉 Owl: ${esc(s.mascot)} (${+s.days || 0} learning days)${s.moodToday ? ' · Feeling today: ' + (typeof moodEmoji === 'function' ? moodEmoji(s.moodToday) : '') + ' ' + esc(s.moodToday) : ''} · 📚 ${+s.readWeek || 0} min of book reading this week</p>` : ''}${weak.length ? `<p><b>Needs practice:</b> ${esc(weak.join(', '))}</p>` : ''}${strong.length ? `<p><b>Strong:</b> ${esc(strong.join(', '))}</p>` : ''}</div>`;
      }).join('');
      // last 7 days
      const days = {};
      learnRows.forEach(r => { if (Date.now() - r.t > 7 * 864e5) return; const k = new Date(r.t).toLocaleDateString([], {weekday: 'short', month: 'short', day: 'numeric'});
        const e = days[k] = days[k] || {s: 0, ok: 0, n: 0, ch: 0, tr: 0, mins: 0, t: r.t}; e.s++; e.ok += r.ok; e.n += r.n; e.mins += r.mins; if (r.type === 'challenge') { e.ch++; if (r.pass === 'yes') e.tr++; } });
      const week = Object.entries(days).sort((a, b) => b[1].t - a[1].t).map(([k, e]) => `<tr><td>${k}</td><td>${e.s}</td><td>${e.n ? Math.round(100 * e.ok / e.n) : 0}%</td><td>${e.tr}</td><td>${+e.mins || 0} min</td></tr>`).join('');
      const recent = allRows.slice(-12).reverse().map(r => r.type === 'book' ? `<tr><td>${new Date(r.t).toLocaleString([], {weekday: 'short', hour: 'numeric', minute: '2-digit'})}</td><td>${esc(r.device)}</td><td>📚 ${esc(r.ch)}</td><td>–</td><td class="muted">${esc(r.skills || '')}</td></tr>` : r.type === 'mood' ? `<tr><td>${new Date(r.t).toLocaleString([], {weekday: 'short', hour: 'numeric', minute: '2-digit'})}</td><td>${esc(r.device)}</td><td>${typeof moodEmoji === 'function' ? moodEmoji(r.ch) : ''} Feeling ${esc(r.ch)}</td><td>–</td><td></td></tr>` : `<tr><td>${new Date(r.t).toLocaleString([], {weekday: 'short', hour: 'numeric', minute: '2-digit'})}</td><td>${esc(r.device)}</td><td>${r.type === 'challenge' ? esc(r.ch) + ' L' + (+r.level || '') + (r.pass === 'yes' ? ' 🏆' : '') : 'Daily questions'}</td><td>${r.ok}/${r.n}</td><td class="muted">${esc(r.skills || '')}</td></tr>`).join('');
      $('#pvBody').innerHTML = '<div id="remoteCard"></div>' + (cards || '<div class="card"><p>No updates yet. They appear after a session is finished on a device that has sync turned on.</p></div>') +
        `<div class="card"><h3>Last 7 days</h3>${week ? `<table><tr><th>Day</th><th>Sessions</th><th>First-try right</th><th>Trophies</th><th>Play earned</th></tr>${week}</table>` : '<p class="muted">Nothing in the last 7 days.</p>'}</div>` +
        `<div class="card"><h3>Recent activity</h3>${recent ? `<table class="pvrecent"><tr><th>When</th><th>Device</th><th>What</th><th>Score</th><th>Skills</th></tr>${recent}</table>` : '<p class="muted">No sessions yet.</p>'}</div>`;
      if (typeof renderRemote === 'function') renderRemote(d, snaps);
    }).catch(err => { $('#pvBody').innerHTML = `<div class="card"><h3>Couldn't load progress</h3><p>Check the internet connection, and that the URL and secret match the ones in your Google Sheet script. (${esc(String(err.message || err))})</p></div>`; });
}

function syncCard(st) {
  return `<div class="card"><h3>📡 Progress sync (your Google Sheet)</h3>
    <label>This device is <select id="sRole"><option value="child" ${S.deviceRole !== 'parent' ? 'selected' : ''}>${esc(kidName())}'s device (sends progress)</option><option value="parent" ${S.deviceRole === 'parent' ? 'selected' : ''}>Parent's phone (shows progress)</option></select></label>
    <label>Device name <input id="sDev" value="${esc(S.deviceName || defaultDeviceName())}"></label>
    <label>Web app URL <input id="sUrl" value="${esc(S.syncUrl)}" placeholder="https://script.google.com/macros/s/…/exec" style="max-width:420px"></label>
    <label>Secret <input id="sKey" value="${esc(S.syncKey)}" placeholder="same as in the script"></label>
    ${S.deviceRole === 'parent' ? `<label>Remote-control PIN <input id="sDashPin" type="password" inputmode="numeric" maxlength="6" autocomplete="off" placeholder="4 or 6 digits"></label><button class="small-btn" id="sDashPinSet">Set remote-control PIN</button>
    <p class="muted" id="sDashNote">Remote commands (+ play, lock, messages) need this PIN, checked by your Sheet. It is the same PIN as on the phone dashboard. Use a different one from the PIN on your child's devices: their PIN never leaves those devices.</p>` : ''}
    <p class="muted">${syncReady() ? (S.deviceRole === 'parent' ? 'Ready: the home screen shows the dashboard.' : (P.lastSync ? 'Last sent ' + ago(P.lastSync) + '.' : 'Not sent yet.') + (syncStatus === 'offline' ? ' Offline right now; it will retry.' : '')) : 'Not connected. Optional: see FAMILY_SETUP.md (make your own copy of the Sheet, about 10 minutes). Without it, everything works on this device only.'}</p>
    <div class="row"><button class="small-btn" id="sTest">Save and send now</button>${S.deviceRole === 'parent' ? '<button class="small-btn" id="sView">Open dashboard</button>' : syncReady() ? '<button class="small-btn ok" id="sPair">📱 Pair a parent phone</button>' : ''}</div><div id="pairBox"></div></div>`;
}

// ---------- pairing a grown-up's phone (on the child's device, inside Grown-ups) ----------
// Shows the dashboard's personal link as a QR code for 2 minutes. The link lets a phone SEE progress;
// sending play time, a lock or a message also needs the remote-control PIN. The SECRET is never in the code.
let pairTimer = 0;
function hidePair() { clearInterval(pairTimer); pairTimer = 0; const b = $('#pairBox'); if (b) b.innerHTML = ''; }
function qrSvg(text) {
  const q = qrcode(0, 'M'); q.addData(text); q.make();
  const n = q.getModuleCount(), m = 4; let d = '';
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (q.isDark(r, c)) d += `M${c + m} ${r + m}h1v1h-1z`;
  return `<svg class="pairqr" viewBox="0 0 ${n + 2 * m} ${n + 2 * m}" role="img" aria-label="QR code for your dashboard link" shape-rendering="crispEdges"><rect width="100%" height="100%" fill="#fff"/><path d="${d}" fill="#000"/></svg>`;
}
function showPair() {
  const box = $('#pairBox'); if (!box) return;
  if (!saveParent() || !syncReady()) return;
  box.innerHTML = '<p class="muted">Getting your dashboard link…</p>';
  syncPost({action: 'link'}).then(r => {
    if (!r || !r.ok || !r.url) { box.innerHTML = `<p class="note">${r && r.error === 'secret' ? 'The secret does not match your Sheet\'s script.' : 'Your Sheet script is old: update it to v0.3.2 or later (FAMILY_SETUP.md).'}</p>`; return; }
    let left = 120;
    box.innerHTML = `<div class="pairbox">${qrSvg(r.url)}<div><h3>Scan this with your phone's camera</h3><ol>
      <li>Open the camera on your phone and point it at the code. Tap the link that appears.</li>
      <li>Your dashboard opens. Tap <b>Share → Add to Home Screen</b> (iPhone, Safari) or <b>⋮ → Add to Home screen</b> (Android, Chrome).</li>
      ${r.hasPin ? '<li>To send play time, a lock or a message, use your remote-control PIN.</li>' : '<li>No remote-control PIN yet: set one in the dashboard (or in the app on your phone) before sending play time or a lock.</li>'}</ol>
      <p class="muted">Anyone with this link can see progress, so scan it only on your own phone. Lost a phone? Make a new link at the bottom of the dashboard. Prefer the app on your phone? Install Learning Gate there and choose <b>📱 My phone (grown-up)</b>.</p>
      <div class="row"><button class="small-btn" id="pairCopy">📋 Copy link</button><button class="small-btn" id="pairHide">Hide</button><span class="muted" id="pairLeft"></span></div></div></div>`;
    $('#pairHide').onclick = hidePair;
    $('#pairCopy').onclick = () => { (navigator.clipboard ? navigator.clipboard.writeText(r.url) : Promise.reject()).then(() => { $('#pairCopy').textContent = '✅ Copied'; }).catch(() => { prompt('Copy your dashboard link:', r.url); }); };
    const tick = () => { if (!$('#pairLeft')) return hidePair(); if (left <= 0) return hidePair(); $('#pairLeft').textContent = `Hides in ${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`; left--; };
    clearInterval(pairTimer); tick(); pairTimer = setInterval(tick, 1000);
  }).catch(() => { box.innerHTML = '<p class="note">Could not reach your Sheet. Check the internet connection and the web app URL.</p>'; });
}
document.addEventListener('visibilitychange', () => { if (document.hidden) hidePair(); });
const _renderParentPair = renderParent;
renderParent = function () { hidePair(); const r = _renderParentPair.apply(this, arguments); if ($('#sPair')) $('#sPair').onclick = showPair; return r; };
function saveSyncSettings() {
  if (!$('#sUrl')) return;
  S.deviceRole = $('#sRole').value; S.deviceName = $('#sDev').value.trim(); S.syncUrl = $('#sUrl').value.trim(); S.syncKey = $('#sKey').value.trim();
}

window.addEventListener('DOMContentLoaded', () => {
  $('#pvRefresh').onclick = () => renderParentView();
  $('#pvGear').onclick = () => openParent(false);
  setTimeout(trySync, 3000);
});
