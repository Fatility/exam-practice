// Receives finished tests and messages from the kids' exam practice apps and adds them to the "Exam Practice Scores" sheet.
// Messages are also emailed to the sheet owner.
const SHEET_ID = '1WaNk-cNnYXZuuDe2P8MoYeHRqe9Tqmxt2JtFdtCXp8Q';

function doPost(e) {
  const d = JSON.parse(e.postData.contents);
  const sheet = SpreadsheetApp.openById(SHEET_ID).getSheets()[0];
  if (sheet.getLastRow() >= 2 && sheet.getRange(2, 2).getValue() === 'TEST') sheet.deleteRow(2);
  if (d.type === 'message') {
    const text = String(d.text || '').replace(/[|\r\n]+/g, ' ').slice(0, 500);
    sheet.appendRow([d.time, d.child, 'Message', '', '', '', 'message', '', text]);
    MailApp.sendEmail(Session.getEffectiveUser().getEmail(), 'Message from ' + d.child, d.child + ' wrote:\n\n' + text);
  } else {
    sheet.appendRow([d.time, d.child, d.subject, d.score, d.total, d.percent, d.counted, d.left || 0, d.topics || '']);
  }
  return ContentService.createTextOutput('ok');
}
