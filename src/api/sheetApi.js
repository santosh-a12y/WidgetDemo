import axios from 'axios';
import { numberOfPlayerInEachTeam, parseRawSheetData } from '../utils/sheetParser';

// ==============================================================================
// CONFIGURATION
// 1. Get your Spreadsheet ID from the URL: https://docs.google.com/spreadsheets/d/YOUR_ID/edit
// 2. Get a Google API Key from Google Cloud Console (Enable Google Sheets API)
// ==============================================================================
export const SPREADSHEET_ID = '1R2NcappYeFV9HJrwIrKMRe4GCox77vcKxOb1864UAKM';
export const API_KEY = 'AIzaSyDbNruTjXCzxizvph0pWdF6if5daiLJ7J4';
const BASE_URL = 'https://sheets.googleapis.com/v4/spreadsheets';

const sheetApi = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
});

/**
 * Fetch Spreadsheet Metadata (To get the list of sheet names)
 */
export const fetchSpreadsheetMetadata = async () => {
  try {
    const response = await sheetApi.get(`/${SPREADSHEET_ID}?key=${API_KEY}`);
    // Return array of sheet titles
    return response.data.sheets.map(s => s.properties.title);
  } catch (error) {
    console.error('API Error (Metadata):', error);
    throw error;
  }
};

/**
 * Fetch Specific Sheet Data (Raw rows)
 */
export const fetchRawSheetData = async (sheetName) => {
  try {
    const response = await sheetApi.get(`/${SPREADSHEET_ID}/values/${sheetName}!A:Z?key=${API_KEY}`);
    return response.data.values || [];
  } catch (error) {
    console.error(`API Error (${sheetName}):`, error);
    throw error;
  }
};

/**
 * High-level function to fetch and parse sheet data
 */
export const fetchParsedSheetData = async (sheetName) => {
  const rawData = await fetchRawSheetData(sheetName);
  return parseRawSheetData(rawData);
};

/**
 * Fetch Full Dashboard Data (Names + Counts)
 * Optimised: Uses values:batchGet to fetch all sheet data in ONE request
 */
export const fetchFullDashboardData = async () => {
  try {
    const sheetNames = await fetchSpreadsheetMetadata();
    
    // Construct ranges for all sheets
    // IMPORTANT: Sheet names with spaces must be wrapped in single quotes
    const ranges = sheetNames.map(name => `'${name.replace(/'/g, "''")}'!A:Z`).join('&ranges=');
    const url = `/${SPREADSHEET_ID}/values:batchGet?ranges=${ranges}&key=${API_KEY}`;
    
    const response = await sheetApi.get(url);
    const valueRanges = response.data.valueRanges || [];
    
    // Map the batch response back to our dashboard structure
    const dashboardData = sheetNames.map((name, index) => {
      if (name === "Teams") {
        return {
          tabName: name,
          totalPlayers: 0,
          soldCount: 0,
          unsoldCount: 0,
          lastUpdated: new Date().toISOString()
        };
      }

      // Find the range for this sheet in the batch response
      // valueRanges[index] is the most reliable way since order is guaranteed
      const rangeData = valueRanges[index];
      const rawRows = rangeData?.values || [];
      
      // Safety check: Ensure rawRows is an array
      const parsedData = Array.isArray(rawRows) ? parseRawSheetData(rawRows) : [];
      console.log("DEBUGGING PARSED DATA", parsedData);
      
      const soldCount = parsedData.filter(p => p.soldStatus === true).length;
      const numofPlayers = Number(numberOfPlayerInEachTeam);
      // const maxPlayers = name == "AuctionPlayers" ? numofPlayers * 8 : numofPlayers; 
      const maxPlayers = name == "AuctionPlayers" ? parsedData.length : numofPlayers; 
      return {
        tabName: name == "AuctionPlayers" ? "Auction Players" : name,
        // totalPlayers: parsedData.length,
        totalPlayers: maxPlayers,
        soldCount: soldCount,
        // unsoldCount: parsedData.length - soldCount,
        unsoldCount: maxPlayers - soldCount,
        lastUpdated: new Date().toISOString()
      };
    });
    console.log("DEBUGGING DASHBOARD", dashboardData);
    // Final check: Filter out any null/undefined results just in case
    return dashboardData.filter(Boolean);
  } catch (error) {
    console.error('API Error (Full Dashboard):', error);
    throw error;
  }
};

export default sheetApi;
