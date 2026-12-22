/**
 * Portfolio stats and inbox. Lives inside a Google Sheet (Extensions > Apps Script).
 * Setup steps are in README.md. This one script is deployed twice:
 *   1. The collector ("Anyone"): the website sends events and messages to doPost.
 *   2. The dashboard ("Only myself"): doGet shows Dashboard.html.
 * The same page also lives on the website (public/dashboard.html). There it talks to doPost with the secret key
 * from its link, so anyone who has that link can read and sort the inbox. Sending email also needs the send code.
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
var SITE = 'https://koala3353.github.io/portfolio/';
var PAGE = SITE + 'dashboard.html';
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

/** Run this to make the code the dashboard asks for before it sends an email. Running it again replaces the code. */
function newSendCode() {
  var code = Utilities.getUuid().replace(/-/g, '').slice(0, 12);
  PropertiesService.getScriptProperties().setProperty('SEND_CODE', code);
  Logger.log('Send code: ' + code);
}

/** Run this to see the reply design in your own inbox. It answers your newest message only if you sent it yourself. */
function testReply() {
  var rows = read_(sheet_(MESSAGES, MESSAGE_COLS));
  var last = rows.length && toMessage_(rows[rows.length - 1]);
  if (!last || last.email !== Session.getEffectiveUser().getEmail()) throw new Error('Send yourself a message from the contact page first.');
  sendReply_(last.id, 'Re: your message to Keene Brigado', 'Hi,\n\nThis is a test of the reply design, sent from the dashboard script.\n\nLinks work too: ' + SITE + 'projects/ritual-matcha/');
  Logger.log('Test reply sent.');
}

/* ---------- Collector ---------- */

function doPost(e) {
  try {
    var body = JSON.parse((e && e.postData && e.postData.contents || '').slice(0, 40000));
    if (body.kind === 'dashboard') return json_(linked_(body));
    if (body.kind === 'events') saveEvents_(body);
    else if (body.kind === 'message') return json_({ ok: saveMessage_(body) });
  } catch (err) {
    console.error(err);
  }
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
  if (!EMAIL.test(email) || email.length > 200 || !message || !underLimit_('messages', 10, 600)) return false;
  append_(sheet_(MESSAGES, MESSAGE_COLS), [[
    text_(Utilities.getUuid(), 40), Date.now(), text_(b.name, 120), text_(email, 200), text_(message, 8000),
    text_(b.tz, 60), text_(b.ref, 80), 'new', '', '', ''
  ]]);
  // If this fails, the website falls back to the older form script, so the message still reaches the inbox
  var name = line_(b.name, 120) || email;
  MailApp.sendEmail({
    to: Session.getEffectiveUser().getEmail(),
    replyTo: email,
    name: 'Portfolio',
    subject: 'New message from ' + name,
    body: name + ' (' + email + ') wrote:\n\n' + message.slice(0, 8000),
    htmlBody: noticeHtml_({ name: name, email: email, message: message.slice(0, 8000), timezone: line_(b.tz, 60), source: line_(b.ref, 80) })
  });
  return true;
}

/* ---------- Dashboard ---------- */

