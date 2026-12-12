/**
 * GOOGLE APPS SCRIPT BACKEND CODE
 * 
 * Deployment Instructions:
 * 1. Open your Google Spreadsheet.
 * 2. Go to Extensions > App Script.
 * 3. Delete any existing code and paste this code.
 * 4. Click 'Deploy' > 'New Deployment'.
 * 5. Select type: 'Web App'.
 * 6. Set Execute As: 'Me'.
 * 7. Set Who has access: 'Anyone'.
 * 8. Copy the Web App URL for the React Native app.
 */

function doGet(e) {
  const sheetName = e.parameter.sheetName;
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  
  // If sheetName is provided, return data for that sheet
  if (sheetName) {
    const sheet = ss.getSheetByName(sheetName);
    if (!sheet) return createResponse({ error: "Sheet not found" });
    return createResponse(getSheetData(sheet));
  }
  
  // Otherwise, return metadata for all sheets (Dashboard logic)
  const sheets = ss.getSheets();
  const dashboardData = sheets.map(sheet => {
    const name = sheet.getName();
    const data = getSheetData(sheet);
    
    // Skip calculation for "Teams" tab but include it in the list
    if (name === "Teams") {
      return {
        tabName: name,
        totalPlayers: 0,
        soldCount: 0,
        unsoldCount: 0,
        lastUpdated: new Date().toISOString()
      };
    }

    const soldCount = data.filter(p => p.soldStatus === true || p.soldStatus === "true").length;
    return {
      tabName: name,
      totalPlayers: data.length,
      soldCount: soldCount,
      unsoldCount: data.length - soldCount,
      lastUpdated: new Date().toISOString()
    };
  });
  
  return createResponse(dashboardData);
}

function getSheetData(sheet) {
  const data = sheet.getDataRange().getValues();
  // We expect: Row 1: Team Name, Row 2: Empty, Row 3: Headers, Row 4+: Data
  if (data.length < 3) return [];
  
  // Header is in the 3rd row (index 2)
  const headers = data[2].map(h => h.toString().toLowerCase().replace(/ /g, ""));
  
  // Data starts from the 4th row (index 3)
  // We filter out rows that are completely empty or have no ID/Name
  const rows = data.slice(3).filter(row => row[0] !== "" || row[1] !== "");
  
  return rows.map(row => {
    const obj = {};
    headers.forEach((header, i) => {
      let value = row[i];
      // Map common header names to our expected JSON format
      const keyMap = {
        "id": "id",
        "playername": "playerName",
        "role": "role",
        "category": "category",
        "baseprice": "basePrice",
        "soldstatus": "soldStatus",
        "soldto": "soldTo",
        "soldprice": "soldPrice"
      };
      
      const key = keyMap[header] || header;
      
      // Clean data types
      if (key === "soldStatus") {
        value = (value.toString().toLowerCase() === "sold" || value === "SOLD");
        console.log("DEBUGGING SOLD STATUS", value);
      }
      if (key === "id" || key === "basePrice" || key === "soldPrice") value = Number(value) || 0;
      
      obj[key] = value;
    });
    return obj;
  });
}

function createResponse(data) {
  return ContentService.createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}
