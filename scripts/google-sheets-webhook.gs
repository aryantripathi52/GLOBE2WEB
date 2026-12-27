/**
 * Google Apps Script — Glode2Web Inquiry Form → Google Sheets Webhook
 *
 * Setup (takes ~2 minutes):
 * 1. Create a new Google Sheet (e.g. "Glode2Web Inquiries").
 * 2. Open Extensions → Apps Script.
 * 3. Delete any default code and paste this entire file.
 * 4. Optional (recommended): Set a shared secret under
 *    Project Settings → Script Properties → Add property:
 *      Name:  WEBHOOK_SECRET
 *      Value: <any random long string matching GOOGLE_SHEETS_WEBHOOK_SECRET>
 * 5. Click Deploy → New deployment → Select type: Web app
 *      - Execute as: Me
 *      - Who has access: Anyone
 * 6. Authorize access, copy the Web App URL (ends in /exec), and add it to:
 *      - .env.local (for local testing)
 *      - Vercel → Settings → Environment Variables (for production)
 *      GOOGLE_SHEETS_WEBHOOK_URL="https://script.google.com/macros/s/.../exec"
 *      GOOGLE_SHEETS_WEBHOOK_SECRET="<same secret if set>"
 */

const HEADERS = [
  "Timestamp",
  "Reference ID",
  "Name",
  "Email",
  "Service",
  "Budget",
  "Scope",
  "Source",
];

function jsonResponse(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(
    ContentService.MimeType.JSON,
  );
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);

  try {
    const raw = (e && e.postData && e.postData.contents) || "{}";
    const data = JSON.parse(raw);

    const expectedSecret =
      PropertiesService.getScriptProperties().getProperty("WEBHOOK_SECRET");
    if (expectedSecret && data.secret !== expectedSecret) {
      return jsonResponse({ ok: false, error: "Unauthorized" });
    }

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ss.getSheets()[0];

    if (sheet.getLastRow() === 0) {
      sheet.appendRow(HEADERS);
      sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
      sheet.setFrozenRows(1);
    }

    sheet.appendRow([
      data.receivedAt || new Date().toISOString(),
      data.referenceId || "",
      data.name || "",
      data.email || "",
      data.service || "",
      data.budget || "",
      data.scope || "",
      data.source || "glode2web.xyz",
    ]);

    return jsonResponse({ ok: true });
  } catch (err) {
    return jsonResponse({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}
