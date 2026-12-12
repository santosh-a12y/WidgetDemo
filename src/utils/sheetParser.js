/**
 * Utility to parse raw Google Sheets API response
 * Replaces the logic previously handled by Google Apps Script
 */
export const parseRawSheetData = (rawRows) => {
  // rawRows is an array of arrays from Google Sheets API response.values
  
  // We expect: Row 1: Team Name, Row 2: Empty, Row 3: Headers, Row 4+: Data
  if (!rawRows || rawRows.length < 3) return [];

  // 1. Get headers from the 3rd row (index 2)
  const headers = rawRows[2].map(h => h?.toString().toLowerCase().replace(/ /g, "") || "");

  // 2. Data starts from the 4th row (index 3)
  // Filter out rows that are completely empty or have no player name/id
  const dataRows = rawRows.slice(3).filter(row => row && (row[0] !== "" || row[1] !== ""));

  // 3. Map to JSON objects
  return dataRows.map(row => {
    const obj = {};
    headers.forEach((header, i) => {
      let value = row[i];
      
      // Map sheet headers to our app's internal JSON keys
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

      // Clean data types based on key
      if (key === "soldStatus") {
        const strVal = value?.toString().toLowerCase();
        value = (strVal === "sold" || value === "SOLD");
        console.log("DEBUGGING SOLD STATUS 123", value);
      } else if (key === "id" || key === "basePrice" || key === "soldPrice") {
        value = Number(value) || 0;
      }
      
      obj[key] = value;
    });
    return obj;
  });
};

/**
 * Helper to calculate metadata for a single sheet's data
 */
export const calculateSheetMetadata = (sheetName, data) => {
  if (sheetName === "Teams") {
    return {
      tabName: sheetName,
      totalPlayers: 0,
      soldCount: 0,
      unsoldCount: 0,
      lastUpdated: new Date().toISOString()
    };
  }

  const soldCount = data.filter(p => p.soldStatus === true).length;
  return {
    tabName: sheetName,
    totalPlayers: data.length,
    soldCount: soldCount,
    unsoldCount: data.length - soldCount,
    lastUpdated: new Date().toISOString()
  };
};

export const numberOfPlayerInEachTeam = 11; // Assuming each team has 11 players
