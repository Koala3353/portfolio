/**
 * Portfolio stats and inbox. Lives inside a Google Sheet (Extensions > Apps Script).
 * Setup steps are in README.md. This one script is deployed twice:
 *   1. The collector ("Anyone"): the website sends events and messages to doPost.
 *   2. The dashboard ("Only myself"): doGet shows Dashboard.html.
 * The same page also lives on the website (public/dashboard.html). There it talks to doPost with the secret key
 * from its link, so anyone who has that link can read and sort the inbox, but not send email.
 * Nothing is returned without that key or the owner's own Google sign-in.
 *
 * @OnlyCurrentDoc
 */

var EVENTS = 'Events';
var MESSAGES = 'Messages';
var EVENT_COLS = ['at', 'visit', 'type', 'page', 'value', 'n', 'scroll', 'source', 'timezone', 'language', 'device', 'browser', 'width'];
var MESSAGE_COLS = ['id', 'at', 'name', 'email', 'message', 'timezone', 'source', 'status', 'note', 'repliedAt', 'reply'];
var TYPES = ['view', 'leave', 'resume', 'project', 'link', 'contact', 'copy', 'form'];
var STATUSES = ['new', 'read', 'replied', 'archived'];
var PAGE = 'https://koala3353.github.io/portfolio/dashboard.html';
var DAY = 86400000;
var EMAIL = /^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/;

/** Run this once from the editor: it asks for permission and creates the two tabs. */
function setup() {
  sheet_(EVENTS, EVENT_COLS);
  sheet_(MESSAGES, MESSAGE_COLS);
  Logger.log('Ready. Emails you can still send today: ' + MailApp.getRemainingDailyQuota());
}

/** Run this to make the dashboard link. Running it again makes a new link and stops the old one working. */
function newLink() {
  var key = (Utilities.getUuid() + Utilities.getUuid()).replace(/-/g, '');
  PropertiesService.getScriptProperties().setProperty('LINK_KEY', key);
  Logger.log(PAGE + '#' + key);
}

/* ---------- Collector ---------- */

function doPost(e) {
  try {
    var body = JSON.parse((e && e.postData && e.postData.contents || '').slice(0, 40000));
    if (body.kind === 'dashboard') return json_(linked_(body));
    if (body.kind === 'events') saveEvents_(body);
    else if (body.kind === 'message') saveMessage_(body);
  } catch (err) {
    console.error(err);
  }
  // Same answer every time, so a stranger learns nothing from it
  return ContentService.createTextOutput('ok');
}

function saveEvents_(b) {
  if (!Array.isArray(b.events) || !underLimit_('events', 200, 60)) return;
  var now = Date.now();
  var rows = b.events.slice(0, 40).filter(function (ev) {
    return ev && TYPES.indexOf(ev.t) >= 0;
  }).map(function (ev) {
    return [
      now - num_(ev.ago, 1800000), text_(b.visit, 20), ev.t, text_(ev.p, 120), text_(ev.v, 120),
      num_(ev.n, 1800), num_(ev.s, 100), text_(b.ref, 80), text_(b.tz, 60), text_(b.lang, 20),
      text_(b.device, 20), text_(b.ua, 20), num_(b.w, 20000)
    ];
  });
  append_(sheet_(EVENTS, EVENT_COLS), rows);
}

function saveMessage_(b) {
  var email = String(b.email || '').trim();
  var message = String(b.message || '').trim();
  if (!EMAIL.test(email) || email.length > 200 || !message || !underLimit_('messages', 10, 600)) return;
  append_(sheet_(MESSAGES, MESSAGE_COLS), [[
    text_(Utilities.getUuid(), 40), Date.now(), text_(b.name, 120), text_(email, 200), text_(message, 8000),
    text_(b.tz, 60), text_(b.ref, 80), 'new', '', '', ''
  ]]);
}

/* ---------- Dashboard ---------- */

