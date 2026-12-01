/* First-run setup wizard for a new family, plus the "Child, grade and sight words" card in Grown-ups.
   Runs on the first launch (no grown-up PIN yet): child's name and grade, grown-up PIN, who to call for help,
   study-call helpers, rest time, bedtime-story time and play limits, and an optional class word list.
   Everything here can be changed later in Grown-ups. Nothing is sent anywhere: progress sync to the family's
   own Google Sheet is a separate, optional step (FAMILY_SETUP.md). */
'use strict';

const GRADES = [['K', 'Kindergarten', '🌱'], ['1', 'Grade 1', '🌿'], ['2', 'Grade 2', '🌳'], ['3', 'Grade 3', '🍎'], ['4', 'Grade 4', '🚀'], ['5', 'Grade 5', '🎓']];
const EASY_PIN = {test: easyPin};
const PHONE_OK = v => !v || /^\+?[0-9 ()-]{8,20}$/.test(v);
const TIME_OK = v => /^([01]\d|2[0-3]):[0-5]\d$/.test(v);

addScreen('setup', `<header class="phead"><h2>👋 Welcome to Learning Gate</h2><span class="muted" id="wzStep"></span></header>
  <div class="pbody wzbody"><div id="wzBody"></div><p class="wzerr" id="wzErr" role="alert"></p>
  <div class="row wznav"><button class="small-btn" id="wzBack">⬅ Back</button><button class="small-btn ok" id="wzNext">Next ➡</button></div></div>`);

let WZ = null;   // the answers so far; copied into the settings only when the wizard is finished
function wzDefaults() {
  const h = (typeof normHelpers === 'function' ? normHelpers() : (S.studyHelpers || [])).map(x => Object.assign({}, x));
  return {i: 0, childName: S.childName || '', grade: S.grade || '1', mascotName: S.mascotName || 'Hoot', pin: '', pin2: '', mode: 'child', pDev: '', pUrl: S.syncUrl || '', pKey: S.syncKey || '',
    helpName: S.helpName || '', helpPhone: S.helpPhone || '', helpers: h, bedtimeStart: S.bedtimeStart || '20:00', bedtimeEnd: S.bedtimeEnd || '07:00',
    btFrom: S.btFrom || '19:30', btTo: S.btTo || '20:45', dailyMaxMinutes: S.dailyMaxMinutes, minutesPerUnlock: S.minutesPerUnlock,
    questionsPerUnlock: S.questionsPerUnlock, classWords: (S.classWords || []).join(', ')};
}

