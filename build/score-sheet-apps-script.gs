// Paste this into a new Apps Script project (script.google.com), then Deploy > New deployment > Web app,
// Execute as: Me, Who has access: Anyone. Copy the Web app URL into build/src/score-link.js.
const SHEET_ID = '1WaNk-cNnYXZuuDe2P8MoYeHRqe9Tqmxt2JtFdtCXp8Q'; // "Exam Practice Scores"

function doPost(e) {
  const d = JSON.parse(e.postData.contents);
  const sheet = SpreadsheetApp.openById(SHEET_ID).getSheets()[0];
  if (sheet.getLastRow() >= 2 && sheet.getRange(2, 2).getValue() === 'TEST') sheet.deleteRow(2); // remove the setup test row
  sheet.appendRow([d.time, d.child, d.subject, d.score, d.total, d.percent, d.counted, d.left || 0, d.topics || '']);
  return ContentService.createTextOutput('ok');
}
