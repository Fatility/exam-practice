// Exam Practice receiver: saves tests and messages, emails messages, rewards and a daily summary,
// and gives the kids' apps their settings (targets, rewards, exam dates) and this week's sibling board.
const SHEET_ID = '1aKTpf3VYtSarYqlhTZn_QISrC3yoyQpmpcdyyWDDu9I';     // Exam Practice Scores (hilms37)
const SETTINGS_ID = '1-KBS_yGvSoeJmGgk-1JxHWEDgaO1VcaIDITB5W5wVJM';  // Exam Practice Settings (hilms37)
const NOTIFY_EMAIL = 'hilms37@gmail.com';
const TZ = 'Asia/Karachi';
const KIDS = ['Falisha', 'Azlan'];

function doPost(e) {
  ensureTrigger();
  const d = JSON.parse(e.postData.contents);
  const sheet = SpreadsheetApp.openById(SHEET_ID).getSheets()[0];
  if (sheet.getLastRow() >= 2 && sheet.getRange(2, 2).getValue() === 'TEST') sheet.deleteRow(2);
  if (d.type === 'message') {
    const text = String(d.text || '').replace(/[|\r\n]+/g, ' ').slice(0, 500);
    sheet.appendRow([d.time, d.child, 'Message', '', '', '', 'message', '', text]);
    mail('Message from ' + d.child, d.child + ' wrote:\n\n' + text);
  } else {
    sheet.appendRow([d.time, d.child, d.subject, d.score, d.total, d.percent, d.counted, d.left || 0, String(d.topics || '').replace(/\|/g, '/')]);
    const s = readSettings().find(x => x.child === d.child && x.subject.toLowerCase() === String(d.subject).toLowerCase());
    if (s && s.reward && d.counted === 'yes' && Number(d.percent) >= (s.rewardAt || 0)) {
      mail(d.child + ' earned a reward', d.child + ' scored ' + d.percent + '% on a full ' + d.subject + ' test and earned: ' + s.reward + '.');
    }
  }
  return ContentService.createTextOutput('ok');
}

function doGet() {
  ensureTrigger();
  const out = {settings: readSettings(), board: board(), at: new Date().toISOString()};
  return ContentService.createTextOutput(JSON.stringify(out)).setMimeType(ContentService.MimeType.JSON);
}

function readSettings() {
  const v = SpreadsheetApp.openById(SETTINGS_ID).getSheets()[0].getDataRange().getValues();
  const out = [];
  for (let i = 1; i < v.length; i++) {
    const r = v[i];
    if (!r[0] || !r[1]) continue;
    out.push({child: String(r[0]).trim(), subject: String(r[1]).trim(), target: Number(r[2]) || null,
      reward: String(r[3] || '').trim(), rewardAt: Number(r[4]) || null,
      examDate: r[5] instanceof Date ? Utilities.formatDate(r[5], TZ, 'yyyy-MM-dd') : String(r[5] || '').trim()});
  }
  return out;
}

function tests() {
  const v = SpreadsheetApp.openById(SHEET_ID).getSheets()[0].getDataRange().getValues();
  return v.slice(1).filter(r => r[1] && r[1] !== 'TEST' && r[2] !== 'Message').map(r => ({
    time: new Date(r[0]), child: String(r[1]), subject: String(r[2]), score: r[3], total: r[4],
    percent: Number(r[5]), counted: r[6] === 'yes', left: Number(r[7]) || 0, topics: String(r[8] || '')}));
}
const day = d => Utilities.formatDate(d, TZ, 'yyyy-MM-dd');
const stars = p => p >= 90 ? 3 : p >= 75 ? 2 : p >= 60 ? 1 : 0;

// Stars this week and the daily streak, from full (counted) tests only.
function board() {
  const all = tests(), weekAgo = Date.now() - 7 * 864e5, out = {};
  KIDS.forEach(k => {
    const mine = all.filter(t => t.child === k && t.counted);
    const days = new Set(mine.map(t => day(t.time)));
    let streak = 0, d = new Date();
    if (!days.has(day(d))) d = new Date(d.getTime() - 864e5);
    while (days.has(day(d))) { streak++; d = new Date(d.getTime() - 864e5); }
    const week = mine.filter(t => t.time.getTime() >= weekAgo);
    out[k] = {streak, starsWeek: week.reduce((a, t) => a + stars(t.percent), 0), testsWeek: week.length};
  });
  return out;
}

function dailySummary() {
  const today = day(new Date()), all = tests().filter(t => day(t.time) === today), b = board();
  let body = 'Exam practice summary for ' + today + '\n';
  KIDS.forEach(k => {
    const mine = all.filter(t => t.child === k), full = mine.filter(t => t.counted);
    body += '\n' + k + '\n';
    if (!mine.length) { body += '  No tests today.\n'; return; }
    const avg = full.length ? Math.round(full.reduce((a, t) => a + t.percent, 0) / full.length) : null;
    body += '  Full tests: ' + full.length + (avg !== null ? ' (average ' + avg + '%, best ' + Math.max(...full.map(t => t.percent)) + '%)' : '') + '\n';
    body += '  Practice: ' + mine.filter(t => !t.counted && !t.left).length + ', left the app: ' + mine.filter(t => t.left).length + '\n';
    const topic = {};
    full.forEach(t => t.topics.split(';').forEach(p => { const m = p.trim().match(/^(.*):(\d+)\/(\d+)$/); if (m) { topic[m[1]] = topic[m[1]] || [0, 0]; topic[m[1]][0] += +m[2]; topic[m[1]][1] += +m[3]; } }));
    const weak = Object.entries(topic).map(([n, [c, a]]) => [n, Math.round(c / a * 100)]).sort((x, y) => x[1] - y[1]).slice(0, 3);
    if (weak.length) body += '  Weakest topics: ' + weak.map(([n, p]) => n + ' ' + p + '%').join(', ') + '\n';
    body += '  Streak: ' + b[k].streak + ' day(s), stars this week: ' + b[k].starsWeek + '\n';
  });
  mail('Exam practice summary ' + today, body);
}

function mail(subject, body) { MailApp.sendEmail(NOTIFY_EMAIL, subject, body); }

function ensureTrigger() {
  try {
    if (!ScriptApp.getProjectTriggers().some(t => t.getHandlerFunction() === 'dailySummary')) {
      ScriptApp.newTrigger('dailySummary').timeBased().atHour(20).everyDays(1).inTimezone(TZ).create();
    }
  } catch (err) {}
}

// Run once from the editor: grants permissions, checks both sheets, creates the 8 pm trigger and sends a test email.
function setupAndTest() {
  const scores = SpreadsheetApp.openById(SHEET_ID).getName();
  const settings = SpreadsheetApp.openById(SETTINGS_ID).getName();
  ensureTrigger();
  mail('Exam Practice setup test', 'The script is working.\nScores sheet: ' + scores + '\nSettings sheet: ' + settings);
  Logger.log('OK: ' + scores + ' / ' + settings);
}