const WZ_STEPS = [
  {title: 'Welcome', html: () => `<div class="card hl wzhero"><div class="mascot">🦉</div>
      <h3>Whose device is this?</h3>
      <div class="row wzroles"><button class="bigbtn2 ok" data-role="child">👧 My child's device</button><button class="bigbtn2 ghost" data-role="parent">📱 My phone (grown-up)</button></div>
      <p class="muted">Pick <b>My phone</b> to follow your child's learning and send play time or a message from your own phone. Nothing on your phone gets locked.</p></div>
      <div class="card"><h3>Let's set up Learning Gate for your child</h3>
      <p>This device will stay on a friendly learning screen. Your child answers a few questions or reads a real book to <b>earn play time</b> on the apps you choose.</p>
      ${Bridge.native ? '' : '<p class="note">🌐 <b>Web preview:</b> all the learning works here, but a web page can\'t lock the device. To keep your child on Learning Gate, use Guided Access on an iPad, or the Android tablet app. The microphone starts off; see the guide\'s "Safety and privacy".</p>'}
      <p>Setup takes about 3 minutes. You can change every answer later in <b>⚙ Grown-ups</b> (hold the ⚙ button for 1 second, then enter your PIN).</p>
      <p class="muted">Everything stays on this device. Sharing progress with your phone through your own Google Sheet is optional and comes later.</p></div>`},
  {title: 'Your child', html: w => `<div class="card"><h3>👧 About your child</h3>
      <label>First name (or nickname) <input id="wName" maxlength="30" autocomplete="off" value="${esc(w.childName)}" placeholder="e.g. Amani"></label>
      <p>Grade</p><div class="row wzgrades">${GRADES.map(([g, n, ic]) => `<button class="bigbtn2 ${w.grade === g ? 'ok' : 'ghost'}" data-grade="${g}">${ic} ${n}</button>`).join('')}</div>
      <p class="muted">The grade picks the skills (California and Common Core standards for that grade), where each one starts, and which sight words come first. After that the app adapts: a skill moves up after 85% right on the first try, and down below 60%.</p>
      <label>Name of the owl that grows as your child learns <input id="wOwl" maxlength="20" value="${esc(w.mascotName)}"></label></div>`,
    save: w => { w.childName = $('#wName').value.trim().replace(/[<>`"]/g, '').slice(0, 30); w.mascotName = $('#wOwl').value.trim().replace(/[<>`"]/g, '').slice(0, 20) || 'Hoot';
      if (!w.childName) return 'Please type your child\'s name.'; }},
  {title: 'Grown-up PIN', html: w => `<div class="card"><h3>🔐 Grown-up PIN</h3>
      <p>A PIN of 4 or 6 digits protects the Grown-ups area. You also use it to unlock the device for yourself and to confirm real-book reading. 6 digits is stronger.</p>
      <label>New PIN <input id="wPin" type="password" inputmode="numeric" maxlength="6" autocomplete="off" value="${esc(w.pin)}"></label>
      <label>Type it again <input id="wPin2" type="password" inputmode="numeric" maxlength="6" autocomplete="off" value="${esc(w.pin2)}"></label>
      <p class="muted">${w.rerun ? 'Leave both boxes empty to keep your current PIN. ' : ''}Don't use a birthday or something easy like 1234. Keep it from your child. The PIN stays on this device: it is never sent anywhere, and each device has its own.</p></div>`,
    save: w => { w.pin = $('#wPin').value.trim(); w.pin2 = $('#wPin2').value.trim();
      if (w.rerun && !w.pin && !w.pin2) return;
      if (!PIN_RE.test(w.pin)) return 'The PIN must be 4 or 6 digits.';
      if (EASY_PIN.test(w.pin)) return 'That PIN is too easy to guess. Please pick another.';
      if (w.pin !== w.pin2) return 'The two PINs are different. Please type the same PIN twice.'; }},
  {title: 'Help and helpers', html: w => `<div class="card"><h3>🆘 Who does ${esc(w.childName || 'your child')} call for help?</h3>
      <p>The 🆘 Help button is on every screen and always works, even when the device is locked. Add the grown-up your child should call, or skip this and add it later in Grown-ups → 🆘 Help button.</p>
      <label class="chk"><input id="wHSkip" type="checkbox" ${w.helpSkip ? 'checked' : ''}> Skip for now, I'll add it later</label>
      <div id="wHFields" ${w.helpSkip ? 'hidden' : ''}>
      <label>Name <input id="wHN" maxlength="30" value="${esc(w.helpName)}" placeholder="e.g. Mom, Dad, Grandma"></label>
      <label>Phone number <input id="wHP" inputmode="tel" maxlength="24" value="${esc(w.helpPhone)}" placeholder="+1 555 123 4567"></label></div>
      <p class="muted">Without a contact, the Help screen still shows the 🚑 911 button and asks a grown-up to add a number.</p></div>
    <div class="card"><h3>📞 Study-call helpers (optional)</h3>
      <p>People who can help with homework over a WhatsApp video call and see the screen: a parent at work, a grandparent, an aunt abroad. Add up to 3, with the country code.</p>
      ${w.helpers.map((h, k) => `<div class="row2"><label>Name <input data-wh="${k}" maxlength="30" value="${esc(h.name)}" placeholder="optional"></label><label>WhatsApp <input data-wp="${k}" inputmode="tel" maxlength="24" value="${esc(h.num)}" placeholder="+1 555 123 4567"></label></div>`).join('')}
      <p class="muted">You can skip this and add helpers later in Grown-ups → Study call.</p></div>`,
    save: w => { w.helpSkip = $('#wHSkip').checked;
      w.helpName = w.helpSkip ? '' : $('#wHN').value.trim().replace(/[<>`"]/g, '').slice(0, 30); w.helpPhone = w.helpSkip ? '' : $('#wHP').value.trim();
      document.querySelectorAll('[data-wh]').forEach(x => w.helpers[+x.dataset.wh].name = x.value.trim().replace(/[<>`"]/g, '').slice(0, 30));
      document.querySelectorAll('[data-wp]').forEach(x => w.helpers[+x.dataset.wp].num = x.value.trim());
      if (!w.helpSkip && !w.helpName) return 'Please add the name of the grown-up your child calls for help, or tick "Skip for now".';
      if (!PHONE_OK(w.helpPhone)) return 'Please enter the help phone number with digits only, like +1 555 123 4567.';
      if (w.helpers.some(h => !PHONE_OK(h.num))) return 'Please enter WhatsApp numbers with the country code, like +1 555 123 4567.';
      if (w.helpers.some(h => h.num && !h.name)) return 'Please add a name for each WhatsApp number.'; }},
  {title: 'Time and play', html: w => `<div class="card"><h3>⏰ Play rules</h3>
      <label>Questions to unlock play (3–20) <input id="wQ" type="number" min="3" max="20" value="${w.questionsPerUnlock}"></label>
      <label>Minutes of play earned each time (5–120) <input id="wM" type="number" min="5" max="120" value="${w.minutesPerUnlock}"></label>
      <label>Daily play limit, in minutes (0 = no limit) <input id="wD" type="number" min="0" max="600" value="${w.dailyMaxMinutes}"></label></div>
    <div class="card"><h3>🌙 Rest time and bedtime story</h3>
      <label>Rest time starts (no learning or play) <input id="wB1" type="time" value="${esc(w.bedtimeStart)}"></label>
      <label>Rest time ends (morning) <input id="wB2" type="time" value="${esc(w.bedtimeEnd)}"></label>
      <label>Bedtime story from <input id="wS1" type="time" value="${esc(w.btFrom)}"></label>
      <label>Bedtime story until <input id="wS2" type="time" value="${esc(w.btTo)}"></label>
      <p class="muted">The 🌙 bedtime story is a calm read-to-me story, one per night. Its button shows only during story time, even in rest time. The 🆘 Help button works at any time.</p></div>`,
    save: w => { const q = +$('#wQ').value, m = +$('#wM').value;
      if (!Number.isInteger(q) || q < 3 || q > 20) return 'Questions to unlock must be a whole number from 3 to 20.';
      if (!Number.isInteger(m) || m < 5 || m > 120) return 'Minutes of play earned must be a whole number from 5 to 120.';
      w.questionsPerUnlock = q; w.minutesPerUnlock = m;
      w.dailyMaxMinutes = Math.max(0, Math.min(600, +$('#wD').value || 0));
      w.bedtimeStart = $('#wB1').value; w.bedtimeEnd = $('#wB2').value; w.btFrom = $('#wS1').value; w.btTo = $('#wS2').value;
      if (![w.bedtimeStart, w.bedtimeEnd, w.btFrom, w.btTo].every(TIME_OK)) return 'Please fill in all four times.'; }},
  {title: 'Sight words', html: w => `<div class="card"><h3>📖 Sight words</h3>
      <p>The app practises the Dolch sight words for ${esc(GRADES.find(g => g[0] === w.grade)[1])}, in its stories, games and read-aloud sentences.</p>
      <p><b>Optional:</b> if your child's teacher sent home a list of words for the class, paste or type it here. Those words come first.</p>
      <textarea id="wCW" rows="4" class="wzarea" placeholder="e.g. the, and, said, come, here, play">${esc(w.classWords)}</textarea>
      <p class="muted">Words separated by commas or spaces. You can change the list any time in Grown-ups → Child, grade and sight words.</p></div>`,
    save: w => { w.classWords = $('#wCW').value; }},
  {title: 'All set', html: w => { const ws = uniqWords(w.classWords); const hs = w.helpers.filter(h => h.num);
      return `<div class="card hl"><h3>🎉 Ready for ${esc(w.childName)}!</h3><ul>
      <li>${esc(GRADES.find(g => g[0] === w.grade)[1])} · ${w.questionsPerUnlock} questions earn ${w.minutesPerUnlock} minutes of play${w.dailyMaxMinutes ? ', up to ' + w.dailyMaxMinutes + ' minutes a day' : ''}</li>
      <li>Rest time ${esc(w.bedtimeStart)}–${esc(w.bedtimeEnd)} · bedtime story ${esc(w.btFrom)}–${esc(w.btTo)}</li>
      <li>🆘 Help: ${w.helpName ? 'calls ' + esc(w.helpName) + (w.helpPhone ? ' (' + esc(w.helpPhone) + ')' : ' (no number yet)') : 'no contact yet (add one later in Grown-ups)'}</li>
      <li>📞 Study-call helpers: ${hs.length ? hs.map(h => esc(h.name)).join(', ') : 'none yet'}</li>
      <li>📖 Sight words: Dolch lists${ws.length ? ' + ' + ws.length + ' words from the class list' : ''}</li></ul></div>
      <div class="card"><h3>What's next</h3><ol>
      <li>${Bridge.native ? 'Finish the <b>device setup</b> on the next screen: tap <b>Fix</b> next to each ⚠️ and choose the apps your child may use after learning.' : 'On a tablet or iPad, the next screen walks you through the device permissions and the apps your child may use.'}</li>
      <li><b>Optional:</b> see progress on your phone and get a weekly email: follow <b>FAMILY_SETUP.md</b> to make your own copy of the Learning Gate Sheet, then paste its link in Grown-ups → 📡 Progress sync.</li>
      <li>Open <b>📖 User guide</b> at the top of Grown-ups any time.</li></ol></div>`; }}
];

// ---- A grown-up's own phone: shows the child's progress and sends play time, a lock or a message. Never locks anything. ----
const SHEET_URL_OK = v => /^https:\/\/script\.google(usercontent)?\.com\//.test(v || '');
const PW_STEPS = [WZ_STEPS[0],
  {title: 'Your phone', html: () => `<div class="card hl"><h3>📱 Your phone as the grown-up's dashboard</h3>
      <p>Your phone shows what your child learned today and this week, their reading and levels, and lets you give play time, lock the device or send a message.</p>
      <p>It works through your family's own Google Sheet (FAMILY_SETUP.md, about 10 minutes once, on a computer). Your child's device and your phone both connect to it.</p></div>
    <div class="card"><h3>Two ways</h3><ol>
      <li><b>No app needed:</b> on your child's device, open ⚙ Grown-ups → 📡 Progress sync → <b>📱 Pair a parent phone</b>, and scan the QR code with your phone's camera. Your dashboard opens; then tap Share → <b>Add to Home Screen</b>. You can close this app.</li>
      <li><b>Use this app:</b> tap Next and type the web app URL and secret from your Sheet's script.</li></ol></div>`},
  {title: 'Connect', html: w => `<div class="card"><h3>🔗 Connect to your Google Sheet</h3>
      <label>Name of this phone <input id="pwDev" maxlength="30" value="${esc(w.pDev)}" placeholder="e.g. Mom's phone"></label>
      <label>Web app URL <input id="pwUrl" autocapitalize="off" autocomplete="off" value="${esc(w.pUrl)}" placeholder="https://script.google.com/macros/s/…/exec"></label>
      <label>Secret <input id="pwKey" autocapitalize="off" autocomplete="off" value="${esc(w.pKey)}" placeholder="same as in the script"></label>
      <p class="muted">Both are in step 4 of FAMILY_SETUP.md, and on your child's device in Grown-ups → 📡 Progress sync. The secret stays on this phone and only goes to your own Sheet.</p>
      <label class="chk"><input id="pwSkip" type="checkbox" ${w.pSkip ? 'checked' : ''}> I don't have a Sheet yet, connect later</label></div>`,
    save: w => { w.pDev = $('#pwDev').value.trim().replace(/[<>`"]/g, '').slice(0, 30); w.pUrl = $('#pwUrl').value.trim(); w.pKey = $('#pwKey').value.trim(); w.pSkip = $('#pwSkip').checked;
      if (w.pSkip) return;
      if (!SHEET_URL_OK(w.pUrl)) return 'The web app URL starts with https://script.google.com/ (copy it from your Sheet: Deploy → Manage deployments).';
      if (w.pKey.length < 6) return 'Please type the secret from your Sheet\'s script (at least 6 characters).';
      $('#wzErr').textContent = 'Checking your Sheet…';
      return fetch(w.pUrl, {method: 'POST', headers: {'Content-Type': 'text/plain;charset=utf-8'}, body: JSON.stringify({key: w.pKey, action: 'link'})}).then(r => r.json())
        .then(r => { if (r && r.ok) { w.hasRemotePin = !!r.hasPin; return ''; } return r && r.error === 'secret' ? 'The secret does not match your Sheet\'s script.' : 'Your Sheet answered, but its script is old. Update it to v0.3.2 or later (FAMILY_SETUP.md).'; })
        .catch(() => 'Could not reach your Sheet. Check the internet connection and the web app URL (it must be the "Web app" deployment, access: Anyone).'); }},
  {title: 'PINs', html: w => `<div class="card"><h3>🔐 A PIN for this phone</h3>
      <p>4 or 6 digits. It protects the settings on this phone (your Sheet's link and secret). It stays on this phone.</p>
      <label>New PIN <input id="wPin" type="password" inputmode="numeric" maxlength="6" autocomplete="off" value="${esc(w.pin)}"></label>
      <label>Type it again <input id="wPin2" type="password" inputmode="numeric" maxlength="6" autocomplete="off" value="${esc(w.pin2)}"></label></div>
    ${w.pSkip ? '' : `<div class="card"><h3>🎮 Remote-control PIN ${w.hasRemotePin ? '(already set)' : ''}</h3>
      <p>Needed to send <b>+ play time</b>, <b>lock</b> or a message. Your Sheet checks it. ${w.hasRemotePin ? 'Your Sheet already has one: leave this empty to keep it.' : 'Pick one now, or later in Grown-ups → 📡 Progress sync.'}</p>
      <label>Remote-control PIN <input id="pwRc" type="password" inputmode="numeric" maxlength="6" autocomplete="off" value="${esc(w.rcPin || '')}" placeholder="optional"></label>
      <p class="muted">Use a different PIN from the one on your child's devices.</p></div>`}`,
    save: w => { w.pin = $('#wPin').value.trim(); w.pin2 = $('#wPin2').value.trim(); w.rcPin = $('#pwRc') ? $('#pwRc').value.trim() : '';
      if (!PIN_RE.test(w.pin)) return 'The PIN must be 4 or 6 digits.';
      if (EASY_PIN.test(w.pin)) return 'That PIN is too easy to guess. Please pick another.';
      if (w.pin !== w.pin2) return 'The two PINs are different. Please type the same PIN twice.';
      if (w.rcPin && !PIN_RE.test(w.rcPin)) return 'The remote-control PIN must be 4 or 6 digits.';
      if (w.rcPin && EASY_PIN.test(w.rcPin)) return 'That remote-control PIN is too easy to guess. Please pick another.'; }},
  {title: 'All set', html: w => `<div class="card hl"><h3>🎉 Your phone is ready</h3><ul>
      <li>${w.pSkip ? 'Not connected yet: add your Sheet later in ⚙ Grown-ups → 📡 Progress sync.' : 'Connected to your Google Sheet. The home screen shows the dashboard.'}</li>
      <li>${w.pSkip ? '' : w.rcPin ? 'Remote-control PIN: will be saved in your Sheet.' : w.hasRemotePin ? 'Remote-control PIN: already set in your Sheet.' : 'No remote-control PIN yet: you can watch progress, but set one before sending play time or a lock.'}</li>
      <li>Nothing on this phone gets locked. To change anything, hold ⚙ for 1 second and enter your PIN.</li></ul></div>`}
];
const wzSteps = () => (WZ && WZ.mode === 'parent' ? PW_STEPS : WZ_STEPS);
function finishParentWizard() {
  const w = WZ;
  Object.assign(S, {deviceRole: 'parent', deviceName: w.pDev || 'Parent\'s phone', setupDone: true, micOn: false});
  if (!w.pSkip) { S.syncUrl = w.pUrl; S.syncKey = w.pKey; }
  setPin(w.pin);
  S.settingsT = Date.now(); saveAll();
  WZ = null;
  const go = () => renderHome();
  if (w.rcPin && !w.pSkip) syncPost({action: 'setpin', pin: w.rcPin}).then(r => { if (!(r && r.ok)) alert('Could not save the remote-control PIN in your Sheet. Try again in Grown-ups → 📡 Progress sync.'); }).catch(() => alert('Could not reach your Sheet to save the remote-control PIN. Try again in Grown-ups → 📡 Progress sync.')).then(go);
  else go();
}

function openSetupWizard() {
  if (!WZ) WZ = wzDefaults();
  renderWizard();
}
function renderWizard() {
  const w = WZ, steps = wzSteps(), st = steps[w.i];
  $('#wzStep').textContent = `Step ${w.i + 1} of ${steps.length} · ${st.title}`;
  $('#wzBody').innerHTML = st.html(w); $('#wzErr').textContent = '';
  $('#wzBack').style.visibility = w.i ? '' : 'hidden';
  $('#wzNext').textContent = w.i === steps.length - 1 ? '✔ Finish' : 'Next ➡';
  $('#wzNext').style.display = w.i === 0 ? 'none' : '';   // the first step is answered with the two "whose device" buttons
  document.querySelectorAll('[data-role]').forEach(b => b.onclick = () => { w.mode = b.dataset.role; w.i = 1; renderWizard(); });
  if ($('#wHSkip')) $('#wHSkip').onchange = () => { $('#wHFields').hidden = $('#wHSkip').checked; };
  document.querySelectorAll('[data-grade]').forEach(b => b.onclick = () => { w.childName = $('#wName').value; w.mascotName = $('#wOwl').value; w.grade = b.dataset.grade;
    if (w.questionsPerUnlock === S.questionsPerUnlock) w.questionsPerUnlock = w.grade === 'K' ? 3 : 5;
    w.bookMinutes = {K: 10, '1': 15, '2': 15, '3': 20, '4': 25, '5': 30}[w.grade];   // real-book timer that fits the grade
    renderWizard(); });
  show('setup'); $('#setup').scrollTop = 0;
  const first = $('#wzBody input'); if (first && !first.value) setTimeout(() => { try { first.focus(); } catch (e) {} }, 50);
}
let wzBusy = false;
function wzNext() {
  if (wzBusy) return;
  const w = WZ, steps = wzSteps(), st = steps[w.i];
  wzBusy = true;
  Promise.resolve(st.save ? st.save(w) : '').then(err => {
    wzBusy = false;
    if (err) { $('#wzErr').textContent = '⚠️ ' + err; return; }
    if (w.i < steps.length - 1) { w.i++; return renderWizard(); }
    if (w.mode === 'parent') finishParentWizard(); else finishWizard();
  });
}
function finishWizard() {
  const w = WZ;
  Object.assign(S, {childName: w.childName, grade: w.grade, mascotName: w.mascotName, helpName: w.helpName, helpPhone: w.helpPhone,
    studyHelpers: w.helpers.map(h => ({name: h.name, num: h.num})), bedtimeStart: w.bedtimeStart, bedtimeEnd: w.bedtimeEnd, btFrom: w.btFrom, btTo: w.btTo,
    questionsPerUnlock: w.questionsPerUnlock, minutesPerUnlock: w.minutesPerUnlock, dailyMaxMinutes: w.dailyMaxMinutes, classWords: uniqWords(w.classWords), setupDone: true});
  if (w.bookMinutes) S.bookMinutes = w.bookMinutes;
  if (w.pin) setPin(w.pin);
  S.settingsT = Date.now();
  applyGrade();
  saveAll(); Bridge.volumeCap(S.volumeCapPct);
  WZ = null;
  if (Bridge.native) renderParent(false); else renderHome();   // on a device, the device setup checklist comes next (setupFirst)
}
// Right after the wizard (and while anything is still missing), show the Tablet setup checklist first.
function setupFirst() {
  const card = [...document.querySelectorAll('#parentBody .card')].find(c => /^(Tablet setup|iPad setup)/.test((c.querySelector('h3') || {}).textContent || ''));
  if (!card || !/⚠️/.test(card.textContent)) return;
  card.classList.add('hl');
  if (!card.querySelector('.wznote')) card.querySelector('h3').insertAdjacentHTML('afterend', '<p class="wznote">Last step: tap <b>Fix</b> next to each ⚠️ and allow it, then come back here. After that, choose the apps your child may use further down this page.</p>');
  $('#parentBody').insertBefore(card, $('#parentBody').firstChild);
  $('#parent').scrollTop = 0;
}
// Grade or class words changed: rebuild the sight-word levels (stories.js keeps a set of all words it can track).
function applyGrade() {
  buildSight(S.grade, S.classWords);
  if (typeof SIGHT_SET !== 'undefined') [].concat(...SIGHT).forEach(x => SIGHT_SET.add(x.toLowerCase()));
}
$('#wzNext').onclick = wzNext;
$('#wzBack').onclick = () => { if (wzBusy) return; const steps = wzSteps(), st = steps[WZ.i];
  if (st.save && !(WZ.mode === 'parent' && st === PW_STEPS[2])) st.save(WZ);   // (don't check the Sheet when going back)
  else if (st === PW_STEPS[2]) { WZ.pDev = $('#pwDev').value.trim(); WZ.pUrl = $('#pwUrl').value.trim(); WZ.pKey = $('#pwKey').value.trim(); WZ.pSkip = $('#pwSkip').checked; }
  WZ.i = Math.max(WZ.rerun ? 1 : 0, WZ.i - 1); renderWizard(); };
$('#wzBody').addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.tagName === 'INPUT') { e.preventDefault(); wzNext(); } });

// ---- Grown-ups card: child, grade and sight words (and running the wizard again) ----
(() => {
  const card = () => `<div class="card" id="grCard"><h3>👧 Child, grade and sight words</h3>
    <label>Grade <select id="grSel">${GRADES.map(([g, n]) => `<option value="${g}" ${S.grade === g ? 'selected' : ''}>${n}</option>`).join('')}</select></label>
    <p>Class sight-word list from the teacher (optional; these words come first, then the Dolch words for the grade):</p>
    <textarea id="grCW" rows="3" class="wzarea" placeholder="e.g. the, and, said, come, here, play">${esc((S.classWords || []).join(', '))}</textarea>
    <p class="muted">Changing the grade changes where new skills start and the sight-word lists. Skills already practised keep their level.</p>
    <div class="row"><button class="small-btn" id="grWizard">🧭 Run the setup wizard again</button></div></div>`;
  const prevRP = renderParent;
  renderParent = function () {
    const r = prevRP.apply(this, arguments);
    const rules = [...document.querySelectorAll('#parentBody .card')].find(c => c.querySelector('#sName'));
    if (rules && !$('#grCard')) rules.insertAdjacentHTML('beforebegin', card());
    if ($('#grWizard')) $('#grWizard').onclick = () => { if (!saveParent()) return; WZ = wzDefaults(); WZ.rerun = true; WZ.i = 1; renderWizard(); };
    if (S.deviceRole === 'parent') { parentPhonePage(); return r; }
    try { setupFirst(); } catch (e) {}
    try { if (!(S.helpPhone || '').trim()) { const hc = [...document.querySelectorAll('#parentBody .card')].find(c => /Help button/.test((c.querySelector('h3') || {}).textContent || ''));
      if (hc && !hc.querySelector('.wznote')) { hc.classList.add('hl'); hc.querySelector('h3').insertAdjacentHTML('afterend', '<p class="wznote">⚠️ No Help contact yet. Add the name and phone number of the grown-up your child should call.</p>'); } } } catch (e) {}
    return r;
  };
  // On a grown-up's phone, Grown-ups shows only what matters there: the guide, the PIN and the Sheet connection.
  // The child's cards stay in the page (hidden) so saving works the same; switch "This device is" to see them.
  function parentPhonePage() {
    const keep = c => c.id === 'gdCard' || c.id === 'aboutCard' || c.querySelector('#pinNew, #sRole');   // (the web preview's "can't lock" note is about a child's device)
    document.querySelectorAll('#parentBody > .card').forEach(c => { if (!keep(c)) c.hidden = true; });
    const pin = $('#pinNew') && $('#pinNew').closest('.card');
    if (pin && !$('#ppCard')) pin.insertAdjacentHTML('beforebegin', `<div class="card hl" id="ppCard"><h3>📱 This is a grown-up's phone</h3>
      <p>It shows your child's progress and sends play time, a lock or a message. Nothing on this phone is locked.</p>
      <p class="muted">Your child's settings (rules, apps, Help contact) are set on their own device. To use this device for a child instead, change <b>This device is</b> below and tap Save.</p></div>`);
    const pc = $('#pinNew'); if (pc) pc.closest('.card').querySelector('.muted').textContent = 'The PIN protects the settings on this phone. It stays on this phone only and is never sent to your Sheet.';
  }
  const prevSP = saveParent;
  saveParent = function () {
    if ($('#grSel')) { S.grade = GRADES.some(g => g[0] === $('#grSel').value) ? $('#grSel').value : '1'; S.classWords = uniqWords($('#grCW').value); applyGrade(); }
    return prevSP.apply(this, arguments);
  };
})();

// Back from an Android settings page opened by a Fix button: save the form, then redraw so the ✅ / ⚠️ are current.
(() => {
  let fixing = false;
  const prevSetup = Bridge.setup.bind(Bridge);
  Bridge.setup = what => { if ($('#parent').classList.contains('on')) { try { saveParent(); } catch (e) {} fixing = true; } return prevSetup(what); };
  const prevResume = window.onNativeResume;
  window.onNativeResume = function () {
    if (fixing && $('#parent').classList.contains('on')) { fixing = false; return renderParent(false); }
    return prevResume ? prevResume.apply(this, arguments) : undefined;
  };
})();