function doGet() {
  if (!isOwner_()) return ContentService.createTextOutput('Nothing to see here.');
  return HtmlService.createHtmlOutputFromFile('Dashboard')
    .setTitle('Portfolio dashboard')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

/** What the link can do. sendReply is left out on purpose: a leaked link must not be able to send email. */
var LINK_CAN = { getData: getData_, setStatus: setStatus_, setNote: setNote_ };

function linked_(b) {
  var key = PropertiesService.getScriptProperties().getProperty('LINK_KEY');
  if (!key || typeof b.key !== 'string' || b.key !== key) return { error: 'This link no longer works. Ask Keene for the current one.' };
  if (!Object.prototype.hasOwnProperty.call(LINK_CAN, b.fn) || !Array.isArray(b.args)) return { error: 'Not allowed.' };
  try {
    return { data: LINK_CAN[b.fn].apply(null, b.args) };
  } catch (err) {
    return { error: err.message };
  }
}

function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

function getData(days) { requireOwner_(); return getData_(days); }
function setStatus(id, status) { requireOwner_(); return setStatus_(id, status); }
function setNote(id, note) { requireOwner_(); return setNote_(id, note); }

/** Events for the chosen days plus the same length before it (for the comparison), and every message. */
function getData_(days) {
  var span = Math.max(1, Math.min(365, Number(days) || 30));
  var from = Date.now() - span * 2 * DAY;
  var events = read_(sheet_(EVENTS, EVENT_COLS)).filter(function (r) { return r[0] >= from; });
  return {
    now: Date.now(),
    days: span,
    events: events,
    messages: read_(sheet_(MESSAGES, MESSAGE_COLS)).map(toMessage_).reverse(),
    from: Session.getEffectiveUser().getEmail()
  };
}

function setStatus_(id, status) {
  if (STATUSES.indexOf(status) < 0) throw new Error('Unknown status.');
  return update_(id, { status: status });
}

function setNote_(id, note) {
  return update_(id, { note: text_(note, 4000) });
}

/** Sends a reply from this Google account, with a copy to yourself, and marks the message as replied. */
function sendReply(id, subject, reply) {
  requireOwner_();
  reply = String(reply || '').trim();
  if (!reply) throw new Error('Write a reply first.');
  var m = find_(id).message;
  var quoted = m.message.split('\n').map(function (l) { return '> ' + l; }).join('\n');
  MailApp.sendEmail({
    to: m.email,
    bcc: Session.getEffectiveUser().getEmail(),
    name: 'Keene Brigado',
    subject: String(subject || 'Re: your message').replace(/[\r\n]+/g, ' ').slice(0, 200),
    body: reply + '\n\n' + m.name + ' wrote:\n' + quoted
  });
  return update_(id, { status: 'replied', repliedAt: Date.now(), reply: text_(reply, 8000) });
}

/* ---------- Helpers (the trailing underscore keeps them out of the page's reach) ---------- */

function isOwner_() {
  var visitor = Session.getActiveUser().getEmail();
  return !!visitor && visitor === Session.getEffectiveUser().getEmail();
}

function requireOwner_() {
  if (!isOwner_()) throw new Error('Not allowed.');
}

function sheet_(name, cols) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName(name);
  if (!sh) {
    sh = ss.insertSheet(name);
    sh.getRange(1, 1, 1, cols.length).setValues([cols]).setFontWeight('bold');
    sh.setFrozenRows(1);
  }
  return sh;
}

function append_(sh, rows) {
  if (!rows.length) return;
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    sh.getRange(sh.getLastRow() + 1, 1, rows.length, rows[0].length).setValues(rows);
    SpreadsheetApp.flush();
  } finally {
    lock.releaseLock();
  }
}

function read_(sh) {
  var last = sh.getLastRow();
  return last < 2 ? [] : sh.getRange(2, 1, last - 1, sh.getLastColumn()).getValues();
}

function toMessage_(r) {
  var m = {};
  MESSAGE_COLS.forEach(function (c, i) { m[c] = c === 'at' || c === 'repliedAt' ? Number(r[i]) || 0 : String(r[i]); });
  return m;
}

function find_(id) {
  var sh = sheet_(MESSAGES, MESSAGE_COLS);
  var rows = read_(sh);
  for (var i = 0; i < rows.length; i++) {
    if (rows[i][0] === id) return { sheet: sh, row: i + 2, message: toMessage_(rows[i]) };
  }
  throw new Error('That message is no longer in the sheet.');
}

function update_(id, changes) {
  var f = find_(id);
  Object.keys(changes).forEach(function (k) {
    f.sheet.getRange(f.row, MESSAGE_COLS.indexOf(k) + 1).setValue(changes[k]);
  });
  SpreadsheetApp.flush();
  return find_(id).message;
}

/** Text from outside is never allowed to become a formula or a date in the sheet. */
function text_(v, max) {
  var s = String(v === undefined || v === null ? '' : v).slice(0, max);
  return s ? "'" + s : s; // Sheets hides the leading apostrophe and keeps the rest as plain text
}

function num_(v, max) {
  var n = Math.round(Number(v));
  return isFinite(n) ? Math.max(0, Math.min(max, n)) : 0;
}

/** Slows down anyone flooding the public link: at most `max` calls in each window of `seconds`. */
function underLimit_(key, max, seconds) {
  var cache = CacheService.getScriptCache();
  var slot = key + Math.floor(Date.now() / 1000 / seconds);
  var n = Number(cache.get(slot)) || 0;
  if (n >= max) return false;
  cache.put(slot, String(n + 1), seconds);
  return true;
}
