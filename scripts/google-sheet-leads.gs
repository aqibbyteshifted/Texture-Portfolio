/**
 * Saves website quote requests and warranty claims into this Google Sheet and emails you about each one.
 * Setup steps: see LEADS-SETUP.md in the project folder.
 */

// Leave empty to send alerts to the Google account that owns this sheet.
const NOTIFY_EMAIL = "";

const COLUMNS = [
  ["createdAt", "Received"],
  ["ref", "Reference"],
  ["type", "Type"],
  ["name", "Name"],
  ["phone", "Phone"],
  ["email", "Email"],
  ["area", "Location"],
  ["scope", "Scope"],
  ["texture", "Texture"],
  ["shade", "Shade"],
  ["areaSqft", "Area (sq ft)"],
  ["estimate", "Estimate (PKR)"],
  ["date", "Visit date"],
  ["window", "Visit time"],
  ["issue", "Claim issue"],
  ["quoteRef", "Original reference"],
  ["message", "Message"],
  ["referral", "Referral"],
];

function doPost(e) {
  const lead = JSON.parse(e.postData.contents);
  if (lead.createdAt) {
    lead.createdAt = Utilities.formatDate(new Date(lead.createdAt), "Asia/Karachi", "dd-MMM-yyyy HH:mm");
  }

  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const book = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = book.getSheetByName("Leads") || book.insertSheet("Leads");
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(COLUMNS.map((c) => c[1]));
      sheet.setFrozenRows(1);
    }
    sheet.appendRow(COLUMNS.map((c) => asText(lead[c[0]])));
  } finally {
    lock.releaseLock();
  }

  // The lead is already saved: a failed email must not make the website report an error.
  try {
    const to = NOTIFY_EMAIL || Session.getEffectiveUser().getEmail();
    const lines = COLUMNS.filter((c) => lead[c[0]] !== undefined && lead[c[0]] !== "").map((c) => c[1] + ": " + lead[c[0]]);
    MailApp.sendEmail(to, "New website " + lead.type + " " + lead.ref + " - " + lead.name, lines.join("\n"));
  } catch (error) {
    console.error(error);
  }

  return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
}

/** Opening the web app URL in a browser shows this, so you can check the deployment. */
function doGet() {
  return ContentService.createTextOutput("Zain & Co leads endpoint is running.");
}

/** Stops visitor text such as "=IMPORTXML(...)" or "+92..." being treated as a spreadsheet formula. */
function asText(value) {
  if (value === undefined || value === null) return "";
  return typeof value === "string" && /^[=+\-@\t\r]/.test(value) ? "'" + value : value;
}