function doGet() {
  if (!isOwner_()) return ContentService.createTextOutput('Nothing to see here.');
  return HtmlService.createHtmlOutputFromFile('Dashboard')
    .setTitle('Portfolio dashboard')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

/** What the link can do. Sending asks for the send code too, so a leaked link can't send email. */
var LINK_CAN = { getData: getData_, setStatus: setStatus_, setNote: setNote_, previewReply: previewReply_, sendReply: sendWithCode_ };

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
function previewReply(id, reply) { requireOwner_(); return previewReply_(id, reply); }
function sendReply(id, subject, reply) { requireOwner_(); return sendReply_(id, subject, reply); }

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
function sendWithCode_(id, subject, reply, code) {
  if (!underLimit_('code', 20, 3600)) throw new Error('Too many tries. Wait an hour, or finish in Gmail.');
  var real = PropertiesService.getScriptProperties().getProperty('SEND_CODE');
  if (!real || code !== real) throw new Error('That send code is not right.');
  return sendReply_(id, subject, reply);
}

function previewReply_(id, reply) {
  return replyHtml_(find_(id).message, String(reply || '').trim() || 'Your reply shows up here.');
}

function sendReply_(id, subject, reply) {
  reply = String(reply || '').trim();
  if (!reply) throw new Error('Write a reply first.');
  var m = find_(id).message;
  var quoted = m.message.split('\n').map(function (l) { return '> ' + l; }).join('\n');
  MailApp.sendEmail({
    to: m.email,
    bcc: Session.getEffectiveUser().getEmail(),
    name: 'Keene Brigado',
    subject: line_(subject, 200) || 'Re: your message',
    body: reply + '\n\n' + m.name + ' wrote:\n' + quoted,
    htmlBody: replyHtml_(m, reply)
  });
  return update_(id, { status: 'replied', repliedAt: Date.now(), reply: text_(reply, 8000) });
}

/* ---------- Email design ----------
 * Email apps ignore most modern CSS, so this is tables with inline styles. The header animation is
 * public/email/header.gif (made by scripts/email-header.py). Every email also has a plain-text version.
 */

var SANS = "font-family:Geist,-apple-system,'Segoe UI',Helvetica,Arial,sans-serif;";
var SERIF = "font-family:'Instrument Serif',Georgia,'Times New Roman',serif;font-weight:400;";
var MONO = "font-family:'Geist Mono',ui-monospace,Menlo,Consolas,monospace;";

function esc_(s) {
  return String(s).replace(/[&<>"']/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; });
}

/** Blank lines become paragraphs, single line breaks stay, and web addresses become links. */
function paragraphs_(text, style) {
  return String(text).trim().split(/\n\s*\n/).map(function (p) {
    var html = p.split(/(https?:\/\/[^\s<>"']*[^\s<>"'.,;:!?)\]])/).map(function (part, i) {
      return i % 2 ? '<a class="k-link" href="' + esc_(part) + '" style="color:#7A4E00;text-decoration:underline">' + esc_(part) + '</a>' : esc_(part).replace(/\n/g, '<br>');
    }).join('');
    return '<p style="margin:0 0 18px;overflow-wrap:anywhere;word-break:break-word;' + style + '">' + html + '</p>';
  }).join('');
}

/** A numbered row, like a row in a sheet. */
function row_(n, label, html) {
  return '<tr><td class="k-line k-sub" width="40" align="center" valign="top" style="border-top:1px solid #D9D4C9;border-right:1px solid #D9D4C9;padding:14px 0;' + MONO + 'font-size:12px;line-height:22px;color:#67635C">' + n + '</td>' +
    '<td class="k-line k-text" valign="top" style="border-top:1px solid #D9D4C9;padding:14px 18px;' + SANS + 'font-size:15px;line-height:22px;color:#161616;word-break:break-word">' +
    (label ? '<span class="k-sub" style="display:block;' + MONO + 'font-size:12px;color:#67635C">' + label + '</span>' : '') + html + '</td></tr>';
}

function grid_(title, rows) {
  return '<table role="presentation" class="k-card k-line" width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #D9D4C9;border-radius:14px;border-collapse:separate;overflow:hidden;background:#FBF9F4">' +
    '<tr><td class="k-line k-head" width="40" style="border-right:1px solid #D9D4C9;background:#ECE7DC;font-size:0">&nbsp;</td><td class="k-head k-sub" style="background:#ECE7DC;padding:9px 18px;' + MONO + 'font-size:12px;line-height:18px;color:#55524B">' + title + '</td></tr>' + rows + '</table>';
}

function button_(href, label) {
  return '<table role="presentation" cellpadding="0" cellspacing="0"><tr><td class="k-btn" style="border-radius:999px;background:#161616"><a class="k-btn" href="' + esc_(href) + '" style="display:inline-block;padding:14px 26px;border-radius:999px;' + SANS + 'font-size:15px;line-height:20px;font-weight:500;color:#F4F1EA;text-decoration:none">' + label + ' &nbsp;&rarr;</a></td></tr></table>';
}

function layout_(preview, content, footer) {
  return '<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light dark"><meta name="supported-color-schemes" content="light dark"><style>' +
    "@import url('https://fonts.googleapis.com/css2?family=Geist:wght@400;500&family=Geist+Mono&family=Instrument+Serif:ital@0;1&display=swap');" +
    '@media (max-width:480px){.k-pad{padding-left:24px!important;padding-right:24px!important}.k-h1{font-size:36px!important}}' +
    '@media (prefers-color-scheme:dark){.k-bg{background:#0B0B0A!important}.k-paper{background:#1A1A18!important}.k-card{background:#111110!important}.k-head{background:#232320!important}.k-text{color:#EDEAE3!important}.k-sub{color:#A9A59C!important}.k-link{color:#F2C46B!important}.k-line{border-color:#3A3934!important}.k-btn{background:#EDEAE3!important;color:#161616!important}}' +
    '</style></head><body class="k-bg" style="margin:0;padding:0;background:#ECE7DC">' +
    '<div style="display:none;max-height:0;overflow:hidden;mso-hide:all">' + esc_(preview) + '</div>' +
    '<table role="presentation" class="k-bg" width="100%" cellpadding="0" cellspacing="0" style="background:#ECE7DC"><tr><td align="center" style="padding:28px 12px">' +
    '<table role="presentation" class="k-paper" width="600" cellpadding="0" cellspacing="0" style="width:100%;max-width:600px;background:#F4F1EA;border-radius:22px;overflow:hidden;border-collapse:separate">' +
    '<tr><td style="background:#111110;border-radius:22px 22px 0 0;font-size:0"><a href="' + SITE + '"><img src="' + SITE + 'email/header.gif" width="600" alt="Keene Brigado. I fix the systems businesses run on." style="display:block;width:100%;height:auto;border:0;border-radius:22px 22px 0 0;background:#111110;color:#EDEAE3;' + SERIF + 'font-size:24px"></a></td></tr>' +
    '<tr><td class="k-pad" style="padding:44px 48px 40px">' + content + '</td></tr>' +
    '<tr><td class="k-pad k-line k-sub" style="border-top:1px solid #D9D4C9;padding:22px 48px 28px;' + MONO + 'font-size:12px;line-height:22px;color:#67635C">' + footer + '</td></tr>' +
    '</table></td></tr></table></body></html>';
}

function replyHtml_(m, reply) {
  var link = function (href, label) { return '<a class="k-link" href="' + href + '" style="color:#7A4E00;text-decoration:underline">' + label + '</a>'; };
  return layout_(reply.replace(/\s+/g, ' ').slice(0, 110),
    '<div class="k-text" style="color:#161616">' + paragraphs_(reply, SANS + 'font-size:17px;line-height:1.65') + '</div>' +
    '<p class="k-text" style="margin:30px 0 2px;' + SERIF + 'font-style:italic;font-size:38px;line-height:1.1;color:#161616">Keene</p>' +
    '<p class="k-sub" style="margin:0 0 30px;' + SANS + 'font-size:14px;line-height:1.5;color:#55524B">Business systems, operations and automation</p>' +
    button_(SITE + 'projects/', 'See what I&#39;ve built') +
    '<div style="height:40px;line-height:40px;font-size:0">&nbsp;</div>' +
    grid_('What you wrote', row_(1, '', esc_(m.message).replace(/\n/g, '<br>'))),
    link(SITE, 'Portfolio') + ' &nbsp;&middot;&nbsp; ' + link('https://linkedin.com/in/keene-brigado', 'LinkedIn') + ' &nbsp;&middot;&nbsp; ' + link('https://github.com/Koala3353', 'GitHub') + '<br>Manila, UTC+8. Reply to this email and it comes straight to me.');
}

function noticeHtml_(m) {
  var first = m.name.split(' ')[0];
  return layout_(m.message.replace(/\s+/g, ' ').slice(0, 110),
    '<h1 class="k-text k-h1" style="margin:0 0 28px;overflow-wrap:anywhere;word-break:break-word;' + SERIF + 'font-size:44px;line-height:1.05;color:#161616">A new message from <em>' + esc_(m.name) + '</em></h1>' +
    grid_('Contact form', row_(1, 'Message', esc_(m.message).replace(/\n/g, '<br>')) + row_(2, 'Email', esc_(m.email)) + row_(3, 'Time zone', esc_(m.timezone || 'Unknown')) + row_(4, 'Came from', esc_(m.source || 'Typed the address or no source'))) +
    '<div style="height:30px;line-height:30px;font-size:0">&nbsp;</div>' +
    button_('mailto:' + encodeURIComponent(m.email).replace('%40', '@') + '?subject=' + encodeURIComponent('Re: your message to Keene Brigado'), 'Reply to ' + esc_(first)),
    'Sent by your portfolio. This message is also in your dashboard, where a reply goes out in this same design.');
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

/** One line of plain text, for subjects and names. */
function line_(v, max) {
  return String(v === undefined || v === null ? '' : v).replace(/[\r\n]+/g, ' ').trim().slice(0, max);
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
